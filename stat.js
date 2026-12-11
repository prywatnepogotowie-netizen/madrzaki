/* Licznik odwiedzin – bez ciasteczek, bez IP i bez identyfikatora: adres strony, skąd przyszło wejście, typ urządzenia. */
(function(){try{
 if(window.__bzHit)return;window.__bzHit=1;
 if(localStorage.getItem('bz_nostat')||navigator.webdriver||/^(localhost|127\.)/.test(location.hostname))return;
 var ref='';try{var u=new URL(document.referrer);ref=u.hostname===location.hostname?'':u.hostname.replace(/^www\./,'')}catch(e){}
 var own=!!document.referrer&&!ref,ua=navigator.userAgent;
 fetch('https://djysqborsvrfdjgjbehm.supabase.co/rest/v1/bz_views',{method:'POST',keepalive:true,
  headers:{apikey:'sb_publishable_UpzGJUWwaK7l8_hrQVTT0Q_WAn2DDtt','Content-Type':'application/json',Prefer:'return=minimal'},
  body:JSON.stringify({site:'bystrzaki',path:(location.pathname.replace(/\/$/,'/index.html')).slice(0,120),ref:ref.slice(0,80),entry:!own,
   dev:/Mobi|Android|iPhone/i.test(ua)?'telefon':(/iPad|Tablet/i.test(ua)?'tablet':'komputer')})}).catch(function(){});
}catch(e){}})();
(function(){try{if(/^\/(blog\/|zabawy)/.test(location.pathname)){var f=document.createElement('script');f.src='/feedback.js?v=20261211';f.defer=true;document.head.appendChild(f)}}catch(e){}})();
