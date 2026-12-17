// Run with node test-vinyl.cjs. No MIDI equipment, library or installed PWA is needed.
const assert=require('node:assert/strict');
const {chromium}=require('playwright-core');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
async function run(){
  const browser=await chromium.launch({executablePath:process.env.CHROME_PATH});
  try{
    const p=await browser.newPage({viewport:{width:1350,height:820}});
    p.setDefaultTimeout(4500);
    const errors=[];
    p.on('pageerror',e=>errors.push(e.message));
    await p.goto(pathToFileURL(path.join(__dirname,'index.html')).href);
    const k=p.keyboard,get=expr=>p.evaluate(expr),wait=expr=>p.waitForFunction(expr);
    await k.press('Insert+g');
    assert(await get('vinyl.on&&!vinylPanel.hidden'));
    // Quadrature input: the sign of the stereo phase change reveals playback direction.
    const results=await p.evaluate(async()=>{
      const list=[];
      for(const speed of [-2,1,3]){
        const hz=48000,n=hz/5,c=new OfflineAudioContext(2,n,hz);
        await c.audioWorklet.addModule('data:text/javascript;charset=utf-8,'+encodeURIComponent('('+installDSP.toString()+')()'));
        const b=c.createBuffer(2,hz*2,hz);
        for(let ch=0;ch<2;ch++){
          const a=b.getChannelData(ch);
          for(let i=0;i<a.length;i++)a[i]=Math.sin(2*Math.PI*500*i/hz+ch*Math.PI/2)
        }
        const node=new AudioWorkletNode(c,'vigilio-vinyl',{numberOfInputs:0,outputChannelCount:[2],
          processorOptions:{origin:1,hz,size:b.length,length:b.length,kind:'manual',speed,initial:speed,
            pages:[[0,vinylPage(b,0,b.length)]],time:1}});
        node.connect(c.destination);
        const out=await c.startRendering(),l=out.getChannelData(0),r=out.getChannelData(1);
        let angle=0,min=1,max=0;
        for(let i=1000;i<n;i++){
          const power=Math.hypot(l[i],r[i]);
          min=Math.min(power,min);max=Math.max(power,max);
          angle+=Math.atan2(l[i]*r[i-1]-r[i]*l[i-1],l[i]*l[i-1]+r[i]*r[i-1])
        }
        list.push([Math.round(angle*hz/(2*Math.PI*(n-1000))),min,max])
      }
      return list
    });
    assert.deepEqual(results.map(v=>v[0]),[-1000,500,1500]);
    assert(results.every(([,lo,hi])=>lo>.97&&hi<1.01));
    console.log('Offline 48 kHz · signed stereo frequencies',results.map(v=>v[0]));
    await k.press('Insert+h');
    const platter=await p.locator('.deck.left .platter').boundingBox();
    const x=platter.x+platter.width/2,y=platter.y+platter.height/2;
    await get('seek(decks[0],2)');
    await p.mouse.move(x+58,y);await p.mouse.down();
    await p.mouse.move(x,y+58,{steps:6});
    await wait('decks[0].jog?.pos>2.2');await p.mouse.up();
    await wait('!decks[0].jog&&!decks[0].src&&decks[0].pos>2.2');
    await k.press('Insert+h');
    await k.press('q');
    await get('seek(decks[0],4)');
    await k.down('x');
    await wait('decks[0].jog?.velocity>.9&&peak(decks[0].analyser)>-50');
    await k.down('z');
    await wait('decks[0].jog?.velocity<-.95');
    await k.down('Shift');await wait('decks[0].jog?.velocity<-2.6');
    await k.up('Shift');await k.up('z');await wait('decks[0].jog?.velocity>.9');
    await k.down('c');await wait('decks[0].gate.gain.value<.01');
    assert.equal(await get('decks[0].values.VOL'),80);
    await k.up('c');await k.up('x');
    await wait('decks[0].gate.gain.value>.99&&!!decks[0].src&&!decks[0].jog');
    await k.press('Insert+w');await k.down('z');await wait('decks[0].jog?.velocity<-.9');
    await k.down('c');await p.waitForTimeout(80);await k.up('c');await k.up('z');
    await wait('!!savedGesture&&!decks[0].jog');
    assert(await get('savedGesture.steps.some(s=>!s.open)&&savedGesture.steps.length>=3'));
    await k.press('Insert+e');await wait('decks[0].jog?.kind==="replay"');
    await wait('!!decks[0].src&&!decks[0].jog');
    await k.press('Insert+s');
    await k.down('z');
    await wait('decks[0].jog?.velocity<-.9');
    await get('window.checkSlip=decks[0].jog.origin-decks[0].jog.clock');
    await k.up('z');await wait('!!decks[0].src&&!decks[0].jog');
    assert(await get('Math.abs(position(decks[0])-ctx.currentTime-checkSlip)<.035'));
    await k.down('1');await wait('!!decks[0].hotSlip');await k.up('1');
    assert(await get('!decks[0].hotSlip&&Math.abs(position(decks[0])-ctx.currentTime-checkSlip)<.04'));
    await k.press('Insert+s');
    await k.press('s');await wait('decks[0].jog?.velocity<-.25');
    await wait('!decks[0].jog&&!decks[0].src');
    await k.press('q');await k.press('d');
    await wait('decks[0].jog?.kind==="brake"&&decks[0].jog.velocity>0');
    await wait('!decks[0].jog&&!decks[0].src');
    await k.press('q');await k.press('v');
    await wait('!!decks[0].throwFX&&!decks[0].src&&peak(decks[0].analyser)>-60');
    await k.press('q');
    assert(await get('!decks[0].throwFX'));
    console.log('Live scratch, Shift, cuts, Slip, Hot Cue, Spin, Brake and Echo Out OK');
    await p.click('#vinylPanel summary');
    for(const name of ['Baby','Chirp','Transformer','Forward','Reverse','Tear','Flare','Crab']){
      await p.selectOption('[data-pref=pattern]',name);
      await k.press('g');await wait('decks[0].jog?.kind==="pattern"&&peak(decks[0].analyser)>-60');
      await wait('!decks[0].jog&&!!decks[0].src')
    }
    await p.check('[data-pref=hamster]');
    assert.equal(await get("crossGain(decks[0],-100,'Cut')"),0);
    await p.check('[data-pref=fader]');
    await get('setParam(decks[0],"VOL",0)');
    assert(await get('!decks[0].src&&decks[0].pos===decks[0].cue'));
    await get('setParam(decks[0],"VOL",75)');
    assert(await get('!!decks[0].src'));
    await get('decks[0].quant=true;seek(decks[0],.05)');
    await k.press('d');await k.press('q');await p.waitForTimeout(430);
    assert(await get('!decks[0].src&&!decks[0].vfx&&!decks[0].jog'));
    await get('decks[0].quant=false');await k.press('q');
    await k.press('j');await k.press('Insert+Shift+b');
    assert(await get('decks[1].buffer===decks[0].buffer&&!!decks[1].src&&Math.abs(position(decks[0])-position(decks[1]))<.04'));
    await k.down('n');await k.down('c');await wait('!!decks[1].jog');
    await get("window.dispatchEvent(new Event('blur'))");
    await wait('decks[0].gate.gain.value>.99&&!decks[1].jog&&!vinylHeld.size');
    await k.up('n');await k.up('c');
    await k.press('Insert+h');assert(await get('vinylPanel.hidden&&vinyl.on'));
    await k.press('Insert+h');
    await k.down('z');await k.press('5');await k.up('z');
    assert(await get('!decks[0].jog&&!vinylHeld.size&&sides[0]===2'));
    await k.press('5');
    console.log('8 assisted phrases, fader start, hamster, doubles, layer and focus release OK');
    await get('window.events=[];output={send:m=>events.push(m),close:async()=>{}};routeExternal(true)');
    await k.press('s');assert.deepEqual(await get('events'),[]);
    await p.selectOption('[data-pref=bank]','60');
    for(const key of ['s','d','v','g','c','n','m'])await k.press(key);
    assert.deepEqual(await get('events'),[60,61,62,63,64,31,32].flatMap(n=>[[n<40?145:144,n,127],[n<40?145:144,n,0]]));
    await p.selectOption('[data-pref=bank]','84');
    await k.down('k');await get('disconnectMidi("test")');await k.up('k');
    assert.deepEqual(await get('events.slice(-2)'),[[145,84,127],[145,84,0]]);
    assert(await get('!vinylHeld.size&&!notesDown.size&&!decks.some(d=>d.jog||d.src)&&vinyl.bank==="off"'));
    for(const [width,height] of [[320,568],[844,390],[1024,768],[1440,960]]){
      await p.setViewportSize({width,height});await p.waitForTimeout(100);
      assert(await get('vinylPanel.scrollWidth<=vinylPanel.clientWidth+1&&vinylPanel.getBoundingClientRect().bottom<=innerHeight+1'),width+'px')
    }
    await get("vinylPanel.querySelector('[data-vcmd=reset]').click()");
    assert(await get('!vinyl.hamster&&!vinyl.fader&&vinyl.pattern==="Baby"'));
    await k.press('Insert+g');assert(await get('!vinyl.on&&vinylPanel.hidden'));
    await k.press('d');assert(await get('decks[0].rate>1'));
    assert.deepEqual(errors,[]);
    console.log('MIDI bank opt-in, release on disconnect, layout and normal bindings OK')
  }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1});
