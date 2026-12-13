// Playwright uses an isolated profile and an in-memory MIDI sink.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright-core');

async function test() {
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });
  try {
    const page = await browser.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    const k = page.keyboard;
    const key = value => k.press(value);
    const run = ms => page.clock.runFor(ms);
    const at = () => page.evaluate(() => Number(document.querySelector('#cross').value));
    const value = () => page.evaluate(() => [selected, parameter, decks[selected].values[parameter]]);
    const midi = () => page.evaluate(() => sent.at(-1));
    const url = pathToFileURL(path.join(__dirname, 'index.html')).href;
    const time = Date.UTC(2026, 1, 1);
    await page.clock.install({ time: new Date(time) });
    await page.clock.pauseAt(new Date(time + 1000));
    await page.goto(url);
    await page.evaluate(() => {
      window.sent = [];
      output = { name: 'test', send: bytes => sent.push(bytes) };
      routeExternal(true);
    });
    assert.equal(await page.textContent('#crossSpeed'), 'A↔B 0,5 s');
    await key('ArrowRight');
    assert.equal(await at(), 3);
    await key('Shift+ArrowLeft');
    assert.deepEqual(await midi(), [176, 20, 0]);
    await k.down('ArrowRight');
    await run(200);
    const half = await at();
    assert.ok(half > -50 && half < -30);
    await k.down('ArrowRight'); // OS auto-repeat must not accelerate the sweep
    assert.equal(await at(), half);
    await run(300);
    await k.up('ArrowRight');
    assert.equal(await at(), 100);
    assert.deepEqual(await midi(), [176, 20, 127]);
    await key('Space');
    assert.deepEqual(await midi(), [176, 20, 64]);
    const count = await page.evaluate(() => sent.length);
    await key('PageUp');
    await key('PageUp');
    assert.equal(await page.textContent('#crossSpeed'), 'A↔B Corte');
    assert.equal(await page.evaluate(() => sent.length), count);
    await key('ArrowLeft');
    assert.equal(await at(), -100);
    await key('PageDown');
    await k.down('ArrowRight');
    await run(250);
    await k.up('ArrowRight');
    assert.equal(await at(), 100);
    await key('PageDown');
    await k.down('ArrowLeft');
    await run(160);
    await k.down('ArrowRight');
    await k.up('ArrowLeft');
    const before = await at();
    await run(125);
    assert.ok(await at() > before);
    await key('Space');
    await run(600);
    assert.equal(await at(), 0);
    await k.up('ArrowRight');
    await k.down('ArrowLeft');
    await k.down('ArrowDown');
    await run(200);
    await page.evaluate(() => window.dispatchEvent(new Event('blur')));
    const frozen = [await at(), await value()];
    await run(700);
    assert.deepEqual([await at(), await value()], frozen);
    await k.up('ArrowDown');
    await k.up('ArrowLeft');
    await key('Enter');
    assert.deepEqual(await value(), [0, 'VOL', 80]);
    await key('KeyT');
    await key('Shift+ArrowDown');
    assert.deepEqual(await value(), [0, 'TRIM', -5]);
    assert.match(await page.textContent('#mixReset'), /TRIM -5 dB/);
    await key('Enter');
    assert.deepEqual(await midi(), [176, 10, 64]);
    await key('Shift+KeyT');
    assert.deepEqual(await value(), [0, 'VOL', 80]);
    for (const [i, name] of ['TRIM','HI','MID','LOW','FILTER','VOL'].entries()) {
      await key('KeyT+Digit' + (i + 1));
      await key('ArrowDown');
      assert.deepEqual(await value(), [0, name, i === 5 ? 79 : -1]);
      await key('Home');
      assert.deepEqual(await midi(), [176, 10+i, i === 5 ? 102 : 64]);
      assert.equal(await page.locator('.strip .editing').count(), 1);
    }
    await key('KeyT+Digit4');
    await key('Shift+KeyJ');
    await key('ArrowDown');
    assert.deepEqual(await value(), [1, 'LOW', -1]);
    await key('Enter');
    assert.deepEqual(await midi(), [177, 13, 64]);
    assert.deepEqual(await page.evaluate(() => sides), [0, 1]);
    await k.down('ArrowRight');
    await key('F3');
    const stopped = await at();
    await key('ArrowLeft');
    await run(400);
    assert.equal(await at(), stopped);
    await k.up('ArrowRight');
    await key('Escape');
    await key('PageDown');
    const codes = fs.readFileSync(path.join(__dirname, 'Vigilio-DJ.csv'), 'utf8')
      .trim().split(/\r?\n/).slice(1).flatMap(row => row.split(',').slice(3,8));
    for (const [status, id, v] of await page.evaluate(() => sent)) {
      assert.ok(codes.includes((status * 256 + id).toString(16).toUpperCase()));
      assert.ok(Number.isInteger(v) && v >= 0 && v <= 127);
    }

    // Real browser events and the local Web Audio engine, with no external ports.
    await page.clock.resume();
    await page.reload();
    assert.equal(await page.textContent('#crossSpeed'), 'A↔B 1 s');
    await key('F3');
    await page.locator('.sweepOptions button[value="250"]').click();
    assert.equal(await page.locator('.sweepOptions [aria-pressed=true]').textContent(), '0,25 s');
    await key('Escape');
    assert.equal(await page.textContent('#crossSpeed'), 'A↔B 0,25 s');
    await k.down('KeyT');
    assert.equal(await page.locator('body.selectMix .strip.focus [data-mix]').count(), 6);
    await k.up('KeyT');
    assert.equal(await page.locator('body.selectMix').count(), 0);
    await key('KeyF');
    await key('KeyT');
    await key('ArrowDown');
    await page.locator('.strip.focus .TRIM').dblclick();
    assert.deepEqual(await value(), [0, 'TRIM', 0]);
    await page.locator('.strip.focus input').dblclick();
    assert.deepEqual(await value(), [0, 'VOL', 80]);
    await page.locator('#master').dblclick();
    assert.equal(await page.inputValue('#master'), '75');
    await page.locator('#cross').focus();
    await key('Shift+ArrowRight');
    await page.waitForFunction(() => decks[0].fade.gain.value < 0.001 && decks[1].fade.gain.value > 0.999);
    await page.locator('#cross').dblclick();
    assert.equal(await at(), 0);
    await page.locator('.colorKeys [data-color="Noise"]').click();
    assert.equal(await page.inputValue('#color'), 'Noise');
    await key('KeyT+Digit5');
    await key('ArrowDown');
    await page.evaluate(() => window.source = decks[0].noise);
    await key('ArrowDown');
    assert.equal(await page.evaluate(() => !!source && decks[0].noise === source), true);
    await key('Enter');
    assert.equal(await page.evaluate(() => decks[0].noise === null), true);
    assert.deepEqual(errors, []);
    console.log('Mixer timing, reset, channel shortcuts, MIDI codes and local audio OK');
  } finally {
    await browser.close();
  }
}
test().catch(error => { console.error(error); process.exitCode = 1; });
