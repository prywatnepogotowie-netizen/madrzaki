// Bystrzaki – duże obrazki "koloruj po numerkach" (dane: numerki-duze.json)
(function(){
var D=null,ORD=[],B=null,FREEB=2,KEY="bystrzaki-numerki-duze-v2";try{localStorage.removeItem("bystrzaki-numerki-duze")}catch(e){}
function $(i){return document.getElementById(i)}
function hex(c){return[parseInt(c.substr(1,2),16),parseInt(c.substr(3,2),16),parseInt(c.substr(5,2),16)]}
function decode(p){if(p.reg)return;var b=atob(p.rle),u=new Uint16Array(b.length/2);for(var i=0;i<u.length;i++)u[i]=b.charCodeAt(2*i)|(b.charCodeAt(2*i+1)<<8);
 var n=p.n,reg=new Uint16Array(n*n),k=0;for(var j=0;j<u.length;j+=2){reg.fill(u[j],k,k+u[j+1]);k+=u[j+1]}
 var ed=new Uint8Array(n*n);for(var y=0;y<n;y++)for(var x=0;x<n;x++){var i2=y*n+x,r=reg[i2];if((x+1<n&&reg[i2+1]!==r)||(y+1<n&&reg[i2+n]!==r)||(x>0&&reg[i2-1]!==r)||(y>0&&reg[i2-n]!==r))ed[i2]=1}
 // grubsze kontury jak w kolorowance: poszerzamy linię
 for(var it=0,IT=p.foto?1:2;it<IT;it++){var e2=ed.slice();for(var y=1;y<n-1;y++)for(var x=1;x<n-1;x++){var j=y*n+x;if(!ed[j]&&(ed[j-1]||ed[j+1]||ed[j-n]||ed[j+n]))e2[j]=1}ed=e2}
 p.reg=reg;p.ed=ed;p.rgb=p.pal.map(hex);
 p.cnt=p.pal.map(function(){return 0});p.rc.forEach(function(c){p.cnt[c]++});
 // realistyczne: pomalowane pola pokazują prawdziwe zdjęcie
 if(p.hd&&!p.ph){var ih=new Image();ih.onload=function(){try{var c2=document.createElement("canvas");c2.width=c2.height=n;var x2=c2.getContext("2d");x2.drawImage(ih,0,0,n,n);p.ph=x2.getImageData(0,0,n,n).data;c2.width=c2.height=0;if(B&&B.p===p)draw()}catch(e){}};ih.src=p.hd}
 if(p.ink){var im=new Image();im.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(p.ink);p.inkImg=im;im.onload=function(){if(B&&B.p===p)draw()}}}
function saved(){try{return JSON.parse(localStorage.getItem(KEY)||"{}")}catch(e){return{}}}
function store(id,f){var s=saved();s[id]=f;try{localStorage.setItem(KEY,JSON.stringify(s))}catch(e){}}
function stateOf(id,p){var s=saved()[id],f=new Uint8Array(p.rc.length);if(s&&s.length===f.length)for(var i=0;i<s.length&&i<f.length;i++)f[i]=s.charCodeAt(i)===49?1:0;
 // malutkie plamki (za małe, żeby je znaleźć i dotknąć) kolorujemy od razu
 if(p.lab)for(var j=0;j<f.length;j++)if(p.lab[j]&&p.lab[j][2]<7)f[j]=1;return f}
function pack(f){var s="";for(var i=0;i<f.length;i++)s+=f[i]?"1":"0";return s}
var BASE=null;
// jedno płótno pomocnicze na całą grę – iPhone (Safari) blokuje rysowanie, gdy tworzymy za dużo płócien
function paintBase(p,filled,sel,full,own){var n=p.n,cv;if(own){cv=document.createElement("canvas")}else{cv=BASE||(BASE=document.createElement("canvas"))}if(cv.width!==n){cv.width=cv.height=n}var cx=cv.getContext("2d"),im=cx.createImageData(n,n),d=im.data;
 for(var i=0,o=0;i<n*n;i++,o+=4){var r=p.reg[i],c,f=filled[r]||full;
  if(f&&p.ph){d[o]=p.ph[o];d[o+1]=p.ph[o+1];d[o+2]=p.ph[o+2]}
  else if(f){c=p.rgb[p.rc[r]];if(p.ed[i]){d[o]=d[o+1]=40;d[o+2]=52}else{d[o]=c[0];d[o+1]=c[1];d[o+2]=c[2]}}
  else if(p.ed[i]){d[o]=d[o+1]=40;d[o+2]=52}
  else if(p.rc[r]===sel){d[o]=255;d[o+1]=214;d[o+2]=102}
  else{d[o]=d[o+1]=d[o+2]=255}
  d[o+3]=255}
 cx.putImageData(im,0,0);return cv}
// --- menu ---
window.bMenu=function(){var el=$("bigs");if(!el)return;
 if(!D){fetch("numerki-duze.json?v=4").then(function(r){return r.json()}).then(function(j){D=j;ORD=Object.keys(j);bMenu()}).catch(function(){el.innerHTML="<p>Nie udało się wczytać obrazków.</p>"});return}
 var s=saved();el.innerHTML=ORD.map(function(id,i){var p=D[id];return'<button class="pic" onclick="big('+i+')"><canvas id="th'+i+'" width="240" height="240"></canvas>'+p.t+(s[id]&&s[id].indexOf("0")<0?'<span class="done">⭐</span>':'')+'</button>'}).join("");
 ORD.forEach(function(id,i){var p=D[id];setTimeout(function(){decode(p);var f=stateOf(id,p),any=f.some?false:false;for(var k=0;k<f.length;k++)if(f[k])any=true;
  var cv=$("th"+i);if(!cv)return;var cx=cv.getContext("2d");cx.imageSmoothingQuality="high";cx.drawImage(paintBase(p,f,-1,!any&&false),0,0,240,240);if(p.inkImg){var go=function(){cx.drawImage(p.inkImg,0,0,240,240)};if(p.inkImg.complete)go();else p.inkImg.addEventListener("load",go)}},30*i)})};
// --- gra ---
window.big=function(i){if(i>=FREEB&&window.BystrzakiPremium&&BystrzakiPremium.on&&!BystrzakiPremium.state.ok)return;openP(ORD[i],D[ORD[i]])};
var LV=1;try{LV=+(localStorage.getItem("bystrzaki-numerki-lv2")||1)}catch(e){}
window.setLv=function(l){LV=l;try{localStorage.setItem("bystrzaki-numerki-lv2",l)}catch(e){}lvBar();fMenu();say("Super!")};
function lvBar(){[1,2,3].forEach(function(l){var b=$("lv"+l);if(b)b.classList.toggle("on",l===LV)})}
function sfx(){return LV<3?"_l"+LV:""}
var SETS={fotos:{dir:"numerki-foto",fn:"foto",I:null},swieta:{dir:"numerki-swieta",fn:"swieta",I:null},zwierzeta:{dir:"numerki-zwierzeta",fn:"zwierz",I:null}};
var FAKT={"lew": "Lwy żyją w dużych rodzinach, które nazywamy stadem. Ryk lwa słychać nawet z ośmiu kilometrów.", "goryl": "Goryl to największa małpa na świecie. Każdego wieczoru goryl buduje sobie nowe gniazdo do spania.", "pantera": "Pantery świetnie wspinają się na drzewa. Odpoczywają wysoko na gałęziach.", "czarnapantera": "Czarna pantera ma też cętki! Widać je na czarnym futrze, kiedy świeci słońce.", "jez": "Jeż ma na grzbiecie kilka tysięcy kolców. Kiedy się boi, zwija się w kolczastą kulkę.", "hipo": "Hipopotam spędza w wodzie prawie cały dzień. W nocy wychodzi na ląd, żeby jeść trawę.", "tukan": "Tukan ma ogromny dziób, ale bardzo lekki, bo w środku jest jak gąbka.", "waz": "Węże nie mają powiek, więc śpią z otwartymi oczami. Wąchają językiem!", "nosorozec": "Róg nosorożca jest zrobiony z tego samego co nasze paznokcie.", "jaszczurka": "Kameleon może patrzeć każdym okiem w inną stronę. Umie też zmieniać kolor.", "slon": "Słoń to największe zwierzę lądowe. Trąbą pije wodę, wącha i przytula inne słonie.", "swinka": "Świnki są bardzo mądre. Tarzają się w błocie, bo błoto chroni je przed słońcem.", "anakonda": "Anakonda to jeden z największych węży świata. Świetnie pływa i lubi mieszkać przy wodzie.", "krokodyl": "Krokodylowi przez całe życie wyrastają nowe zęby, gdy stare wypadną.", "waran": "Waran z Komodo to największa jaszczurka na świecie. Może być dłuższy niż dorosły człowiek.", "zyrafa": "Żyrafa to najwyższe zwierzę na świecie. Ma długi, ciemny język, którym zrywa liście.", "zebra": "Każda zebra ma inny wzór pasków. Nie ma dwóch takich samych zebr!", "flaming": "Flamingi są różowe, bo jedzą małe różowe skorupiaki. Często śpią na jednej nodze.", "delfin": "Delfiny rozmawiają ze sobą gwizdami. Każdy delfin ma swój własny gwizd, jak imię.", "zolw": "Żółwie morskie żyją bardzo długo. Składają jaja w piasku na plaży.", "kangur": "Mały kangurek mieszka w torbie na brzuchu mamy. Kangury skaczą na tylnych łapach.", "wilk": "Wilki żyją w rodzinach, które nazywamy watahą. Porozumiewają się wyciem.", "koala": "Koala śpi prawie cały dzień. Je liście eukaliptusa.", "gepard": "Gepard to najszybsze zwierzę na lądzie. Biegnie szybciej niż samochód w mieście.", "panda": "Panda je prawie tylko bambus. Zjada go bardzo dużo, przez większą część dnia.", "tygrys": "Każdy tygrys ma inny wzór pasków. Tygrysy lubią pływać!", "fox": "Lis ma świetny słuch. Słyszy mysz, która biega pod śniegiem.", "pingwiny": "Pingwiny nie latają, ale świetnie pływają. Pod wodą są szybkie jak torpedy.", "sowa": "Sowa umie obrócić głowę prawie dookoła. Lata tak cicho, że jej nie słychać.", "kot": "Koty mruczą, kiedy są zadowolone. Śpią nawet szesnaście godzin dziennie.", "papuga": "Niektóre papugi potrafią powtarzać słowa, które słyszą.", "wiewiorka": "Wiewiórka chowa orzechy na zimę. Te, których nie znajdzie, wyrastają na nowe drzewa!", "motyl": "Motyl czuje smak nóżkami. Zanim został motylem, był gąsienicą.", "mis": "Niedźwiedzie zimą śpią w gawrze. Uwielbiają ryby i miód.", "strus": "Struś mieszka w Afryce. To największy ptak na świecie. Nie lata, ale biega szybciej niż koń!", "surykatka": "Surykatki mieszkają w Afryce. Jedna zawsze stoi na straży i ostrzega inne, gdy zbliża się niebezpieczeństwo.", "wielblad": "Wielbłąd żyje na pustyni. W garbie ma tłuszcz, dzięki któremu długo wytrzymuje bez jedzenia.", "orangutan": "Orangutan mieszka w lasach Azji. To bardzo mądra małpa, która prawie całe życie spędza na drzewach.", "pandaruda": "Pandka ruda mieszka w górach Azji. Owija się puszystym ogonem jak kocem, kiedy jest zimno.", "irbis": "Irbis śnieżny mieszka wysoko w górach Azji. Ma bardzo gruby ogon, którym zakrywa nos, gdy śpi.", "paw": "Paw pochodzi z Azji. Kiedy rozkłada ogon, widać na nim kolorowe oczka.", "bielik": "Bielik amerykański mieszka w Ameryce Północnej. Ma bardzo dobry wzrok i z wysoka widzi rybę w wodzie.", "leniwiec": "Leniwiec mieszka w Ameryce Południowej. Porusza się bardzo powoli, a na jego futrze rosną małe glony.", "jaguar": "Jaguar mieszka w lasach Ameryki Południowej. W przeciwieństwie do większości kotów, lubi pływać.", "lama": "Lama mieszka w górach Ameryki Południowej. Kiedy się złości, potrafi napluć!", "kapibara": "Kapibara mieszka w Ameryce Południowej. To największy gryzoń na świecie i świetnie pływa.", "szop": "Szop pracz pochodzi z Ameryki Północnej. Często moczy jedzenie w wodzie, jakby je mył.", "ara": "Papuga ara mieszka w lasach Ameryki Południowej. Ma tak mocny dziób, że rozłupuje twarde orzechy.", "jelen": "Jeleń mieszka w lasach Europy, także w Polsce. Co roku zrzuca poroże, a potem rośnie mu nowe.", "rys": "Ryś mieszka w lasach Europy, także w Polsce. Ma na uszach czarne pędzelki.", "bobr": "Bóbr mieszka w Europie, także w Polsce. Zębami ścina drzewa i buduje z nich tamy na rzekach.", "bocian": "Bocian przylatuje do Polski wiosną, a na zimę odlatuje aż do Afryki.", "wieloryb": "Wieloryby żyją w oceanach całego świata. Humbaki śpiewają długie piosenki pod wodą.", "rekin": "Rekiny żyją w morzach i oceanach. Mają kilka rzędów zębów, a nowe wyrastają przez całe życie.", "osmiornica": "Ośmiornica żyje w morzu. Ma osiem ramion, trzy serca i niebieską krew!", "foka": "Foki żyją w zimnych morzach. Na lądzie poruszają się niezgrabnie, ale w wodzie są bardzo szybkie.", "blazenek": "Błazenek żyje w ciepłych morzach. Chowa się w parzydełkach ukwiału, które go nie parzą.", "misiopolarny": "Niedźwiedź polarny mieszka w Arktyce. Pod białym futrem ma czarną skórę, która łapie ciepło słońca.", "mors": "Morsy mieszkają w Arktyce. Długimi kłami pomagają sobie wychodzić z wody na lód.", "kon": "Konie żyją z ludźmi na całym świecie. Potrafią spać na stojąco!", "zubr": "Żubr to największe zwierzę lądowe Europy. Żyje w Polsce, w Puszczy Białowieskiej.", "orzel": "Orzeł ma wzrok kilka razy lepszy niż człowiek. Orzeł jest też w godle Polski!", "sikorka": "Sikorka bogatka zimą chętnie przylatuje do karmnika. Lubi słonecznik i słoninkę.", "modraszka": "Modraszka to mała sikorka z niebieską czapeczką. Potrafi wisieć na gałązce do góry nogami.", "wrobel": "Wróble mieszkają blisko ludzi, w miastach i na wsiach. Uwielbiają kąpać się w piasku.", "dzieciol": "Dzięcioł stuka dziobem w drzewo nawet dwadzieścia razy na sekundę. Szuka tak owadów do jedzenia.", "zimorodek": "Zimorodek żyje nad rzekami w Polsce. Nurkuje w wodzie jak strzała i łapie małe rybki."};
function fkOf(){return B?FAKT[(B.id||"").split("_")[1]]:null}
window.fkSay=function(){var fk=fkOf();if(fk)say("Czy wiesz, że? "+fk)};
function showFakt(pr,speak){var fk=fkOf(),w=$("bwin");
 w.innerHTML="🎉 "+(pr||"Brawo!")+" Obrazek gotowy! ⭐"+(fk?'<div style="margin-top:8px;font:600 18px Andika,system-ui;background:#fff8e1;border-radius:16px;padding:12px;color:#2b2d42">💡 Czy wiesz, że… '+fk+'<br><button onclick="fkSay()" style="margin-top:10px;border:none;background:#3a86ff;color:#fff;border-radius:999px;padding:10px 18px;font:800 18px Baloo 2,system-ui;cursor:pointer;box-shadow:0 4px 0 #2563c9">🔊 Powtórz ciekawostkę</button></div>':"");
 if(speak)say(fk?(pr||"Brawo!")+" Czy wiesz, że? "+fk:(pr||"Brawo!"));setTimeout(function(){try{w.scrollIntoView({behavior:"smooth",block:"center"})}catch(e){}},400)}
function askLv(S,i){var it=S.I[i],o=document.createElement("div");o.id="bzlv";
 o.style.cssText="position:fixed;inset:0;z-index:10030;background:rgba(30,30,60,.55);display:flex;align-items:center;justify-content:center;padding:16px";
 var L=[[1,"⭐","Łatwy","duże pola","#d3f9e8",2,"#06d6a0"],[2,"⭐⭐","Średni","więcej pól","#fff3bf",4,"#ffb703"],[3,"⭐⭐⭐","Trudny","dużo małych pól","#ffe3e8",7,"#ef476f"]];
 function grid(n,c){var w=60/n,r="";for(var y=0;y<n;y++)for(var x=0;x<n;x++)r+='<rect x="'+(x*w+1)+'" y="'+(y*w+1)+'" width="'+(w-2)+'" height="'+(w-2)+'" rx="'+Math.min(6,w/4)+'" fill="'+((x+y)%3===0?c:"#fff")+'" stroke="#2b2d42" stroke-width="1.5"/>';return '<svg viewBox="0 0 62 62" width="62" height="62">'+r+'</svg>'}
 o.innerHTML='<div style="background:#fff;border-radius:26px;padding:16px;max-width:420px;width:100%;text-align:center;font-family:Baloo 2,system-ui"><img src="'+S.dir+'/'+it.k+'.jpg" style="width:120px;height:120px;border-radius:18px;object-fit:cover"><h2 style="margin:6px 0 2px">'+it.t+'</h2><p style="margin:0 0 10px;color:#6b7090">Wybierz poziom</p>'+
  L.map(function(l){return '<button data-l="'+l[0]+'" style="display:flex;align-items:center;gap:12px;width:100%;margin:8px 0;border:none;border-radius:18px;padding:12px 14px;background:'+l[4]+';font:800 20px Baloo 2,system-ui;cursor:pointer;text-align:left;box-shadow:0 4px 0 rgba(0,0,0,.08)'+(l[0]===LV?';outline:4px solid #2b2d42':'')+'">'+grid(l[5],l[6])+'<span style="flex:1"><span style="font-size:26px;letter-spacing:2px">'+l[1]+'</span><br><small style="font:600 14px system-ui;color:#555">'+l[2]+' – '+l[3]+'</small></span></button>'}).join("")+
  '<button data-x="1" style="margin-top:6px;border:none;background:none;font:700 15px system-ui;color:#6b7090;cursor:pointer">Anuluj</button></div>';
 document.body.appendChild(o);say(it.t+". Wybierz poziom. Duże kwadraty są łatwe, małe kwadraciki są trudne.");
 o.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("button");if(e.target===o||(b&&b.dataset.x)){o.remove();return}if(!b||!b.dataset.l)return;o.remove();LV=+b.dataset.l;say(["","Łatwy","Średni","Trudny"][LV]);try{localStorage.setItem("bystrzaki-numerki-lv2",LV)}catch(x){}lvBar();go(S,i)})}
