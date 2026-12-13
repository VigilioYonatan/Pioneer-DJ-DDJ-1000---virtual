const {chromium}=require('playwright-core'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch();
 try{
 const page=await browser.newPage({viewport:{width:1300,height:800}});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));page.setDefaultTimeout(3000);
 await page.goto(require('url').pathToFileURL(__dirname+'/index.html').href);
 await page.click('#tutorial');
 await page.selectOption('#acMode',{index:1});
 const result=await page.evaluate(()=>{
  let count=0,links=0;const missing=[];
  for(const l of $('#acLevel').options){
   $('#acLevel').value=l.value;$('#acLevel').onchange();
   const list=Array.from($('#acTopic').options,o=>o.value);
   for(const v of list){
    $('#acTopic').value=v;$('#acTopic').onchange();count++;
    if(!$('.acMark'))missing.push($('#acTopic').selectedOptions[0].text);
    if($('#acMedia a'))links++
   }
  }
  return {count,links,missing}
 });
 console.log(result);assert.deepEqual(result.missing,[]);
 await page.selectOption('#acLevel','0');
 await page.selectOption('#acTopic','2');
 await page.click('.left .play');await page.waitForSelector('#acCheck.met');
 await page.click('#acDone');await page.click('#acPrefs');
 await page.locator('#acAlpha').focus();await page.keyboard.press('ArrowLeft');
 assert.equal(await page.innerText('#acPct'),'89%');
 await page.click('#acPrefs');await page.click('#acMini');
 assert.ok(await page.isVisible('#acClose'));await page.click('#acMini');
 await page.selectOption('#acMode',{index:3});await page.hover('.left .cue');
 await page.waitForFunction(()=>/cue/i.test(document.querySelector('#acExplore b').textContent));
 if(process.env.ACADEMY_CAPTURE)await page.screenshot({path:process.env.ACADEMY_CAPTURE});
 await page.reload();await page.keyboard.press('Alt+u');
 assert.equal(await page.inputValue('#acTopic'),'2');assert.match(await page.innerText('#acDone'),/Repetir/);
 for(const [width,height] of [[320,568],[844,390],[1024,768],[390,844]]){
  await page.setViewportSize({width,height});await page.waitForTimeout(200);
  assert.ok(await page.evaluate(()=>{const b=$('#academy'),r=b.getBoundingClientRect();return r.x>=0&&r.y>=0&&r.right<=innerWidth+1&&r.bottom<=innerHeight+1&&b.scrollWidth<=b.clientWidth+1}))
 }
 await page.keyboard.press('Alt+PageDown');assert.equal(await page.inputValue('#acTopic'),'3');
 await page.keyboard.press('Alt+PageUp');assert.equal(await page.inputValue('#acTopic'),'2');
 await page.setViewportSize({width:1280,height:800});await page.waitForTimeout(250);
 const head=page.locator('.acHead strong'),b=await head.boundingBox();
 await page.mouse.move(b.x+10,b.y+12);await page.mouse.down();await page.mouse.move(200,180,{steps:6});await page.mouse.up();
 assert.ok(Math.abs((await head.boundingBox()).x-190)<4);
 await page.click('#acPrefs');await page.check('#acPass');await page.click('#acPrefs');
 assert.equal(await page.evaluate(()=>getComputedStyle($('#academy')).pointerEvents),'none');
 await page.click('#acClose');assert.ok(!await page.isVisible('#academy'));
 assert.deepEqual(errors,[]);console.log('Controls, progress, opacity, explore and viewports OK')
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})