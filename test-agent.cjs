const {chromium}=require('playwright-core'),assert=require('node:assert/strict'),fs=require('node:fs');
const {randomBytes}=require('node:crypto');
(async()=>{
 const {createVigilioGateway}=await import('./vigilio-dj-mcp.mjs');
 const key=()=>randomBytes(32).toString('hex'),browserKey=key(),agentKey=key(),hosts=['test'];
 const web=require('node:http').createServer((req,res)=>{
 if(req.url!=='/'){res.writeHead(404);res.end();return}
 res.setHeader('Content-Type','text/html; charset=utf-8');
 res.end(fs.readFileSync(__dirname+'/index.html','utf8').replaceAll('127.0.0.1:8788',host))
 });
 await new Promise(resolve=>web.listen(0,'127.0.0.1',resolve));
 const origin='http://127.0.0.1:'+web.address().port;
 const server=createVigilioGateway({allowedOrigin:origin,browserKey,agentKey,hosts});
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const host=hosts[0]='127.0.0.1:'+server.address().port;
 const browser=await chromium.launch();
 try{
 const page=await browser.newPage({viewport:{width:1380,height:870},serviceWorkers:'block'});
 const errors=[];page.on('console',m=>{if(m.type()==='error')console.log(m.text().slice(0,160))});page.on('pageerror',e=>errors.push(e.message));page.setDefaultTimeout(5000);
 await page.goto(origin);
 let seq=0;
 const rpc=async(method,params,token=agentKey)=>{
  const r=await fetch('http://'+host+'/dj/mcp',{method:'POST',headers:{'content-type':'application/json',authorization:'Bearer '+token},body:JSON.stringify({jsonrpc:'2.0',id:++seq,method,params})});
  return r.json()
 };
 const call=async(name,args={})=>{const r=await rpc('tools/call',{name,arguments:args});if(!r.result)throw Error(JSON.stringify(r));return JSON.parse(r.result.content[0].text)};
 const batch=(operations,target='local',requestId='test'+seq)=>call('dj_execute_batch',{batch:{operations,target,requestId}});
 const session=()=>call('dj_get_session');
 assert.ok((await rpc('tools/list',{},key())).error);
 assert.ok((await rpc('tools/list')).result.tools.length>=10);
 const pair=async (mode,token=browserKey)=>{
  await page.click('#aiDJ');await page.fill('#aiKey',token);if(mode==='read'&&token)await page.check('#aiRemember');
  await page.selectOption('#aiMode',mode);await page.click('#aiOn');
  await page.waitForFunction(()=>document.querySelector('#agentState').textContent.startsWith('Conectado')).catch(async err=>{console.log(await page.locator('#agentState').innerText(),errors);throw err});
  await page.click('#close')
 };
 const off=async()=>{await page.click('#aiDJ');await Promise.all([page.waitForResponse(r=>r.url().endsWith('/disconnect')),page.click('#aiOff')]);await page.click('#close')};
 await pair('read');
 assert.equal((await session()).decks.length,4);
 assert.ok((await batch([{op:'play',deck:1}])).error);
 await off();await pair('read','');
 assert.ok((await batch([{op:'play',deck:1}])).error);
 await off();await pair('perform');
 await page.evaluate(()=>{window.events=[];output={name:'Mock',send:b=>events.push(b)}});
 const analysis=await call('dj_analyze_track',{deck:1});assert.ok(analysis.sections?.length,JSON.stringify(analysis));
 const move={op:'cross',value:-100},p={op:'play',deck:1},transition={op:'transition',from:1,to:2,style:'bass_swap',bars:1};
 assert.ok((await batch([move,{op:'mix',key:'LOW',value:999,deck:2}])).error);
 assert.equal((await session()).cross,0);
 assert.equal((await batch([move,p])).applied,2);
 assert.equal((await batch([transition])).status,'scheduled');
 await page.waitForFunction(()=>!document.querySelector('#aiCancel').hidden);
 await page.waitForFunction(()=>document.querySelector('#aiCancel').hidden);
 const s=await session();assert.equal(s.cross,100);assert.ok(!s.decks[0].playing&&s.decks[1].playing);
 const gainErrors=await page.evaluate(()=>decks.map(d=>Math.abs(d.fade.gain.value-crossGain(d,100,document.querySelector('#curve').value))));
 assert.ok(gainErrors.every(e=>e<.001),JSON.stringify(gainErrors));
 assert.deepEqual(await page.evaluate(()=>events),[]);
 assert.equal((await batch([{...transition,from:2,to:1}])).status,'scheduled');
 await page.keyboard.press('Space');assert.equal((await session()).plan,null);
 await page.evaluate(()=>{demo(decks[2]);demo(decks[3])});
 await batch([{op:'cross',value:100}]);
 const chain={op:'sequence',decks:[2,1,4],holdBars:0,bars:1,style:'blend'};
 const scheduled=await batch([chain]);assert.equal(scheduled.status,'scheduled',JSON.stringify(scheduled));
 await page.waitForFunction(()=>!decks[0].src&&!decks[1].src&&!!decks[3].src&&document.querySelector('#aiCancel').hidden,null,{timeout:10000});
 const recipe=await batch([{op:'recipe',deck:4,name:'Reguetón · Throw'}]);assert.equal(recipe.status,'applied');
 await batch([{op:'fxOff'}]);
 await page.evaluate(()=>{
   const data=new ArrayBuffer(44+16000),v=new DataView(data);
   for(const [j,t] of [[0,'RIFF'],[8,'WAVEfmt '],[36,'data']])for(let k=0;k<t.length;k++)v.setUint8(j+k,t.charCodeAt(k));
   for(const [j,n] of [[4,16036],[16,16],[24,8000],[28,16000],[40,16000]])v.setUint32(j,n,true);
   for(const [j,n] of [[20,1],[22,1],[32,2],[34,16]])v.setUint16(j,n,true);
   for(let i=0;i<8000;i++)v.setInt16(44+i*2,9000*Math.sin(i*2*Math.PI*440/8000),true);
   tracks.push(new File([data],'qa.wav',{type:'audio/wav'}))
 });
 const files=await call('dj_search_library',{query:'qa.wav'});
 const id=files.items[0].id;
 const analyzed=await call('dj_analyze_track',{id});assert.equal(analyzed.name,'qa.wav',JSON.stringify(analyzed));
 assert.equal((await call('dj_index_library',{ids:[id]})).total,1);
 await page.waitForTimeout(550);
 assert.equal((await session()).index.done,1);
 assert.equal((await call('dj_plan_set',{}))[0].id,id);
 assert.ok((await batch([{op:'load',id,deck:4}])).error);
 assert.equal((await batch([{op:'load',id,deck:3}])).status,'applied');
 assert.equal((await batch([{op:'hotCue',slot:1,seconds:.1,deck:3}])).status,'applied');
 assert.ok((await batch([{op:'hotCue',slot:1,seconds:.2,deck:3}])).error);
 await page.click('#aiDJ');
 await page.selectOption('#aiFrom','3');await page.click('#aiAnalyze');await page.locator('#agentUI summary').last().click();
 await page.click('#aiCues');
 assert.match(await page.innerText('#aiResult'),/Aplicado/);
 assert.equal(await page.evaluate(()=>decks[2].hot[0]),.1);
 assert.ok(await page.evaluate(()=>decks[2].hot.length>1));
 await page.click('#aiApply');assert.match(await page.innerText('#aiResult'),/Aplicado/);
 await page.click('#aiDry');await page.click('#close');
 // Before the downbeat, disconnect must restore the incoming deck without firing it.
 await page.evaluate(()=>{
  const a=decks[3],b=decks[0];
  seek(a,0);b.leader=a;b.range=6;b.pos=.3;
 });
 const pending=await batch([{...transition,from:4,to:1}]);
 assert.equal(pending.status,'scheduled',JSON.stringify(pending));
 const armed=(await session()).decks[0];
 assert.ok(armed.scheduled&&!armed.playing);
 await off();
 assert.deepEqual(await page.evaluate(()=>[!!decks[0].src,decks[0].pos,decks[0].range,decks[0].leader===decks[3],!!decks[3].src]),[false,.3,6,true,true]);
 await pair('midi');
 await page.evaluate(()=>{routeExternal(true);events.length=0});
 const play=[{op:'playPause',deck:1}];
 for(let i=0;i<2;i++)assert.equal((await batch(play,'midi','same')).status,'sent_unconfirmed');
 assert.deepEqual(await page.evaluate(()=>events),[[144,0,127],[144,0,0]]);
 await off();
 for(const [width,height] of [[390,844],[844,390],[1024,768],[320,568]]){
  await page.setViewportSize({width,height});await page.waitForTimeout(250);
  await page.keyboard.press('F10');
  assert.ok(await page.locator('#agentUI').isVisible());
  assert.ok(await page.evaluate(()=>document.querySelector('#panel').scrollWidth<=document.querySelector('#panel').clientWidth+2));
  await page.keyboard.press('Escape')
 }
 assert.deepEqual(errors,[]);
 console.log('MCP · auth, permissions, worker, batch rejection, timed transition, manual override, MIDI isolation and replay OK')
 }finally{await browser.close();server.closeAllConnections();server.close();web.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
