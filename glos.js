/* Bystrzaki – wybór głosu lektora dla wszystkich gier.
   Zapisuje wybór w localStorage i podmienia głos w każdej polskiej wypowiedzi. */
(function(){
 if(!("speechSynthesis" in window))return;
 var KEY="bystrzaki-glos",cfg={};
 try{cfg=JSON.parse(localStorage.getItem(KEY)||"{}")}catch(e){}
 function save(){try{localStorage.setItem(KEY,JSON.stringify(cfg))}catch(e){}}
 function plVoices(){return speechSynthesis.getVoices().filter(function(v){return /^pl/i.test(v.lang)})}
 function def(){var l=plVoices();function sc(v){var n=(v.name+" "+(v.voiceURI||"")).toLowerCase(),r=0;if(/premium/.test(n))r+=90;if(/enhanced|rozszerz|natural|neural/.test(n))r+=70;if(/google/.test(n))r+=60;if(/eloquence|novelty|compact/.test(n))r-=30;return r}l=l.slice().sort(function(a,b){return sc(b)-sc(a)});return l.length&&sc(l[0])>0?l[0]:null}
 function chosen(){if(!cfg.name)return def();var v=plVoices().filter(function(x){return x.name===cfg.name});return v[0]||def()}
 var orig0=speechSynthesis.speak.bind(speechSynthesis),oCancel=speechSynthesis.cancel.bind(speechSynthesis),lastCancel=0,keep=[];
 // iOS/Safari: mowa ucina się, gdy speak() idzie zaraz po cancel(), albo gdy przeglądarka „zgubi” wypowiedź z pamięci
 function orig(u){keep.push(u);if(keep.length>8)keep.shift();var wait=Date.now()-lastCancel<160?170:0;
  if(wait)setTimeout(function(){orig0(u)},wait);else orig0(u);try{if(speechSynthesis.paused)speechSynthesis.resume()}catch(e){}}
 try{speechSynthesis.cancel=function(){lastCancel=Date.now();try{stopRec()}catch(e){}return oCancel()}}catch(e){}
 try{speechSynthesis.speak=function(u){
  var pl=!u.lang||/^pl/i.test(u.lang);if(pl&&recOn()&&MLEFT>0){Q.push({u:u,pend:1});return}
  var hs=null;try{hs=recCan(u)}catch(e){}
  if(!hs)applyV(u);
  Q.push({u:u,hs:hs});playNext()}}catch(e){}
 function applyV(u){try{if(!u.lang||/^pl/i.test(u.lang)){var v=chosen();if(v)u.voice=v;if(cfg.rate)u.rate=Math.max(.5,Math.min(1.6,(u.rate||1)*cfg.rate));if(cfg.pitch)u.pitch=cfg.pitch;}}catch(e){}}

 // ---- Nagrany głos Cioci Mądrali (Google Chirp HD), z plików /glos/ ----
 var BASE=(document.currentScript&&document.currentScript.src||"").replace(/glos\.js.*$/,"")||"/";
 var MAN=null,SH={},SHL={},NSH=32,AU=null,Q=[],CUR=null,GEN=0;
 function recOn(){return !cfg.sys&&!window.BZ_JEDEN_GLOS}
 function nrm(t){return String(t||"").replace(/[\u{1F000}-\u{1FFFF}\u{2600}-\u{27BF}\u{FE0F}\u{200D}\u{2B00}-\u{2BFF}]/gu,"").replace(/\s+/g," ").trim()}
 function sents(t){return nrm(t).replace(/([.!?…])\s+/g,"$1\n").split("\n").map(function(x){return x.trim()}).filter(Boolean)}
 function hh(s){var h=0x811c9dc5;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,0x01000193)>>>0}return ("0000000"+h.toString(16)).slice(-8)}
 function shardOf(h){return MAN[h][0]}
 var PRI={},MF=["m.json?v=3","m2.json?v=3","m3.json?v=6","m4.json?v=1","m5.json?v=1","m6.json?v=1","m7.json?v=1","m8.json?v=1","m9.json?v=1","m10.json?v=1","m11.json?v=1"],MLEFT=MF.length;function mdone(){MLEFT--;if(MLEFT<=0){MLEFT=0;resolvePend()}}setTimeout(function(){if(MLEFT>0){MLEFT=0;resolvePend()}},7000);
 function getM(f,pi,tr){fetch(BASE+"glos/"+f).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){if(j&&j.i){MAN=MAN||{};for(var k in j.i){if(!(PRI[k]>pi)){MAN[k]=j.i[k];PRI[k]=pi}}}mdone()}).catch(function(){if(tr<2)setTimeout(function(){getM(f,pi,tr+1)},800);else mdone()})}
 MF.forEach(function(f,pi){try{getM(f,pi,0)}catch(e){mdone()}});
 function resolvePend(){for(var i=0;i<Q.length;i++){var it=Q[i];if(it.pend){it.pend=0;try{it.hs=recCan(it.u)}catch(e){it.hs=null}if(!it.hs)applyV(it.u)}}playNext()}
 function loadShard(n){if(SH[n])return Promise.resolve(SH[n]);if(SHL[n])return SHL[n];
  SHL[n]=fetch(BASE+"glos/"+(typeof n==="number"?"s"+n:n)+".bin?v="+(String(n).charAt(0)==="u"?6:2)).then(function(r){if(!r.ok)throw 0;return r.arrayBuffer()}).then(function(b){SH[n]=b;return b});SHL[n].catch(function(){SHL[n]=null});return SHL[n]}
 var SIL="data:audio/mpeg;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYwLjE2LjEwMAAAAAAAAAAAAAAA//OEwAAAAAAAAAAAAEluZm8AAAAPAAAABQAAAqAAbW1tbW1tbW1tbW1tbW1tbW1tbZKSkpKSkpKSkpKSkpKSkpKSkpKStra2tra2tra2tra2tra2tra2trbb29vb29vb29vb29vb29vb29vb2///////////////////////////AAAAAExhdmM2MC4zMQAAAAAAAAAAAAAAACQEUAAAAAAAAAKgvT9A1gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//NExAAAAANIAAAAAExBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMu//NExFMAAANIAAAAADEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMu//NExKYAAANIAAAAADEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NExKwAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NExKwAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV";
 function unlock(){if(unlock.d)return;unlock.d=1;try{var z=new SpeechSynthesisUtterance(" ");z.volume=0;z.lang="pl-PL";orig0(z)}catch(e){}try{if(!AU){AU=new Audio();AU.preload="auto"}if(!CUR){AU.src=SIL;var p=AU.play();if(p&&p.catch)p.catch(function(){unlock.d=0})}}catch(e){unlock.d=0}}
 ["touchend","click","keydown"].forEach(function(ev){document.addEventListener(ev,unlock,true)});
 function stopRec(){GEN++;Q=[];if(AU){try{AU.pause()}catch(e){}}CUR=null}
 function recCan(u){if(!recOn()||!MAN||window.BZ_NOREC)return null;try{if(u.lang&&!/^pl/i.test(u.lang))return null}catch(e){}
  var ss=sents(u.text);if(!ss.length)return null;var hs=[];for(var i=0;i<ss.length;i++){var r=look(ss[i]);if(!r)return null;hs=hs.concat(r)}return hs}
 function cl(x){return String(x).replace(/^[\s,.:;!?…–—-]+|[\s,.:;!?…–—-]+$/g,"")}
 function one(x){var a=x.toLowerCase(),h;if(window.BZ_VP){h=hh(window.BZ_VP+cl(a));if(MAN[h])return h}h=hh(a);if(MAN[h])return h;h=hh(cl(a));return MAN[h]?h:null}
 function pieces(x,re){var ps=x.split(re),out=[];for(var i=0;i<ps.length;i++){var t=cl(ps[i]);if(!t)continue;var h=one(t);if(!h)return null;out.push(h)}return out.length?out:null}
 function look(x){var h=one(x);if(h)return [h];return pieces(x,/(\d+)/)||pieces(x,/,\s*/)||(function(){var ps=x.split(/,\s*/),out=[];for(var i=0;i<ps.length;i++){var t=cl(ps[i]);if(!t)continue;var r=one(t)?[one(t)]:pieces(t,/(\d+)/);if(!r)return null;out=out.concat(r)}return out.length?out:null})()}
 function fire(u,ev){try{if(typeof u["on"+ev]==="function")u["on"+ev]({type:ev,utterance:u})}catch(e){}}
 function ttsItem(it,g){var done=false;function fin(){if(done)return;done=true;if(g!==GEN)return;CUR=null;playNext()}
  try{it.u.addEventListener("end",fin);it.u.addEventListener("error",fin)}catch(e){}
  setTimeout(fin,Math.min(20000,1800+String(it.u.text||"").length*120/(it.u.rate||1)));orig(it.u)}
 function playNext(){if(CUR||!Q.length||Q[0].pend)return;var it=Q.shift();CUR=it;var g=GEN;
  if(!it.hs){ttsItem(it,g);return}
  Promise.all(it.hs.map(function(h){return loadShard(shardOf(h))})).then(function(){if(g!==GEN)return;
   if(!AU){AU=new Audio();AU.preload="auto"}var k=0;fire(it.u,"start");
   function step(){if(g!==GEN)return;if(k>=it.hs.length){CUR=null;fire(it.u,"end");playNext();return}
    var h=it.hs[k++],e=MAN[h],buf=SH[e[0]];if(!buf){step();return}if(AU.__u)try{URL.revokeObjectURL(AU.__u)}catch(x){}AU.__u=URL.createObjectURL(new Blob([buf.slice(e[1],e[1]+e[2])],{type:"audio/mpeg"}));AU.src=AU.__u;try{var rr=(it.u.rate||1)/0.95;AU.playbackRate=Math.max(.6,Math.min(1.4,rr))*(cfg.rate||1)}catch(x){}
    AU.onended=function(){setTimeout(step,k<it.hs.length?120:0)};var p=AU.play();if(p&&p.catch)p.catch(function(){if(g!==GEN)return;setTimeout(function(){if(g!==GEN)return;var p2=AU.play();if(p2&&p2.catch)p2.catch(function(){if(g!==GEN)return;it.hs=null;applyV(it.u);ttsItem(it,g)})},250)})}
   step()}).catch(function(){if(g!==GEN)return;if(!it.rt){it.rt=1;CUR=null;Q.unshift(it);setTimeout(playNext,600);return}it.hs=null;applyV(it.u);ttsItem(it,g)})}
 var SAMPLE="Cześć! Jestem Ciocia Mądrala. Zagramy razem?";
 function css(){if(document.getElementById("bz-glos-css"))return;var s=document.createElement("style");s.id="bz-glos-css";
  s.textContent="#bzg{position:fixed;right:12px;bottom:12px;z-index:9999;background:#2b2d42;color:#fff;border:none;font:700 15px system-ui,sans-serif;padding:10px 14px;border-radius:999px;box-shadow:0 4px 10px rgba(0,0,0,.25);cursor:pointer}"+
  "#bzgp{position:fixed;inset:0;z-index:10000;background:rgba(20,20,40,.5);display:flex;align-items:flex-end;justify-content:center}"+
  "#bzgp .box{background:#fff;color:#2b2d42;width:min(520px,100%);max-height:85vh;overflow:auto;border-radius:24px 24px 0 0;padding:18px;font:16px system-ui,sans-serif}"+
  "#bzgp h3{margin:0 0 6px;font-size:22px}#bzgp .v{display:flex;align-items:center;gap:8px;padding:10px;border-radius:14px;border:2px solid #eee;margin:6px 0;cursor:pointer}"+
  "#bzgp .v.on{border-color:#06d6a0;background:#eafff7}#bzgp .v span{flex:1}#bzgp .v small{color:#6b7090;display:block}"+
  "#bzgp button.p{border:none;background:#4cc9f0;border-radius:10px;padding:8px 10px;font-size:18px;cursor:pointer}"+
  "#bzgp .row{display:flex;gap:10px;align-items:center;margin:10px 0}#bzgp input[type=range]{flex:1}"+
  "#bzgp .ok{width:100%;border:none;background:#06d6a0;border-radius:14px;padding:12px;font:800 18px system-ui;cursor:pointer;margin-top:8px}"+
  "#bzgp .hint{font-size:14px;color:#6b7090;line-height:1.45;background:#f6f7fb;border-radius:12px;padding:10px}"+
  "@media print{#bzg{display:none}}";document.head.appendChild(s)}
 function label(v){var n=v.name+" "+(v.voiceURI||""),t=[];if(/premium/i.test(n))t.push("bardzo naturalny");else if(/enhanced|natural|neural|online/i.test(n))t.push("naturalny");if(/google/i.test(n))t.push("Google · domyślny");
  if(/krzysztof|jacek|marek|male|męsk/i.test(n))t.push("męski");else if(/zosia|ewa|paulina|agnieszka|maja|female|zofia|marta/i.test(n))t.push("kobiecy");return t.join(" · ")}
 function speak(v,txt){speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(txt||SAMPLE);u.lang="pl-PL";u.voice=v;u.rate=cfg.rate||1;u.pitch=cfg.pitch||1;orig(u)}
 function open(){css();var list=plVoices(),cur=chosen();if(!list.length&&!open.waited){open.waited=1;speechSynthesis.getVoices();setTimeout(function(){var o=document.getElementById("bzgp");if(o){o.remove();open()}},900)}
  var p=document.createElement("div");p.id="bzgp";
  var h='<div class="box"><h3>🗣️ Wybierz głos lektora</h3><p style="margin:0 0 8px">Dotknij głosu, żeby go posłuchać i wybrać.</p>';
  
  h+='<div class="v'+(recOn()?" on":"")+'" data-rec="1"><span><b>🦉 Ciocia Mądrala</b><small>nagrany, naturalny głos · polecany · działa na każdym telefonie</small></span><button class="p" data-rec="1">▶</button></div>';
  list.forEach(function(v,i){h+='<div class="v'+((!recOn()&&cur&&cur.name===v.name)?" on":"")+'" data-i="'+i+'"><span><b>'+v.name.replace(/\(.*?\)/g,"").trim()+'</b><small>'+(label(v)||"standardowy")+'</small></span><button class="p" data-i="'+i+'">▶</button></div>'});
  h+='<div class="row">🐢<input type="range" id="bzr" min="0.7" max="1.3" step="0.05" value="'+(cfg.rate||1)+'">🐇</div>'+
   '<div class="row">⬇ niżej<input type="range" id="bzt" min="0.8" max="1.2" step="0.05" value="'+(cfg.pitch||1)+'">wyżej ⬆</div>'+
   '<p class="hint"><b>Więcej ładnych głosów:</b><br>Mac: Ustawienia systemowe → Dostępność → Treść mówiona → Głos systemowy → Zarządzaj głosami → Polski → pobierz <b>Zosia (Premium)</b> lub <b>Krzysztof</b>. Potem odśwież stronę.<br>iPhone / iPad: Ustawienia → Dostępność → Treść mówiona → Głosy → Polski → pobierz <b>Zosia (Rozszerzony)</b> lub <b>Premium</b>, a potem wybierz ją tutaj.<br>Android: Ustawienia → Zamiana tekstu na mowę → Usługi Google → zainstaluj polskie głosy.</p>'+
   '<button class="ok">✅ Gotowe</button><button class="ok" style="background:#eee;margin-top:6px" id="bzreset">Przywróć domyślny</button></div>';
  p.innerHTML=h;document.body.appendChild(p);
  p.addEventListener("click",function(e){var t=e.target;if(t===p||t.classList.contains("ok")&&t.id!=="bzreset"){p.remove();return}
   if(t.id==="bzreset"){cfg={};save();p.remove();return}
   var row=t.closest(".v");if(row&&row.dataset.rec){delete cfg.sys;save();p.querySelectorAll(".v").forEach(function(x){x.classList.toggle("on",x===row)});speechSynthesis.cancel();var uu=new SpeechSynthesisUtterance(SAMPLE);uu.lang="pl-PL";speechSynthesis.speak(uu);return}
   if(row){var v=list[+row.dataset.i];cfg.name=v.name;cfg.sys=1;save();p.querySelectorAll(".v").forEach(function(x){x.classList.toggle("on",x===row)});speak(v);}});
  p.querySelector("#bzr").oninput=function(){cfg.rate=+this.value;save()};
  p.querySelector("#bzr").onchange=p.querySelector("#bzt").onchange=function(){speechSynthesis.cancel();var uu=new SpeechSynthesisUtterance("Tak teraz mówię.");uu.lang="pl-PL";speechSynthesis.speak(uu)};
  p.querySelector("#bzt").oninput=function(){cfg.pitch=+this.value;save()};}
 function btn(){css();if(document.getElementById("bzg"))return;var b=document.createElement("button");b.id="bzg";b.type="button";b.textContent="🗣️ Głos";b.onclick=open;document.body.appendChild(b)}
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",btn);else btn();
 speechSynthesis.getVoices();
})();
(function(){try{if(window.__bzHit)return;var s=document.createElement('script');s.src='/stat.js?v=1';s.defer=true;document.head.appendChild(s)}catch(e){}})();

