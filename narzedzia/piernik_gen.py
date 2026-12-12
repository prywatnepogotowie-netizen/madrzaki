h=open('/home/claude/tts/new/head.html').read()
css=r'''
.scene{width:100%;max-width:520px;display:block;margin:0 auto;touch-action:none;user-select:none;-webkit-user-select:none;border-radius:24px;box-shadow:0 6px 0 rgba(0,0,0,.1);background:#fff}
.piece{cursor:grab}.piece.done{cursor:default}
.ghost{fill:none;stroke:#8a5230;stroke-width:3;stroke-dasharray:8 7;opacity:.55}
.ghost.hint{animation:gh .5s 3 alternate}@keyframes gh{to{opacity:1;stroke-width:6;stroke:#ef476f}}
.deco{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:12px auto;max-width:520px}
.deco button{width:62px;height:62px;border-radius:18px;border:3px solid #fff;background:#fff;box-shadow:0 4px 0 rgba(0,0,0,.12);font-size:32px;cursor:pointer;padding:0}
.deco button.on{border-color:#ef476f;background:#fff0f3;transform:translateY(-3px)}
.deco button svg{width:44px;height:44px}
.tools{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin:8px 0}
.msg{text-align:center;font:800 21px "Baloo 2";margin:8px 0;min-height:30px}
@keyframes pp{0%{transform:scale(.2)}70%{transform:scale(1.2)}100%{transform:scale(1)}}
.pop{animation:pp .35s;transform-box:fill-box;transform-origin:center}
'''
js=r'''
// Domek z piernika – Bystrzaki. Mówi tylko zdania nagrane głosem lektorki.
var NS="http://www.w3.org/2000/svg",KEYH="bystrzaki-piernik-domek";
var PIECES=[
 {id:"sciany",n:"Ściany",cx:200,cy:260,svg:'<rect x="110" y="190" width="180" height="140" rx="6" fill="#c98a4b" stroke="#8a5230" stroke-width="3"/><path d="M110 212 Q125 224 140 212 Q155 224 170 212 Q185 224 200 212 Q215 224 230 212 Q245 224 260 212 Q275 224 290 212" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>',g:'<rect x="110" y="190" width="180" height="140" rx="6"/>'},
 {id:"komin",n:"Komin",cx:261,cy:140,svg:'<rect x="245" y="105" width="32" height="70" fill="#e8556b" stroke="#a8324a" stroke-width="3"/><rect x="240" y="97" width="42" height="15" rx="5" fill="#fff"/><path d="M245 130 L277 122 M245 150 L277 142" stroke="#fff" stroke-width="5"/>',g:'<rect x="245" y="105" width="32" height="70"/>',z:0},
 {id:"dach",n:"Dach",cx:200,cy:160,svg:'<polygon points="82,206 200,90 318,206" fill="#6b3e26" stroke="#4a2a18" stroke-width="3" stroke-linejoin="round"/><path d="M82 206 Q97 224 112 206 Q127 224 141 206 Q156 224 171 206 Q186 224 200 206 Q214 224 229 206 Q244 224 259 206 Q274 224 288 206 Q303 224 318 206" fill="#fff" stroke="#fff" stroke-width="3"/><circle cx="200" cy="150" r="20" fill="#fff"/><circle cx="200" cy="150" r="11" fill="#e8556b"/>',g:'<polygon points="82,206 200,90 318,206"/>'},
 {id:"drzwi",n:"Drzwi",cx:200,cy:296,svg:'<path d="M176 330 L176 270 A24 24 0 0 1 224 270 L224 330 Z" fill="#8a5230" stroke="#5a3218" stroke-width="3"/><circle cx="214" cy="302" r="5" fill="#ffd23f"/><path d="M182 280 L218 280" stroke="#fff" stroke-width="4" stroke-linecap="round"/>',g:'<path d="M176 330 L176 270 A24 24 0 0 1 224 270 L224 330 Z"/>'},
 {id:"okno1",n:"Okno",cx:146,cy:247,svg:'<rect x="122" y="225" width="48" height="44" rx="4" fill="#ffe9a8" stroke="#fff" stroke-width="6"/><path d="M146 225 L146 269 M122 247 L170 247" stroke="#fff" stroke-width="5"/>',g:'<rect x="122" y="225" width="48" height="44"/>'},
 {id:"okno2",n:"Okno",cx:254,cy:247,svg:'<rect x="230" y="225" width="48" height="44" rx="4" fill="#ffe9a8" stroke="#fff" stroke-width="6"/><path d="M254 225 L254 269 M230 247 L278 247" stroke="#fff" stroke-width="5"/>',g:'<rect x="230" y="225" width="48" height="44"/>'}
];
var DECO={
 c1:'<circle r="11" fill="#e8556b" stroke="#fff" stroke-width="3"/>',
 c2:'<circle r="11" fill="#6cc56a" stroke="#fff" stroke-width="3"/>',
 c3:'<circle r="11" fill="#5aa7e0" stroke="#fff" stroke-width="3"/>',
 c4:'<circle r="11" fill="#ffd23f" stroke="#fff" stroke-width="3"/>',
 zelek:'<path d="M-12 8 A12 14 0 0 1 12 8 Z" fill="#b197fc" stroke="#fff" stroke-width="2"/>',
 lizak:'<rect x="-2" y="4" width="4" height="26" fill="#fff" stroke="#ccc"/><circle r="15" fill="#e8556b"/><path d="M0 0 m-9 0 a9 9 0 1 1 9 9 a5 5 0 1 1 -5 -5" fill="none" stroke="#fff" stroke-width="4"/>',
 laska:'<path d="M-6 24 L-6 -6 A9 9 0 0 1 12 -6" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/><path d="M-6 24 L-6 -6 A9 9 0 0 1 12 -6" fill="none" stroke="#e8556b" stroke-width="8" stroke-dasharray="6 6" stroke-linecap="round"/>',
 ludzik:'<g fill="#c98a4b" stroke="#fff" stroke-width="2.5"><circle cy="-14" r="9"/><path d="M-8 -5 L-18 2 L-15 7 L-7 2 L-10 20 L-4 22 L0 10 L4 22 L10 20 L7 2 L15 7 L18 2 L8 -5 Z"/></g><circle cx="-3" cy="-15" r="1.6" fill="#4a2a18"/><circle cx="3" cy="-15" r="1.6" fill="#4a2a18"/><circle cy="2" r="2" fill="#e8556b"/><circle cy="9" r="2" fill="#6cc56a"/>',
 gwiazda:'<polygon points="0,-15 4,-5 15,-5 6,2 9,13 0,6 -9,13 -6,2 -15,-5 -4,-5" fill="#ffd23f" stroke="#fff" stroke-width="2.5" stroke-linejoin="round"/>',
 serce:'<path d="M0 12 C-18 0 -12 -14 0 -6 C12 -14 18 0 0 12 Z" fill="#f08fb0" stroke="#fff" stroke-width="2.5"/>',
 platek:'<g stroke="#fff" stroke-width="3" stroke-linecap="round"><path d="M0 -13 L0 13 M-11 -7 L11 7 M-11 7 L11 -7"/></g>',
 lukier:'<path d="M-16 0 Q-8 10 0 0 Q8 10 16 0" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>'
};
var DORD=["c1","c2","c3","c4","zelek","lizak","laska","ludzik","gwiazda","serce","lukier","platek"];
var st,svg,sel=null,placed=0,decos=[];
function el(t,a,html){var e=document.createElementNS(NS,t);for(var k in a)e.setAttribute(k,a[k]);if(html)e.innerHTML=html;return e}
function load(){try{return JSON.parse(ls(KEYH)||"null")}catch(e){return null}}
function save(){ls(KEYH,JSON.stringify({d:decos,s:snowOn}))}
var snowOn=false;
function sceneBase(){return '<defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fd3f5"/><stop offset="1" stop-color="#dff1fb"/></linearGradient></defs>'+
 '<rect width="400" height="400" fill="url(#sk)"/><circle cx="345" cy="55" r="30" fill="#ffd23f"/>'+
 '<g fill="#fff"><ellipse cx="80" cy="60" rx="42" ry="16"/><ellipse cx="108" cy="48" rx="26" ry="16"/><ellipse cx="250" cy="38" rx="34" ry="12"/></g>'+
 '<rect y="318" width="400" height="82" fill="#9ccf7a"/><polygon points="188,330 160,400 240,400 212,330" fill="#e8c9a0"/>'+
 '<rect x="28" y="250" width="14" height="80" fill="#8a5230"/><polygon points="35,120 -8,270 78,270" fill="#3f8a5a"/>'+
 '<rect x="358" y="250" width="14" height="80" fill="#8a5230"/><polygon points="365,130 322,270 408,270" fill="#3f8a5a"/>'}
function menu(){
 var d=load();app.innerHTML='<p class="hello">🏠 Zbuduj domek z piernika jak Jaś i Małgosia, a potem udekoruj go słodyczami!</p><div class="row"><button class="btn main" onclick="build()">🔨 Buduję nowy domek</button>'+(d&&d.d&&d.d.length?'<button class="btn" onclick="decorate(true)">🍬 Mój domek</button>':'')+'</div>'+
 '<div class="parent"><b>Dla rodzica:</b> dziecko przeciąga części domku na przerywane kontury (ćwiczy dopasowanie kształtów i precyzję ruchu), a potem ozdabia go cukierkami, lukrem i śniegiem. Domek zapisuje się na tym urządzeniu.</div>';
 say("Gotowy do zabawy?")}
function build(){
 placed=0;app.innerHTML='<div class="top"><button class="btn" onclick="menu()">⬅</button><h2>🔨 Zbuduj domek</h2></div><div class="msg" id="msg">Przeciągnij części na swoje miejsca 👇</div><svg class="scene" id="sc" viewBox="0 0 400 560"></svg>';
 svg=document.getElementById("sc");svg.innerHTML=sceneBase()+'<rect y="400" width="400" height="160" fill="#fff4e6"/>';
 var gh=el("g",{});PIECES.forEach(function(p){var g=el("g",{"class":"ghost",id:"gh-"+p.id},p.g);gh.appendChild(g)});svg.appendChild(gh);
 var layer=el("g",{id:"layer"});svg.appendChild(layer);
 var slots=[[70,445],[200,445],[330,445],[70,515],[200,515],[330,515]];
 shuffle(PIECES).forEach(function(p,i){var g=el("g",{"class":"piece",id:"pc-"+p.id},p.svg);p.home=slots[i];p.hs=p.id=="dach"?.42:p.id=="sciany"?.45:.75;p.done=false;p.g=g;setT(p,p.home[0],p.home[1],p.hs);layer.appendChild(g);drag(p)});
 order()}
function setT(p,x,y,s){p.x=x;p.y=y;p.s=s;p.g.setAttribute("transform","translate("+x+","+y+") scale("+s+") translate("+(-p.cx)+","+(-p.cy)+")")}
function order(){var L=document.getElementById("layer");
 // gotowe części w kolejności warstw: komin pod dachem, okna i drzwi na ścianach
 var dn=["komin","dach","sciany","drzwi","okno1","okno2"].map(function(id){return PIECES.filter(function(q){return q.id===id})[0]}).filter(function(p){return p.done});
 dn.forEach(function(p){L.appendChild(p.g)});PIECES.filter(function(p){return !p.done}).forEach(function(p){L.appendChild(p.g)})}
function pt(e){var r=svg.getBoundingClientRect();return [(e.clientX-r.left)/r.width*400,(e.clientY-r.top)/r.height*560]}
var DR=null;
function drag(p){p.g.addEventListener("pointerdown",function(e){if(p.done||DR)return;DR=p;var q=pt(e);svg.appendChild(p.g);setT(p,q[0],Math.min(q[1],520),1);e.preventDefault()})}
addEventListener("pointermove",function(e){if(!DR)return;var q=pt(e);setT(DR,q[0],Math.min(q[1],520),1);e.preventDefault()},{passive:false});
function dropUp(e){var p=DR;if(!p)return;DR=null;document.getElementById("layer").appendChild(p.g);
  var d=Math.hypot(p.x-p.cx,p.y-p.cy);
  if(d<70){p.done=true;p.g.classList.add("done");setT(p,p.cx,p.cy,1);document.getElementById("gh-"+p.id).style.display="none";order();placed++;
   if(navigator.vibrate)try{navigator.vibrate(25)}catch(x){}
   if(placed===PIECES.length){star(2);say("Brawo!");document.getElementById("msg").textContent="🎉 Domek stoi! Teraz go udekoruj!";setTimeout(function(){decorate(false)},1300)}
   else{say(pick(["Super!","Świetnie!","Pięknie!"]));document.getElementById("msg").textContent=p.n+" ✔ Zostało: "+(PIECES.length-placed)}}
  else{setT(p,p.home[0],p.home[1],p.hs);var g=document.getElementById("gh-"+p.id);g.classList.remove("hint");void g.getBoundingClientRect();g.classList.add("hint");if(navigator.vibrate)try{navigator.vibrate(60)}catch(x){}}}
addEventListener("pointerup",dropUp);addEventListener("pointercancel",dropUp);
function decorate(keep){
 var d=load();decos=keep&&d?d.d||[]:[];snowOn=keep&&d?!!d.s:false;if(!keep)save();
 var ch=PIECES.filter(function(p){return p.id==="komin"})[0];
 app.innerHTML='<div class="top"><button class="btn" onclick="menu()">⬅</button><h2>🍬 Udekoruj domek</h2></div><div class="msg" id="msg">Wybierz ozdobę i dotknij domku</div>'+
 '<svg class="scene" id="sc" viewBox="0 0 400 400"></svg><div class="deco" id="dk"></div><div class="tools"><button class="btn" onclick="undo()">↩️ Cofnij</button><button class="btn" id="sn" onclick="snow()">❄️ Śnieg</button><button class="btn" onclick="clr()">🧽 Wyczyść</button><button class="btn main" onclick="fin()">✅ Gotowe</button></div>';
 svg=document.getElementById("sc");
 svg.innerHTML=sceneBase()+'<g>'+ch.svg+'</g>'+PIECES.filter(function(p){return p.id!=="komin"}).map(function(p){return '<g>'+p.svg+'</g>'}).join("")+'<g id="snow"></g><g id="dl"></g>';
 var dk=document.getElementById("dk");DORD.forEach(function(k){var b=document.createElement("button");b.innerHTML='<svg viewBox="-20 -20 40 40" style="background:#c98a4b;border-radius:10px">'+DECO[k]+'</svg>';b.onclick=function(){sel=k;[].forEach.call(dk.children,function(x){x.classList.remove("on")});b.classList.add("on");document.getElementById("msg").textContent="Dotknij domku 👆"};dk.appendChild(b)});
 dk.children[0].click();redraw();
 svg.addEventListener("pointerdown",function(e){if(!sel){say("Najpierw coś wybierz.");return}var q=pt4(e);decos.push([sel,Math.round(q[0]),Math.round(q[1]),rnd(-20,20)]);add(decos[decos.length-1],true);save();if(decos.length%6===0)say(pick(["Pięknie!","Super!","Brawo, artysto!"]))})}
function pt4(e){var r=svg.getBoundingClientRect();return [(e.clientX-r.left)/r.width*400,(e.clientY-r.top)/r.height*400]}
function add(d,an){var g=el("g",{transform:"translate("+d[1]+","+d[2]+") rotate("+d[3]+") scale(1.35)"});var i=el("g",an?{"class":"pop"}:{},DECO[d[0]]);g.appendChild(i);document.getElementById("dl").appendChild(g)}
function redraw(){var L=document.getElementById("dl");L.innerHTML="";decos.forEach(function(d){add(d,false)});drawSnow()}
function drawSnow(){var s=document.getElementById("snow");s.innerHTML="";document.getElementById("sn").classList.toggle("on",snowOn);if(!snowOn)return;
 s.innerHTML='<path d="M80 207 Q140 196 200 92 Q260 196 320 207 Q300 214 280 206 Q250 214 230 205 Q200 215 170 205 Q140 214 120 206 Q100 214 80 207 Z" fill="#fff" opacity=".95"/><rect x="240" y="92" width="42" height="12" rx="6" fill="#fff"/><path d="M0 322 Q100 310 200 324 Q300 312 400 322 L400 400 L0 400 Z" fill="#fff" opacity=".9"/><path d="M5 268 Q35 250 80 268 M325 268 Q365 250 405 268" stroke="#fff" stroke-width="10" stroke-linecap="round" fill="none"/>';
 for(var i=0;i<40;i++){var x=(i*97)%400,y=(i*53)%300+6;s.appendChild(el("circle",{cx:x,cy:y,r:2+(i%3),fill:"#fff",opacity:.85}))}}
function snow(){snowOn=!snowOn;drawSnow();save();if(snowOn)say("Super!")}
function undo(){decos.pop();redraw();save()}
function clr(){decos=[];redraw();save()}
function fin(){if(decos.length<3){say("Najpierw coś wybierz.");document.getElementById("msg").textContent="Dodaj jeszcze kilka ozdób 🍬";return}
 star(3);say("Brawo, artysto!");document.getElementById("msg").textContent="🎉 Piękny domek z piernika! +3 ⭐";if(window.BZProfil&&BZProfil.star)try{BZProfil.star(3)}catch(e){}}
menu();
'''
s=h
for k,v in dict(TITLE='Domek z piernika – gra dla dzieci: zbuduj i udekoruj – Bystrzaki',DESC='Świąteczna gra dla dzieci: zbuduj domek z piernika z części, a potem udekoruj go cukierkami, lukrem, lizakami i śniegiem. Za darmo, na telefon i komputer.',FILE='piernik.html',H1='🏠 Domek z piernika',SK='bystrzaki-piernik-stars',BG='#fff4e6',CSS=css).items(): s=s.replace('%'+k+'%',v)
s+=js+'\n</script>\n<script src="../glos.js"></script>\n</body>\n</html>\n'
open('/home/claude/gh-madrzaki/gry/piernik.html','w').write(s)
