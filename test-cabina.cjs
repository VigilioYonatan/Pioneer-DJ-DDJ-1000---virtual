// Exercises use the actual local playback graph. The inspection hook is test-only.
const {chromium}=require('playwright-core');
const fs=require('node:fs'),assert=require('node:assert/strict'),{pathToFileURL}=require('node:url');
(async()=>{
 const browser=await chromium.launch();
 try{
  const page=await browser.newPage({viewport:{width:1350,height:850}}),errors=[];
  page.on('pageerror',e=>errors.push(e.message));page.setDefaultTimeout(7500);
  const app=fs.readFileSync(__dirname+'/dj-academy.js','utf8');
  await page.route('**/dj-academy.js',route=>route.fulfill({contentType:'text/javascript',body:app.replace(' function checkpoint(){',`
   window.cab=()=>({rows,run,step,idx,complete,round,playingClip,held,record:recordFor()});
   function checkpoint(){`)}));
  await page.goto(pathToFileURL(__dirname+'/index.html').href);
  const open=async()=>{await page.keyboard.press('Alt+u');await page.waitForSelector('#acTopic')};
  await open();
  const select=async(level,n)=>{
   if(await page.inputValue('#acLevel')!==String(level))await page.selectOption('#acLevel',String(level));
   await page.selectOption('#acTopic',String(n))
  };
  const step=async n=>assert.equal(await page.evaluate(()=>cab().step),n,await page.textContent('#acStep'));
  const click=id=>page.locator('#ac'+id).click();
  const taps=bpm=>page.evaluate(bpm=>{
   for(let i=0;i<8;i++){
    const event=new MouseEvent('click');
    Object.defineProperty(event,'timeStamp',{value:1000+i*60000/bpm});
    $('#acTap').dispatchEvent(event)
   }
  },bpm);
  for(let i=100;i<124;i++){
   await select(i<110?10:i<120?11:12,i);
   assert.ok(await page.locator('#acVisual span').count()>=2);
   assert.equal(await page.isVisible('#acExam'),i>=120);
   assert.equal(await page.locator('#academy').evaluate(el=>el.scrollWidth<=el.clientWidth+1),true)
  }
  await select(10,109);
  await page.fill('#acMemo','Inicio\ninicio\nFinal');
  assert.ok(await page.isDisabled('#acNoteConfirm'));
  await page.fill('#acMemo','0:05\nSe pisan los bajos\nRetirar LOW de A');
  await click('NoteConfirm');await step(1);
  await select(11,116);
  await taps(87);await step(0);
  for(const bpm of [174,87,174]){
   assert.equal(await page.inputValue('#acTempo'),String(bpm));
   assert.ok(await page.isDisabled('#acTempo'));await taps(bpm)
  }
  assert.ok(await page.evaluate(()=>cab().complete));
  assert.ok(await page.isEnabled('#acTempo'));
  await page.evaluate(()=>demo(decks[0]));await page.evaluate(()=>demo(decks[1]));
  const actL=key=>page.evaluate(k=>act(decks[0],k),key);
  await select(1,24);
  assert.equal(await page.textContent('#acHeading'),'Loop manual');
  await actL('play');await actL('loopIn');await step(2);
  const out=n=>page.evaluate(n=>{const a=decks[0];seek(a,a.inPoint+n*60/a.bpm);act(a,'loopOut')},n);
  await out(2);await step(2);
  await actL('loopOut');await step(2); // doubling an existing loop isn't a manual OUT
  await actL('loop');await actL('loopIn');await out(4);await step(3);
  await actL('loop');await actL('play');
  await select(12,120);
  for(const index of [0,2]){
   await page.selectOption('#acMode',{index});
   assert.ok(await page.isHidden('#acDone'));
   await page.evaluate(()=>$('#acDone').click());
   assert.equal(await page.textContent('#acCount'),'0 / 4 listas')
  }
  await click('ExamPlay');
  await page.evaluate(()=>{seek(decks[0],.7);training('wave',decks[0])});
  await actL('cue');await actL('play');await actL('cue');await step(4);
  await taps(120);assert.ok(await page.evaluate(()=>cab().record.guided));
  await click('ExamQuiz');
  await page.evaluate(()=>[...$('#acChoices').children].find(el=>$('#acGood').textContent.endsWith(el.textContent)).click());
  assert.ok(await page.evaluate(()=>cab().record.quiz));assert.equal(await page.textContent('#acCount'),'0 / 4 listas');
  await page.reload();await open();
  assert.equal(await page.textContent('#acCount'),'0 / 4 listas');
  await click('ExamEar');
  for(const key of ['ListenA','ListenB','X']){
   await click(key);await page.waitForFunction(()=>!cab().playingClip)
  }
  await click(await page.evaluate(()=>cab().round.x?'GuessB':'GuessA'));
  assert.equal(await page.textContent('#acCount'),'1 / 4 listas');
  await page.reload();await open();assert.equal(await page.textContent('#acCount'),'1 / 4 listas');
  await page.evaluate(()=>demo(decks[0]));await page.evaluate(()=>demo(decks[1]));
  await select(12,122);
  await actL('play');await actL('loop');await actL('loopIn');await actL('loopOut');
  await page.evaluate(()=>{setParam(decks[1],'LOW',-20);act(decks[1],'play');cross(0)});await step(7);
  await actL('loopIn');
  await page.evaluate(()=>seek(decks[1],position(decks[0])));
  await page.waitForTimeout(600);assert.equal(await page.evaluate(()=>cab().held),null);
  await actL('loopOut');
  await page.evaluate(()=>speed(decks[1],1.03));
  await page.waitForTimeout(3100);await step(7);
  await page.evaluate(()=>{speed(decks[1],1);seek(decks[1],position(decks[0]))});
  await page.waitForFunction(()=>cab().step===8);
  await page.evaluate(()=>{setParam(decks[0],'LOW',-20);setParam(decks[1],'LOW',0);cross(100)});
  await actL('loop');
  assert.ok(await page.evaluate(()=>cab().record.guided));
  assert.equal(await page.textContent('#acCount'),'1 / 4 listas');
  const reset=()=>page.evaluate(()=>{
   for(const d of decks.slice(0,2)){halt(d);seek(d,0);setParam(d,'LOW',0);setParam(d,'VOL',80)}
   cross(0)
  });
  await reset();await select(12,121);
  await page.evaluate(()=>{
   const [a,b]=decks;act(a,'play');act(b,'play');cross(0);
   act(b,'sync');training('jog',b)
  });
  await step(4);await page.waitForTimeout(700);
  assert.equal(await page.evaluate(()=>cab().held),null,'manual exam must reject SYNC');
  await page.evaluate(()=>{act(decks[1],'sync');seek(decks[1],position(decks[0]))});
  await page.waitForFunction(()=>cab().step===5);
  await page.evaluate(()=>{setParam(decks[1],'LOW',-12);cross(0)});
  await step(7);
  await page.evaluate(()=>{setParam(decks[0],'LOW',-12);setParam(decks[1],'LOW',0)});
  await step(9);await click('Forward');assert.ok(await page.evaluate(()=>cab().record.guided));
  await reset();await select(12,123);
  await page.evaluate(()=>{
   const [a,b]=decks;switchDeck(0);switchDeck(1);act(a,'play');act(b,'play');cross(0)
  });
  await step(5);
  await page.evaluate(()=>{
   const b=decks[1];setParam(b,'VOL',0);act(b,'play')
  });
  await step(7);
  await page.evaluate(()=>{
   const b=decks[1];seek(b,0);training('wave',b);act(b,'cue');setParam(b,'LOW',-14)
  });
  await step(10);
  await page.evaluate(()=>{
   const [a,b]=decks;act(b,'play');setParam(b,'VOL',80);seek(b,position(a))
  });
  await page.waitForFunction(()=>cab().step===13);
  await page.evaluate(()=>{const [a,b]=decks;setParam(a,'LOW',-12);setParam(b,'LOW',0);cross(100)});
  await step(16);
  await page.evaluate(()=>{const [a]=decks;setParam(a,'VOL',0);act(a,'play')});
  assert.ok(await page.evaluate(()=>cab().record.guided));
  assert.equal(await page.textContent('#acCount'),'1 / 4 listas');
  assert.deepEqual(errors,[]);
  console.log('24 workshop diagrams, notes, half-time, manual loops, gated exams, stable beats and persistence OK')
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
