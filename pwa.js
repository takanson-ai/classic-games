(function(){
'use strict';
var TEXT={
zh:{label:'離線玩',hint:'喺瀏覽器選單揀「加入主畫面」，之後就可以離線玩。',ready:'已經可以離線玩喇！'},
en:{label:'Play Offline',hint:'Choose “Add to Home Screen” in your browser menu to play offline.',ready:'Ready to play offline!'},
ja:{label:'オフラインで遊ぶ',hint:'ブラウザのメニューで「ホーム画面に追加」を選ぶと、オフラインで遊べます。',ready:'オフラインで遊べるようになりました！'}
};
function lang(){var l=(document.documentElement.lang||'zh').toLowerCase();return l.indexOf('ja')===0?'ja':l.indexOf('en')===0?'en':'zh';}
function show(msg){var t=document.getElementById('toast');if(!t){alert(msg);return;}t.textContent=msg;t.classList.add('show');setTimeout(function(){t.classList.remove('show');},4200);}
var deferred=null;
window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();deferred=e;});
window.addEventListener('appinstalled',function(){deferred=null;show(TEXT[lang()].ready);});
if('serviceWorker' in navigator){window.addEventListener('load',function(){navigator.serviceWorker.register('sw.js').catch(function(){});});}
var meta=document.createElement('meta');meta.name='theme-color';meta.content='#141b45';document.head.appendChild(meta);
var apple=document.createElement('link');apple.rel='apple-touch-icon';apple.href='icon.svg';document.head.appendChild(apple);
if(window.matchMedia('(display-mode: standalone)').matches||window.navigator.standalone)return;
var btn=document.createElement('button');
btn.type='button';btn.id='offlineBtn';
btn.style.cssText='margin-left:auto;border:2px solid #e0a800;border-radius:999px;padding:8px 14px;font-weight:900;min-height:42px;background:linear-gradient(135deg,#ffc531,#ffb020);color:#231a00;cursor:pointer;white-space:nowrap';
function label(){btn.textContent=TEXT[lang()].label;btn.setAttribute('aria-label',TEXT[lang()].label);}
label();
btn.addEventListener('click',function(){
  if(deferred){deferred.prompt();deferred.userChoice.then(function(){deferred=null;});}
  else show(TEXT[lang()].hint);
});
var bar=document.querySelector('.topbar-in');
var sw=document.getElementById('langSwitch');
if(bar){if(sw){btn.style.marginLeft='auto';sw.style.marginLeft='0';bar.insertBefore(btn,sw);}else bar.appendChild(btn);}
if(sw)sw.addEventListener('click',function(){setTimeout(label,0);});
new MutationObserver(label).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();