function openSet(S,i){if(i>=FREEB&&window.BystrzakiPremium&&BystrzakiPremium.on&&!BystrzakiPremium.state.ok)return;askLv(S,i)}
function go(S,i){var it=S.I[i],id=S.fn+"_"+it.k+sfx(),ck="p"+LV;
 if(it[ck])return openP(id,it[ck]);var el=$(S.el).children[i];if(el)el.style.opacity=.5;
 fetch(S.dir+"/"+it.k+sfx()+".json?v=2").then(function(r){return r.json()}).then(function(p){p.hd=S.dir+"/"+it.k+"_hd.jpg";it[ck]=p;if(el)el.style.opacity=1;openP(id,p)}).catch(function(){if(el)el.style.opacity=1;alert("Nie udało się wczytać obrazka. Sprawdź internet.")})}
function sMenu(key){var S=SETS[key];S.el=key;var el=$(key);if(!el)return;
 if(!S.I){fetch(S.dir+"/index.json?d="+new Date().toISOString().slice(0,13)).then(function(r){return r.json()}).then(function(j){S.I=j;sMenu(key)}).catch(function(){el.innerHTML=""});return}
 var s=saved();el.innerHTML=S.I.map(function(it,i){var sv=s[S.fn+"_"+it.k+sfx()];return'<button class="pic" onclick="'+S.fn+'('+i+')"><img src="'+S.dir+'/'+it.k+'.jpg" alt="" loading="lazy" style="width:100%;display:block;border-radius:14px">'+it.t+(sv&&sv.indexOf("0")<0?'<span class="done">⭐</span>':(sv&&sv.indexOf("1")>=0?'<span class="done">🖌️</span>':''))+'</button>'}).join("")}
