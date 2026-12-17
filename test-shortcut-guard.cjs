// Chromium keyboard events with a real history entry and a simulated MIDI sink.
const assert = require('node:assert/strict');
const { chromium } = require('playwright-core');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

async function test(){
  const browser = await chromium.launch({executablePath:process.env.CHROME_PATH});
  try{
    const p=await browser.newPage(),errors=[];
    p.on('pageerror',e=>errors.push(e.message));
    p.setDefaultTimeout(4500);
    await p.goto(pathToFileURL(path.join(__dirname,'index.html')).href);
    const key=k=>p.keyboard.press(k);
    const blocked=(code,options={})=>p.evaluate(([code,options])=>{
      const event=new KeyboardEvent('keydown',{code,key:code,bubbles:true,cancelable:true,...options});
      return !document.activeElement.dispatchEvent(event)
    },[code,options]);
    await p.evaluate(()=>{
      history.pushState(null,'','#mix');
      window.seen=[];
      window.addEventListener('keydown',e=>seen.push([e.code,e.defaultPrevented]));
    });
    const initial=p.url();
    for(const arrow of ['ArrowUp','ArrowDown','ArrowLeft','ArrowRight']){
      await key('Alt+'+arrow);
      assert.deepEqual(await p.evaluate(()=>seen.at(-1)),[arrow,true]);
    }
    assert.equal(p.url(),initial);
    assert.equal(await p.inputValue('#cross'),'0');
    const pos=()=>p.evaluate(()=>position(decks[0]));
    const fwd=p.locator('.left [data-action=searchFwd]');
    await fwd.click();
    assert.equal(await pos(),.25);
    await key('Insert+z');
    assert.equal(await pos(),0);
    await p.keyboard.down('Insert');
    await p.keyboard.down('x');
    await p.waitForFunction(()=>decks[0].pos>=1);
    await p.keyboard.up('Insert');
    await p.keyboard.up('x');
    const paused=await pos();
    await p.waitForTimeout(350);
    assert.equal(await pos(),paused);
    assert.equal(await p.evaluate(()=>searches.size),0);
    await key('q');
    assert.equal(await p.evaluate(()=>!!decks[0].src),true);
    await fwd.click();
    assert.ok((await pos())>=paused+.24);
    await key('a');
    assert.equal(await p.evaluate(()=>!!decks[0].src),false);
    assert.equal(await pos(),0);
    for(const code of ['KeyR','KeyF','KeyP','KeyO','KeyS']){
      assert.equal(await blocked(code,{ctrlKey:true}),true);
    }
    assert.equal(await blocked('F5'),true);
    assert.equal(await blocked('KeyR',{metaKey:true}),true);
    assert.equal(await blocked('KeyC',{ctrlKey:true}),false);
    assert.equal(await blocked('Equal',{ctrlKey:true}),false);
    assert.equal(await blocked('ArrowLeft',{ctrlKey:true,altKey:true}),false);
    assert.equal(await blocked('ArrowLeft',{isComposing:true,altKey:true}),false);

    await key('F3');
    assert.equal(await p.isChecked('#protectKeys'),true);
    assert.equal(await blocked('KeyF',{ctrlKey:true}),false);
    await p.uncheck('#protectKeys');
    await key('Escape');
    await p.reload();
    assert.equal(await blocked('ArrowLeft',{altKey:true}),false);
    assert.equal(await blocked('F5'),false);
    await key('F3');
    assert.equal(await p.isChecked('#protectKeys'),false);
    await p.check('#protectKeys');
    await key('Escape');
    await key('F9');
    assert.equal(await blocked('KeyR',{ctrlKey:true}),false);
    await p.keyboard.type('test');
    assert.equal(await p.evaluate(()=>document.activeElement.value),'test');
    await key('Escape');

    await p.evaluate(()=>{
      window.sent=[];
      output={name:'test',send:b=>sent.push(b)};
      routeExternal(true);
    });
    await key('F2');
    const take=()=>p.evaluate(()=>sent.splice(0));
    await key('a');
    await key('q');
    assert.deepEqual(await take(),[[144,1,127],[144,1,0],[144,0,127],[144,0,0]]);
    for(const [k,channel,note] of [['z',144,33],['x',144,34],['n',145,33],['m',145,34]]){
      await key('Insert+'+k);
      assert.deepEqual(await take(),[[channel,note,127],[channel,note,0]]);
    }
    await fwd.hover();
    await p.mouse.down();
    await p.mouse.move(3,3);
    await p.mouse.up();
    assert.deepEqual(await take(),[[144,34,127],[144,34,0]]);
    await key('5');
    await p.keyboard.down('Insert');
    await p.keyboard.down('x');
    await p.evaluate(()=>switchDeck(0));
    await p.keyboard.up('x');
    await p.keyboard.up('Insert');
    assert.deepEqual(await take(),[[146,34,127],[146,34,0]]);
    assert.deepEqual(await p.evaluate(()=>[searches.size,notesDown.size]),[0,0]);
    const commands=['ArrowLeft','ArrowUp','ArrowDown','ArrowRight','a','Enter','1','2','3','4','5','6','s'];
    const inputs=()=>p.evaluate(()=>sent.filter(b=>b[2]===127));
    for(const k of commands)await key('Alt+'+k);
    const expected=await inputs();
    assert.equal(expected.length,commands.length);
    assert.deepEqual(expected.slice(0,6),[[146,113,127],[146,114,127],[146,115,127],[147,108,127],[147,109,127],[144,30,127]]);
    for(const code of ['Insert','Backquote']){
      await p.evaluate(()=>{sent.length=0});
      await p.keyboard.down(code);
      const label=p.locator('.left .midiTools button').first();
      assert.equal(await label.getAttribute('data-hot'),'DJ←');
      for(const k of commands)await key(k);
      await p.keyboard.up(code);
      assert.equal(await label.getAttribute('data-hot'),'Alt←');
      assert.deepEqual(await inputs(),expected);
    }
    await p.keyboard.down('Insert');
    await p.evaluate(()=>window.dispatchEvent(new Event('blur')));
    assert.equal(await p.evaluate(()=>djHeld),'');
    await p.keyboard.up('Insert');
    await key('Shift+ArrowRight');
    assert.equal(await p.inputValue('#cross'),'100');
    await key('Space');
    assert.equal(await p.inputValue('#cross'),'0');
    assert.equal(p.url(),initial);
    assert.deepEqual(errors,[]);
    console.log('History, protection settings, editing, Alt and DJ key MIDI equivalence, blur and mixer OK');
  }finally{await browser.close()}
}
test().catch(e=>{console.error(e);process.exitCode=1});
