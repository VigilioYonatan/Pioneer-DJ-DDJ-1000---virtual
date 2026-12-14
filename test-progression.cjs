// Run against the lazy-loaded course. The test hook exists only in this isolated page.
const {chromium}=require('playwright-core');
const fs=require('node:fs'),assert=require('node:assert/strict'),{pathToFileURL}=require('node:url');
(async()=>{
 const browser=await chromium.launch();
 try{
  const page=await browser.newPage(),errors=[];
  page.on('pageerror',e=>errors.push(e.message));page.setDefaultTimeout(4500);
  const app=fs.readFileSync(__dirname+'/dj-academy.js','utf8');
  await page.route('**/dj-academy.js',route=>route.fulfill({contentType:'text/javascript',body:app.replace(' function checkpoint(){',`
   window.courseQA=()=>({rows,prerequisites,progress,run,step,idx,complete,canConfirm});
   function checkpoint(){`)}));
  await page.goto(pathToFileURL(__dirname+'/index.html').href);
  await page.evaluate(()=>localStorage.setItem('vigilio.dj.academy.v1',JSON.stringify({
   idx:9,done:['Crossfader'],practice:{9:{memo:'mi mezcla',star:true,right:2,trials:3,step:2},3:{step:1}}
  })));
  await page.click('#tutorial');await page.waitForSelector('#acTopic');
  assert.equal(await page.inputValue('#acTopic'),'13');
  assert.equal(await page.inputValue('#acMemo'),'mi mezcla');
  assert.equal(await page.textContent('#acCount'),'1 / 20 listas');
  assert.deepEqual(await page.evaluate(()=>{const {step,progress}=courseQA(),p=progress[9];return [step,p.star,p.right,p.previousStep]}),[0,true,2,2]);
  const issues=await page.evaluate(()=>{
   const {rows,prerequisites}=courseQA(),pos=new Map(rows.map((r,i)=>[r.id,i])),errors=[];
   if(pos.size!==100||prerequisites.length!==rows.length)errors.push('IDs');
   for(const [i,r] of rows.entries()){
    if(i&&!prerequisites[r.id]?.length)errors.push(r.title+' missing');
    for(const id of prerequisites[r.id])if(!(pos.get(id)<i))errors.push([r.title,id]);
   }
   return errors
  });
  assert.deepEqual(issues,[]);
  await page.click('#acBases summary');await page.click('#acLinks button');
  assert.equal(await page.inputValue('#acTopic'),'12');
  await page.click('#acReturn');assert.equal(await page.inputValue('#acTopic'),'13');
  const select=i=>page.selectOption('#acTopic',String(i));
  await select(9);assert.equal(await page.textContent('#acPart'),'Paso 2 de 4');
  for(const i of [0,1,2,3,4,5,6,7,8,9]){
   await select(i);
   assert.doesNotMatch(await page.textContent('#acIntro'),/THRU|TRIM|fader|preescucha|Quantize|SYNC|MCP/i);
   assert.equal(await page.isHidden('#acLab'),i<2);
   assert.equal(await page.isHidden('#acRhythm'),i<4);
   assert.ok(await page.locator('#acX').evaluate(el=>el.hidden));
  }
  await select(1);
  assert.equal(await page.textContent('#acPart'),'Paso 1 de 3');
  await page.evaluate(()=>demo(decks[1]));
  assert.equal(await page.textContent('#acPart'),'Paso 1 de 3');
  await page.evaluate(()=>demo(decks[0]));await page.evaluate(()=>demo(decks[1]));
  assert.equal(await page.textContent('#acPart'),'Paso 3 de 3');
  const taps=(from,to,variation=0)=>page.evaluate(([from,to,variation])=>{
   for(let i=from;i<to;i++){
    const ev=new MouseEvent('click');
    Object.defineProperty(ev,'timeStamp',{value:1000+60000*i/Number($('#acTempo').value)+(i%2)*variation});
    $('#acTap').dispatchEvent(ev)
   }
  },[from,to,variation]);
  await select(4);
  await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))));
  assert.equal(await page.locator('#academy').evaluate(box=>box.scrollTop),0);
  await taps(0,8,140);
  assert.equal(await page.textContent('#acPart'),'Paso 1 de 2');
  await taps(0,8);assert.equal(await page.textContent('#acPart'),'Paso 2 de 2');
  await select(7);await page.evaluate(()=>act(decks[0],'play'));
  assert.equal(Number(await page.inputValue('#acTempo')),174);
  await taps(0,16);assert.equal(await page.textContent('#acPart'),'Paso 2 de 4');
  await taps(16,32);assert.equal(await page.textContent('#acPart'),'Paso 3 de 4');
  await page.evaluate(()=>act(decks[0],'play'));
  assert.equal(await page.textContent('#acPart'),'Paso 4 de 4');
  await select(13);
  await page.evaluate(()=>{act(decks[0],'play');act(decks[1],'play');decks[1].assign='THRU';cross(-100)});
  assert.equal(await page.textContent('#acPart'),'Paso 1 de 4');
  await page.evaluate(()=>{decks[1].assign='B';cross(0);cross(-100)});
  assert.equal(await page.textContent('#acPart'),'Paso 2 de 4');
  await page.reload();await page.keyboard.press('Alt+u');await page.waitForSelector('#acTopic');
  assert.equal(await page.textContent('#acPart'),'Paso 2 de 4');
  await page.selectOption('#acLevel','1');
  assert.equal(await page.textContent('#acHeading'),'Loop automático');
  await page.evaluate(()=>{decks[0].beats=2;act(decks[0],'play')});
  await page.evaluate(()=>act(decks[0],'loop'));
  assert.equal(await page.textContent('#acPart'),'Paso 2 de 4');
  await page.evaluate(()=>act(decks[0],'loopOut'));
  assert.equal(await page.textContent('#acPart'),'Paso 3 de 4');
  await page.evaluate(()=>act(decks[0],'loop'));
  assert.equal(await page.textContent('#acPart'),'Paso 4 de 4');
  await page.evaluate(()=>act(decks[0],'play'));
  await page.selectOption('#acLevel','0');
  await select(14);await page.locator('#audio').evaluate(el=>el.click());
  await page.evaluate(()=>{panel.close();setParam(decks[1],'VOL',20)});
  assert.equal(await page.textContent('#acPart'),'Paso 2 de 7');
  await page.evaluate(()=>setParam(decks[1],'VOL',0));
  await page.evaluate(()=>act(decks[1],'pfl'));
  assert.equal(await page.textContent('#acPart'),'Paso 3 de 7');
  await page.selectOption('#acLevel','2');
  await select(37);
  assert.ok(await page.evaluate(()=>courseQA().run.at(-1).check().length>0));
  await page.evaluate(()=>{setParam(decks[1],'VOL',80);demo(decks[2]);cross(0);decks.slice(0,3).forEach(d=>act(d,'play'))});
  assert.equal(await page.evaluate(()=>courseQA().run.at(-1).check()),'');
  await page.evaluate(()=>act(decks[1],'play'));
  assert.ok(await page.evaluate(()=>courseQA().run.at(-1).check().length>0));
  assert.deepEqual(errors,[]);
  console.log('100 prerequisites, progress, review, loading, timing and routing OK')
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
