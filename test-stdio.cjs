const {spawn}=require('node:child_process'),{randomBytes}=require('node:crypto');
const assert=require('node:assert/strict'),net=require('node:net');
(async()=>{
 const probe=net.createServer();
 await new Promise(r=>probe.listen(0,'127.0.0.1',r));
 const port=probe.address().port;await new Promise(r=>probe.close(r));
 const browserKey=randomBytes(32).toString('hex');
 const proc=spawn(process.execPath,[__dirname+'/vigilio-dj-mcp.mjs','--stdio','--local'],{env:{...process.env,VIGILIO_DJ_PORT:String(port),VIGILIO_DJ_BROWSER_KEY:browserKey},stdio:['pipe','pipe','inherit']});
 const timeout=setTimeout(()=>proc.kill(),30000);
 try{
  const lines=require('node:readline').createInterface({input:proc.stdout})[Symbol.asyncIterator]();
  for(const [id,method] of ['initialize','tools/list'].entries()){
   proc.stdin.write(JSON.stringify({jsonrpc:'2.0',method,id,params:{protocolVersion:'2025-03-26'}})+'\n');
   const r=JSON.parse((await lines.next()).value);assert.equal(r.id,id);
   if(id)assert.equal(r.result.tools.length,12);else assert.equal(r.result.serverInfo.name,'vigilio-dj')
  }
  const url='http://127.0.0.1:'+port;
  assert.match(await (await fetch(url)).text(),/aiDJ/);
  assert.equal((await fetch(url+'/vigilio-dj-mcp.mjs')).status,404);
  if(process.argv.includes('--browser')){
   const browser=await require('playwright-core').chromium.launch();
   try{
    const page=await browser.newPage();
    page.setDefaultTimeout(4500);
    await page.goto(url);
    await page.evaluate(()=>navigator.serviceWorker.ready.then(()=>true));
    let id=20;
    const invoke=async(name,args={})=>{
     proc.stdin.write(JSON.stringify({jsonrpc:'2.0',id:++id,method:'tools/call',params:{name,arguments:args}})+'\n');
     const reply=JSON.parse((await lines.next()).value);
     assert.equal(reply.id,id);
     return JSON.parse(reply.result.content[0].text)
    };
    for(const mode of ['read','perform']){
     await page.keyboard.press('F10');
     await page.fill('#aiKey',browserKey);
     await page.selectOption('#aiMode',mode);
     await page.click('#aiOn');
     await page.waitForFunction(()=>document.querySelector('#agentState').textContent.startsWith('Conectado'));
     await page.click('#close');
     const state=await invoke('dj_get_session');
     assert.ok(state.permissions.includes(mode));
     if(mode==='read'){
      await page.keyboard.press('Shift+ArrowLeft');await page.keyboard.press('q');
      await page.keyboard.press('F10');
      await page.selectOption('#aiBars','4');await page.click('#aiGo');
      await page.waitForSelector('#aiCancel',{state:'visible'});
      await page.click('#aiDJ');await page.click('#aiOff');
      assert.ok(await page.isVisible('#aiCancel'));
      await page.click('#aiStop');await page.click('#close');
     }else{
      const response=await invoke('dj_execute_batch',{batch:{requestId:'stdio-1',target:'local',operations:[{op:'cross',value:37}]}});
      assert.equal(response.status,'applied');
      assert.equal(await page.inputValue('#cross'),'37');
      await page.reload();
      await page.click('#aiDJ');await page.fill('#aiKey',browserKey);await page.click('#aiOn');
      await page.waitForFunction(()=>document.querySelector('#agentState').textContent.startsWith('Conectado')).catch(async err=>{console.log(await page.innerText('#agentState'));throw err});
      assert.deepEqual((await invoke('dj_get_session')).permissions,['read'])
     }
    }
    console.log('Browser + stdio · PWA, manual control, real crossfader, reload OK')
   }finally{await browser.close()}
  }
  console.log('MCP stdio · initialize + 12 tools OK')
 }finally{clearTimeout(timeout);proc.stdin.end()}
})().catch(err=>{console.error(err);process.exitCode=1})