window.foto=function(i){openSet(SETS.fotos,i)};window.swieta=function(i){openSet(SETS.swieta,i)};window.zwierz=function(i){openSet(SETS.zwierzeta,i)};
function fMenu(){lvBar();sMenu("swieta");sMenu("zwierzeta");sMenu("fotos")}
window.fMenu=fMenu;
function openP(id,p){decode(p);B={id:id,p:p,f:stateOf(id,p),sel:0,z:1};
 for(var c=0;c<p.pal.length;c++)if(!cdone(c)){B.sel=c;break}
 $("menu").classList.add("hide");$("play2").classList.remove("hide");$("bttl").textContent=p.t;$("bwin").textContent="";scrollTo(0,0);
 bpal();draw();prog();var allF=true;for(var q=0;q<B.f.length;q++)if(!B.f[q]){allF=false;break}if(allF){showFakt("Brawo!",false);say("Ten obrazek jest już gotowy. Dotknij: powtórz ciekawostkę.")}else say("Wybierz kolor i dotknij pola, które chcesz pomalować.")}
window.bState=function(){return B};
window.bClose=function(){B=null;$("play2").classList.add("hide");$("menu").classList.remove("hide");bMenu();fMenu()};
function cdone(c){var p=B.p;for(var r=0;r<p.rc.length;r++)if(p.rc[r]===c&&!B.f[r])return false;return true}
function bpal(){var p=B.p;$("bpal").innerHTML=p.pal.map(function(c,i){var l=hex(c),dark=(l[0]*.3+l[1]*.59+l[2]*.11)<120;
 return'<button class="pc'+(i===B.sel?' sel':'')+(cdone(i)?' fin':'')+'" style="background:'+c+';color:'+(dark?'#fff':'#2b2d42')+'" onclick="bPick('+i+')">'+(i+1)+'</button>'}).join("");
 var s=$("bpal").querySelector(".sel");if(s&&s.scrollIntoView)try{s.scrollIntoView({inline:"center",block:"nearest"})}catch(e){}}
