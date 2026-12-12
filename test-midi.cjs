/* Run with Node and playwright-core available. No physical MIDI output is opened. */
const {chromium}=require('playwright-core');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {pathToFileURL}=require('node:url');

async function test(){
  const rows=fs.readFileSync(path.join(__dirname,'Vigilio-DJ.csv'),'utf8').trim().split(/\r?\n/).slice(1).map(r=>r.split(','));
  const codes=rows.flatMap(r=>r.slice(3,8)).filter(Boolean);
  const lights=rows.flatMap(r=>r.slice(8,13)).filter(Boolean);
  assert.equal(new Set(codes).size,471);
  assert.equal(new Set(lights).size,32);
  assert.ok(lights.every(k=>/^9[4-7]/.test(k)));
  const browser=await chromium.launch({executablePath:process.env.CHROME_PATH});
  try{
    const page=await browser.newPage();
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    await page.goto(pathToFileURL(path.join(__dirname,'index.html')).href);
    await page.evaluate(()=>{
      window.events=[];
      output={name:'test',send:bytes=>events.push(bytes)};
      routeExternal(true)
    });
    for(const key of ['q','p','Shift+a','Shift+w','5','q','5','6','p','6','Alt+1','Alt+2','Alt+3','Alt+4','Alt+ArrowUp','Alt+ArrowDown'])await page.keyboard.press(key);
    const left='.deck.left ';
    await page.click(left+'[data-mode="4"]');
    for(const key of ['pad0','page','pad0','echo'])await page.click(left+'[data-action='+key+']');
    const r=await page.locator(left+'.platter').boundingBox();
    for(const x of [.8,.95]){
      await page.mouse.move(r.x+x*r.width,r.y+r.height/2);
      await page.mouse.down();
      await page.mouse.move(r.x+x*r.width,r.y+r.height*.58);
      await page.mouse.up()
    }
    const sent=await page.evaluate(()=>events.filter(b=>b[2]).map(([s,k])=>(256*s+k).toString(16).toUpperCase()));
    assert.deepEqual(sent,['9000','9100','9002','9023','9200','9300','906C','906D','9172','9173','9272','9273','9044','9010','9044','9014','9022','9020']);
    assert.ok(sent.every(k=>codes.includes(k)));
    assert.deepEqual(await page.evaluate(()=>{
      feedback(148,0,127);
      const lit=()=>document.querySelector('.left .play').classList.contains('lit');
      const on=lit();feedback(132,0,0);
      return [on,lit(),notesDown.size]
    }),[true,false,0]);
    const wheel=page.locator(left+'.platter');
    const rotation=()=>wheel.locator('.disc').evaluate(el=>getComputedStyle(el).rotate);
    assert.notEqual(await wheel.locator('.disc').evaluate(el=>el.style.getPropertyValue('--hand')),'0deg');
    await page.evaluate(()=>feedback(148,0,127));
    await page.waitForTimeout(500);
    await page.evaluate(()=>feedback(148,0,0));
    await page.waitForTimeout(350);
    assert.equal(await wheel.locator('b').textContent(),'MIDI');
    await page.evaluate(()=>feedback(148,0,127));
    await page.waitForSelector('.left .spinning',{timeout:1800});
    const first=await rotation();
    await page.waitForTimeout(120);
    assert.notEqual(await rotation(),first);
    await page.evaluate(()=>feedback(148,0,0));
    await page.waitForTimeout(60);
    const paused=await rotation();
    await page.waitForTimeout(120);
    assert.equal(await rotation(),paused);
    // A key press lights the surface without pretending to have heard back.
    await page.keyboard.down('w');
    const sync=page.locator(left+'[data-action=sync]');
    assert.equal(await sync.evaluate(b=>b.classList.contains('down')&&!b.classList.contains('lit')),true);
    await page.keyboard.up('w');
    await page.waitForTimeout(125);
    assert.equal(await sync.evaluate(b=>b.classList.contains('down')),false);
    await page.evaluate(()=>feedback(148,3,127));
    assert.equal(await sync.evaluate(b=>b.classList.contains('lit')),true);
    await page.keyboard.down('Shift');
    await page.keyboard.down('1');
    assert.equal(await page.locator(left+'.pads button.down').getAttribute('data-action'),'pad4');
    await page.evaluate(()=>window.dispatchEvent(new Event('blur')));
    await page.keyboard.up('1');await page.keyboard.up('Shift');
    await page.waitForTimeout(150);
    assert.equal(await page.locator('.desk .down,body.shift').count(),0);
    assert.equal(await page.evaluate(()=>notesDown.size),0);
    await page.keyboard.press('5');await page.keyboard.press('5');
    assert.ok(await sync.evaluate(b=>b.classList.contains('lit')));
    await page.click(left+'[data-mode="0"]');
    const sentBefore=await page.evaluate(()=>events.length);
    await page.click('#lights');
    for(const mode of ['Club','Daylight','Minimal','Performance','Studio']){
      await page.getByRole('button',{name:mode,exact:true}).click();
      assert.equal(await page.locator('body').getAttribute('data-light'),mode==='Daylight'?'day':mode.toLowerCase())
    }
    await page.locator('.swatches input').first().evaluate(el=>{
      el.value='#2852ac';
      for(const type of ['input','change'])el.dispatchEvent(new Event(type))
    });
    assert.equal(await page.locator(left+'.pads button').first().getAttribute('data-tint'),'#2852ac');
    assert.equal(await page.evaluate(()=>JSON.parse(localStorage.vigilioLights).pads[0]),'#2852ac');
    await page.click('#resetPads');await page.click('#close');
    assert.equal(await page.evaluate(()=>events.length),sentBefore);
    for(const width of [1440,1024,970,800,700,390,360]){
      await page.setViewportSize({width,height:850});
      assert.ok(await page.evaluate(()=>[...document.querySelectorAll('.midiTools,.lower,.desk button')].every(x=>x.scrollWidth<=x.clientWidth+2)),String(width))
    }
    await page.setViewportSize({width:1280,height:800});
    await page.evaluate(()=>{routeExternal(false);output=null});
    await page.click(left+'.play');
    await page.waitForFunction(()=>decks[0].meterDb>-48,null,{timeout:2500});
    await page.click('#fxOn');
    assert.match(await page.textContent('#fxTime'),/ms$/);
    await page.click('#fxOn');
    assert.equal(await page.textContent('#fxTime'),'OFF');
    await page.click(left+'.play');
    assert.deepEqual(errors,[]);
    console.log('MIDI profile, controls, LEDs, layout and local mode OK')
  }finally{await browser.close()}
}
test().catch(error=>{console.error(error);process.exitCode=1})
