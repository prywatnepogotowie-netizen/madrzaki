/* Bystrzaki – „Kto dziś gra?” na wejściu: dziecko wybiera SWOJE ZWIERZĄTKO (nie musi umieć czytać).
   Lektor mówi, co zrobić, i wita dziecko po imieniu. Pokazujemy raz na wizytę (po bramce z kółkiem i krzyżykiem). */
(function(){
 var SS=window.sessionStorage,K="bystrzaki-kto";
 function seen(){try{return SS.getItem(K)==="1"}catch(e){return false}}
 function mark(){try{SS.setItem(K,"1")}catch(e){}}
 function say(t){try{speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(t);u.lang="pl-PL";u.rate=.95;speechSynthesis.speak(u)}catch(e){}}
 function esc(s){return String(s||"").replace(/[<>&"]/g,"")}
 function shrink(file,cb){var r=new FileReader();r.onload=function(){var im=new Image();im.onload=function(){var c=document.createElement("canvas"),z=220;c.width=c.height=z;var m=Math.min(im.width,im.height);c.getContext("2d").drawImage(im,(im.width-m)/2,(im.height-m)/2,m,m,0,0,z,z);cb(c.toDataURL("image/jpeg",.8))};im.onerror=function(){alert("Nie udało się wczytać tego zdjęcia. Spróbuj inne.")};im.src=r.result};r.readAsDataURL(file)}
 function pickPhoto(){}
 document.addEventListener("change",function(e){var t=e.target;if(!t||t.type!=="file"||!t.closest)return;var L=t.closest("label[data-k]");if(!L||!t.closest("#bzkto"))return;
  var f=t.files&&t.files[0],k=L.dataset.k,B=window.Bystrzaki;t.value="";if(!f||!B)return;var nmI=document.querySelector("#bzkto #bzkn"),nm=nmI?nmI.value.trim():"";
  shrink(f,function(u){
   if(k==="first"){var c=B.current();B.setFoto(c.id,u);B.rename(nm,c.a||"🦉");say("Super! Zaczynamy!");setTimeout(function(){location.reload()},900);return}
   if(k==="new"){try{SS.setItem("bystrzaki-kto-foto",u);SS.setItem("bystrzaki-kto-hi","1")}catch(x){}say("Super!");B.add(nm,AV[Math.floor(Math.random()*AV.length)]);return}
   B.setFoto(k,u);var c2=document.querySelector('#bzkto .pp[data-id="'+k+'"]');if(c2){var old=c2.querySelector("img,span");if(old)old.outerHTML=face({id:k},B)}
   var a=document.querySelector("#bzp .a");if(a&&B.current().id===k)a.innerHTML=B.avHtml(B.current());say("Piękne zdjęcie!")})},true);
 function face(p,B){var f=B.foto&&B.foto(p.id);return f?'<img src="'+f+'" style="width:92px;height:92px;border-radius:50%;object-fit:cover;display:block;margin:0 auto 4px;border:4px solid #ffd166">':'<span>'+p.a+'</span>'}
 var AV=["🦉","🦊","🐻","🐼","🐯","🦁","🐸","🐵","🐰","🐶","🐱","🦄","🐲","🤖","🚀","⚽","🏀","🦖"];
 function css(){var s=document.createElement("style");s.textContent=
  "#bzkto{position:fixed;inset:0;z-index:10040;background:linear-gradient(160deg,#ffd166,#ff8fab 55%,#7b5cff);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:18px;font-family:'Baloo 2',system-ui,sans-serif;color:#fff;text-align:center;overflow:auto}"+
  "#bzkto h2{margin:0;font-size:32px;text-shadow:0 2px 0 rgba(0,0,0,.15)}#bzkto p{margin:4px 0 14px;font-size:18px}"+
  "#bzkto .ear{font-size:30px;border:none;background:rgba(255,255,255,.3);border-radius:50%;width:56px;height:56px;cursor:pointer;margin-bottom:8px}"+
  "#bzkto .ps{display:flex;flex-wrap:wrap;gap:14px;justify-content:center;max-width:560px}"+
  "#bzkto .pp{border:none;background:#fff;border-radius:28px;width:130px;padding:12px 6px 10px;cursor:pointer;box-shadow:0 6px 0 rgba(0,0,0,.15);color:#2b2d42;font:800 18px 'Baloo 2',system-ui}"+
  "#bzkto .pp{display:inline-block}#bzkto .pp span{display:block;font-size:72px;line-height:1.05}#bzkto .pp:active{transform:scale(.95)}"+
  "#bzkto .pp.hi{outline:6px solid #06d6a0;transform:scale(1.06)}"+
  "#bzkto .av{display:grid;grid-template-columns:repeat(6,1fr);gap:8px;max-width:520px;width:100%}"+
  "#bzkto .av button{border:none;background:#fff;border-radius:18px;font-size:40px;padding:8px 0;cursor:pointer;box-shadow:0 4px 0 rgba(0,0,0,.12)}"+
  "#bzkto .small{margin-top:16px;display:flex;gap:10px;flex-wrap:wrap;justify-content:center}"+
  "#bzkto .small button{border:none;border-radius:999px;background:rgba(255,255,255,.9);color:#2b2d42;font:800 15px system-ui;padding:9px 14px;cursor:pointer}"+
  "#bzkto .pp{position:relative}#bzkto .cam{display:flex;align-items:center;justify-content:center;position:absolute;top:-8px;right:-8px;width:40px;height:40px;border-radius:50%;border:none;background:#2b2d42;color:#fff;font-size:20px;cursor:pointer;box-shadow:0 3px 0 rgba(0,0,0,.2)}"+
  "#bzkto .bigcam{display:inline-block;position:relative;border:none;border-radius:999px;background:#fff;color:#2b2d42;font:800 18px 'Baloo 2',system-ui;padding:12px 20px;margin:0 0 12px;cursor:pointer;box-shadow:0 4px 0 rgba(0,0,0,.12)}"+
  "#bzkto .lens{width:190px;height:190px;border-radius:50%;overflow:hidden;border:7px solid #fff;box-shadow:0 6px 0 rgba(0,0,0,.15);margin:6px auto 6px;background:#2b2d42}#bzkto .lens video{width:100%;height:100%;object-fit:cover;transform:scaleX(-1)}"+
  "#bzkto #bzks{font-size:22px;font-weight:800;margin:4px 0 8px}#bzkto .skip{border:none;border-radius:999px;background:#fff;color:#2b2d42;font:800 22px 'Baloo 2',system-ui;padding:10px 30px;cursor:pointer;box-shadow:0 5px 0 rgba(0,0,0,.15)}"+
  "#bzkto input{font:700 18px system-ui;padding:10px 12px;border-radius:12px;border:none;width:220px;margin-top:10px}";
  document.head.appendChild(s)}
 function show(){var B=window.Bystrzaki;if(!B||!B.list)return;mark();css();var list=B.list(),cur=B.current(),d=document.createElement("div");d.id="bzkto";
  var named=list.filter(function(p){return p.n});
  if(!named.length){ // pierwszy raz: dziecko wybiera swoje zwierzątko
   d.innerHTML='<button class="ear" id="bzke" aria-label="Posłuchaj">👂</button><h2>Wybierz swoje zwierzątko!</h2><p>To będzie Twój znaczek w grach 🌟</p><label class="bigcam" id="bzkf" data-k="first">📷 albo zrób zdjęcie<input type="file" accept="image/*" style="position:absolute;left:0;top:0;width:100%;height:100%;opacity:0;font-size:40px;cursor:pointer;z-index:2;-webkit-appearance:none"></label><div class="av">'+AV.map(function(a){return '<button data-a="'+a+'">'+a+'</button>'}).join("")+'</div>'+
    '<input id="bzkn" maxlength="14" placeholder="Imię – wpisuje rodzic"><div class="small"><button id="bzkx">Pomiń</button></div>';
   var msg="Wybierz swoje zwierzątko. To będzie twój znaczek w grach.";
   document.body.appendChild(d);say(msg);
   d.addEventListener("click",function(e){var t=e.target;if(t.id==="bzke"){say(msg);return}if(t.id==="bzkx"){d.remove();return}
    if(t.id==="bzkf"){return;pickPhoto(function(u){B.setFoto(cur.id,u);B.rename(d.querySelector("#bzkn").value.trim(),cur.a||"🦉");say("Super! Zaczynamy!");setTimeout(function(){location.reload()},900)});return}
    if(t.dataset&&t.dataset.a){B.rename(d.querySelector("#bzkn").value.trim(),t.dataset.a);say("Super! Zaczynamy!");setTimeout(function(){location.reload()},900)}});return}
  // kilkoro dzieci albo jedno z imieniem: kto dziś gra?
  var T=window.BZtwarz,face1=T&&T.on();
  d.innerHTML='<button class="ear" id="bzke" aria-label="Posłuchaj">👂</button><h2>Kto dziś gra?</h2>'+
   (face1?'<div class="lens"><video id="bzkv" playsinline muted autoplay></video></div><p id="bzks">👀 Popatrz w aparat</p><button class="skip" id="bzkskip">Pomiń ➡️</button><p style="margin:10px 0 8px">albo dotknij siebie 👇</p>':'<p>Dotknij siebie 👇</p>')+
   '<div class="ps">'+list.map(function(p){return '<div class="pp" role="button" data-id="'+p.id+'">'+face(p,B)+esc(p.n||"…")+'<label class="cam" data-k="'+p.id+'" aria-label="Dodaj zdjęcie">📷<input type="file" accept="image/*" style="position:absolute;left:0;top:0;width:100%;height:100%;opacity:0;font-size:40px;cursor:pointer;z-index:2;-webkit-appearance:none"></label></div>'}).join("")+'</div>'+
   '<div class="small"><button id="bzkn2">➕ Nowe dziecko</button><button id="bzkset">⚙️ Zmień imię / usuń</button>'+(T?(face1?'<button id="bzkoff">🚫 Wyłącz zabawę z aparatem</button>':'<button id="bzkon">📸 Zabawa: poznaj mnie!</button>'):'')+'</div>';
  var msg2=face1?"Kto dziś gra? Popatrz w aparat. Albo dotknij siebie.":"Kto dziś gra? Dotknij siebie.";
  document.body.appendChild(d);say(msg2);
  function pick(p,auto){if(T){if(!auto)T.learn(p.id);T.stop()}var b=d.querySelector('.pp[data-id="'+p.id+'"]');if(b)b.classList.add("hi");
   say("Cześć"+(p.n?", "+p.n:"")+"! Miłej zabawy!");setTimeout(function(){if(p.id!==cur.id)B.switchTo(p.id);else{d.remove();var a=document.querySelector("#bzp .a");if(a&&B.avHtml)a.innerHTML=B.avHtml(p)}},1500)}
  function close(){if(T)T.stop();d.remove()}
  if(face1)T.start(d.querySelector("#bzkv"),function(id){var p=list.filter(function(q){return q.id===id})[0];if(p&&document.body.contains(d))pick(p,true)},function(t){var e=d.querySelector("#bzks");if(e){if(t)e.textContent=t;else{var l=d.querySelector(".lens");if(l)l.style.display="none";e.textContent="";var k=d.querySelector("#bzkskip");if(k)k.style.display="none"}}});
  d.addEventListener("click",function(e){var t=e.target;if(t.id==="bzke"){say(msg2);return}
   if(t.id==="bzkskip"){T.stop();var l=d.querySelector(".lens");if(l)l.remove();t.remove();var st=d.querySelector("#bzks");if(st)st.remove();say("Dotknij siebie.");return}
   if(t.id==="bzkon"){close();consent();return}
   if(t.id==="bzkoff"){T.disable();close();say("Wyłączone.");return}
   if(t.closest&&t.closest("label[data-k]")){e.stopPropagation();return}if(t.dataset&&t.dataset.cam){e.stopPropagation();var cid=t.dataset.cam;pickPhoto(function(u){B.setFoto(cid,u);var c=d.querySelector('.pp[data-id="'+cid+'"]');if(c){var old=c.querySelector("img,span");if(old)old.outerHTML=face({id:cid},B)}say("Piękne zdjęcie!")});return}
   if(t.id==="bzkn2"){close();addKid();return}
   if(t.id==="bzkset"){close();if(window.BZpanel)BZpanel();return}
   var b=t.closest&&t.closest(".pp");if(!b)return;var p=list.filter(function(q){return q.id===b.dataset.id})[0];pick(p,false)})}
 function consent(){var d=document.createElement("div");d.id="bzkto";
  d.innerHTML='<div style="background:#fff;color:#2b2d42;border-radius:24px;padding:18px;max-width:440px;text-align:left;font:500 16px system-ui;line-height:1.45">'+
   '<h3 style="margin:0 0 8px;font:800 22px Baloo\ 2,system-ui">📸 Zabawa: Bystrzaki poznają dziecko!</h3>'+
   '<p style="margin:6px 0">To zabawa dla dzieci: dziecko patrzy w aparat, a sowa woła je po imieniu. Nie trzeba umieć czytać.</p>'+
   '<p style="margin:6px 0">Nie zbieramy żadnych danych. Obraz z aparatu nie jest nigdzie wysyłany ani zapisywany – wszystko dzieje się tylko na tym telefonie.</p>'+
   '<p style="margin:6px 0">Żeby rozpoznać dziecko następnym razem, telefon pamięta tylko kilka liczb o twarzy (bez zdjęcia). Uczy się sam, gdy dziecko dotknie siebie.</p>'+
   '<p style="margin:6px 0">Zawsze jest przycisk „Pomiń”. Wyłączenie zabawy usuwa wszystko.</p>'+
   '<button id="bzkyes" style="display:block;width:100%;margin-top:12px;border:none;border-radius:999px;background:#06d6a0;color:#fff;font:800 18px system-ui;padding:13px;cursor:pointer">✅ Zgadzam się – jestem rodzicem</button>'+
   '<button id="bzkno" style="display:block;width:100%;margin-top:8px;border:none;background:none;font:700 15px system-ui;color:#6b7090;cursor:pointer">Nie teraz</button></div>';
  document.body.appendChild(d);
  d.addEventListener("click",function(e){if(e.target.id==="bzkyes"){window.BZtwarz.enable();d.remove();show()}else if(e.target.id==="bzkno"){d.remove();show()}})}
 function addKid(){var B=window.Bystrzaki,d=document.createElement("div");d.id="bzkto";
  d.innerHTML='<button class="ear" id="bzke">👂</button><h2>Nowy gracz!</h2><input id="bzkn" maxlength="14" placeholder="Imię – wpisuje rodzic" style="margin:6px 0 10px"><p>Zrób zdjęcie albo wybierz zwierzątko</p><label class="bigcam" id="bzkf" data-k="new">📷 Zrób zdjęcie<input type="file" accept="image/*" style="position:absolute;left:0;top:0;width:100%;height:100%;opacity:0;font-size:40px;cursor:pointer;z-index:2;-webkit-appearance:none"></label><div class="av">'+AV.map(function(a){return '<button data-a="'+a+'">'+a+'</button>'}).join("")+'</div><div class="small"><button id="bzkx">Anuluj</button></div>';
  var msg="Nowy gracz! Zrób zdjęcie albo wybierz swoje zwierzątko.";document.body.appendChild(d);say(msg);
  function nm(){return d.querySelector("#bzkn").value.trim()}
  d.addEventListener("click",function(e){var t=e.target;if(t.id==="bzke"){say(msg);return}if(t.id==="bzkx"){d.remove();return}
   if(t.id==="bzkf"){return;pickPhoto(function(u){try{SS.setItem("bystrzaki-kto-foto",u);SS.setItem("bystrzaki-kto-hi","1")}catch(x){}say("Super!");B.add(nm(),AV[Math.floor(Math.random()*AV.length)])});return}
   if(t.dataset&&t.dataset.a){try{SS.setItem("bystrzaki-kto-hi","1")}catch(x){}say("Super!");setTimeout(function(){B.add(nm(),t.dataset.a)},500)}})}
 window.BZkto={show:function(){var o=document.getElementById("bzkto");if(o)o.remove();show()},add:addKid};
 function pending(){var B=window.Bystrzaki;if(!B)return;try{var u=SS.getItem("bystrzaki-kto-foto");if(u){B.setFoto(B.current().id,u);SS.removeItem("bystrzaki-kto-foto");var a=document.querySelector("#bzp .a");if(a)a.innerHTML=B.avHtml(B.current())}
  if(SS.getItem("bystrzaki-kto-hi")){SS.removeItem("bystrzaki-kto-hi");var p=B.current();setTimeout(function(){say("Cześć"+(p.n?", "+p.n:"")+"! Miłej zabawy!")},600)}}catch(e){}}
 function wait(n){pending();if(seen())return;if(document.getElementById("bzbr")){setTimeout(function(){wait(n)},700);return}if(n<20&&!window.Bystrzaki){setTimeout(function(){wait(n+1)},300);return}show()}
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",function(){setTimeout(function(){wait(0)},900)});else setTimeout(function(){wait(0)},900);
})();