window.bPick=function(i){B.sel=i;bpal();draw();say(i+1)};
function prog(){var n=0;for(var i=0;i<B.f.length;i++)n+=B.f[i];$("bpg").style.width=(n/B.f.length*100)+"%"}
function draw(){if(!B)return;var p=B.p,cv=$("bcv"),wrap=$("bwrap"),W=wrap.clientWidth||360,css=W*B.z,dpr=Math.min(window.devicePixelRatio||1,3),dev=css*dpr,px=Math.min(Math.round(dev),2048),rr=px/dev;
 cv.style.width=css+"px";cv.style.height=css+"px";if(cv.width!==px){cv.width=cv.height=px}
 var cx=cv.getContext("2d"),all=true;for(var i=0;i<B.f.length;i++)if(!B.f[i]){all=false;break}
 cx.imageSmoothingEnabled=true;cx.imageSmoothingQuality="high";cx.drawImage(paintBase(p,B.f,B.sel,all),0,0,px,px);
 if(p.inkImg&&p.inkImg.complete)cx.drawImage(p.inkImg,0,0,px,px);
 if(all)return;var k=px/p.n;cx.textAlign="center";cx.textBaseline="middle";
 for(var r=0;r<p.rc.length;r++){if(B.f[r])continue;var L=p.lab[r],fs=Math.min(L[2]*1.15*k/rr,26*dpr*B.z,40*dpr);if(fs<7*dpr)continue;fs*=rr;
  cx.font="700 "+fs+"px 'Baloo 2',sans-serif";cx.fillStyle=p.rc[r]===B.sel?"#1b1d2e":"#7a7f94";cx.fillText(p.rc[r]+1,L[0]*k,L[1]*k+fs*.05)}}
