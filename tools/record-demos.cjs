// Capture the two built-in tracks in a fresh browser. No microphone or MIDI device.
const fs = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { execFileSync } = require('node:child_process');
const { chromium } = require('playwright-core');
const assert = require('node:assert/strict');

const root = path.join(__dirname, '..');
const media = path.join(root, 'media');
const url = pathToFileURL(path.join(root, 'index.html')).href;
const viewport = {width: 1440, height: 810};
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
const ffmpeg = args => execFileSync('ffmpeg', ['-nostdin','-hide_banner','-loglevel','error','-y',...args]);

async function photos(browser) {
  const page = await browser.newPage({viewport});
  await page.goto(url);
  for (const key of ['q','p','o','KeyT+Digit4','Shift+ArrowDown']) await page.keyboard.press(key);
  await page.waitForFunction(() => decks.slice(0,2).every(d => d.meterDb > -45));
  await page.mouse.move(1,1);
  await sleep(850);
  await page.screenshot({path: path.join(media, 'console.png')});
  await page.keyboard.press('f');
  await page.keyboard.down('KeyT');
  await page.locator('.mixer').screenshot({path: path.join(media, 'mixer.png')});
  await page.keyboard.up('KeyT');
  await page.locator('.left.deck').screenshot({path: path.join(media, 'deck.png')});
  await page.close();
}

async function capture(browser, dir, name, demo) {
  const context = await browser.newContext({viewport, recordVideo:{dir, size:viewport}});
  const page = await context.newPage();
  const video = page.video(), errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto(url);
  const k = page.keyboard, press = key => k.press(key);
  await page.mouse.move(1,1);
  await press('f');
  const mixer = await page.locator('.mixer').boundingBox();
  // Locate the first audio frame without assuming a fixed browser startup time.
  await page.evaluate(() => {
    const slate = document.createElement('div');
    slate.id = 'slate';
    slate.style.cssText = 'position:fixed;inset:0;background:black;z-index:9999';
    document.body.append(slate);
  });
  await sleep(320);
  await page.evaluate(async () => {
    await ctx.resume();
    // Captions replace only the help text in this disposable recording tab.
    const line = document.createElement('div');
    line.id = 'caption';
    line.style.cssText = 'position:fixed;bottom:18px;left:17px;right:17px;height:88px;display:flex;align-items:center;justify-content:center;gap:22px;background:#11171e;border:1px solid #344452;border-radius:10px;font:600 23px Arial;color:#f2f6ff;z-index:20';
    const badge = document.createElement('b');
    badge.style.cssText = 'border-radius:7px;background:#203c37;border:1px solid #478774;color:#acf6d2;font:700 22px monospace;padding:9px 16px';
    line.append(badge, document.createElement('span'));
    document.body.append(line);
    const audio = new MediaRecorder(recording.stream, {mimeType:'audio/webm;codecs=opus', audioBitsPerSecond:192000});
    const chunks = [];
    audio.ondataavailable = event => chunks.push(event.data);
    window.finish = () => new Promise(resolve => {
      audio.onstop = () => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result.split(',')[1]);
        reader.readAsDataURL(new Blob(chunks));
      };
      audio.stop();
    });
    document.querySelector('#slate').remove();
    audio.start();
  });
  const start = performance.now();
  const cue = (keys, text) => page.evaluate(([keys,text]) => {
    document.querySelector('#caption b').textContent = keys;
    document.querySelector('#caption span').textContent = text;
  }, [keys,text]);
  const hold = async (key, ms) => { await k.down(key); await sleep(ms); await k.up(key); };
  await demo({cue, press, hold, k});
  const data = await page.evaluate(() => window.finish());
  assert.deepEqual(errors, []);
  const elapsed = (performance.now() - start) / 1000;
  await context.close();
  const silent = await video.path(), audio = path.join(dir, name + '.webm');
  await fs.writeFile(audio, Buffer.from(data, 'base64'));
  const frames = ffmpeg(['-i',silent,'-t','5','-vf','scale=16:10,format=gray','-f','rawvideo','pipe:1']);
  let slateFrames = 0, first = -1;
  for (let i=0; i<frames.length; i+=160) {
    if (frames.subarray(i,i+160).every(n=>n<10)) slateFrames++;
    else if (slateFrames>=2) { first=i/160; break; }
  }
  assert.ok(first>0, 'Missing recording slate');
  const pts = execFileSync('ffprobe', ['-v','error','-select_streams','v:0','-show_entries','frame=pts_time','-of','csv=p=0',silent]);
  const offset = Number(pts.toString().trim().split(/\r?\n/)[first]);
  const movie = path.join(media, name + '.webm');
  ffmpeg(['-ss',offset.toFixed(3),'-i',silent,'-i',audio,'-map','0:v','-map','1:a',
    '-c:v','libvpx-vp9','-crf','25','-b:v','0','-row-mt','1','-threads','4','-cpu-used','4',
    '-pix_fmt','yuv420p','-c:a','copy','-shortest',movie]);
  const crop = [mixer.width,mixer.height,mixer.x,mixer.y].map(Math.round).join(':');
  ffmpeg(['-i',movie,'-filter_complex','crop='+crop+',fps=10,scale=408:-2:flags=lanczos,split[a][b];[a]palettegen[p];[b][p]paletteuse=dither=bayer:diff_mode=rectangle','-loop','0',path.join(media,name+'.gif')]);
  await video.delete();
  await fs.unlink(audio);
  console.log(name, elapsed.toFixed(2), 'seconds, slate ended at', offset);
}

