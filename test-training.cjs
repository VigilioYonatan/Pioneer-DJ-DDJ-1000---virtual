const {chromium}=require('playwright-core');
const assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
(async()=>{
 const browser=await chromium.launch();
 try{
  const page=await browser.newPage({viewport:{width:320,height:568},hasTouch:true});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  page.setDefaultTimeout(4500);
  await page.goto(pathToFileURL(__dirname+'/index.html').href);
  if(!await page.isVisible('#tutorial'))await page.tap('#showTools');
  await page.tap('#tutorial');
  await page.selectOption('#acTopic','13');
  await page.evaluate(()=>cross(-100));
  assert.equal(await page.textContent('#acPart'),'Paso 1 de 4');
  await page.evaluate(()=>{cross(0);act(decks[0],'play');act(decks[1],'play')});
  await page.evaluate(()=>cross(-100));
  await page.waitForFunction(()=>$('#acPart').textContent==='Paso 2 de 4');
  await page.reload();if(!await page.isVisible('#tutorial'))await page.tap('#showTools');
  await page.tap('#tutorial');
  assert.equal(await page.innerText('#acPart'),'Paso 2 de 4');
  await page.click('#acRestart');
  assert.equal(await page.innerText('#acPart'),'Paso 1 de 4');
  const total=await page.evaluate(()=>{
   let count=0;
   for(const level of $('#acLevel').options){
    $('#acLevel').value=level.value;$('#acLevel').onchange();
    for(const id of Array.from($('#acTopic').options,o=>o.value)){
     $('#acTopic').value=id;$('#acTopic').onchange();
     const opts=Array.from($('#acChoices').children);
     if(opts.length!==2||opts.some(x=>!x.textContent))throw Error('choices '+id);
     const good=opts.find(x=>$('#acGood').textContent.endsWith(x.textContent));
     opts.find(x=>x!==good).click();
     if(!$('#acReason').textContent.startsWith('Inténtalo'))throw Error('retry '+id);
     good.click();
     if(!$('#acReason').textContent.startsWith('✓'))throw Error('answer '+id);
     count++
    }
   }
   return count
  });
  assert.equal(total,100);
  await page.selectOption('#acLevel','9');
  assert.equal(await page.inputValue('#acTempo'),'87');
  await page.click('#acRhythm summary');
  await page.selectOption('#acTempo','120');
  await page.tap('#acTap');
  assert.match(await page.innerText('#acTap'),/1\/8/);
  for(const [interval,expected] of [[500,/120\.0 BPM.*estable/],[430,/adelantas/],[580,/tarde/]]){
   const result=await page.evaluate(ms=>{
    $('#acTapReset').click();
    for(let n=0;n<8;n++){
     const event=new MouseEvent('click');
     Object.defineProperty(event,'timeStamp',{value:1000+ms*n});
     $('#acTap').dispatchEvent(event)
    }
    return $('#acTiming').textContent
   },interval);
   assert.match(result,expected)
  }
  assert.ok(await page.locator('#academy').evaluate(el=>el.scrollWidth<=el.clientWidth+1));
  await page.selectOption('#acMode',{index:2});
  await page.click('#acFind');
  assert.equal(await page.locator('#acMode').evaluate(el=>el.selectedIndex),1);
  assert.deepEqual(errors,[]);
  console.log(total,'choices, progress, restart, tap timing and challenge OK')
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