window.bZoom=function(m){if(!B)return;var w=$("bwrap"),ox=(w.scrollLeft+w.clientWidth/2)/(w.clientWidth*B.z),oy=(w.scrollTop+w.clientHeight/2)/(w.clientWidth*B.z);
 B.z=m?Math.max(1,Math.min(5,B.z*m)):1;draw();w.scrollLeft=ox*w.clientWidth*B.z-w.clientWidth/2;w.scrollTop=oy*w.clientWidth*B.z-w.clientHeight/2};
function tap(ev){if(!B)return;var cv=$("bcv"),rc=cv.getBoundingClientRect(),p=B.p,x=Math.floor((ev.clientX-rc.left)/rc.width*p.n),y=Math.floor((ev.clientY-rc.top)/rc.height*p.n);
 if(x<0||y<0||x>=p.n||y>=p.n)return;var r=p.reg[y*p.n+x];
 if(B.f[r]||p.rc[r]!==B.sel){var k=rc.width/p.n,R=Math.max(3,Math.ceil(34/k)),st=Math.max(1,Math.floor(R/12)),best=-1,bd=1e9;
  // palec jest gruby – szukamy najbliższego pustego pola wybranego koloru w promieniu ~26 px ekranu
  for(var dy=-R;dy<=R;dy+=st)for(var dx=-R;dx<=R;dx+=st){var d=dx*dx+dy*dy;if(d>R*R||d>=bd)continue;var xx=x+dx,yy=y+dy;if(xx<0||yy<0||xx>=p.n||yy>=p.n)continue;var r2=p.reg[yy*p.n+xx];if(!B.f[r2]&&p.rc[r2]===B.sel){best=r2;bd=d}}
  if(best<0){var left=0;for(var q=0;q<p.rc.length;q++)if(!B.f[q]&&p.rc[q]===B.sel)left++;if(left&&left<=3){bHint();return}B.miss=(B.miss||0)+1;if(B.miss>=2){B.miss=0;bHint();return}if(B.f[r])return;if(navigator.vibrate)try{navigator.vibrate(60)}catch(e){}say(p.rc[r]+1);return}r=best}B.miss=0;
 B.f[r]=1;store(B.id,pack(B.f));prog();
 if(cdone(B.sel)){var nx=-1;for(var c=1;c<=p.pal.length;c++){var cc=(B.sel+c)%p.pal.length;if(!cdone(cc)){nx=cc;break}}
  if(nx<0){draw();bpal();var pr=["Brawo!","Wspaniale!","Ekstra!","Ślicznie!","Doskonale!"][Math.floor(Math.random()*5)];showFakt(pr,true);if(window.BZProfil&&BZProfil.star)try{BZProfil.star(3)}catch(e){}return}
  say("Super!");B.sel=nx;bpal()}
 draw()}
