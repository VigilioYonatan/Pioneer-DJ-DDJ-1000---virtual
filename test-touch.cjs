// Exercise the actual viewport and pointer paths with an isolated mobile Chromium profile.
const {chromium}=require('playwright-core');
const {pathToFileURL}=require('node:url');
const {join}=require('node:path');
const assert=require('node:assert/strict');

async function test(){
 const browser=await chromium.launch({executablePath:process.env.CHROME_PATH});
 try{
  const context=await browser.newContext({viewport:{width:844,height:390},hasTouch:true,isMobile:true,deviceScaleFactor:2});
  const page=await context.newPage(),errors=[];
  const settle=()=>page.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(()=>done())))));
  const tap=async selector=>{await page.tap(selector);await settle()};
  const resize=async(width,height)=>{await page.setViewportSize({width,height});await settle()};
  const visible=async selector=>page.isVisible(selector);
  const center=async selector=>{
   const r=await page.locator(selector).first().boundingBox();
   return [r.x+r.width/2,r.y+r.height/2]
  };
  async function overview(){
   const issues=await page.evaluate(()=>{
    const port=document.querySelector('#deskPort'),p=port.getBoundingClientRect(),info=[];
    if(!document.body.classList.contains('fit')||!p.width||!p.height)info.push('viewport missing');
    if(document.documentElement.scrollWidth>innerWidth+1||document.documentElement.scrollHeight>innerHeight+1)info.push('page overflow');
    if(port.scrollWidth>port.clientWidth+1||port.scrollHeight>port.clientHeight+1)info.push('desk overflow');
    for(const el of document.querySelectorAll('.desk,.desk section,.desk button,.desk input,.desk select,.desk .knob,.desk .platter,.deskJump button')){
     const r=el.getBoundingClientRect();
     if(!r.width)continue;
     const bounds=el.closest('.desk')?p:{left:0,top:0,bottom:innerHeight,right:innerWidth};
     if(r.left<bounds.left-1||r.top<bounds.top-1||r.right>bounds.right+1||r.bottom>bounds.bottom+1)info.push(el.id||el.className||el.textContent)
    }
    return info
   });
   assert.deepEqual(issues,[],JSON.stringify([page.viewportSize(),issues]));
   assert.equal(await page.textContent('#zoomValue'),'100%');
   assert.ok(await visible('#zoomIn'))
  }
  page.on('pageerror',err=>errors.push(err.message));page.setDefaultTimeout(5000);
  await page.goto(pathToFileURL(join(__dirname,'index.html')).href);
  await settle();await overview();
  assert.equal(await visible('#aid'),false);
  await tap('#quickAid');assert.ok(await visible('#aid'));await overview();
  await tap('#closeAid');await page.reload();await settle();assert.equal(await visible('#aid'),false);
  await page.keyboard.press('Shift+F1');assert.ok(await visible('#aid'));
  await page.keyboard.press('Shift+F1');assert.equal(await visible('#aid'),false);
  await tap('#showTools');await tap('#manual');assert.ok(await visible('#panel'));await tap('#close');
  await tap('#zoomIn');assert.equal(await page.textContent('#zoomValue'),'125%');
  await tap('#zoomOut');await overview();
  await tap('[data-section=left]');
  assert.equal(await page.textContent('#zoomValue'),'200%');
  await tap('.left .play');
  await page.waitForFunction(()=>decks[0].src&&position(decks[0])>.05);
  await page.evaluate(()=>{window.testSource=decks[0].src});
  await tap('[data-section=mixer]');await tap('#zoomIn');await tap('#panDesk');
  const before=await page.evaluate(()=>[deskPort.scrollLeft,deskPort.scrollTop,JSON.stringify(decks.map(d=>d.values)),document.querySelector('#cross').value]);
  const cdp=await context.newCDPSession(page);
  const touch=(type,x,y)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x,y}]});
  await touch('touchStart',510,208);
  for(let i=1;i<=8;i++){await touch('touchMove',510-22*i,208);await page.waitForTimeout(20)}
  await touch('touchEnd');
  await page.waitForFunction(x=>deskPort.scrollLeft>x+50,before[0]);
  assert.deepEqual(await page.evaluate(()=>[JSON.stringify(decks.map(d=>d.values)),document.querySelector('#cross').value]),before.slice(2));
  await tap('#zoomValue');await overview();
  assert.equal(await page.getAttribute('#panDesk','aria-pressed'),'false');
  assert.ok(await page.evaluate(()=>decks[0].src===window.testSource));
  await tap('.left .play');
  // Clicking the waveform must address the same time at all render scales.
  for(const level of [100,125,200]){
   while(parseInt(await page.textContent('#zoomValue'))<level)await tap('#zoomIn');
   await page.evaluate(()=>{deskPort.scrollTop=0;deskPort.scrollLeft=0});
   const r=await page.locator('.left .screen>canvas').boundingBox();
   await page.touchscreen.tap(r.x+.62*r.width,r.y+r.height/2);
   const fraction=await page.evaluate(()=>position(decks[0])/decks[0].duration);
   assert.ok(Math.abs(fraction-.62)<.012,'seek '+level+'% = '+fraction)
  }
  await tap('#fitDesk');await overview();
  await tap('[data-section=right]');await tap('.right .play');
  assert.ok(await page.evaluate(()=>!!decks[1].src));
  await resize(390,844);await overview();
  await tap('#smartZoom');assert.equal(await visible('#zoomIn'),false);
  await tap('#smartZoom');await overview();
  await resize(844,390);await overview();
  assert.ok(await page.evaluate(()=>!!decks[1].src));
  await tap('.right .play');
  console.log('Help, persistence, tools, zoom, touch scroll, playback continuity, waveform position and rotation OK');
  const sizes=[[320,568],[360,800],[390,844],[412,915],[375,300],[480,320],[568,320],[667,375],[740,360],[844,390],[915,412],[600,800],[768,1024],[820,1180],[1024,1366],[800,600],[960,600],[1024,768],[1180,820],[1280,800],[1366,1024]];
  for(const remote of [false,true]){
   await page.evaluate(v=>{output=v?{name:'test',send(){}}:null;routeExternal(v)},remote);
   for(const dims of sizes){
    await resize(...dims);await overview();
    await tap('#quickAid');await overview();await tap('#quickAid')
   }
   console.log(remote?'MIDI':'Local',sizes.length,'full console layouts with and without help OK')
  }
  // Zoom, hand mode and help stay local even when the decks send MIDI.
  await resize(844,390);await tap('#quickAid');
  for(const label of ['125%','150%','175%','200%','250%','300%','350%','400%','500%']){
   await tap('#zoomIn');assert.equal(await page.textContent('#zoomValue'),label);
   assert.equal(await page.textContent('#aidTitle'),'Zoom de la mesa');
   assert.equal(await page.textContent('#aidReset'),'')
  }
  assert.ok(await page.isDisabled('#zoomIn'));
  await tap('#panDesk');assert.equal(await page.textContent('#aidReset'),'');
  await tap('#fitDesk');await overview();await tap('#quickAid');
  await resize(768,1024);await tap('[data-section=mixer]');await tap('#zoomIn');
  const [x,y]=await center('#cross');
  assert.ok(x>0&&x<768&&y>0&&y<1024,'crossfader in focus');
  await tap('#fitDesk');await overview();
  // Aiming must never send a note to the external application.
  await resize(844,390);
  await page.evaluate(()=>{window.sent=[];output.send=bytes=>window.sent.push([...bytes])});
  await tap('.left .play');
  assert.deepEqual(await page.evaluate(()=>window.sent),[]);
  assert.notEqual(await page.textContent('#zoomValue'),'100%');
  await tap('.left .play');await overview();
  assert.equal(await page.evaluate(()=>window.sent.filter(b=>b[0]===144&&b[1]===0&&b[2]>0).length),1);
  await page.evaluate(()=>{output=null;routeExternal(false)});
  for(const dims of [[844,390],[390,844],[768,1024]]){
   await resize(...dims);
   await tap('.left .play');assert.equal(await page.evaluate(()=>!!decks[0].src),false);
   await tap('.left .play');await overview();
   assert.ok(await page.evaluate(()=>!!decks[0].src));
   await tap('.left .play');await tap('.left .play');await overview()
  }
  await resize(844,390);
  for(const sel of ['#cross','.strip .knob']){
   const values=()=>page.evaluate(()=>[document.querySelector('#cross').value,JSON.stringify(decks.map(d=>d.values))]);
   const start=await values();
   await tap(sel);assert.deepEqual(await values(),start);
   const [cx,cy]=await center(sel);
   await touch('touchStart',cx,cy);
   for(let i=1;i<=5;i++)await touch('touchMove',cx+(sel==='#cross'?i*10:0),cy-(sel==='#cross'?0:i*8));
   await settle();assert.notEqual(await page.textContent('#zoomValue'),'100%');
   await touch('touchEnd');await settle();await overview();
   assert.notDeepEqual(await values(),start,sel+' drag did not apply')
  }
  await tap('#smartZoom');await page.reload();await settle();
  assert.equal(await page.getAttribute('#smartZoom','aria-pressed'),'false');
  await tap('.left .play');await overview();assert.ok(await page.evaluate(()=>!!decks[0].src));
  console.log('Smart zoom, MIDI isolation, two-tap playback, drag release and direct mode OK');
  assert.deepEqual(errors,[])
 }finally{await browser.close()}
}
test().catch(e=>{console.error(e);process.exitCode=1});
