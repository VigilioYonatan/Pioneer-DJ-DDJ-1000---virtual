// Chromium, local demo audio and a MIDI recorder in memory. No device required.
const assert=require('node:assert/strict');
const {chromium}=require('playwright-core');
const {pathToFileURL}=require('node:url');
const path=require('node:path');

async function test(){
  const browser=await chromium.launch({executablePath:process.env.CHROME_PATH});
  try{
    const p=await browser.newPage({viewport:{width:1350,height:840},hasTouch:true});
    const errors=[];
    p.on('pageerror',e=>errors.push(e.message));
    p.setDefaultTimeout(3500);
    const key=k=>p.keyboard.press(k), click=s=>p.click(s), read=fn=>p.evaluate(fn);
    const open=async scope=>{
      await click('#deskReset');
      await click('[data-scope="'+scope+'"]')
    };
    const apply=()=>click('#applyReset');
    const badge=()=>p.innerText('#deskReset b');
    await p.goto(pathToFileURL(path.join(__dirname,'index.html')).href);
    await p.waitForFunction(()=>$('#deskReset').title.includes('0 cambios'));
    assert.equal(await badge(),'');
    await key('Minus');
    await p.waitForFunction(()=>$('#master').dataset.delta==='changed');
    assert.equal(await badge(),'1');
    await key('Equal');
    await p.waitForFunction(()=>!$('#master').hasAttribute('data-delta'));
    assert.equal(await badge(),'');
    await read(()=>{
      setParam(decks[0],'HI',8);setParam(decks[3],'LOW',-20);
      cross(45);act(decks[0],'slip')
    });
    await p.waitForFunction(()=>$('#deskReset b').textContent==='4');
    assert.equal(await p.getAttribute('.strip.focus .HI','data-delta'),'changed');
    await p.focus('.left .play');
    await key('Shift+Enter');
    assert.equal(await read(()=>!!decks[0].src),false);
    assert.deepEqual(await read(()=>[decks[0].values.HI,decks[3].values.LOW,+$('#cross').value,decks[0].slip]),[0,-20,45,true]);
    await key('Insert+Home');
    assert.deepEqual(await read(()=>[decks[3].values.LOW,+$('#cross').value,decks[0].slip]),[0,0,true]);
    await read(()=>{
      const d=decks[0];d.memory=1;d.cue=.25;d.hot[2]=.91;d.samples[0]={name:'test'};
      speed(d,.92);d.semitones=4;act(d,'loop');act(d,'echo');act(d,'pfl');
      setParam(d,'VOL',10);setParam(decks[1],'TRIM',-5);act(decks[1],'quant')
    });
    await open('deck');await apply();
    assert.deepEqual(await read(()=>{
      const d=decks[0];return [d.memory,d.cue,d.hot[2],d.samples[0].name,d.rate,d.semitones,d.loop,d.echo,d.pflOn,d.values.VOL,decks[1].values.TRIM,decks[1].quant]
    }),[1,.25,.91,'test',1,0,null,false,false,80,-5,true]);
    await open('undo');await apply();
    assert.deepEqual(await read(()=>[decks[0].rate,decks[0].semitones,!!decks[0].loop,decks[0].echo,decks[0].values.VOL]),[.92,4,true,true,10]);
    await key('Insert+Shift+Enter');await apply();
    await p.waitForFunction(()=>!$('#deskReset b').textContent);
    await read(()=>{
      setParam(decks[2],'LOW',-6);cross(-29);setJogFeel(decks[3],2);
      $('#master').value=32;$('#master').dispatchEvent(new Event('input',{bubbles:true}));
      $('#effect').value='2';$('#curve').value='Blend';$('#curve').onchange()
    });
    await open('all');await click('#saveStart');
    assert.equal(await p.inputValue('#resetSource'),'user');
    await p.reload();await open('all');await p.selectOption('#resetSource','user');await apply();
    assert.deepEqual(await read(()=>[decks[2].values.LOW,+$('#cross').value,decks[3].feel,+$('#master').value,+$('#effect').value,$('#curve').value]),[-6,-29,2,32,2,'Blend']);
    await p.waitForTimeout(260);
    assert.ok(await read(()=>Math.abs(decks[1].fade.gain.value-crossGain(decks[1],-29,'Blend'))<.01));
    console.log('Scopes, hidden layers, marker counts, undo, saved profile and crossfader DSP OK');
    await read(async()=>{
      const d=decks[0];setParam(d,'VOL',9);act(d,'play');act(d,'loop');act(d,'echo');speed(d,.94);setParam(d,'FILTER',40);await startFX()
    });
    await key('Insert+Shift+Enter');
    assert.ok(await p.isVisible('#resetSafety'));
    assert.ok(await read(()=>!!fx&&!!decks[0].src));
    await click('#cancelReset');
    await open('fx');await apply();
    assert.deepEqual(await read(()=>[!!fx,decks[0].echo,decks[0].values.FILTER,decks[0].rate,!!decks[0].loop]),[false,false,0,.94,true]);
    await open('all');await apply();
    assert.deepEqual(await read(()=>[!!decks[0].src,!!decks[0].src.loop,!!decks[0].loop,decks[0].values.VOL,+$('#master').value,+$('#cross').value,decks[0].rate]),[true,true,false,9,32,-29,1]);
    await p.waitForTimeout(230);
    assert.ok(await read(()=>{const a=new Float32Array(meter.fftSize);meter.getFloatTimeDomainData(a);return a.every(Number.isFinite)&&a.some(v=>Math.abs(v)>.0001)}));
    await read(()=>halt(decks[0]));await open('all');await apply();
    assert.equal(await badge(),'');
    console.log('Confirmation, FX isolation, transport continuity, active gain protection and safe audio OK');
    // A later manual tempo edit must survive undo, even if Sync was on before the reset.
    await read(()=>{speed(decks[0],1.1);syncTo(decks[1],decks[0]);setParam(decks[1],'HI',7)});
    await open('all');await apply();
    await open('undo');await apply();
    assert.deepEqual(await read(()=>[decks[0].rate,decks[1].rate,decks[1].leader===decks[0]]),[1.1,1.1,true]);
    await open('all');await apply();
    await read(()=>{speed(decks[1],.92);setParam(decks[1],'HI',4)});
    await open('undo');await apply();
    assert.deepEqual(await read(()=>[decks[0].rate,decks[1].rate,!!decks[1].leader,decks[1].values.HI]),[1.1,.92,false,4]);
    await open('all');await apply();
    // A new sync link must not be changed by restoring an older snapshot.
    await read(()=>{syncTo(decks[1],decks[0])});
    await open('undo');await apply();
    assert.deepEqual(await read(()=>[decks[0].rate,decks[1].rate,decks[1].leader===decks[0]]),[1,1,true]);
    await read(()=>{setParam(decks[0],'MID',9);setParam(decks[1],'VOL',96)});
    await open('all');await apply();
    await read(()=>play(decks[0]));
    await open('undo');await apply();
    assert.deepEqual(await read(()=>[decks[0].values.MID,decks[1].values.VOL]),[9,80]);
    await read(()=>{halt(decks[0]);setParam(decks[0],'MID',3)});
    await open('undo');await apply();
    assert.deepEqual(await read(()=>[decks[0].values.MID,decks[1].values.VOL]),[3,96]);
    await open('all');await apply();
    await read(()=>{switchDeck(2);demo(decks[2])});
    await open('all');
    assert.equal(await p.isDisabled('[data-scope="undo"]'),true);
    await click('#cancelReset');
    await read(()=>switchDeck(0));
    console.log('Master keys, Sync undo, later edits, deferred levels and track replacement OK');
    await read(()=>{
      window.events=[];output={name:'mock',send(bytes){events.push(bytes)},async close(){}};routeExternal(true);
      feedback(148,11,127);feedback(148,10,0);setParam(decks[0],'HI',-8);
      events.length=0
    });
    await key('Insert+Enter');
    assert.deepEqual(await read(()=>events.splice(0)),[[144,30,127],[144,30,0]]);
    await key('Insert+Shift+Enter');
    assert.deepEqual(await read(()=>events),[]);
    await apply();
    const events=await read(()=>window.events.splice(0));
    const on=events.filter(([s,,v])=>s<176&&v);
    assert.equal(on.length,9);
    assert.ok(on.every(([s,id])=>[9,15].includes(id)||s===144&&id===11));
    assert.ok(events.filter(([s])=>s>=176).every(([,id,v])=>id>=11&&id<=14&&v===64));
    assert.equal(await p.getAttribute('.strip.focus .HI','data-delta'),'sent');
    assert.equal(await p.getAttribute('.left [data-action=slip]','data-delta'),'sent');
    await open('all');await click('#resetLevels');await apply();
    assert.ok(await read(()=>events.some(([s,id,v])=>s===176&&id===21&&v===95)&&events.some(([s,id,v])=>s===179&&id===15&&v===102)));
    assert.ok(await read(()=>!events.some(([s,id])=>s===144&&id===11)));
    await read(()=>feedback(148,11,0));
    await p.waitForFunction(()=>!$('.left [data-action=slip]').hasAttribute('data-delta'));
    await open('all');await click('#resetLevels');
    assert.deepEqual(await read(()=>{
      feedback(148,0,127);
      return [$('#resetLevels').checked,$('#resetLevels').disabled,decks[0].spinning]
    }),[false,true,false]);
    await read(()=>feedback(148,0,0));
    await click('#cancelReset');
    await read(()=>{
      events.length=0;
      feedback(148,0,127);
      const now=performance.now.bind(performance);
      performance.now=()=>now()-11000;
      feedback(148,3,127);
      performance.now=now
    });
    await p.waitForFunction(()=>decks[0].spinning);
    await open('all');
    assert.equal(await p.isDisabled('#resetLevels'),true);
    await apply();
    assert.ok(await read(()=>events.every(([s,id])=>s>=176?id>=11&&id<=14:[9,15].includes(id))));
    await read(()=>feedback(148,0,0));
    await open('all');await read(()=>disconnectMidi('test'));await p.waitForFunction(()=>$('#applyReset').disabled);
    await click('#cancelReset');
    await read(()=>{output={name:'fault',send(){throw Error('test')},async close(){}};routeExternal(true)});
    await open('all');await apply();
    assert.match(await p.innerText('#status'),/interrumpido/);
    assert.equal(await read(()=>output),null);
    console.log('MIDI safety, unconfirmed toggles, feedback, LOAD, port changes and send failure OK');
    for(const [width,height] of [[320,640],[390,844],[844,390],[1024,768]]){
      await p.setViewportSize({width,height});
      await p.waitForTimeout(130);
      if(!await p.isVisible('#deskReset'))await p.tap('#showTools');
      await p.tap('#deskReset');
      assert.ok(await read(()=>panel.open&&panel.scrollWidth<=panel.clientWidth+1&&document.documentElement.scrollWidth<=innerWidth+1));
      await p.tap('#cancelReset')
    }
    assert.deepEqual(errors,[]);
    console.log('Reset touch panel on mobile and tablet OK')
  }finally{await browser.close()}
}
test().catch(err=>{console.error(err);process.exitCode=1});