window.bHint=function(){if(!B)return;var p=B.p,w=$("bwrap");for(var r=0;r<p.rc.length;r++)if(!B.f[r]&&p.rc[r]===B.sel){if(B.z<2.2){B.z=2.5;draw()}
  var L=p.lab[r],k=w.clientWidth*B.z/p.n;w.scrollLeft=L[0]*k-w.clientWidth/2;w.scrollTop=L[1]*k-w.clientHeight/2;say("Dotknij obrazka.");return}};
// dotyk: tap + szczypanie
var pts={},pinch=null,downAt=null;
// powiększanie dwoma palcami (iPhone/iPad/Android): zdarzenia dotyku, płynnie przez CSS, pełne rysowanie po chwili
var tp=null,dT=0;
function cssZoom(nz,cx,cy){if(!B)return;var w=$("bwrap"),cv=$("bcv"),r=w.getBoundingClientRect(),W=w.clientWidth||360;nz=Math.max(1,Math.min(5,nz));
 var ax=(w.scrollLeft+(cx-r.left))/(W*B.z),ay=(w.scrollTop+(cy-r.top))/(W*B.z);B.z=nz;cv.style.width=cv.style.height=(W*nz)+"px";
 w.scrollLeft=ax*W*nz-(cx-r.left);w.scrollTop=ay*W*nz-(cy-r.top);clearTimeout(dT);dT=setTimeout(function(){var sl=w.scrollLeft,st=w.scrollTop;draw();w.scrollLeft=sl;w.scrollTop=st},180)}
