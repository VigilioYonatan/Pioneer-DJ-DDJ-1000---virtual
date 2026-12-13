"""Optional Windows transport for Vigilio DJ. Python 3.10+, no dependencies."""
import ctypes as c
from http.client import HTTPConnection, HTTPException
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import secrets
import sys
import threading
import time
import webbrowser

HOST = '127.0.0.1'
PORT = 18739
ORIGIN = f'http://{HOST}:{PORT}'
DEVICE = 'loopMIDI Port'
ROOT = Path(__file__).resolve().parent
win = c.windll.winmm


class Caps(c.Structure):
    _fields_ = [('vendor_product', c.c_uint32), ('version', c.c_uint32),
                ('name', c.c_wchar * 32), ('extra', c.c_uint32 * 6)]


def find_device(direction):
    count = getattr(win, 'midi' + direction + 'GetNumDevs')
    caps = getattr(win, 'midi' + direction + 'GetDevCapsW')
    for i in range(count()):
        data = Caps()
        if not caps(i, c.byref(data), c.sizeof(data)) and data.name == DEVICE:
            return i
    raise OSError(f'Abre loopMIDI y comprueba el puerto «{DEVICE}».')


class Midi:
    def __init__(self):
        self.lock = threading.Lock()
        self.held = set()
        self.handle = c.c_void_p()
        self.last = time.monotonic()
        if win.midiOutOpen(c.byref(self.handle), find_device('Out'), 0, 0, 0):
            raise OSError('Salida MIDI ocupada')

    def send(self, status, key, value):
        if win.midiOutShortMsg(self.handle, status | key << 8 | value << 16):
            raise OSError('Salida MIDI desconectada')
        if status < 0xA0:
            if value:
                self.held.add((status, key))
            else:
                self.held.discard((status, key))
        self.last = time.monotonic()

    def release(self):
        for status, key in self.held:
            win.midiOutShortMsg(self.handle, status | key << 8)
        self.held.clear()

    def open_input(self):
        # Keep callbacks off the output lock. Probe waits with that lock held.
        self.received = threading.Event()
        self.marker = None
        self.lights = {}
        self.input = c.c_void_p()

        @c.WINFUNCTYPE(None, c.c_void_p, c.c_uint, c.c_size_t, c.c_size_t, c.c_size_t)
        def receive(_h, msg, _instance, data, _timestamp):
            if msg != 0x3C3:
                return
            if data == self.marker:
                self.received.set()
            status, key = data & 255, (data >> 8) & 127
            if 4 <= (status & 15) <= 7 and status >> 4 in (8, 9) and key in (0, 3, 4, 7, 10, 11, 13, 14):
                self.lights[status & 15, key] = (data >> 16) & 127 if status >= 144 else 0

        self.callback = receive
        if win.midiInOpen(c.byref(self.input), find_device('In'), receive, 0, 0x30000):
            raise OSError('Entrada MIDI ocupada')
        if win.midiInStart(self.input):
            win.midiInClose(self.input)
            self.input = None
            raise OSError('Entrada MIDI no disponible')

    def snapshot(self):
        return b''.join(bytes((144 + ch, key, value))
                        for (ch, key), value in self.lights.copy().items())

    def probe(self):
        if not getattr(self, 'input', None):
            self.open_input()
        self.received.clear()
        marker = secrets.randbelow(126) + 1
        self.marker = marker << 16 | 0x77BF
        for timeout in (.08, .2, .5):
            self.send(0xBF, 119, marker)
            if self.received.wait(timeout):
                return True
        return False

    def close(self):
        if getattr(self, 'input', None):
            win.midiInStop(self.input)
            win.midiInClose(self.input)
        self.release()
        win.midiOutClose(self.handle)


def valid(data):
    if not 0 < len(data) <= 384 or len(data) % 3:
        return False
    for status, key, value in zip(data[::3], data[1::3], data[2::3]):
        if value > 127:
            return False
        if 0x90 <= status <= 0x93 and key <= 115:
            continue
        if 0xB0 <= status <= 0xB3 and (10 <= key <= 16 or (status == 0xB0 and 20 <= key <= 25)):
            continue
        return False
    return True


