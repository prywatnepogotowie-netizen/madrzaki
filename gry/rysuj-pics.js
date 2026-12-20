// Bystrzaki – obrazki do kolorowania (wspólne: Rysuję i koloruję + Do druku)
var S=800; // rozmiar płótna
// Kolorowanki rysowane liniami (współrzędne w skali 0–800)
function L(c){c.lineWidth=9;c.strokeStyle="#222";c.lineJoin="round";c.lineCap="round";}
function E(x,y,rx,ry,r){var p=new Path2D();p.ellipse(x,y,rx,ry,r||0,0,Math.PI*2);return p}
function P(d){return new Path2D(d)}
function sh(c,p){c.save();c.globalCompositeOperation="destination-out";c.fill(p);c.restore();c.stroke(p)}
function bk(c,x,y,r){c.save();c.fillStyle="#222";c.beginPath();c.arc(x,y,r,0,7);c.fill();c.restore()}
function stl(c,d){c.stroke(P(d))}
function eye(c,x,y,r){sh(c,E(x,y,r,r));bk(c,x+r*.15,y+r*.1,r*.5);c.save();c.fillStyle="#fff";c.beginPath();c.arc(x+r*.3,y-r*.15,r*.18,0,7);c.fill();c.restore()}
function burst(cx,cy,r1,r2,n){var d="";for(var i=0;i<n;i++){var a0=i/n*Math.PI*2,a1=(i+.5)/n*Math.PI*2,a2=(i+1)/n*Math.PI*2;if(!i)d+="M"+(cx+r1*Math.cos(a0))+" "+(cy+r1*Math.sin(a0));d+=" Q"+(cx+r2*Math.cos(a1))+" "+(cy+r2*Math.sin(a1))+" "+(cx+r1*Math.cos(a2))+" "+(cy+r1*Math.sin(a2))}return P(d+"Z")}
function spikes(cx,cy,rx,ry,a0,a1,n,h){var d="";for(var i=0;i<=n;i++){var a=a0+(a1-a0)*i/n,x=cx+rx*Math.cos(a),y=cy+ry*Math.sin(a);if(!i)d+="M"+x+" "+y;else{var am=a0+(a1-a0)*(i-.5)/n;d+=" L"+(cx+(rx+h)*Math.cos(am))+" "+(cy+(ry+h)*Math.sin(am))+" L"+x+" "+y}}return d}
function ground(c,y){stl(c,"M20 "+y+" L780 "+y)}
function circ(c,x,y,r){c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.stroke();}
function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();c.stroke();}
function ln(c,p){c.beginPath();c.moveTo(p[0],p[1]);for(var i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.stroke();}
var PICS={
 robot:{n:"Robot",f:function(c){L(c);rr(c,250,120,300,220,40);circ(c,330,220,38);circ(c,470,220,38);rr(c,340,280,120,30,12);ln(c,[400,120,400,60]);circ(c,400,45,18);
  rr(c,210,360,380,280,30);rr(c,300,410,200,140,20);circ(c,350,480,22);circ(c,450,480,22);
  rr(c,120,380,80,200,30);rr(c,600,380,80,200,30);rr(c,270,650,100,110,20);rr(c,430,650,100,110,20);ln(c,[40,780,760,780]);}},
 kosz:{n:"Koszykówka",f:function(c){L(c);rr(c,240,60,320,210,14);rr(c,340,150,120,90,6);ln(c,[300,280,500,280]);
  ln(c,[310,290,340,420,460,420,490,290]);ln(c,[340,290,360,420]);ln(c,[400,290,400,420]);ln(c,[460,290,440,420]);ln(c,[325,350,475,350]);
  ln(c,[395,40,395,60]);circ(c,400,600,150);ln(c,[250,600,550,600]);ln(c,[400,450,400,750]);
  c.beginPath();c.arc(260,600,110,-1.1,1.1);c.stroke();c.beginPath();c.arc(540,600,110,Math.PI-1.1,Math.PI+1.1);c.stroke();}},
 dom:{n:"Domek",f:function(c){L(c);ln(c,[140,360,400,120,660,360,140,360]);c.strokeRect(180,360,440,370);c.strokeRect(350,540,110,190);circ(c,440,640,8);
  c.strokeRect(220,420,100,100);ln(c,[270,420,270,520]);ln(c,[220,470,320,470]);c.strokeRect(490,420,100,100);ln(c,[540,420,540,520]);ln(c,[490,470,590,470]);
  c.strokeRect(520,170,60,110);circ(c,680,110,60);ln(c,[30,730,770,730]);}},
 kot:{n:"Kotek",f:function(c){L(c);circ(c,400,300,170);ln(c,[260,200,250,70,350,140]);ln(c,[540,200,550,70,450,140]);
  circ(c,340,280,30);circ(c,460,280,30);ln(c,[385,340,400,355,415,340,385,340]);ln(c,[400,355,400,380]);c.beginPath();c.arc(375,380,25,0,Math.PI);c.stroke();c.beginPath();c.arc(425,380,25,0,Math.PI);c.stroke();
  ln(c,[300,350,170,330]);ln(c,[300,370,170,390]);ln(c,[500,350,630,330]);ln(c,[500,370,630,390]);
  c.beginPath();c.ellipse(400,610,180,140,0,0,Math.PI*2);c.stroke();c.beginPath();c.moveTo(575,640);c.bezierCurveTo(720,640,720,450,650,470);c.stroke();}},
 rakieta:{n:"Rakieta",f:function(c){L(c);c.beginPath();c.moveTo(400,60);c.bezierCurveTo(520,180,520,420,500,560);c.lineTo(300,560);c.bezierCurveTo(280,420,280,180,400,60);c.closePath();c.stroke();
  circ(c,400,300,55);ln(c,[300,460,200,600,300,560]);ln(c,[500,460,600,600,500,560]);ln(c,[330,560,360,700,400,620,440,700,470,560]);
  ln(c,[110,150,130,190,110,230,90,190,110,150]);ln(c,[680,250,700,290,680,330,660,290,680,250]);circ(c,150,450,14);circ(c,660,520,14);}},
 serce:{n:"Serce i tęcza",f:function(c){L(c);for(var i=0;i<4;i++){c.beginPath();c.arc(400,460,330-i*50,Math.PI,0);c.stroke();}
  c.beginPath();c.moveTo(400,700);c.bezierCurveTo(200,580,250,420,400,500);c.bezierCurveTo(550,420,600,580,400,700);c.stroke();ln(c,[30,460,170,460]);ln(c,[630,460,770,460]);}},
 polska:{n:"Mapa Polski",h:1,f:function(c){L(c);c.lineWidth=5;if(window.Path2D&&window.MAPA_PL){c.stroke(new Path2D(MAPA_PL));c.lineWidth=4;c.beginPath();var x=MAPA_WAW[0],y=MAPA_WAW[1];for(var i=0;i<10;i++){var a=-Math.PI/2+i*Math.PI/5,r=i%2?9:22;c.lineTo(x+r*Math.cos(a),y+r*Math.sin(a))}c.closePath();c.stroke();}}},
 europa:{n:"Mapa Europy",h:1,f:function(c){L(c);c.lineWidth=3;if(window.Path2D&&window.MAPA_EU)c.stroke(new Path2D(MAPA_EU));c.lineWidth=6;c.strokeRect(3,3,794,794);}},

 lew:{z:1,n:"Lew",f:function(c){L(c);
  sh(c,P("M560 620 C700 640 720 500 660 470"));sh(c,E(660,462,26,30));
  sh(c,E(400,640,190,120));sh(c,P("M290 650 L290 760 L360 760 L360 660 Z"));sh(c,P("M440 660 L440 760 L510 760 L510 650 Z"));
  sh(c,burst(400,350,215,265,16));sh(c,E(295,215,42,42));sh(c,E(505,215,42,42));sh(c,E(295,215,20,20));sh(c,E(505,215,20,20));
  sh(c,E(400,360,150,150));sh(c,E(400,440,75,52));eye(c,345,320,22);eye(c,455,320,22);
  sh(c,P("M372 400 L428 400 L400 430 Z"));stl(c,"M400 430 L400 450 M400 450 Q378 478 356 458 M400 450 Q422 478 444 458");ground(c,765)}},
 goryl:{z:1,n:"Goryl",f:function(c){L(c);
  sh(c,E(400,560,210,200));sh(c,E(400,610,115,125));sh(c,E(320,760,75,32));sh(c,E(480,760,75,32));
  sh(c,E(215,570,62,175,.25));sh(c,E(585,570,62,175,-.25));sh(c,E(185,730,58,38));sh(c,E(615,730,58,38));
  sh(c,E(268,280,24,32));sh(c,E(532,280,24,32));sh(c,E(400,270,135,125));sh(c,E(400,305,92,80));
  stl(c,"M318 250 Q400 212 482 250");eye(c,362,268,14);eye(c,438,268,14);bk(c,385,312,7);bk(c,415,312,7);stl(c,"M365 345 Q400 362 435 345")}},
 pantera:{z:1,n:"Pantera",f:function(c){L(c);
  sh(c,P("M540 700 C690 720 720 560 640 520"));
  sh(c,E(400,620,175,165));sh(c,P("M310 640 L300 770 L370 770 L375 650 Z"));sh(c,P("M490 640 L500 770 L430 770 L425 650 Z"));
  sh(c,P("M275 280 L285 150 L370 220 Z"));sh(c,P("M525 280 L515 150 L430 220 Z"));
  sh(c,E(400,330,165,140));sh(c,E(368,405,45,34));sh(c,E(432,405,45,34));
  [[340,320],[460,320]].forEach(function(q){sh(c,E(q[0],q[1],32,20));c.save();c.fillStyle="#222";c.fill(E(q[0],q[1],6,17));c.restore()});
  sh(c,P("M382 375 L418 375 L400 395 Z"));stl(c,"M320 410 L200 395 M320 425 L205 440 M480 410 L600 395 M480 425 L595 440");
  [[300,250,14],[400,228,12],[500,250,14],[262,350,11],[538,350,11],[330,560,16],[470,560,16],[400,615,14],[300,660,15],[500,660,15],[400,700,13],[350,740,11],[460,740,11]].forEach(function(q){sh(c,E(q[0],q[1],q[2],q[2]*.85,q[0]%7))});ground(c,775)}},
 czarnapantera:{z:1,n:"Czarna pantera",f:function(c){L(c);
  sh(c,P("M40 520 Q400 470 770 520 L770 560 Q400 515 40 560 Z"));stl(c,"M620 520 Q660 600 700 640");
  sh(c,P("M560 450 C700 470 690 620 640 690 C630 700 615 690 622 678 C670 610 660 510 560 495 Z"));
  sh(c,E(410,440,210,78));sh(c,P("M300 470 L290 600 L330 600 L345 480 Z"));sh(c,P("M500 470 L515 600 L555 600 L540 480 Z"));
  sh(c,P("M160 360 L150 270 L215 320 Z"));sh(c,P("M265 350 L285 265 L310 335 Z"));
  sh(c,E(220,400,95,80));sh(c,E(165,440,40,30));
  [[190,390],[260,385]].forEach(function(q){sh(c,E(q[0],q[1],22,14));c.save();c.fillStyle="#222";c.fill(E(q[0],q[1],4,12));c.restore()});
  bk(c,140,428,8);stl(c,"M150 450 L60 440 M152 462 L65 475");
  stl(c,"M80 700 L80 560 M70 650 Q40 620 20 640 M90 610 Q120 580 150 600");ground(c,770)}},
 jez:{z:1,n:"Jeżyk",f:function(c){L(c);
  var d=spikes(380,580,250,190,Math.PI*0.98,Math.PI*2.07,16,55);sh(c,P(d+" Q 610 650 560 680 Q 380 740 140 650 Q125 610 135 590 Z"));
  sh(c,E(600,590,120,72,-.15));sh(c,E(712,612,20,18));eye(c,600,560,13);stl(c,"M640 625 Q665 640 690 630");
  sh(c,E(300,735,42,22));sh(c,E(470,735,42,22));
  sh(c,E(370,380,58,55));stl(c,"M370 325 L375 295");sh(c,P("M378 300 Q420 270 440 300 Q410 315 378 300 Z"));ground(c,760)}},
 hipo:{z:1,n:"Hipopotam",f:function(c){L(c);
  sh(c,E(245,195,34,44));sh(c,E(555,195,34,44));sh(c,E(245,195,15,22));sh(c,E(555,195,15,22));
  sh(c,E(400,330,205,155));eye(c,315,275,28);eye(c,485,275,28);
  sh(c,E(400,520,245,140));sh(c,E(320,480,26,18));sh(c,E(480,480,26,18));
  stl(c,"M220 570 Q400 650 580 570");sh(c,P("M330 600 L340 640 L360 606 Z"));sh(c,P("M470 606 L460 640 L440 600 Z"));
  stl(c,"M30 720 Q90 690 150 720 Q210 750 270 720 Q330 690 390 720 Q450 750 510 720 Q570 690 630 720 Q690 750 770 720");
  sh(c,E(140,660,22,22));sh(c,E(660,670,16,16))}},
 waz:{z:1,n:"Wąż",f:function(c){L(c);
  var pts=[],N=60;for(var i=0;i<=N;i++){var t=i/N,x=110+t*560,y=520+130*Math.sin(t*Math.PI*2.2);pts.push([x,y])}
  var up=[],dn=[];for(var j=0;j<=N;j++){var a=pts[Math.max(0,j-1)],b=pts[Math.min(N,j+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy),w=8+40*Math.min(1,(j/N)*3);up.push([pts[j][0]-dy/l*w,pts[j][1]+dx/l*w]);dn.push([pts[j][0]+dy/l*w,pts[j][1]-dx/l*w])}
  var d="M"+up.map(function(q){return q[0].toFixed(1)+" "+q[1].toFixed(1)}).join(" L ")+" L "+dn.reverse().map(function(q){return q[0].toFixed(1)+" "+q[1].toFixed(1)}).join(" L ")+" Z";sh(c,P(d));
  dn.reverse();for(var k=6;k<N-2;k+=5)stl(c,"M"+up[k][0].toFixed(1)+" "+up[k][1].toFixed(1)+" L"+dn[k][0].toFixed(1)+" "+dn[k][1].toFixed(1));
  var h=pts[N];sh(c,E(h[0]+40,h[1]-10,75,52,-.3));eye(c,h[0]+60,h[1]-38,14);stl(c,"M"+(h[0]+112)+" "+(h[1]-28)+" L"+(h[0]+160)+" "+(h[1]-40)+" M"+(h[0]+160)+" "+(h[1]-40)+" L"+(h[0]+180)+" "+(h[1]-58)+" M"+(h[0]+160)+" "+(h[1]-40)+" L"+(h[0]+182)+" "+(h[1]-28));stl(c,"M"+(h[0]+70)+" "+(h[1]+5)+" Q"+(h[0]+95)+" "+(h[1]+15)+" "+(h[0]+112)+" "+(h[1]-5));ground(c,760)}},
 tukan:{z:1,n:"Tukan",f:function(c){L(c);
  sh(c,P("M360 600 L330 770 L410 770 L420 600 Z"));
  sh(c,P("M60 640 Q400 610 760 640 L760 680 Q400 650 60 680 Z"));
  sh(c,E(400,440,120,175,.18));sh(c,E(440,400,60,95,.18));
  sh(c,E(410,270,88,82));sh(c,P("M470 230 Q690 200 730 310 Q640 320 475 305 Z"));stl(c,"M480 268 Q600 250 722 300");sh(c,P("M690 270 Q725 280 730 310 Q705 305 690 300 Z"));
  sh(c,E(420,265,30,30));bk(c,425,265,12);
  sh(c,E(330,450,55,130,.3));stl(c,"M380 620 L370 655 M410 620 L415 655");ground(c,775)}},
 nosorozec:{z:1,n:"Nosorożec",f:function(c){L(c);
  sh(c,P("M640 450 Q690 470 700 520"));
  [[300,560],[380,560],[520,560],[600,560]].forEach(function(q){sh(c,P("M"+q[0]+" "+q[1]+" L"+q[0]+" 730 L"+(q[0]+60)+" 730 L"+(q[0]+60)+" "+q[1]+" Z"))});
  sh(c,E(460,470,230,145));stl(c,"M520 360 Q540 470 520 600");
  sh(c,P("M290 410 Q180 400 115 500 Q105 590 205 600 Q275 600 320 540 Z"));
  sh(c,P("M140 495 Q110 380 130 350 Q170 430 195 485 Z"));sh(c,P("M210 460 Q205 415 222 400 Q238 432 240 455 Z"));
  sh(c,E(300,385,20,40,-.3));eye(c,240,470,11);stl(c,"M120 560 Q150 575 180 565");ground(c,735)}},
 slon:{z:1,n:"Słoń",f:function(c){L(c);
  stl(c,"M675 450 Q710 500 700 560");sh(c,E(700,568,10,16));
  [[330,560],[410,560],[540,560],[620,560]].forEach(function(q){sh(c,P("M"+q[0]+" "+q[1]+" L"+q[0]+" 730 L"+(q[0]+62)+" 730 L"+(q[0]+62)+" "+q[1]+" Z"))});
  sh(c,E(480,460,210,165));
  sh(c,P("M215 380 Q130 520 170 655 Q195 675 225 660 Q200 545 275 440 Z"));
  sh(c,E(265,350,125,120));sh(c,E(345,370,95,128));eye(c,215,320,13);
  sh(c,P("M215 470 Q190 525 240 540 Q240 505 250 480 Z"));ground(c,735)}},
 jaszczurka:{z:1,n:"Jaszczurka",f:function(c){L(c);
  sh(c,P("M372 600 Q360 720 520 775 Q560 780 545 760 Q440 700 428 600 Z"));
  [[310,330,-0.6],[490,330,0.6],[305,520,0.6],[495,520,-0.6]].forEach(function(q){sh(c,E(q[0],q[1],62,22,q[2]))});
  [[255,295],[545,295],[250,555],[550,555]].forEach(function(q){sh(c,E(q[0],q[1],14,14))});
  sh(c,E(400,425,75,200));sh(c,E(400,190,62,78));eye(c,372,165,12);eye(c,428,165,12);
  [[400,330],[385,410],[415,480],[400,550]].forEach(function(q){sh(c,E(q[0],q[1],20,16))});stl(c,"M385 240 Q400 252 415 240")}},
 mandala:{n:"Mandala",h:1,f:function(c){L(c);c.lineWidth=6;var cx=400,cy=400;[360,290,210,130,60].forEach(function(r){circ(c,cx,cy,r)});
  for(var i=0;i<12;i++){var a=i*Math.PI/6;c.beginPath();c.ellipse(cx+Math.cos(a)*250,cy+Math.sin(a)*250,40,22,a,0,Math.PI*2);c.stroke();
   ln(c,[cx+Math.cos(a)*130,cy+Math.sin(a)*130,cx+Math.cos(a)*210,cy+Math.sin(a)*210]);
   var b=a+Math.PI/12;c.beginPath();c.arc(cx+Math.cos(b)*325,cy+Math.sin(b)*325,22,0,Math.PI*2);c.stroke();}
  for(var j=0;j<8;j++){var d=j*Math.PI/4;c.beginPath();c.moveTo(cx,cy);c.quadraticCurveTo(cx+Math.cos(d+0.4)*110,cy+Math.sin(d+0.4)*110,cx+Math.cos(d)*130,cy+Math.sin(d)*130);c.stroke();}}},
 zamek:{n:"Zamek",h:1,f:function(c){L(c);c.lineWidth=6;c.strokeRect(160,380,480,360);[[90,250],[600,250]].forEach(function(p){c.strokeRect(p[0],p[1],110,490);ln(c,[p[0]-10,p[1],p[0]+55,p[1]-110,p[0]+120,p[1],p[0]-10,p[1]]);ln(c,[p[0]+55,p[1]-110,p[0]+55,p[1]-170,p[0]+100,p[1]-150,p[0]+55,p[1]-130]);c.strokeRect(p[0]+35,p[1]+60,40,60);c.strokeRect(p[0]+35,p[1]+200,40,60)});
  for(var x=160;x<640;x+=60)c.strokeRect(x,340,40,40);ln(c,[330,740,330,560]);c.beginPath();c.arc(400,560,70,Math.PI,0);c.stroke();ln(c,[470,560,470,740]);ln(c,[400,490,400,740]);
  for(var y=420;y<740;y+=40)for(var x2=160+(y/40%2?0:30);x2<640;x2+=60){if(x2>320&&x2<480&&y>480)continue;ln(c,[x2,y,x2+30,y])}
  c.strokeRect(220,430,60,80);c.strokeRect(520,430,60,80);ln(c,[30,740,770,740]);circ(c,680,90,45);}},
 dino:{n:"Dinozaur",h:1,f:function(c){L(c);c.lineWidth=6;c.beginPath();c.moveTo(120,520);c.bezierCurveTo(150,380,330,330,470,380);c.bezierCurveTo(540,300,560,180,640,170);c.bezierCurveTo(740,160,760,250,700,270);c.bezierCurveTo(650,290,610,300,600,360);c.bezierCurveTo(610,460,560,560,470,590);c.lineTo(470,700);c.lineTo(420,700);c.lineTo(410,600);c.lineTo(290,600);c.lineTo(290,700);c.lineTo(240,700);c.lineTo(230,580);c.bezierCurveTo(130,600,40,640,20,600);c.bezierCurveTo(60,600,100,570,120,520);c.closePath();c.stroke();
  circ(c,670,215,14);[[230,380],[300,350],[370,340],[440,350],[510,320],[555,260]].forEach(function(p){ln(c,[p[0]-25,p[1]+15,p[0],p[1]-35,p[0]+25,p[1]+10])});
  [[300,470,45],[400,480,35],[480,450,30],[220,500,28]].forEach(function(s){circ(c,s[0],s[1],s[2])});ln(c,[20,700,780,700]);
  c.beginPath();c.moveTo(560,700);c.bezierCurveTo(580,620,640,620,660,700);c.stroke();c.beginPath();c.moveTo(60,700);c.bezierCurveTo(70,650,110,650,120,700);c.stroke();}},
 morze:{n:"Podwodny świat",h:1,f:function(c){L(c);c.lineWidth=6;function fish(x,y,s,dir){c.beginPath();c.ellipse(x,y,70*s,40*s,0,0,Math.PI*2);c.stroke();ln(c,[x-dir*70*s,y,x-dir*120*s,y-35*s,x-dir*120*s,y+35*s,x-dir*70*s,y]);circ(c,x+dir*35*s,y-8*s,8*s);ln(c,[x,y-40*s,x,y+40*s]);ln(c,[x-dir*25*s,y-36*s,x-dir*25*s,y+36*s])}
  fish(260,200,1,1);fish(560,330,1.2,-1);fish(300,470,.8,1);
  [[120,780],[200,780],[640,780],[720,780]].forEach(function(p,i){c.beginPath();c.moveTo(p[0],p[1]);c.bezierCurveTo(p[0]-40,p[1]-80,p[0]+40,p[1]-160,p[0],p[1]-260+i*20);c.stroke()});
  c.beginPath();c.moveTo(380,780);c.bezierCurveTo(360,680,420,660,400,600);c.moveTo(400,700);c.bezierCurveTo(460,690,470,650,480,620);c.moveTo(395,690);c.bezierCurveTo(340,680,330,650,320,630);c.stroke();
  [[640,120,18],[670,70,12],[700,30,8],[120,380,15],[140,330,10],[470,560,14],[500,520,9]].forEach(function(b){circ(c,b[0],b[1],b[2])});
  ln(c,[520,700,560,640,600,700,640,660,660,720]);ln(c,[20,780,780,780]);}},
 miasto:{n:"Miasto",h:1,f:function(c){L(c);c.lineWidth=6;[[60,300,140,420],[220,180,160,540],[400,260,130,460],[550,350,190,370]].forEach(function(b){c.strokeRect(b[0],b[1],b[2],b[3]);for(var y=b[1]+30;y<b[1]+b[3]-90;y+=70)for(var x=b[0]+20;x<b[0]+b[2]-35;x+=50)c.strokeRect(x,y,30,40)});
  ln(c,[290,180,290,120]);circ(c,290,110,12);c.strokeRect(260,640,60,80);
  rr(c,430,640,230,80,25);circ(c,480,730,28);circ(c,610,730,28);ln(c,[470,640,500,600,600,600,630,640]);ln(c,[550,600,550,640]);
  circ(c,700,110,50);ln(c,[20,760,780,760]);ln(c,[40,780,120,780]);ln(c,[200,780,280,780]);ln(c,[360,780,440,780]);ln(c,[520,780,600,780]);}},
 motyl:{n:"Motyl",h:1,f:function(c){L(c);c.lineWidth=6;c.beginPath();c.ellipse(400,420,25,170,0,0,Math.PI*2);c.stroke();circ(c,400,230,35);ln(c,[390,200,330,100]);ln(c,[410,200,470,100]);circ(c,325,92,12);circ(c,475,92,12);
  [1,-1].forEach(function(s){c.beginPath();c.moveTo(400+s*25,330);c.bezierCurveTo(400+s*200,120,400+s*380,200,400+s*330,380);c.bezierCurveTo(400+s*300,450,400+s*150,440,400+s*25,420);c.stroke();
   c.beginPath();c.moveTo(400+s*25,440);c.bezierCurveTo(400+s*250,440,400+s*330,600,400+s*220,650);c.bezierCurveTo(400+s*140,690,400+s*60,600,400+s*25,520);c.stroke();
   circ(c,400+s*240,280,45);circ(c,400+s*240,280,20);circ(c,400+s*150,340,25);circ(c,400+s*200,560,40);circ(c,400+s*120,600,18);circ(c,400+s*310,330,15)});}}

};
