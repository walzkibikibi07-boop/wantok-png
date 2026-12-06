/* Phase 1 theme, low-data and install controls */
(function(){
'use strict';
var THEME_KEY='wantok_png_theme_v1',DATA_KEY='wantok_png_low_data_v1',installPrompt=null;
function read(k){try{return localStorage.getItem(k)}catch(e){return null}}
function write(k,v){try{localStorage.setItem(k,v)}catch(e){}}
function darkBySystem(){return !!(window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches)}
var theme=read(THEME_KEY)||'system';
var conn=navigator.connection||navigator.mozConnection||navigator.webkitConnection;
var lowData=read(DATA_KEY)===null?!!(conn&&(conn.saveData||/^(slow-)?2g$/.test(conn.effectiveType||''))):read(DATA_KEY)==='on';
function apply(){
var dark=theme==='dark'||(theme==='system'&&darkBySystem());
document.body.classList.toggle('wp1-dark',dark);
document.body.classList.toggle('wp1-low-data',lowData);
var meta=document.querySelector('meta[name="theme-color"]');if(meta)meta.content=dark?'#071321':'#0d1b2e';
var t=document.getElementById('wp1-theme');if(t){t.textContent=dark?'☀':'☾';t.setAttribute('aria-pressed',String(dark));t.setAttribute('aria-label',dark?'Switch to light mode':'Switch to dark mode')}
var d=document.getElementById('wp1-data');if(d){d.textContent=lowData?'↯':'⌁';d.setAttribute('aria-pressed',String(lowData));d.setAttribute('aria-label',lowData?'Turn low-data mode off':'Turn low-data mode on')}
}
function ensure(){
var host=document.querySelector('.hdr-icons');if(!host||host.querySelector('.wp1-tools'))return;
var wrap=document.createElement('div');wrap.className='wp1-tools';
[['wp1-theme','☾','Switch colour theme'],['wp1-data','⌁','Toggle low-data mode']].forEach(function(item){
var b=document.createElement('button');b.type='button';b.className='wp1-tool';b.id=item[0];b.textContent=item[1];b.title=item[2];wrap.appendChild(b);
});
host.insertBefore(wrap,host.firstChild);
if(installPrompt){var b=document.createElement('button');b.type='button';b.className='wp1-tool wp1-install is-available';b.id='wp1-install';b.textContent='＋ Install';b.setAttribute('aria-label','Install WANTOK PNG');host.insertBefore(b,host.firstChild)}
apply();
}
document.addEventListener('click',function(e){
var b=e.target.closest&&e.target.closest('#wp1-theme,#wp1-data,#wp1-install');if(!b)return;
if(b.id==='wp1-theme'){theme=document.body.classList.contains('wp1-dark')?'light':'dark';write(THEME_KEY,theme);apply()}
if(b.id==='wp1-data'){lowData=!lowData;write(DATA_KEY,lowData?'on':'off');apply()}
if(b.id==='wp1-install'&&installPrompt){installPrompt.prompt();installPrompt.userChoice.then(function(){installPrompt=null;var x=document.getElementById('wp1-install');if(x)x.remove()}).catch(function(){})}
});
window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();installPrompt=e;ensure()});
window.addEventListener('appinstalled',function(){installPrompt=null;var b=document.getElementById('wp1-install');if(b)b.remove()});
if(window.matchMedia){var mq=window.matchMedia('(prefers-color-scheme: dark)');if(mq.addEventListener)mq.addEventListener('change',function(){if(theme==='system')apply()})}
var screen=document.getElementById('screen');if(screen&&window.MutationObserver)new MutationObserver(ensure).observe(screen,{childList:true,subtree:true});
ensure();apply();
if('serviceWorker' in navigator&&location.protocol==='https:'){window.addEventListener('load',function(){navigator.serviceWorker.register('./sw.js',{scope:'./'}).catch(function(e){console.info('Offline shell unavailable',e&&e.message)})})}
})();