/* Bystrzaki – „Czytaj mi”: dla dzieci, które jeszcze nie czytają.
   Jedno dotknięcie kafelka od razu otwiera grę. Mały głośniczek 🔊 na kafelku czyta jego nazwę.
   Przycisk 👂 w lewym dolnym rogu pokazuje i chowa głośniczki (zapis na tym urządzeniu). */
(function(){
 if(!("speechSynthesis" in window))return;
 var K="bystrzaki-czytaj",on=true;try{on=localStorage.getItem(K)!=="0"}catch(e){}
 var SEL="a.game,.tiles .tile,.bigs .pic,.pics .pic,.menu .pic";
 function txt(el){var h=el.querySelector("h3,b"),t=h?h.textContent:el.textContent;
  if(el.matches("a.game")){var p=el.querySelector("p");if(p)t+=". "+p.textContent}
  return t.replace(/🔊/g,"").replace(/[\u{1F000}-\u{1FFFF}\u{2190}-\u{2BFF}\u{FE0F}\u{200D}]/gu," ").replace(/\s+/g," ").trim()}
 function speak(t){try{speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(t);u.lang="pl-PL";u.rate=.95;speechSynthesis.speak(u)}catch(e){}}
 function css(){if(document.getElementById("bzrcss"))return;var s=document.createElement("style");s.id="bzrcss";
  s.textContent="#bzr{position:fixed;left:12px;bottom:12px;z-index:9999;border:none;border-radius:50%;width:52px;height:52px;padding:0;font:26px system-ui,sans-serif;cursor:pointer;box-shadow:0 4px 12px rgba(0,0,0,.2);background:#fff;color:#2b2d42}#bzr.on{background:#ffd166}"+
  ".bzr-b{position:absolute;left:6px;top:6px;z-index:4;width:38px;height:38px;border-radius:50%;background:#3a86ff;color:#fff;display:flex;align-items:center;justify-content:center;font:20px system-ui,sans-serif;box-shadow:0 3px 0 rgba(0,0,0,.18);cursor:pointer;line-height:1}"+
  ".bzr-b.say{background:#ffd166;transform:scale(1.15)}body.bzr-off .bzr-b{display:none}@media print{#bzr,.bzr-b{display:none}}";document.head.appendChild(s)}
 function add(){var L=document.querySelectorAll(SEL);for(var i=0;i<L.length;i++){var el=L[i];if(el.__bzr||el.closest("[data-od-razu]"))continue;el.__bzr=1;
  if(getComputedStyle(el).position==="static")el.style.position="relative";var b=document.createElement("span");b.className="bzr-b";b.setAttribute("role","button");b.setAttribute("aria-label","Posłuchaj");b.textContent="🔊";el.appendChild(b)}}
 document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest(".bzr-b");if(!b)return;e.preventDefault();e.stopImmediatePropagation();
  var o=document.querySelectorAll(".bzr-b.say");for(var i=0;i<o.length;i++)o[i].classList.remove("say");b.classList.add("say");setTimeout(function(){b.classList.remove("say")},1500);speak(txt(b.parentNode))},true);
 var tm=0;function sched(){clearTimeout(tm);tm=setTimeout(add,120)}
 function btn(){css();document.body.classList.toggle("bzr-off",!on);add();try{new MutationObserver(sched).observe(document.body,{childList:true,subtree:true})}catch(e){}
  if(document.getElementById("bzr"))return;var b=document.createElement("button");b.id="bzr";b.type="button";
  function lab(){b.textContent="👂";b.title=on?"Głośniczki na kafelkach – dotknij, żeby schować":"Pokaż głośniczki na kafelkach";b.setAttribute("aria-label",b.title);b.classList.toggle("on",on);document.body.classList.toggle("bzr-off",!on)}lab();
  b.onclick=function(){on=!on;try{localStorage.setItem(K,on?"1":"0")}catch(e){}lab();speak(on?"Dotknij niebieskiego głośniczka, a przeczytam nazwę.":"Wyłączone.")};document.body.appendChild(b)}
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",btn);else btn();
})();
