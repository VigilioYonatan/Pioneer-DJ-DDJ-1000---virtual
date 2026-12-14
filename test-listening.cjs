// All samples are generated locally. No MIDI devices, accounts, media or network required.
const {chromium}=require('playwright-core');
const assert=require('node:assert/strict'),fs=require('node:fs');
const {pathToFileURL}=require('node:url');
(async()=>{
 const browser=await chromium.launch();
 try{
  const page=await browser.newPage({viewport:{width:1250,height:850}});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  page.setDefaultTimeout(7500);
  const path=pathToFileURL(__dirname+'/index.html').href;
  const app=fs.readFileSync(__dirname+'/dj-academy.js','utf8');
  await page.route('**/dj-academy.js',route=>route.fulfill({contentType:'text/javascript',body:app.replace(' function checkpoint(){',`
   window.qaLesson=()=>({rows,card,setupLab,listeningStyle,renderListening,round,clips,playingClip,source,worker,token,progress});
   function checkpoint(){`)}));
  await page.goto(path);
  await page.click('#tutorial');await page.waitForSelector('#acTopic');
  const before=()=>page.evaluate(()=>JSON.stringify([$('#cross').value,selected,external,decks.map(d=>[d.values,!!d.src,d.bpm,d.pos])]));
  const mix=await before();
  const results=await page.evaluate(()=>{
   const {rows,card,listeningStyle,renderListening}=qaLesson(),problems=[];
   for(const [idx,r] of rows.entries()){
    $('#acLevel').value=r.level;$('#acLevel').onchange();
    $('#acTopic').value=idx;$('#acTopic').onchange();
    const [kind,a,b,desc]=card();
    if(!kind||!a||!b||a===b||desc.length<45||!$('#acMemory').textContent||!$('#acNextTry').textContent)problems.push([idx,'text']);
    const rate=44100,bpm=+$('#acMixPlay').dataset.bpm;
    const [A,B]=renderListening({kind,bpm,rate,style:listeningStyle(r)},crossGain);
    // Compare windows inside beats, away from attack/release ramps.
    const differs=(from,to)=>A.subarray(Math.ceil(from*rate*60/bpm),Math.floor(to*rate*60/bpm))
     .some((v,j)=>v!==B[j+Math.ceil(from*rate*60/bpm)]);
    if(kind==='rescue'&&(differs(0,4)||!differs(4,8)))problems.push([r.title,'late layer should leave on beat five']);
    if(kind==='gap'||kind==='halfGap'){
     const start=kind==='gap'?3:3.5;
     if(differs(0,start-.02)||!differs(start,4)||differs(4.02,8)||
      B.subarray(Math.ceil(start*rate*60/bpm),Math.floor(4*rate*60/bpm)).some(v=>Math.abs(v)>1e-6))
      problems.push([r.title,'unexpected silence timing'])
    }
    let a2=0,b2=0,max=0,d=0;
    for(let i=0;i<A.length;i++){
     max=Math.max(max,Math.abs(A[i]),Math.abs(B[i]));a2+=A[i]**2;b2+=B[i]**2;d+=(A[i]-B[i])**2
    }
    if(!(max<=.321&&Math.min(a2,b2)/A.length>1e-6&&d/Math.max(a2,b2)>.001&&Math.abs(A.length/rate-(kind==='phrase32'?1920:480)/bpm)<.001))problems.push([r.title,max,a2,b2,d]);
   }
   return [rows.length,problems]
  });
  assert.deepEqual(results,[124,[]]);
  await page.selectOption('#acLevel','6');
  await page.click('#acLab summary');
  const click=k=>page.locator('#ac'+k).click();
  const idle=()=>page.waitForFunction(()=>!qaLesson().playingClip);
  await page.evaluate(()=>{$('#acListenA').click();$('#acSilence').click()});
  assert.equal(await page.evaluate(()=>!!(qaLesson().worker||qaLesson().source)),false);
  assert.ok(await page.isDisabled('#acX'));
  await click('ListenA');await idle();
  assert.equal(await page.evaluate(()=>qaLesson().round.heard.size),1);
  await click('ListenB');await idle();
  assert.ok(await page.isEnabled('#acX'));
  await click('X');await page.waitForFunction(()=>!!qaLesson().source);
  assert.equal(await page.locator('#acChart path').count(),1);
  assert.ok(await page.isHidden('#acGuesses'));
  await idle();
  const wrong=await page.evaluate(()=>qaLesson().round.x?'GuessA':'GuessB');
  await click(wrong);
  assert.match(await page.innerText('#acScore'),/0\/1/);
  await page.evaluate(()=>$('#acGuessA').click());
  assert.equal(await page.innerText('#acScore'),'0/1');
  await click('Again');assert.ok(await page.isDisabled('#acX'));
  await click('MixPlay');await page.waitForFunction(()=>!!qaLesson().source);
  await page.locator('#acBlend').focus();await page.keyboard.press('Home');
  assert.equal(await page.innerText('#acRatio'),'0% B');
  await click('Mini');assert.equal(await page.evaluate(()=>qaLesson().clips),null);await click('Mini');
  await page.click('#acRecap summary');await page.fill('#acMemo','Frase y control del bajo');
  await click('Star');assert.equal(await before(),mix);
  await page.reload();await page.keyboard.press('Alt+u');
  assert.equal(await page.inputValue('#acMemo'),'Frase y control del bajo');
  await page.selectOption('#acLevel','0');
  await page.click('#acRecap summary');await click('Review');
  assert.equal(await page.inputValue('#acLevel'),'6');
  await click('ListenB');await page.waitForFunction(()=>!!qaLesson().source);await click('Next');
  assert.ok(await page.evaluate(()=>!qaLesson().source&&!qaLesson().clips&&!qaLesson().worker));
  for(const [width,height] of [[320,568],[844,390],[768,1024],[1366,768]]){
   await page.setViewportSize({width,height});
   for(const id of ['Lab','Recap']){
    await page.click('#ac'+id+' summary');
    assert.ok(await page.locator('#academy').evaluate(el=>el.scrollWidth<=el.clientWidth+1&&el.getBoundingClientRect().right<=innerWidth+1));
   }
  }
  assert.deepEqual(errors,[]);
  console.log('124 pairs, ABX, cancellation, notes, recall, mixer isolation and mobile layout OK')
 }finally{await browser.close()}
})().catch(error=>{console.error(error);process.exitCode=1});
