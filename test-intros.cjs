const {chromium}=require('playwright-core'),assert=require('node:assert/strict'),fs=require('node:fs');
(async()=>{
 const browser=await chromium.launch();
 try{
  const p=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,serviceWorkers:'block'});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.route('https://dj.test/**',route=>route.request().isNavigationRequest()?route.fulfill({contentType:'text/html',body:fs.readFileSync(__dirname+'/index.html','utf8')}):route.request().url().endsWith('/dj-academy.js')?route.fulfill({contentType:'text/javascript',body:fs.readFileSync(__dirname+'/dj-academy.js','utf8')}):route.abort());
  await p.goto('https://dj.test/');
  await p.keyboard.press('Alt+u');await p.waitForSelector('#acTopic');
  const result=await p.evaluate(()=>{
   const issues=[],meanings=new Set(),examples=new Set(),level=$('#acLevel'),topic=$('#acTopic'),mode=$('#acMode');
   mode.selectedIndex=0;
   for(const l of level.options){
    level.value=l.value;level.onchange();
    for(const i of Array.from(topic.options,o=>o.value)){
     topic.value=i;topic.onchange();
     const m=$('#acMeaning').textContent,panel=$('#acIntro');
     if(!$('#acGuide').open||!panel.clientWidth||panel.scrollWidth>panel.clientWidth+1||m.length<30||meanings.has(m)||$('#acAim').textContent===$('#acStep').textContent||$('#acTerms').children.length<4||!$('#acHow').children.length||!$('#acRemember').textContent||panel.innerText.includes('undefined'))issues.push([i,panel.clientWidth,panel.scrollWidth]);
     const example=$('#acExample').textContent;
     if(example.length<30||examples.has(example)||!topic.selectedOptions[0].textContent.endsWith($('#acHeading').textContent))issues.push([i,'example or heading']);
     let end=panel.getBoundingClientRect().top;
     for(const id of ['Heading','Meaning','Example','Aim','Start','Guide','Step']){
      const el=$('#ac'+id),r=el.getBoundingClientRect();
      if(!r.width||r.top<end-1)issues.push([i,id,'order']);
      end=r.bottom;
     }
     examples.add(example);meanings.add(m);
    }
   }
   $('#acStart').click();
   const box=$('#academy').getBoundingClientRect(),step=$('#acStep').getBoundingClientRect();
   if(mode.selectedIndex!==1||document.activeElement!==$('#acStep')||step.top<box.top||step.top>=box.bottom)issues.push(['jump',step.top,box.top,box.bottom]);
   mode.selectedIndex=2;mode.onchange();
   if(!$('#acIntro').hidden)issues.push('Challenge revealed');
   return [meanings.size,issues];
  });
  assert.deepEqual(result,[124,[]]);assert.deepEqual(errors,[]);console.log('DJ · 124 introductions, objectives, control tables and step sequences OK');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
