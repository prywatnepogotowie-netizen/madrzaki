/* Bystrzaki – bramka "Wejście tylko dla wyjątkowych": kółko i krzyżyk z sową, raz dziennie */
(function(){
var LS=window.localStorage,KEY="bystrzaki-brama";
function g(k){try{return LS.getItem(k)}catch(e){return null}}
function s(k,v){try{LS.setItem(k,v)}catch(e){}}
function today(){var d=new Date();return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate()}
function say(t){try{var u=new SpeechSynthesisUtterance(t);u.lang="pl-PL";speechSynthesis.speak(u)}catch(e){}}
function who(){try{var m=window.Bystrzaki&&Bystrzaki.current&&Bystrzaki.current();return m&&m.n?String(m.n).replace(/[<>&"]/g,""):""}catch(e){return ""}}
var P1="Wejście tylko dla wyjątkowych! Wygraj z sową w kółko i krzyżyk.",
    P2="Ty grasz gwiazdką. Dotknij kratki.",
    P4="Brawo! Wygrana! Wejście dla wyjątkowych otwarte. Zapraszam!",
    P5="Remis! Prawie się udało. Gramy jeszcze raz!";
var LINES=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
var B,blocks,busy,ov;

function css(){if(document.getElementById("bzbr-css"))return;var st=document.createElement("style");st.id="bzbr-css";
st.textContent="#bzbr{position:fixed;inset:0;z-index:10050;background:linear-gradient(160deg,#4cc9f0,#7b5cff 60%,#ff70a6);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:16px;font-family:'Baloo 2',system-ui,sans-serif;color:#fff;text-align:center;overflow:auto}"+
"#bzbr h2{margin:0 0 4px;font-size:28px;line-height:1.1;text-shadow:0 2px 0 rgba(0,0,0,.15)}#bzbr p{margin:4px 0 12px;font-size:18px}"+
"#bzbr .owl{font-size:64px;line-height:1;animation:bzbo 2s ease-in-out infinite}@keyframes bzbo{50%{transform:translateY(-6px) rotate(-4deg)}}"+
"#bzbr .bd{display:grid;grid-template-columns:repeat(3,92px);grid-template-rows:repeat(3,92px);gap:8px;background:rgba(255,255,255,.35);padding:8px;border-radius:22px}"+
"#bzbr .c{border:none;border-radius:16px;background:#fff;font-size:54px;line-height:1;cursor:pointer;box-shadow:0 4px 0 rgba(0,0,0,.15);display:flex;align-items:center;justify-content:center;padding:0;transition:transform .15s}"+
"#bzbr .c:active{transform:scale(.94)}#bzbr .c.w{background:#ffd166;animation:bzbw .6s ease-in-out 3}@keyframes bzbw{50%{transform:scale(1.12)}}"+
"#bzbr .c span{animation:bzbp .25s ease-out}@keyframes bzbp{from{transform:scale(.2)}to{transform:scale(1)}}"+
"#bzbr .go{margin-top:16px;border:none;border-radius:999px;background:#06d6a0;color:#fff;font:800 24px 'Baloo 2',system-ui;padding:14px 34px;box-shadow:0 5px 0 #049a73;cursor:pointer}"+
"#bzbr .sk{position:absolute;bottom:12px;right:14px;background:none;border:none;color:rgba(255,255,255,.8);font:600 13px system-ui;text-decoration:underline;cursor:pointer}"+
"#bzbr .rp{position:absolute;top:12px;right:12px;border:none;border-radius:50%;width:48px;height:48px;font-size:24px;background:rgba(255,255,255,.3);cursor:pointer}"+
"#bzbr .cf{position:fixed;top:-40px;font-size:28px;pointer-events:none;animation:bzbc linear forwards}@keyframes bzbc{to{transform:translateY(110vh) rotate(540deg)}}"+
"#bzbadge{display:flex;align-items:center;justify-content:center;gap:8px;margin:10px auto;max-width:520px;background:linear-gradient(90deg,#ffd166,#ff9f1c);color:#2b2d42;border-radius:999px;padding:8px 16px;font:800 18px 'Baloo 2',system-ui;box-shadow:0 3px 0 rgba(0,0,0,.12)}"+
"@media(max-width:360px){#bzbr .bd{grid-template-columns:repeat(3,80px);grid-template-rows:repeat(3,80px)}#bzbr .c{font-size:46px}}";
document.head.appendChild(st)}

function draw(win){var bd=ov.querySelector(".bd"),h="";
 for(var i=0;i<9;i++){var v=B[i];h+='<button class="c'+(win&&win.indexOf(i)>=0?" w":"")+'" data-i="'+i+'" aria-label="kratka '+(i+1)+'">'+(v?"<span>"+(v==="x"?"⭐":"🦉")+"</span>":"")+'</button>'}
 bd.innerHTML=h;bd.querySelectorAll(".c").forEach(function(b){b.onclick=function(){tap(+b.dataset.i)}})}
function winOf(p){for(var k=0;k<8;k++){var L=LINES[k];if(B[L[0]]===p&&B[L[1]]===p&&B[L[2]]===p)return L}return null}
function threat(p){/* puste pole, które da graczowi p linię */for(var k=0;k<8;k++){var L=LINES[k],c=0,e=-1;for(var j=0;j<3;j++){if(B[L[j]]===p)c++;else if(!B[L[j]])e=L[j]}if(c===2&&e>=0)return e}return -1}
function empty(){var r=[];for(var i=0;i<9;i++)if(!B[i])r.push(i);return r}
function owlMove(){var em=empty();if(!em.length)return;
 var t=threat("x");
 if(t>=0&&blocks>0){blocks--;B[t]="o";return}
 /* sowa "gra", ale wybiera pole, które najmniej przeszkadza dziecku i nigdy nie kończy swojej linii */
 function dmg(i){if(i===t)return 99;B[i]="o";var w=winOf("o"),tw=threat("o")>=0;B[i]=null;if(w)return 200;var n=tw?20:0;for(var k=0;k<8;k++){var L=LINES[k];if(L.indexOf(i)>=0&&B[L[0]]!=="o"&&B[L[1]]!=="o"&&B[L[2]]!=="o")n++}return n}
 var best=99,c=[];em.forEach(function(i){var d=dmg(i);if(d<best){best=d;c=[i]}else if(d===best)c.push(i)});
 B[c[Math.floor(Math.random()*c.length)]]="o"}
function tap(i){if(busy||B[i])return;B[i]="x";var w=winOf("x");draw(w);
 if(w)return won(w);
 if(!empty().length)return draw0();
 busy=1;ov.querySelector("p").textContent="🦉 Sowa myśli…";
 setTimeout(function(){owlMove();draw();busy=0;ov.querySelector("p").textContent="Twój ruch ⭐";if(!empty().length)draw0()},650)}
function draw0(){busy=1;ov.querySelector("p").textContent="Remis! Gramy jeszcze raz 🙂";say(P5);setTimeout(function(){newGame(1)},2200)}
function newGame(easy){B=[null,null,null,null,null,null,null,null,null];blocks=0;busy=0;draw();ov.querySelector("p").textContent="Ty grasz ⭐, sowa gra 🦉. Ułóż trzy w rzędzie!"}
function confetti(){var E=["🎉","⭐","🎊","✨","🏅","🦉"];for(var k=0;k<36;k++){var d=document.createElement("div");d.className="cf";d.textContent=E[k%E.length];d.style.left=Math.random()*100+"vw";d.style.animationDuration=(1.8+Math.random()*1.8)+"s";d.style.animationDelay=(Math.random()*.6)+"s";ov.appendChild(d)}}
function won(w){busy=1;s(KEY,today());var n=who();
 ov.querySelector("h2").textContent="🏅 Brawo"+(n?", "+n:"")+"!";
 ov.querySelector("p").textContent="Wygrana! Wejście dla wyjątkowych otwarte 🎉";
 var b=document.createElement("button");b.className="go";b.textContent="🚀 Wchodzę!";b.onclick=close;ov.querySelector(".bd").after(b);
 var sk=ov.querySelector(".sk");if(sk)sk.remove();
 confetti();say(P4);badge()}
function close(){if(ov){ov.remove();ov=null}document.documentElement.style.overflow=""}
function badge(){if(g(KEY)!==today()||document.getElementById("bzbadge"))return;var n=who(),c=document.getElementById("cont");
 var d=document.createElement("div");d.id="bzbadge";d.innerHTML="🏅 Bystrzak dnia"+(n?": "+n:"")+" 🦉";
 if(c&&c.parentNode)c.parentNode.insertBefore(d,c);else{var m=document.querySelector("main")||document.body;m.insertBefore(d,m.firstChild)}}
function open(){css();ov=document.createElement("div");ov.id="bzbr";
 ov.innerHTML='<button class="rp" aria-label="Posłuchaj">🔊</button><div class="owl">🦉</div><h2>Wejście tylko dla wyjątkowych!</h2><p></p><div class="bd"></div><button class="sk">Pomiń (dla rodzica)</button>';
 document.body.appendChild(ov);document.documentElement.style.overflow="hidden";
 ov.querySelector(".rp").onclick=function(){say(P1);setTimeout(function(){say(P2)},50)};
 ov.querySelector(".sk").onclick=function(){s(KEY+"-pomin",today());close()};
 newGame();say(P1)}
function init(){css();badge();
 if(/[?&]nobrama/.test(location.search))return;
 if(g(KEY)===today()||g(KEY+"-pomin")===today())return;
 open()}
window.BystrzakiBrama={open:open};
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