function tdist(t){return Math.hypot(t[0].clientX-t[1].clientX,t[0].clientY-t[1].clientY)}
function initPinch(){var w=$("bwrap");if(!w||w._pinch)return;w._pinch=1;
 w.addEventListener("touchstart",function(e){if(e.touches.length===2&&B){tp={d:tdist(e.touches),z:B.z};downAt=null;pts={};e.preventDefault()}},{passive:false});
 w.addEventListener("touchmove",function(e){if(tp&&e.touches.length===2&&B){e.preventDefault();var t=e.touches;cssZoom(tp.z*tdist(t)/tp.d,(t[0].clientX+t[1].clientX)/2,(t[0].clientY+t[1].clientY)/2)}},{passive:false});
 w.addEventListener("touchend",function(e){if(e.touches.length<2)tp=null},{passive:true});
 ["gesturestart","gesturechange"].forEach(function(n){w.addEventListener(n,function(e){e.preventDefault()},{passive:false})})}
function init(){var cv=$("bcv");if(!cv)return;initPinch();
 cv.addEventListener("pointerdown",function(e){if(e.isPrimary)pts={};pts[e.pointerId]={x:e.clientX,y:e.clientY};downAt={x:e.clientX,y:e.clientY,t:Date.now(),n:Object.keys(pts).length};
  var k=Object.keys(pts);if(k.length===2){var a=pts[k[0]],b=pts[k[1]];pinch={d:Math.hypot(a.x-b.x,a.y-b.y),z:B?B.z:1}}});
 cv.addEventListener("pointermove",function(e){if(!pts[e.pointerId])return;pts[e.pointerId]={x:e.clientX,y:e.clientY};var k=Object.keys(pts);
  if(false&&pinch&&k.length===2&&B){var a=pts[k[0]],b=pts[k[1]],d=Math.hypot(a.x-b.x,a.y-b.y),nz=Math.max(1,Math.min(5,pinch.z*d/pinch.d));if(Math.abs(nz-B.z)>.08)bZoom(nz/B.z);e.preventDefault()}});
 function up(e){var one=!tp&&downAt&&downAt.n===1&&Math.hypot(e.clientX-downAt.x,e.clientY-downAt.y)<10&&Date.now()-downAt.t<600;delete pts[e.pointerId];if(Object.keys(pts).length<2)pinch=null;if(one)tap(e)}
 cv.addEventListener("pointerup",up);cv.addEventListener("pointercancel",function(e){delete pts[e.pointerId];pinch=null;downAt=null});
 addEventListener("resize",function(){if(B)draw()})}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",function(){init();bMenu();fMenu()});else{init();bMenu();fMenu()}
})();
