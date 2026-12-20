/* Bystrzaki – rozpoznawanie dziecka po twarzy (tylko za zgodą rodzica).
   Wszystko dzieje się na tym urządzeniu: model działa w przeglądarce, nic nie jest wysyłane.
   Zapisujemy tylko liczby opisujące twarz (nie zdjęcia z aparatu). Wyłączenie usuwa wszystko. */
(function(){
 var S=window.localStorage,ZG="bystrzaki-prof-twarz-zgoda",PRE="bystrzaki-prof-twarz-";
 var loading=null,stream=null,timer=null,lastD=null,lastT=0,run=0;
 function get(k){try{return S.getItem(k)}catch(e){return null}}
 function set(k,v){try{S.setItem(k,v)}catch(e){}}
 function del(k){try{S.removeItem(k)}catch(e){}}
 function descs(id){try{return JSON.parse(get(PRE+id)||"[]")}catch(e){return[]}}
 function load(){if(loading)return loading;
  loading=new Promise(function(ok,bad){var s=document.createElement("script");s.src="twarz/face-api.js";s.onload=ok;s.onerror=bad;document.head.appendChild(s)})
   .then(function(){var n=faceapi.nets;return Promise.all([n.tinyFaceDetector.loadFromUri("twarz"),n.faceLandmark68TinyNet.loadFromUri("twarz"),n.faceRecognitionNet.loadFromUri("twarz")])});
  loading.catch(function(){loading=null});return loading}
 function dist(a,b){var s=0;for(var i=0;i<a.length;i++){var d=a[i]-b[i];s+=d*d}return Math.sqrt(s)}
 function best(d){var L=(window.Bystrzaki&&Bystrzaki.list())||[],r=[];
  L.forEach(function(p){var m=9;descs(p.id).forEach(function(x){m=Math.min(m,dist(d,x))});if(m<9)r.push({id:p.id,d:m})});
  r.sort(function(a,b){return a.d-b.d});return r}
 function stop(){run++;clearTimeout(timer);if(stream){stream.getTracks().forEach(function(t){t.stop()});stream=null}}
 window.BZtwarz={
  on:function(){return get(ZG)==="1"},
  enable:function(){set(ZG,"1")},
  disable:function(){stop();del(ZG);var L=(window.Bystrzaki&&Bystrzaki.list())||[];L.forEach(function(p){del(PRE+p.id)})},
  known:function(){var L=(window.Bystrzaki&&Bystrzaki.list())||[];return L.some(function(p){return descs(p.id).length>0})},
  forget:function(id){del(PRE+id)},
  stop:stop,
  // uczy się: zapisuje ostatnio widzianą twarz przy dziecku, które samo się wybrało
  learn:function(id){if(!lastD||Date.now()-lastT>8000)return false;var a=descs(id);a.push(Array.prototype.map.call(lastD,function(v){return Math.round(v*1e4)/1e4}));if(a.length>6)a.shift();set(PRE+id,JSON.stringify(a));return true},
  start:function(video,onMatch,onStatus){stop();var my=++run;onStatus("⏳ Włączam aparat…");
   if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){onStatus("");return}
   navigator.mediaDevices.getUserMedia({video:{facingMode:"user",width:{ideal:480},height:{ideal:480}},audio:false}).then(function(s){
    if(my!==run){s.getTracks().forEach(function(t){t.stop()});return}
    stream=s;video.srcObject=s;video.setAttribute("playsinline","");video.muted=true;var pl=video.play();if(pl&&pl.catch)pl.catch(function(){});
    onStatus("⏳ Uczę się patrzeć…");return load().then(function(){if(my!==run)return;onStatus("👀 Popatrz w aparat");var hits={};
     var opt=new faceapi.TinyFaceDetectorOptions({inputSize:320,scoreThreshold:.4});
     (function loop(){if(my!==run)return;
      faceapi.detectSingleFace(video,opt).withFaceLandmarks(true).withFaceDescriptor().then(function(r){if(my!==run)return;
       if(r){lastD=r.descriptor;lastT=Date.now();var b=best(r.descriptor);
        // pewne dopasowanie: blisko i wyraźnie bliżej niż do rodzeństwa, 2 razy z rzędu
        if(b.length&&b[0].d<.5&&(b.length<2||b[1].d-b[0].d>.06)){hits[b[0].id]=(hits[b[0].id]||0)+1;if(hits[b[0].id]>=2){stop();onMatch(b[0].id);return}}
        else hits={};onStatus("🙂 Widzę Cię!")}
       else onStatus("👀 Popatrz w aparat");
       timer=setTimeout(loop,350)}).catch(function(){timer=setTimeout(loop,800)})})()})
   }).catch(function(){if(my===run)onStatus("")})}
 };
})();
