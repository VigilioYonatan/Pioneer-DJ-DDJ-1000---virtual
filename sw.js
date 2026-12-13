// Versioned app shell only. Never intercept tracks, MIDI, the Windows bridge or other Pages sites.
'use strict';
const release='dj-12',prefix='vigilio-dj-shell-';
const cacheId=prefix+release;
const root=self.registration.scope;
const url=file=>new URL(file,root).href;
const index=url('index.html');
const assets=new Set(['manifest.webmanifest',/* PWA icon: DJ */ 'assets/brand/icon-any-192.png',
 'assets/brand/icon-any-512.png','assets/brand/icon-maskable-512.png'].map(url));
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const shell=await fetch(index,{cache:'reload',redirect:'error'});
 const html=await shell.clone().text();
 if(!shell.ok||html.includes('<meta name="win-midi"')||!html.includes('name="vigilio-dj-release" content="'+release+'"'))throw Error('Versión de la mesa incompleta');
 const cache=await caches.open(cacheId);
 await cache.addAll([...assets].map(href=>new Request(href,{cache:'reload'})));
 await cache.put(index,shell);
 // A new release waits for the open mixer to close. Never take over mid-set.
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const name of await caches.keys())if(name.startsWith(prefix)&&name!==cacheId)await caches.delete(name);
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 const request=event.request;
 if(request.method!=='GET'||request.headers.has('range'))return;
 const key=request.mode==='navigate'&&(request.url===root||request.url===index)?index:request.url;
 if(key!==index&&!assets.has(key))return;
 event.respondWith(caches.match(key,{cacheName:cacheId}).then(saved=>saved||fetch(request)));
});
