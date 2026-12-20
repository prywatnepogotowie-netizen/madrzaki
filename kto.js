/* Bystrzaki – „Kto dziś gra?” na wejściu: dziecko wybiera SWOJE ZWIERZĄTKO (nie musi umieć czytać).
   Lektor mówi, co zrobić, i wita dziecko po imieniu. Pokazujemy raz na wizytę (po bramce z kółkiem i krzyżykiem). */
(function(){
 var SS=window.sessionStorage,K="bystrzaki-kto";
 function seen(){try{return SS.getItem(K)==="1"}catch(e){return false}}
 function mark(){try{SS.setItem(K,"1")}catch(e){}}
 function say(t){try{speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(t);u.lang="pl-PL";u.rate=.95;speechSynthesis.speak(u)}catch(e){}}
 function esc(s){return String(s||"").replace(/[<>&"]/g,"")}
 var AV=["🦉","🦊","🐻","🐼","🐯","🦁","🐸","🐵","🐰","🐶","🐱","🦄","🐲","🤖","🚀","⚽","🏀","🦖"];
 function css(){var s=document.createElement("style");s.textContent=
  "#bzkto{position:fixed;inset:0;z-index:10040;background:linear-gradient(160deg,#ffd166,#ff8fab 55%,#7b5cff);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:18px;font-family:'Baloo 2',system-ui,sans-serif;color:#fff;text-align:center;overflow:auto}"+
  "#bzkto h2{margin:0;font-size:32px;text-shadow:0 2px 0 rgba(0,0,0,.15)}#bzkto p{margin:4px 0 14px;font-size:18px}"+
  "#bzkto .ear{font-size:30px;border:none;background:rgba(255,255,255,.3);border-radius:50%;width:56px;height:56px;cursor:pointer;margin-bottom:8px}"+
  "#bzkto .ps{display:flex;flex-wrap:wrap;gap:14px;justify-content:center;max-width:560px}"+
  "#bzkto .pp{border:none;background:#fff;border-radius:28px;width:130px;padding:12px 6px 10px;cursor:pointer;box-shadow:0 6px 0 rgba(0,0,0,.15);color:#2b2d42;font:800 18px 'Baloo 2',system-ui}"+
  "#bzkto .pp span{display:block;font-size:72px;line-height:1.05}#bzkto .pp:active{transform:scale(.95)}"+
  "#bzkto .pp.hi{outline:6px solid #06d6a0;transform:scale(1.06)}"+
  "#bzkto .av{display:grid;grid-template-columns:repeat(6,1fr);gap:8px;max-width:520px;width:100%}"+
  "#bzkto .av button{border:none;background:#fff;border-radius:18px;font-size:40px;padding:8px 0;cursor:pointer;box-shadow:0 4px 0 rgba(0,0,0,.12)}"+
  "#bzkto .small{margin-top:16px;display:flex;gap:10px;flex-wrap:wrap;justify-content:center}"+
  "#bzkto .small button{border:none;border-radius:999px;background:rgba(255,255,255,.9);color:#2b2d42;font:800 15px system-ui;padding:9px 14px;cursor:pointer}"+
  "#bzkto input{font:700 18px system-ui;padding:10px 12px;border-radius:12px;border:none;width:220px;margin-top:10px}";
  document.head.appendChild(s)}
 function show(){var B=window.Bystrzaki;if(!B||!B.list)return;mark();css();var list=B.list(),cur=B.current(),d=document.createElement("div");d.id="bzkto";
  var named=list.filter(function(p){return p.n});
  if(!named.length){ // pierwszy raz: dziecko wybiera swoje zwierzątko
   d.innerHTML='<button class="ear" id="bzke" aria-label="Posłuchaj">👂</button><h2>Wybierz swoje zwierzątko!</h2><p>To będzie Twój znaczek w grach 🌟</p><div class="av">'+AV.map(function(a){return '<button data-a="'+a+'">'+a+'</button>'}).join("")+'</div>'+
    '<input id="bzkn" maxlength="14" placeholder="Imię – wpisuje rodzic"><div class="small"><button id="bzkx">Pomiń</button></div>';
   var msg="Wybierz swoje zwierzątko. To będzie twój znaczek w grach.";
   document.body.appendChild(d);say(msg);
   d.addEventListener("click",function(e){var t=e.target;if(t.id==="bzke"){say(msg);return}if(t.id==="bzkx"){d.remove();return}
    if(t.dataset&&t.dataset.a){B.rename(d.querySelector("#bzkn").value.trim(),t.dataset.a);say("Super! Zaczynamy!");setTimeout(function(){location.reload()},900)}});return}
  // kilkoro dzieci albo jedno z imieniem: kto dziś gra?
  d.innerHTML='<button class="ear" id="bzke" aria-label="Posłuchaj">👂</button><h2>Kto dziś gra?</h2><p>Dotknij swojego zwierzątka</p><div class="ps">'+
   list.map(function(p){return '<button class="pp" data-id="'+p.id+'"><span>'+p.a+'</span>'+esc(p.n||"…")+'</button>'}).join("")+'</div>'+
   '<div class="small"><button id="bzkn2">➕ Nowe dziecko</button></div>';
  var msg2="Kto dziś gra? Dotknij swojego zwierzątka.";
  document.body.appendChild(d);say(msg2);
  d.addEventListener("click",function(e){var t=e.target;if(t.id==="bzke"){say(msg2);return}
   if(t.id==="bzkn2"){d.remove();var c=document.getElementById("bzp");if(c)c.click();return}
   var b=t.closest&&t.closest(".pp");if(!b)return;var p=list.filter(function(q){return q.id===b.dataset.id})[0];b.classList.add("hi");
   say("Cześć"+(p.n?", "+p.n:"")+"! Miłej zabawy!");setTimeout(function(){if(p.id!==cur.id)B.switchTo(p.id);else d.remove()},1300)})}
 function wait(n){if(seen())return;if(document.getElementById("bzbr")){setTimeout(function(){wait(n)},700);return}if(n<20&&!window.Bystrzaki){setTimeout(function(){wait(n+1)},300);return}show()}
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",function(){setTimeout(function(){wait(0)},900)});else setTimeout(function(){wait(0)},900);
})();
