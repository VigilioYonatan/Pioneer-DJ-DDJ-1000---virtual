// Node + playwright-core. All network access stays on a random loopback port.
const {chromium}=require('playwright-core');
const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const assert=require('node:assert/strict');
const base='/Pioneer-DJ-DDJ-1000---virtual/';
const files=['index.html','dj-academy.js','sw.js','manifest.webmanifest',...['icon-any-192','icon-any-512','icon-maskable-512'].map(x=>'assets/brand/'+x+'.png')];
const app=http.createServer((req,res)=>{
 const p=req.url.slice(base.length)||'index.html';
 if(!req.url.startsWith(base)||!files.includes(p)){res.writeHead(404);res.end();return}
 res.setHeader('Content-Type',p.endsWith('.png')?'image/png':p.endsWith('.js')?'application/javascript':p.endsWith('manifest')?'application/manifest+json':'text/html; charset=utf-8');
 res.end(fs.readFileSync(path.join(__dirname,p)))
});
async function test(){
 await new Promise(resolve=>app.listen(0,'127.0.0.1',resolve));
 const origin='http://127.0.0.1:'+app.address().port+base;
 const browser=await chromium.launch({executablePath:process.env.CHROME_PATH});
 try{
  const c=await browser.newContext({hasTouch:true,viewport:{width:1366,height:768}});
  const page=await c.newPage(),errors=[];
  page.setDefaultTimeout(6500);
  page.on('pageerror',error=>errors.push(error.message));
  await page.goto(origin);
  await page.waitForFunction(()=>navigator.serviceWorker.controller);
  const cdp=await c.newCDPSession(page);
  const manifest=await cdp.send('Page.getAppManifest');
  assert.deepEqual(manifest.errors,[]);
  const m=JSON.parse(manifest.data);
  assert.equal(m.display,'standalone');assert.equal(new URL(m.start_url,manifest.url).href,origin);
  for(const ic of m.icons)assert.equal(await page.evaluate(async src=>{const im=new Image();im.src=src;await im.decode();return im.naturalWidth+'x'+im.naturalHeight},ic.src),ic.sizes);
  const audit=await cdp.send('Page.getInstallabilityErrors');
  assert.deepEqual(audit.installabilityErrors,[]);
  const stored=await page.evaluate(async()=>{const k=(await caches.keys()).find(s=>s.startsWith('vigilio-dj-shell-'));return (await(await caches.open(k)).keys()).map(r=>r.url).sort()});
  assert.deepEqual(stored,files.filter(p=>p!=='sw.js'&&p!=='dj-academy.js').map(p=>origin+p).sort());
  assert.equal(await page.locator('#academy').count(),0);
  await page.evaluate(()=>{document.querySelector('#tutorial').click();document.querySelector('#tutorial').click()});
  await page.waitForSelector('#acTopic');
  assert.equal(await page.evaluate(()=>performance.getEntriesByType('resource').filter(x=>x.name.endsWith('dj-academy.js')).length),1);
  await page.click('#acClose');
  await c.setOffline(true);
  assert.equal((await page.reload()).fromServiceWorker(),true);
  await page.keyboard.press('Alt+u');
  await page.selectOption('#acTopic','2');await page.click('#acLab summary');
  await page.click('#acListenA');
  await page.waitForFunction(()=>document.querySelectorAll('#acChart path').length===3);
  assert.equal(await page.evaluate(()=>decks.some(d=>!!d.src)),false);
  await page.click('#acSilence');
  await page.click('#acClose');
  await page.click('.left [data-action=play]');
  await page.waitForFunction(()=>decks[0].src&&position(decks[0])>.12);
  await page.waitForFunction(()=>{const buf=new Float32Array(meter.fftSize);meter.getFloatTimeDomainData(buf);return buf.some(x=>Math.abs(x)>.005)});
  const effects=await page.evaluate(async()=>{
    const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
    const buf=new Float32Array(meter.fftSize);
    for(let i=0;i<fxNames.length;i++){
      $('#effect').value=i;
      await startFX();
      if(!fx||!Number.isFinite(fx.sec))throw Error(fxNames[i]+' offline start');
      await wait(120);meter.getFloatTimeDomainData(buf);
      if(!buf.every(Number.isFinite)||!buf.some(x=>Math.abs(x)>.001))throw Error(fxNames[i]+' master output');
      stopFX()
    }
    for(const b of all('.colorKeys button')){
      b.click();setParam(decks[0],'FILTER',40);await wait(70);
      if(b.dataset.color==='Noise'&&!decks[0].noise)throw Error('Noise');
      if(b.dataset.color==='Pitch'&&!decks[0].shift)throw Error('Pitch');
      if(b.dataset.color==='Dub Echo'&&!(decks[0].wet.gain.value>0))throw Error('Echo');
      if(b.dataset.color==='Filter'&&!(decks[0].hp.frequency.value>10))throw Error('Filter');
      setParam(decks[0],'FILTER',0)
    }
    return [fxNames.length,all('.colorKeys button').length]
  });
  assert.deepEqual(effects,[14,4]);
  console.log('14 Beat FX starts with finite master audio and 4 Sound Color FX states offline OK');
  await page.click('.left [data-action=play]');
  assert.equal((await page.goto(origin+'index.html')).fromServiceWorker(),true);
  await c.setOffline(false);
  console.log('Installability, icons, cache scope, offline navigation and demo audio OK');
  // Exercise both help modes with a virtual MIDI sink.
  const verify=async remote=>{
   const stats=await page.evaluate(remote=>{
    output=remote?{name:'test',send(){}}:null;routeExternal(remote);
    const missing=[];let count=0;
    for(const el of document.querySelectorAll('header button,.deskJump button,.desk :is(button,select,input,.knob,.platter,canvas,output),#foldAid')){
     if(!el.getClientRects().length)continue;
     count++;current='start';explain(el);
     if(current==='start'||!lessons[current]?.[1]||!lessons[current]?.[2]||(!el.disabled&&el.matches('.knob,select,input[type=range]')&&!restoreInfo(el)))missing.push(el.id||el.outerHTML.slice(0,110))
    }
    return {count,missing}
   },remote);
   assert.deepEqual(stats.missing,[]);assert.ok(stats.count>=120);
   return stats.count
  };
  const dims=[[320,568],[360,800],[390,844],[412,915],[667,375],[768,1024],[820,1180],[960,600],[1024,768],[1180,820],[1280,720],[1366,768],[1536,864],[1920,1080]];
  for(const remote of [true,false]){
   const count=await verify(remote);
   for(const [width,height] of dims){
    await page.setViewportSize({width,height});
    // Wait for resize and the scheduled fit before measuring transformed bounds.
    await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve())))));
    const clipping=await page.evaluate(()=>{
      const issues=[];
      if(document.documentElement.scrollWidth>innerWidth+1)issues.push('page width');
      for(const el of document.querySelectorAll('.desk,header,.mixer,.deck,.strip,.lower,.deckbar,.rail,.padTabs,.rightRail,.desk .pads,.desk button,.desk .bank,.deskJump')){
       const r=el.getBoundingClientRect();
       if(r.width&&(r.left< -1||r.right>innerWidth+1||el.scrollWidth>el.clientWidth+3||el.scrollHeight>el.clientHeight+4))issues.push([el.id||el.className||el.innerText,el.scrollWidth-el.clientWidth,el.scrollHeight-el.clientHeight]);
      }
      return issues
    });
    assert.deepEqual(clipping,[],JSON.stringify({remote,width,clipping}))
   }
   console.log(remote?'MIDI':'Local',count,'targets with help;',dims.length,'layouts OK')
  }
  const exercise=await page.evaluate(()=>{
    const tested=[];
    for(const el of document.querySelectorAll('.desk :is(input[type=range],.knob,select)')){
      const r=restoreInfo(el);
      if(!r)throw Error('No restore action for '+el.outerHTML.slice(0,110));
      if(el.matches('.knob')){
        const d=decks.find(d=>d.strip===el.closest('.strip'));
        const k=mixKeys.find(key=>el.classList.contains(key));
        setParam(d,k,4);restoreControl(el);
        if(d.values[k]!==mixDefaults[k])throw Error(k)
      }else{
        const old=el.value;
        el.value=el.matches('select')?el.options[1].value:'7';
        el.dispatchEvent(new Event(el.matches('select')?'change':'input',{bubbles:true}));
        restoreControl(el);
        if(el.value!==old)throw Error([el.id,old,el.value].join('/'))
      }
      tested.push(r[0])
    }
    return tested.length
  });
  const knob=page.locator('#depth'),knobBox=await knob.boundingBox();
  await page.mouse.move(knobBox.x+10,knobBox.y+12);
  await page.mouse.down();await page.mouse.move(knobBox.x+10,knobBox.y-13);await page.mouse.up();
  assert.equal(await knob.inputValue(),'60');
  await knob.dblclick();assert.equal(await knob.inputValue(),'40');
  await page.click('.left .play');
  await page.waitForFunction(()=>!!decks[0].src);
  const wheel=await page.locator('.left .platter').boundingBox();
  const x=wheel.x+wheel.width*.965,y=wheel.y+wheel.height/2;
  await page.mouse.move(x,y);await page.mouse.down();await page.mouse.move(x,y+10);
  assert.ok(await page.evaluate(()=>decks[0].bend>0));
  await page.evaluate(()=>switchDeck(2));
  await page.mouse.up();
  assert.equal(await page.evaluate(()=>decks[0].bend),0);
  await page.evaluate(()=>switchDeck(0));
  await page.click('.left [data-action=loop]');
  await page.waitForSelector('.left .clock.looping');
  await page.click('.left [data-action=loop]');
  assert.equal(await page.locator('.left .clock.looping').count(),0);
  await page.click('.left .play');
  await page.setViewportSize({width:390,height:844});
  await page.waitForSelector('#smartZoom');
  await page.tap('.left .jogAdjust');assert.equal(await page.textContent('.left .jogAdjust'),'JOG');
  await page.tap('.left .jogAdjust');assert.equal(await page.textContent('.left .jogAdjust'),'JOG +');
  await page.tap('#aidRestore');assert.equal(await page.textContent('.left .jogAdjust'),'JOG');
  await page.tap('.deskJump [data-section=mixer]');
  await page.fill('#depth','69');await page.keyboard.press('Home');assert.equal(await page.inputValue('#depth'),'40');
  await page.tap('#showTools');await page.tap('#audio');
  assert.equal(await page.locator('.resetLevel').count(),8);
  for(const slider of await page.locator('#body input[type=range]').all()){
   const original=await slider.inputValue();
   await slider.fill('7');await slider.locator('+ button').click();
   assert.equal(await slider.inputValue(),original)
  }
  // Synthetic input only. No microphone permission is requested.
  const micReadings=await page.evaluate(async()=>{
    const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
    const stream=ctx.createMediaStreamDestination(),testSource=ctx.createOscillator(),atten=ctx.createGain();
    atten.gain.value=.15;testSource.frequency.value=50;testSource.connect(atten).connect(stream);testSource.start();
    const old=navigator.mediaDevices.getUserMedia;
    navigator.mediaDevices.getUserMedia=async()=>stream.stream;
    const activate=document.querySelector('#micRows button:not(.resetLevel)');
    const read=()=>{const a=new Float32Array(meter.fftSize);meter.getFloatTimeDomainData(a);return a.reduce((v,x)=>Math.max(v,Math.abs(x)),0)};
    try{
      await activate.onclick();await wait(350);
      const low=read(),slider=document.querySelector('.micEq input');
      slider.value='9';slider.dispatchEvent(new Event('input'));await wait(240);
      const raised=read();restoreControl(slider);await wait(180);const reset=read();
      await activate.onclick();
      return {low,raised,reset,stopped:!mics[0].stream}
    }finally{navigator.mediaDevices.getUserMedia=old;testSource.stop();testSource.disconnect();atten.disconnect()}
  });
  assert.ok(micReadings.low>.001&&micReadings.raised>micReadings.low*1.5&&Math.abs(micReadings.reset/micReadings.low-1)<.15&&micReadings.stopped,JSON.stringify(micReadings));
  console.log('Synthetic microphone test (50 Hz), low shelf boost, neutral reset and shutdown OK');
  await page.keyboard.press('Escape');
  for(const id of ['lights','manual','keys','library','audio']){
   await page.tap('#showTools');await page.tap('#'+id);
   await page.waitForSelector('#panel[open]');
   assert.equal(await page.evaluate(()=>panel.scrollWidth<=panel.clientWidth+1),true,id);
   await page.keyboard.press('Escape')
  }
  assert.deepEqual(errors,[]);
  console.log(exercise,'desk defaults, 8 audio defaults, touch, keyboard and dialogs OK')
 }finally{await browser.close()}
}
test().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>app.close());