class Handler(BaseHTTPRequestHandler):
    protocol_version = 'HTTP/1.1'
    timeout = 8

    def log_message(self, *_):
        pass

    def reply(self, code, data=b'', mime='text/plain'):
        self.send_response(code)
        self.send_header('Content-Type', mime + '; charset=utf-8')
        self.send_header('Cache-Control', 'no-store')
        self.send_header('X-Frame-Options', 'DENY')
        self.send_header('Cross-Origin-Resource-Policy', 'same-origin')
        self.send_header('Content-Length', str(len(data)))
        self.end_headers()
        if data:
            self.wfile.write(data)

    def do_GET(self):
        if self.headers.get('Host') != f'{HOST}:{PORT}':
            return self.reply(404)
        if self.path == '/dj-academy.js':
            return self.reply(200, (ROOT / 'dj-academy.js').read_bytes(), 'text/javascript')
        if self.path != '/':
            return self.reply(404)
        page = (ROOT / 'index.html').read_bytes()
        self.reply(200, page.replace(b'<!--WIN_MIDI-->', b'<meta name="win-midi" content="' +
                                     self.server.token.encode() + b'">'), 'text/html')

    def do_POST(self):
        if (self.path != '/midi' or self.headers.get('Host') != f'{HOST}:{PORT}'
                or self.headers.get('Origin') != ORIGIN or self.headers.get('Transfer-Encoding')
                or self.headers.get('X-Vigilio') != self.server.token):
            self.close_connection = True
            return self.reply(403)
        size = self.headers.get('Content-Length', '')
        if not size.isdigit() or len(size) > 3 or int(size) > 384:
            self.close_connection = True
            return self.reply(400)
        data = self.rfile.read(int(size))
        midi = self.server.midi
        with midi.lock:
            try:
                if data == b'probe':
                    return self.reply(200, b'v2') if midi.probe() else self.reply(503)
                if data == b'release':
                    midi.release()
                elif data == b'ping':
                    midi.last = time.monotonic()
                    return self.reply(200, midi.snapshot(), 'application/octet-stream')
                else:
                    if not valid(data):
                        return self.reply(400)
                    for i in range(0, len(data), 3):
                        midi.send(*data[i:i+3])
                midi.last = time.monotonic()
            except OSError:
                midi.release()
                return self.reply(503)
        self.reply(204)


def running_bridge():
    conn = HTTPConnection(HOST, PORT, timeout=2)
    try:
        conn.request('GET', '/')
        res = conn.getresponse()
        return res.status == 200 and b'<meta name="win-midi" content="' in res.read(4096)
    except (OSError, HTTPException):
        return False
    finally:
        conn.close()


class BridgeServer(ThreadingHTTPServer):
    allow_reuse_address = False


def main():
    try:
        server = BridgeServer((HOST, PORT), Handler)
    except OSError as err:
        if not running_bridge():
            raise OSError(f'No se pudo abrir el puerto local {PORT}.') from err
        print(f'Vigilio DJ ya está activo en {ORIGIN}/')
        if '--no-browser' not in sys.argv:
            webbrowser.open(ORIGIN + '/')
        return
    with server:
        server.token = secrets.token_hex(24)
        midi = server.midi = Midi()
        try:
            if not midi.probe():
                raise OSError(f'Sin retorno en {DEVICE}. Comprueba loopMIDI.')
            print(f'{ORIGIN}/ · {DEVICE} · retorno OK', flush=True)
            if '--no-browser' not in sys.argv:
                webbrowser.open(ORIGIN + '/')
            server.timeout = 1
            while time.monotonic() - midi.last < 120:
                server.handle_request()
                with midi.lock:
                    if midi.held and time.monotonic() - midi.last > 8:
                        midi.release()
        finally:
            with midi.lock:
                midi.close()


if __name__ == '__main__':
    try:
        main()
    except OSError as error:
        sys.exit(str(error))
    except KeyboardInterrupt:
        pass