async function crossfader({cue,press,hold}) {
  await cue('SHIFT + ←', 'Start on side A. Play both decks with Q and P.');
  await press('Shift+ArrowLeft'); await press('q'); await press('p'); await press('o');
  await sleep(1550);
  await cue('PAGE DOWN × 2', 'Set the full A to B sweep to two seconds.');
  await press('PageDown'); await sleep(260); await press('PageDown'); await sleep(1140);
  await cue('HOLD →', 'Move smoothly to deck 2.');
  await hold('ArrowRight', 2100); await sleep(480);
  await cue('SHIFT + ← / →', 'Cut straight to either side.');
  await press('Shift+ArrowLeft'); await sleep(720); await press('Shift+ArrowRight'); await sleep(720);
  await cue('SPACE', 'Return to the center and hear both decks.');
  await press('Space'); await sleep(1720);
}

async function channel({cue,press,hold,k}) {
  await cue('Q  ·  F', 'Play deck 1 and select its channel.');
  await press('q'); await press('f'); await sleep(1260);
  await cue('T + 5', 'Hold T to reveal the six mixer shortcuts. Select FILTER.');
  await k.down('KeyT'); await sleep(1100); await press('Digit5'); await sleep(650); await k.up('KeyT');
  await cue('↓', 'Hold the down arrow to roll off the highs.');
  await hold('ArrowDown',910); await sleep(710);
  await cue('ENTER', 'Reset only the filter to its neutral position.');
  await press('Enter'); await sleep(1260);
  await cue('SHIFT + T', 'Step back to LOW. Use the down arrow to cut bass.');
  await press('Shift+KeyT'); await hold('ArrowDown',960); await sleep(780);
  await cue('ENTER', 'Bring the bass back to 0 dB.');
  await press('Enter'); await sleep(1650);
}

async function main(){
  const browser = await chromium.launch({executablePath:process.env.CHROME_PATH});
  const dir = await fs.mkdtemp(path.join(os.tmpdir(),'vigilio-dj-'));
  try {
    await fs.mkdir(media, {recursive:true});
    await photos(browser);
    await capture(browser, dir, 'crossfader', crossfader);
    await capture(browser, dir, 'channel', channel);
  } finally {
    await browser.close();
    await fs.rmdir(dir).catch(() => {});
  }
}
main().catch(e => { console.error(e); process.exitCode = 1; });
