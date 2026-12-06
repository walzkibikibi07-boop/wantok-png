'use strict';
const CACHE_PREFIX='wantok-png-phase1-';
const CACHE_NAME=CACHE_PREFIX+'shell-v1';
const SHELL=['./','./index.html','./manifest.webmanifest','./wantok-2026.css','./wantok-phase1.css','./wantok-phase1.js','./assets/wantok-pwa.svg'];
self.addEventListener('install',event=>{
  event.waitUntil(caches.open(CACHE_NAME).then(cache=>cache.addAll(SHELL)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',event=>{
  event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith(CACHE_PREFIX)&&key!==CACHE_NAME).map(key=>caches.delete(key)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',event=>{
  const request=event.request,url=new URL(request.url);
  if(request.method!=='GET'||url.origin!==self.location.origin)return;
  if(request.mode==='navigate'){
    event.respondWith(fetch(request).then(response=>{
      const copy=response.clone();caches.open(CACHE_NAME).then(cache=>cache.put('./index.html',copy));return response;
    }).catch(()=>caches.match('./index.html')));
    return;
  }
  if(/\.(?:css|js|svg|webmanifest|png|jpe?g|webp|woff2?)$/i.test(url.pathname)){
    event.respondWith(caches.match(request).then(cached=>{
      if(cached)return cached;
      return fetch(request).then(response=>{
        if(response.ok){const copy=response.clone();caches.open(CACHE_NAME).then(cache=>cache.put(request,copy))}
        return response;
      });
    }));
  }
});
