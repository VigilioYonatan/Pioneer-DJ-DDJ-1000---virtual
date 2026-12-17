// Run with Node and playwright-core. No physical MIDI port is opened.
const { chromium } = require('playwright-core');
const assert = require('node:assert/strict');
const { pathToFileURL } = require('node:url');
const path = require('node:path');

async function test() {
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });
  try {
    const p = await browser.newPage({ viewport: { width: 1350, height: 840 }, hasTouch: true });
    const errors = [];
    p.on('pageerror', e => errors.push(e.message));
    p.setDefaultTimeout(4500);
    await p.goto(pathToFileURL(path.join(__dirname, 'index.html')).href);
    const key = code => p.keyboard.press(code);
    const cap = selector => p.locator(selector).evaluate(el => getComputedStyle(el, '::after').content);
    const hot = selector => p.locator(selector).getAttribute('data-hot');
    const toggle = p.locator('#showKeys');
    const bounds = () => p.locator('.desk').boundingBox();
    const initial = await bounds();
    const left = '.deck.left ', right = '.deck.right ';
    const play = left + '.play', slip = '[data-action=slip]';
    await toggle.click();
    assert.equal(await toggle.getAttribute('aria-pressed'), 'true');
    assert.deepEqual(await bounds(), initial);
    assert.equal(await cap(play), '"Q"');
    assert.equal(await hot(right + '.play'), 'P');
    assert.equal(await hot(left + slip), 'AltS');
    assert.equal(await hot(right + slip), null);
    assert.equal(await hot(left + '[data-action=pad7]'), '⇧4');
    await p.keyboard.down('Backspace');
    assert.match(await cap(left + '[data-action=pad0]'), /⌫/);
    await p.keyboard.up('Backspace');
    assert.equal(await cap(left + '[data-action=pad0]'), '"1"');
    assert.equal(await hot('.strip.focus .chan'), 'F');
    assert.match(await cap('.cross .row:first-child'), /← →/);
    await p.keyboard.down('Shift');
    assert.match(await cap(left + '[data-action=loopIn]'), /⇧S/);
    await p.keyboard.up('Shift');
    await key('j');
    assert.equal(await hot(right + slip), 'AltS');
    assert.equal(await hot(left + slip), null);
    await key('6');
    assert.equal(await p.locator('.strip.focus .chan').innerText(), '4');
    assert.equal(await hot('.strip.focus .chan'), 'J');
    assert.equal(await hot(right + '.play'), 'P');
    await key('y');
    assert.equal(await hot(right + '[data-mode="2"]'), '↻Y');
    await p.keyboard.down('t');
    await key('4');
    await p.keyboard.up('t');
    assert.match(await cap('.strip.focus .editing span'), /T\+4/);

    await key('F3');
    const button = p.locator('#body .list .row').first().locator('button').first();
    await button.click();
    await key('w');
    await p.click('#hint');
    assert.equal(await toggle.getAttribute('aria-pressed'), 'false');
    assert.equal(await cap(play), 'none');
    await key('F2');
    assert.equal(await cap(play), '"W"');
    assert.equal(await hot(left + '[data-action=sync]'), 'Q');
    await p.evaluate(() => {
      window.sent = [];
      output = { name: 'test', send: data => sent.push(data) };
      routeExternal(true);
    });
    assert.equal(await hot(right + '.load'), 'Alt ↵');
    assert.deepEqual(await p.locator('.rail .midiTools button').evaluateAll(
      buttons => buttons.map(b => b.dataset.hot)), ['Alt1','Alt2','Alt3','Alt4','Alt5','Alt6']);
    await p.evaluate(() => { sent.length = 0; });
    await key('F2');
    await key('F2');
    assert.deepEqual(await p.evaluate(() => sent), []);
    await p.keyboard.down('w');
    assert.ok(await p.evaluate(() => sent.some(([s,n,v]) => s === 144 && n === 0 && v === 127)));
    await p.keyboard.up('w');
    await p.evaluate(() => routeExternal(false));
    assert.equal(await hot(right + '.load'), 'F9');

    for (const [width,height] of [[1024,768],[844,390],[390,844],[320,640]]) {
      await p.setViewportSize({ width,height });
      await p.waitForTimeout(180);
      if (!await toggle.isVisible()) await p.tap('#showTools');
      await toggle.tap();
      assert.equal(await toggle.getAttribute('aria-pressed'), 'false');
      await key('F2');
      assert.equal(await cap(play), '"W"');
      assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'overflow at '+width);
    }
    assert.deepEqual(errors, []);
    console.log('Shortcut overlay, remapping, layers, mixer, MIDI and touch layouts OK');
  } finally {
    await browser.close();
  }
}
test().catch(e => { console.error(e); process.exitCode = 1; });
