const {chromium}=require('playwright-core'),assert=require('node:assert/strict'),fs=require('node:fs');
(async()=>{
 const browser=await chromium.launch();
 try{
 for(const mobile of [false,true]){
 const page=await browser.newPage({viewport:mobile?{width:390,height:844}:{width:1320,height:820},hasTouch:mobile,serviceWorkers:'block'});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));page.setDefaultTimeout(4000);
 await page.route('https://dj.test/**',route=>route.request().isNavigationRequest()?route.fulfill({contentType:'text/html',body:fs.readFileSync(__dirname+'/index.html','utf8')}):route.request().url().endsWith('/dj-academy.js')?route.fulfill({contentType:'text/javascript',body:fs.readFileSync(__dirname+'/dj-academy.js','utf8').replace(' function watch(){',`
   window.auditSteps=()=>run.map((move,i)=>{
    const old=step; step=i;
    const ok=move.text&&!move.text.includes('undefined')&&(!move.accept||target()&&!locationText().includes('undefined'));
    step=old;return ok?'':move.selector+' '+move.text
   });
   function watch(){`)}):route.abort());
 let embeds=0;
 await page.route('https://www.youtube-nocookie.com/**',route=>{embeds++;route.fulfill({contentType:'text/html',body:'player fixture'})});
 await page.goto('https://dj.test/');
 await page.keyboard.press('Alt+u');await page.waitForSelector('#acTopic');
 const bad=await page.evaluate(()=>{
  const bad=[],counts={ES:0,EN:0};$('#acMode').selectedIndex=1;
  for(const l of $('#acLevel').options){
   $('#acLevel').value=l.value;$('#acLevel').onchange();
   for(const i of Array.from($('#acTopic').options,o=>o.value)){
    $('#acTopic').value=i;$('#acTopic').onchange();
    if(!$('#acVideo').hidden){
     const lang=$('#acVideo summary').textContent.split(' · ')[1];
     if(!(lang in counts)||!$('#acMedia a').href.includes('youtube.com/watch?v='))bad.push(i+' language');
     else counts[lang]++
    }else if($('#acTopic').selectedOptions[0].text.indexOf('MCP')<0)bad.push(i+' video');
    for(const problem of window.auditSteps())if(problem)bad.push(i+' '+problem);
    for(const id of ['Good','Bad','Where','Drill','Step'])if(!$('#ac'+id).textContent||$('#ac'+id).textContent.includes('undefined'))bad.push(i+' '+id)
   }
  }
  return {bad,counts}
 });
 console.log(bad.counts);assert.deepEqual(bad.bad,[]);
 await page.selectOption('#acLevel','0');await page.selectOption('#acTopic','3');
 await page.selectOption('#acMode',{index:0});await page.click('#acFind');
 assert.ok(await page.isVisible('.left .cue.acMark'));
 await page.selectOption('#acMode',{index:1});
 assert.equal(await page.isVisible('#acForward'),false);
 if(!mobile){
  await page.click('.right .play');await page.click('.right .play');
  assert.equal(await page.innerText('#acPart'),'Paso 1 de 4');
  for(const el of ['.screen canvas','.cue','.play','.cue']){
   assert.ok(await page.isVisible('.left '+el+'.acMark'),el);
   await page.click('.left '+el)
  }
  assert.equal(await page.innerText('#acPart'),'✓ 4/4');
  await page.click('#acDone')
 }
 await page.click('#acFind');
 await page.waitForSelector('#acArrow',{state:'visible'});
 assert.ok(await page.isVisible('.left .screen canvas.acMark'));
 if(await page.isVisible('#academy.mini'))await page.click('#acMini');
 await page.click('#acPractice summary');
 if(process.env.ACADEMY_CAPTURE)await page.locator('#academy').screenshot({path:'ac-'+mobile+'.png'});
 assert.equal(embeds,0);
 await page.click('#acVideo summary');
 await page.waitForSelector('#acPlayer iframe');
 const src=new URL(await page.getAttribute('#acPlayer iframe','src'));
 assert.equal(src.searchParams.get('hl'),'es');assert.equal(src.pathname,'/embed/lQthNwapL3w');
 assert.equal(src.searchParams.get('start'),'170');assert.equal(src.searchParams.get('end'),'230');
 assert.equal(await page.isVisible('#acGood'),false);
 await page.click('#acMini');await page.waitForSelector('iframe',{state:'detached'});await page.click('#acMini');
 await page.click('#acChallenge summary');await page.click('#acRep');assert.match(await page.innerText('#acRep'),/1\/3/);
 const grip=page.locator('#acGrip');await grip.scrollIntoViewIfNeeded();
 const b=await grip.boundingBox(),start=await page.locator('#academy').boundingBox(),flip=await page.evaluate(()=>$('#academy').classList.contains('flip'));
 const x=Math.round(b.x+16),y=Math.round(b.y+14),to=x+(flip?40:-40);
 if(mobile){
  const c=await page.context().newCDPSession(page);
  for(const type of ['touchStart','touchMove','touchEnd'])await c.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x:type==='touchStart'?x:to,y:type==='touchStart'?y:y-60}]})
 }else{
  await page.mouse.move(x,y);await page.mouse.down();await page.mouse.move(to,y-60,{steps:6});await page.mouse.up()
 }
 await page.waitForTimeout(180);
 const end=await page.locator('#academy').boundingBox();
 assert.ok(end.width<start.width-20&&end.height<start.height-20,JSON.stringify({start,end}));
 await page.reload();await page.keyboard.press('Alt+u');
 assert.equal((await page.locator('#academy').boundingBox()).width,end.width);
 assert.deepEqual(errors,[]);console.log(mobile?'touch':'desktop','OK',embeds);
 await page.close()
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})