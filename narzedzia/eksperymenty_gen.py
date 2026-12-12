h=open('/home/claude/tts/new/head.html').read()
css=r'''
.lab{display:grid;grid-template-columns:1fr;gap:12px}
.bk{position:relative;width:220px;height:260px;margin:46px auto 0}
.glass{position:absolute;left:20px;right:20px;top:30px;bottom:0;border:6px solid #9fb3c8;border-top:none;border-radius:0 0 34px 34px;overflow:visible;background:rgba(255,255,255,.55)}
.water{position:absolute;left:0;right:0;bottom:0;height:62%;background:#8fd3ff;border-radius:0 0 28px 28px;transition:background 1.2s,height 1s;overflow:hidden}
.oil{position:absolute;left:0;right:0;height:0;background:#f4d35e;transition:height 1s,bottom 1s;opacity:.95}
.obj{position:absolute;font-size:38px;left:50%;transform:translateX(-50%);transition:bottom 1.4s cubic-bezier(.3,1.4,.6,1),opacity 1.2s,left 1s;bottom:100%;z-index:3}
.bub{position:absolute;bottom:0;width:10px;height:10px;border-radius:50%;border:2px solid #fff;background:rgba(255,255,255,.35);animation:bub 1.6s linear forwards;z-index:4}
@keyframes bub{to{transform:translateY(-180px);opacity:0}}
.foam{position:absolute;border-radius:50%;background:#fff;box-shadow:0 0 0 2px #e6eef5;animation:foam 2.2s ease-out forwards;z-index:5}
@keyframes foam{0%{transform:translateY(0) scale(.2)}60%{transform:translateY(-95px) scale(1.1)}100%{transform:translateY(-80px) scale(1)}}
.jet{position:absolute;left:50%;bottom:60%;width:14px;height:14px;border-radius:50%;background:#7a4a2a;animation:jet 1.4s ease-out forwards;z-index:5}
@keyframes jet{0%{transform:translate(0,0)}50%{transform:translate(var(--x),-230px)}100%{transform:translate(calc(var(--x)*2),-60px);opacity:0}}
.dance{animation:dance 1.2s ease-in-out infinite alternate}@keyframes dance{0%{margin-bottom:0}100%{margin-bottom:120px}}
.shelf{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.ing{width:78px;border:3px solid #fff;border-radius:18px;background:#fff;box-shadow:0 4px 0 rgba(0,0,0,.1);cursor:pointer;padding:6px 2px;font:700 12.5px Andika;color:var(--ink)}
.ing .e{font-size:32px;display:block;line-height:1.1}.ing.on{border-color:#7c5cc4;background:#f1ebff;transform:translateY(-3px)}
.ing.used{opacity:.4}
.inbk{text-align:center;font:800 18px "Baloo 2";min-height:28px}
.res{background:#fff;border-radius:22px;padding:14px;box-shadow:0 6px 0 rgba(0,0,0,.08);text-align:center}
.res h3{margin:0 0 4px;font-size:24px}.res p{margin:6px 0;font-size:17px;line-height:1.4}
.why{background:#f1ebff;border-radius:14px;padding:10px;font-size:15.5px!important}
.safe{font-size:14px!important;color:#9a4b00}
.opts{display:flex;flex-direction:column;gap:8px;max-width:420px;margin:8px auto}
.opts .btn{font-size:17px;text-align:left}
.book{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px}
.book div{background:#fff;border-radius:14px;padding:8px;font-size:14px;box-shadow:0 3px 0 rgba(0,0,0,.08)}
.book div.no{opacity:.45}
'''
js=r'''
// Laboratorium Bystrzaków – eksperymenty z kubkiem wody. Mówi tylko nagrane zdania lektorki.
var ING={
 ocet:["🍶","ocet"],soda:["🥄","soda"],cytryna:["🍋","cytryna"],olej:["🫒","olej"],jajko:["🥚","jajko"],sol:["🧂","sól"],cukier:["🍬","cukier"],
 nieb:["🔵","niebieska farbka"],zolta:["🟡","żółta farbka"],czer:["🔴","czerwona farbka"],lod:["🧊","lód"],kamien:["🪨","kamyk"],korek:["🪵","patyczek"],
 rodzynki:["🍇","rodzynki"],gaz:["🫧","woda gazowana"],magnes:["🧲","magnes"],spinacz:["📎","spinacz"],plyn:["🧴","płyn do naczyń"],pieprz:["⚫","pieprz"]};
var EX=[
 {k:["ocet","soda"],t:"Wulkan z piany!",fx:{foam:1,bub:30,water:"#e9f2f7"},
  q:["Zrobi się dużo piany i wyleci z kubka","Woda zmieni się w lód","Nic się nie stanie"],
  why:"Ocet jest kwaśny, a soda to zasada. Gdy się spotkają, powstaje gaz – dwutlenek węgla. Tysiące bąbelków gazu robią pianę, która wypływa jak lawa z wulkanu.",safe:1},
 {k:["cytryna","soda"],t:"Musujące bąbelki!",fx:{bub:40,water:"#f6f2b5"},
  q:["Woda zacznie musować i bąbelkować","Cytryna zatonie i zrobi się czerwona","Woda zrobi się gorąca"],
  why:"Sok z cytryny też jest kwaśny jak ocet. Z sodą robi gaz, dlatego woda musuje. Tak samo działają tabletki musujące!",safe:0},
 {k:["olej"],t:"Olej pływa na wodzie",fx:{oil:1},
  q:["Olej zostanie na górze, na wodzie","Olej opadnie na dno","Olej zmiesza się z wodą na żółto"],
  why:"Olej jest lżejszy od wody i nie lubi się z nią mieszać. Dlatego zawsze wypływa na górę i robi żółtą warstwę.",safe:0},
 {k:["jajko"],t:"Jajko tonie",it:{jajko:"bottom"},
  q:["Jajko opadnie na dno","Jajko będzie pływać na górze","Jajko pęknie"],
  why:"Surowe jajko jest cięższe od zwykłej wody, więc tonie. Spróbuj dodać do wody sól i zobacz, co się stanie!",safe:0},
 {k:["jajko","sol"],t:"Jajko pływa!",it:{jajko:"mid",sol:"gone"},
  q:["Jajko wypłynie do góry","Jajko zniknie","Jajko zrobi się niebieskie"],
  why:"Sól rozpuszcza się w wodzie i robi ją „gęstszą”. Słona woda mocniej wypycha jajko do góry. Dlatego w morzu łatwiej się pływa niż w basenie!",safe:0},
 {k:["nieb","zolta"],t:"Woda zrobiła się zielona!",fx:{water:"#4caf50"},it:{nieb:"gone",zolta:"gone"},
  q:["Woda będzie zielona","Woda będzie czerwona","Woda będzie czarna"],why:"Niebieski i żółty to dwa kolory, które razem tworzą zielony. To tak jak trawa i niebo!",safe:0},
 {k:["nieb","czer"],t:"Woda jest fioletowa!",fx:{water:"#8e44ad"},it:{nieb:"gone",czer:"gone"},
  q:["Woda będzie fioletowa","Woda będzie żółta","Woda będzie zielona"],why:"Czerwony i niebieski razem dają fioletowy – kolor śliwek i bakłażanów.",safe:0},
 {k:["zolta","czer"],t:"Woda jest pomarańczowa!",fx:{water:"#f39c12"},it:{zolta:"gone",czer:"gone"},
  q:["Woda będzie pomarańczowa","Woda będzie niebieska","Woda będzie biała"],why:"Żółty i czerwony robią pomarańczowy – jak pomarańcza albo marchewka.",safe:0},
 {k:["lod"],t:"Lód pływa",it:{lod:"top"},
  q:["Kostka lodu będzie pływać","Kostka lodu opadnie na dno","Lód zmieni się w kamień"],
  why:"Kiedy woda zamarza, robi się trochę większa i lżejsza. Dlatego lód pływa, a ryby zimą mogą pływać pod lodem na jeziorze.",safe:0},
 {k:["lod","sol"],t:"Lód topi się szybciej",it:{lod:"melt",sol:"gone"},
  q:["Lód będzie topnieć szybciej","Lód urośnie","Lód zrobi się zielony"],
  why:"Sól sprawia, że lód topnieje nawet w mrozie. Dlatego zimą posypuje się solą chodniki i ulice.",safe:0},
 {k:["kamien","korek"],t:"Jedno tonie, drugie pływa",it:{kamien:"bottom",korek:"top"},
  q:["Kamyk opadnie, a patyczek będzie pływać","Oba zatoną","Oba będą pływać"],
  why:"Kamyk jest ciężki jak na swój rozmiar, więc tonie. Drewno ma w środku mnóstwo malutkich dziurek z powietrzem, dlatego pływa – tak jak drewniane łódki.",safe:0},
 {k:["cukier"],t:"Cukier zniknął!",it:{cukier:"gone"},
  q:["Cukier się rozpuści i zniknie","Cukier będzie pływał","Woda zrobi się różowa"],
  why:"Cukier rozpuszcza się w wodzie – rozpada się na malutkie kawałeczki, których nie widać. Ale gdybyś spróbował, woda byłaby słodka!",safe:0},
 {k:["rodzynki","gaz"],t:"Rodzynki tańczą!",it:{rodzynki:"dance",gaz:"gone"},fx:{bub:40},
  q:["Rodzynki będą skakać w górę i w dół","Rodzynki się rozpuszczą","Rodzynki zrobią się większe od kubka"],
  why:"Bąbelki gazu przyklejają się do rodzynek jak małe baloniki i wynoszą je do góry. Na górze bąbelki pękają i rodzynki opadają. I tak w kółko!",safe:0},
 {k:["rodzynki"],t:"Rodzynki toną",it:{rodzynki:"bottom"},
  q:["Rodzynki opadną na dno","Rodzynki będą pływać","Rodzynki będą tańczyć"],why:"Rodzynki są cięższe od wody. Spróbuj dodać wodę gazowaną – wtedy stanie się coś ciekawego!",safe:0},
 {k:["magnes","spinacz"],t:"Spinacz skacze do magnesu!",it:{magnes:"top",spinacz:"stick"},
  q:["Spinacz przyczepi się do magnesu","Magnes się rozpuści","Nic się nie stanie"],
  why:"Magnes przyciąga rzeczy z żelaza, np. spinacze i gwoździe. Przyciąga nawet przez wodę! Drewna i plastiku nie przyciąga.",safe:0},
 {k:["pieprz","plyn"],t:"Pieprz ucieka!",it:{pieprz:"run",plyn:"gone"},
  q:["Pieprz ucieknie na brzegi kubka","Pieprz zatonie od razu","Woda zrobi się czarna"],
  why:"Na powierzchni wody jest coś jak cieniutka, napięta skórka. Płyn do naczyń ją „rozrywa” i skórka ucieka na boki, ciągnąc za sobą pieprz.",safe:0}
];
var KB="bystrzaki-lab",found={};try{found=JSON.parse(ls(KB)||"{}")}catch(e){}
var sel=[],cur=null;
function key(a){return a.slice().sort().join("+")}
function find(a){var k=key(a);for(var i=0;i<EX.length;i++)if(key(EX[i].k)===k)return i;return -1}
function menu(){var n=Object.keys(found).length;
 app.innerHTML='<p class="hello">🧪 Witaj w laboratorium! Wrzuć coś do kubka z wodą, zgadnij, co się stanie, i sprawdź!</p>'+
 '<div class="row"><button class="btn main" onclick="lab()">🧪 Eksperymentuj</button><button class="btn" onclick="book()">📒 Odkrycia '+n+'/'+EX.length+'</button></div>'+
 '<div class="parent"><b>Dla rodzica:</b> dziecko łączy składniki, najpierw zgaduje wynik, potem ogląda animację i krótkie wyjaśnienie. Większość doświadczeń można powtórzyć w kuchni – zawsze razem z dorosłym. Gra uczy przewidywania, obserwacji i pierwszych pojęć z fizyki i chemii.</div>';say("Gotowy do zabawy?")}
var GEN=0;
function lab(){sel=[];GEN++;app.innerHTML='<div class="top"><button class="btn" onclick="menu()">⬅</button><h2>🧪 Laboratorium</h2></div>'+
 '<div class="bk" id="bk"><div class="glass"><div class="water" id="wt"><div class="oil" id="oil"></div></div></div></div>'+
 '<div class="inbk" id="inbk">Kubek z wodą 💧 – wybierz 1 albo 2 rzeczy</div>'+
 '<div class="row"><button class="btn main" id="go" onclick="mix()" disabled>🥄 Mieszaj!</button><button class="btn" onclick="lab()">🔄 Nowy kubek</button></div>'+
 '<div id="out"></div><div class="shelf" id="sh"></div>';
 var sh=document.getElementById("sh");Object.keys(ING).forEach(function(k){var b=document.createElement("button");b.className="ing";b.id="i-"+k;b.innerHTML='<span class="e">'+ING[k][0]+'</span>'+ING[k][1];b.onclick=function(){tog(k)};sh.appendChild(b)})}
function tog(k){var i=sel.indexOf(k);if(i>=0)sel.splice(i,1);else{if(sel.length>=2)sel.shift();sel.push(k)}
 Object.keys(ING).forEach(function(x){document.getElementById("i-"+x).classList.toggle("on",sel.indexOf(x)>=0)});
 document.getElementById("inbk").textContent=sel.length?"Do kubka: "+sel.map(function(x){return ING[x][0]+" "+ING[x][1]}).join(" + "):"Kubek z wodą 💧 – wybierz 1 albo 2 rzeczy";
 document.getElementById("go").disabled=!sel.length;document.getElementById("out").innerHTML=""}
function mix(){var i=find(sel);cur=i;var out=document.getElementById("out");document.getElementById("go").disabled=true;document.getElementById("sh").style.display="none";
 if(i<0){drop(sel,{});out.innerHTML='<div class="res"><h3>🤔 Nic ciekawego…</h3><p>Te rzeczy po prostu leżą w wodzie. Spróbuj innego połączenia!</p><p class="why">Podpowiedź: spróbuj '+hint()+'</p></div>';say("Spróbuj jeszcze raz.");return}
 var E=EX[i],o=shuffle(E.q.map(function(t,j){return [t,j]}));
 out.innerHTML='<div class="res"><h3>❓ Co się stanie?</h3><div class="opts">'+o.map(function(x){return '<button class="btn" onclick="guess('+x[1]+',this)">'+x[0]+'</button>'}).join("")+'</div></div>'}
function hint(){var r=EX.filter(function(e){return !found[key(e.k)]});var e=r.length?pick(r):pick(EX);return e.k.map(function(x){return ING[x][0]+" "+ING[x][1]}).join(" + ")}
function guess(j,b){var E=EX[cur],ok=j===0;[].forEach.call(b.parentNode.children,function(x){x.disabled=true});b.classList.add(ok?"good":"wrong");
 if(ok){star(1);say(pick(["Brawo!","Super!","Świetnie!"]))}else say("Spróbuj jeszcze raz.");
 setTimeout(function(){try{document.getElementById("bk").scrollIntoView({behavior:"smooth",block:"start"})}catch(e){}run(E,ok)},700)}
function run(E,ok){var g=GEN,k=key(E.k),nw=!found[k];found[k]=1;ls(KB,JSON.stringify(found));
 drop(E.k,E.it||{});var fx=E.fx||{},wt=document.getElementById("wt");
 setTimeout(function(){if(g!==GEN)return;if(fx.water)wt.style.background=fx.water;if(fx.oil){var o=document.getElementById("oil");o.style.top="0";o.style.height="22%"}
  if(fx.bub)for(var n=0;n<fx.bub;n++)(function(n){setTimeout(function(){var d=document.createElement("div");d.className="bub";d.style.left=rnd(5,90)+"%";var s=rnd(6,14);d.style.width=d.style.height=s+"px";wt.appendChild(d);setTimeout(function(){d.remove()},1700)},n*90)})(n);
  if(fx.foam){var gl=document.querySelector("#bk .glass");for(var n=0;n<26;n++)(function(n){setTimeout(function(){var d=document.createElement("div");d.className="foam";var s=rnd(26,46);d.style.width=d.style.height=s+"px";d.style.left=rnd(-10,80)+"%";d.style.bottom=rnd(40,60)+"%";gl.appendChild(d)},n*70)})(n)}
 },900);
 setTimeout(function(){if(g!==GEN)return;document.getElementById("out").innerHTML='<div class="res"><h3>'+(ok?"✅ ":"👀 ")+E.t+'</h3><p class="why">💡 '+E.why+'</p>'+(E.safe?'<p class="safe">⚠️ W domu rób to tylko z dorosłym, najlepiej na tacy albo w zlewie.</p>':'<p class="safe">🏠 Możesz to sprawdzić w kuchni razem z dorosłym.</p>')+(nw?'<p>📒 Nowe odkrycie! '+Object.keys(found).length+'/'+EX.length+'</p>':'')+'<div class="row"><button class="btn main" onclick="lab()">🧪 Następny eksperyment</button></div></div>';
  if(Object.keys(found).length===EX.length&&nw){star(5);say("Brawo!")}},2600)}
function drop(list,it){var wt=document.getElementById("wt");list.forEach(function(k,i){var d=document.createElement("div");d.className="obj";d.textContent=ING[k][0];d.style.left=(list.length>1?(i?66:34):50)+"%";wt.parentNode.appendChild(d);
 var m=it[k]||"bottom";setTimeout(function(){
  if(m==="bottom")d.style.bottom="2%";else if(m==="top")d.style.bottom="50%";else if(m==="mid")d.style.bottom="30%";
  else if(m==="gone"){d.style.bottom="30%";setTimeout(function(){d.style.opacity="0"},900)}
  else if(m==="melt"){d.style.bottom="50%";setTimeout(function(){d.style.transition="transform 2.5s,opacity 2.5s,bottom 1s";d.style.transform="translateX(-50%) scale(.3)";d.style.opacity=".2"},900)}
  else if(m==="dance"){d.style.bottom="3%";setTimeout(function(){d.classList.add("dance")},1400)}
  else if(m==="stick"){d.style.bottom="30%";setTimeout(function(){d.style.left="66%";d.style.bottom="52%"},1300)}
  else if(m==="run"){d.style.bottom="56%";d.style.fontSize="22px";setTimeout(function(){d.style.left="6%";var e=d.cloneNode(true);e.style.left="50%";wt.parentNode.appendChild(e);setTimeout(function(){e.style.left="94%"},50)},1500)}
 },60+i*250)})}
function book(){app.innerHTML='<div class="top"><button class="btn" onclick="menu()">⬅</button><h2>📒 Moje odkrycia</h2></div><div class="book">'+EX.map(function(e){var f=found[key(e.k)];return '<div class="'+(f?"":"no")+'">'+e.k.map(function(x){return ING[x][0]}).join(" + ")+'<br><b>'+(f?e.t:"❓ jeszcze nie odkryte")+'</b></div>'}).join("")+'</div>'}
menu();
'''
s=h
for k,v in dict(TITLE='Eksperymenty dla dzieci – laboratorium online: co się stanie? – Bystrzaki',DESC='Gra z eksperymentami dla dzieci: wrzuć ocet i sodę, jajko i sól, olej, magnes – zgadnij, co się stanie, i zobacz wynik z prostym wyjaśnieniem. Doświadczenia do powtórzenia w domu.',FILE='eksperymenty.html',H1='🧪 Laboratorium',SK='bystrzaki-lab-stars',BG='#f3effd',CSS=css).items(): s=s.replace('%'+k+'%',v)
s+=js+'\n</script>\n<script src="../glos.js"></script>\n</body>\n</html>\n'
open('/home/claude/gh-madrzaki/gry/eksperymenty.html','w').write(s)
