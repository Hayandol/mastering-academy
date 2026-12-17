/* Mastering Academy · Nature's Aria · v2026.12.17
   Pure static. No API keys, tokens or secrets. */
(function(){
"use strict";
var VERSION="v2026.12.17";
var DATA_URL="data/tracks_v2026.12.17.json";
var IDS=["dry","tr_lufs_loud","tr_eq_hpf","tr_eq_air","tr_eq_mid","tr_comp","tr_wide","tr_mono","tr_sat","tr_fail_clip","pro_stream","pro_club","pro_ms","pro_phone"];
var NOTICE={
 training:"초보 단계에서는 각 전문 기능의 차이를 귀로 확실히 익힐 수 있도록 실제보다 효과를 과하게 설정했습니다.",
 pro:"실제 상업 음원 출고 기준의 섬세한 마스터링 사운드를 비교합니다."};
/* Preset cards — each pre-rendered clip */
var P={
 tr_eq_hpf:{mode:"training",term:"Low Cut · HPF",ko:"저역 컷",params:"High-pass 180 Hz · 24 dB/oct",guide:"베이스와 킥의 무게가 쑥 빠져요. 원래는 20–35 Hz만 정리하지만, 차이를 느끼라고 과하게 잘랐어요."},
 tr_eq_air:{mode:"training",term:"High Shelf · Air",ko:"고역 공기감",params:"+7 dB @ 10 kHz shelf",guide:"심벌·숨소리 위쪽이 반짝이며 열려요. 실전에서는 +1~2 dB 정도면 충분해요."},
 tr_eq_mid:{mode:"training",term:"Mid Mud Cut · Presence",ko:"중역 정리",params:"−6 dB @ 300 Hz · +4.5 dB @ 3 kHz (Q 1.0)",guide:"먹먹함이 걷히고 멜로디 라인이 앞으로 튀어나와요."},
 tr_comp:{mode:"training",term:"Glue Compressor",ko:"컴프레서",params:"Thr −34 dB · 10:1 · Atk 3 ms · Rel 280 ms",guide:"소리가 빽빽하게 눌리고 숨 쉬듯 출렁이는 펌핑이 들려요. (Gain Match 상태)"},
 tr_lufs_loud:{mode:"training",term:"Limiter · Maximizer",ko:"리미터 음압 밀기",params:"Target −8 LUFS · Ceiling −0.5 dB",guide:"훨씬 크고 꽉 차게 들려요. GAIN MATCH를 켜면 '크기' 말고 '질감' 차이만 남아요."},
 tr_wide:{mode:"training",term:"Stereo Width · Side Boost",ko:"스테레오 확장",params:"Side ×2.4 (extrastereo)",guide:"양옆이 확 넓어지지만 가운데가 얇아져요. Correlation 바가 왼쪽으로 움직여요."},
 tr_mono:{mode:"training",term:"Mono Check",ko:"모노 체크",params:"Stereo Width 0 %",guide:"모든 소리가 가운데로 모여요. 폰·매장 스피커에서 곡이 어떻게 들릴지 점검해요."},
 pro_ms:{mode:"pro",term:"M/S Precision Master",ko:"미드/사이드 정밀",params:"Side HPF 120 Hz (mono-bass) · Side +2.5 dB @ 8 kHz · −14 LUFS",guide:"저음은 가운데로 단단히 모이고, 양옆 고역만 살짝 열려 공간이 고급스러워져요."},
 tr_sat:{mode:"training",term:"Tape / Tube Saturation",ko:"새추레이션",params:"Drive +16 dB tanh · Low shelf +2.5 dB · Tape roll-off",guide:"배음이 두툼하게 붙어 따뜻하고 진하게 앞으로 나와요."},
 tr_fail_clip:{mode:"training",term:"Failure · Over-Limit / Clip",ko:"실패 사례",params:"Hard clip · ≈ −5.5 LUFS · TP > 0 dBTP",guide:"찌그러지고 숨이 막혀요. 이렇게 들리면 음압을 너무 민 거예요!",fail:true},
 pro_stream:{mode:"pro",term:"Streaming Master",ko:"스트리밍 출고",params:"−14 LUFS · −1.0 dBTP · HPF 30 Hz · Air +1.5 dB · 1.5:1 glue",guide:"유튜브·스포티파이 기준. 원본의 다이내믹을 지키면서 단정하게 정리돼요."},
 pro_club:{mode:"pro",term:"Commercial Loud Master",ko:"상업 음압 마스터",params:"−9 LUFS · −0.3 dBTP · Soft clip → Limiter",guide:"K-POP·EDM처럼 크고 단단한 음압. 소프트 클립 덕분에 덜 찌그러져요."},
 pro_phone:{mode:"pro",term:"Listening Env · Smartphone",ko:"청취 환경 · 폰 스피커",params:"Band-pass 300 Hz – 4.5 kHz · near-mono",guide:"작은 폰 스피커로 들을 때의 느낌. 저음 없이도 멜로디가 살아 있는지 확인해요."}
};
/* 4-tier curriculum */
var LEVELS=[
 {n:"LEVEL 1",name:"초급",sub:"음량 조절 · 페이드 · 기본 EQ",items:["live:vol","live:fade","tr_eq_hpf","tr_eq_air","tr_eq_mid"]},
 {n:"LEVEL 2",name:"중급",sub:"컴프레서 · 리미터 · 스테레오",items:["tr_comp","tr_lufs_loud","tr_wide","tr_mono","pro_ms"]},
 {n:"LEVEL 3",name:"고급",sub:"멀티밴드 · LUFS · True Peak · 새추레이션",items:["live:mb","ladder","tr_sat","tr_fail_clip"]},
 {n:"LEVEL 4",name:"전문가",sub:"주파수 분석 · 다이내믹 · 최종 마스터링",items:["live:rta","pro_stream","pro_club","pro_phone"]}
];
var LIVE={
 "live:vol":{term:"Gain · 음량 조절",params:"OUTPUT −24 ~ +6 dB",guide:"트랜스포트 아래 OUTPUT 페이더를 움직여 보세요. L/R 미터가 함께 움직여요. (LUFS 실측값은 클립 기준)"},
 "live:fade":{term:"Fade In · Fade Out",params:"3.0 s linear ramp",guide:"FADE IN / FADE OUT 버튼으로 곡의 시작과 끝 처리를 직접 들어 보세요."},
 "live:mb":{term:"Multiband Dynamics",params:"3-band · 200 Hz / 4 kHz · Thr −30 dB · 4:1",guide:"브라우저에서 실시간으로 저·중·고역을 따로 눌러요. 켜고 끄며 대역별 밀도를 비교해요."},
 "live:rta":{term:"RTA · 세부 주파수 분석",params:"FFT 8192 · 20 Hz – 20 kHz · log",guide:"프리셋을 바꾸며 스펙트럼의 저역·중역·고역 모양을 관찰하세요. HPF, Air, 폰 스피커가 특히 잘 보여요."}
};
var LADDER=[["dry","−16 Ref"],["pro_stream","−14 Stream"],["pro_club","−9 Club"],["tr_lufs_loud","−8 Push"],["tr_fail_clip","Clip!"]];
var RANKS=[[0,"입문자"],[3,"믹싱 루키"],[7,"마스터링 엔지니어"]];
var PACKS=[["발라드","Ballad"],["K-POP","THE LOVIN"],["CCM","Hayandol"],["어쿠스틱","Acoustic"],["EDM","EDM"],["팝","Pop"]];

function $(id){return document.getElementById(id)}
function fmtT(s){s=Math.max(0,s);var m=Math.floor(s/60),r=s-m*60;return (m<10?"0":"")+m+":"+(r<10?"0":"")+r.toFixed(2)}
function fmtDb(v){return (v>0?"+":"")+v.toFixed(1)}
function fmtMS(s){var m=Math.floor(s/60),r=Math.round(s-m*60);return m+":"+(r<10?"0":"")+r}

var S={data:null,seg:0,active:"dry",lastWet:"tr_eq_hpf",mode:"training",playing:false,loop:true,gm:false,mb:false,
 ctx:null,buffers:{},sources:[],gains:{},t0:0,off:0,quiz:null,diff:"training",score:0,total:0,loadId:0};
var A={};

function initAudio(){
 if(S.ctx) return;
 var C=window.AudioContext||window.webkitAudioContext; var ctx=new C(); S.ctx=ctx;
 A.bus=ctx.createGain(); A.gm=ctx.createGain(); A.fade=ctx.createGain(); A.out=ctx.createGain();
 A.dryPath=ctx.createGain(); A.mbPath=ctx.createGain(); A.mbPath.gain.value=0; A.post=ctx.createGain();
 A.bus.connect(A.gm); A.gm.connect(A.fade); A.fade.connect(A.out);
 A.out.connect(A.dryPath); A.dryPath.connect(A.post);
 // live 3-band dynamics
 function band(type,f,q){var b=ctx.createBiquadFilter();b.type=type;b.frequency.value=f;if(q)b.Q.value=q;return b}
 var bands=[[band("lowpass",200,0.707),band("lowpass",200,0.707)],[band("highpass",200,0.707),band("lowpass",4000,0.707)],[band("highpass",4000,0.707),band("highpass",4000,0.707)]];
 bands.forEach(function(ch){var c=ctx.createDynamicsCompressor();c.threshold.value=-30;c.ratio.value=4;c.knee.value=6;c.attack.value=0.01;c.release.value=0.15;
   A.out.connect(ch[0]);ch[0].connect(ch[1]);ch[1].connect(c);var mk=ctx.createGain();mk.gain.value=1.9;c.connect(mk);mk.connect(A.mbPath)});
 A.mbPath.connect(A.post);
 A.an=ctx.createAnalyser(); A.an.fftSize=8192; A.an.smoothingTimeConstant=0.78;
 A.split=ctx.createChannelSplitter(2); A.aL=ctx.createAnalyser(); A.aR=ctx.createAnalyser(); A.aL.fftSize=A.aR.fftSize=2048;
 A.post.connect(A.an); A.post.connect(A.split); A.split.connect(A.aL,0); A.split.connect(A.aR,1);
 A.post.connect(ctx.destination);
 A.freq=new Float32Array(A.an.frequencyBinCount); A.tl=new Float32Array(2048); A.tr=new Float32Array(2048);
 setGainMatch(); setOut(); setMB(S.mb,true);
}
function clipInfo(id,seg){var s=S.data.segments[seg==null?S.seg:seg];return s.clips[id]}
function setGainMatch(){ if(!S.ctx)return; var c=clipInfo(S.active); var g=S.gm?Math.pow(10,(-16-c.lufs)/20):1;
 A.gm.gain.setTargetAtTime(g,S.ctx.currentTime,0.01)}
function setOut(){var v=parseFloat($("outGain").value);$("outGainRead").textContent=fmtDb(v)+" dB";if(S.ctx)A.out.gain.setTargetAtTime(Math.pow(10,v/20),S.ctx.currentTime,0.02)}
function setMB(on,silent){S.mb=on;var b=$("mbBtn");b.setAttribute("aria-pressed",on?"true":"false");b.textContent="MULTIBAND DYN · "+(on?"ON":"OFF");
 if(S.ctx){var t=S.ctx.currentTime;A.mbPath.gain.setTargetAtTime(on?1:0,t,0.02);A.dryPath.gain.setTargetAtTime(on?0:1,t,0.02)}
 if(!silent)renderCards()}

function loadSeg(i){
 var id=++S.loadId; S.seg=i; var seg=S.data.segments[i]; $("loading").classList.add("on");
 renderPads(); renderSegDesc(); drawWave();
 if(!S.ctx){ $("loading").classList.remove("on"); updateReadouts(); return Promise.resolve(); }
 var was=S.playing; stopSources(); S.off=0;
 return Promise.all(IDS.map(function(pid){
   var key=i+"_"+pid; if(S.buffers[key]) return S.buffers[key];
   return fetch(seg.clips[pid].file).then(function(r){if(!r.ok)throw new Error("HTTP "+r.status+" "+seg.clips[pid].file);return r.arrayBuffer()})
     .then(function(ab){return new Promise(function(res,rej){S.ctx.decodeAudioData(ab,res,rej)})})
     .then(function(b){S.buffers[key]=b;return b});
 })).then(function(){ if(id!==S.loadId)return; $("loading").classList.remove("on"); updateReadouts(); setGainMatch(); if(was)play(); })
   .catch(function(e){ $("loading").classList.remove("on"); $("segDesc").textContent="오디오 로드 실패: "+e.message; console.warn(e)});
}
function stopSources(){S.sources.forEach(function(s){try{s.onended=null;s.stop()}catch(e){}});S.sources=[];}
function curPos(){ if(!S.playing||!S.ctx) return S.off; var p=S.off+(S.ctx.currentTime-S.t0); return S.loop? p%10 : Math.min(p,10)}
function play(){
 initAudio(); if(S.ctx.state==="suspended")S.ctx.resume();
 var seg=S.seg; if(!S.buffers[seg+"_dry"]){ S.playing=true; loadSeg(seg); return; }
 stopSources(); var t=S.ctx.currentTime+0.04; var off=S.off>=9.99?0:S.off;
 IDS.forEach(function(pid){var src=S.ctx.createBufferSource();src.buffer=S.buffers[seg+"_"+pid];src.loop=S.loop;
   var g=S.gains[pid]; if(!g){g=S.ctx.createGain();g.connect(A.bus);S.gains[pid]=g}
   g.gain.cancelScheduledValues(0); g.gain.value=(pid===S.active)?1:0; src.connect(g); src.start(t,off); S.sources.push(src);
   if(pid==="dry") src.onended=function(){ if(!S.loop&&S.playing&&src===S.sources[0]){S.playing=false;S.off=0;updatePlayBtn()} };
 });
 S.t0=t; S.off=off; S.playing=true; updatePlayBtn();
}
function pause(){ if(!S.playing)return; S.off=curPos(); stopSources(); S.playing=false; updatePlayBtn()}
function seek(sec){ S.off=Math.max(0,Math.min(9.99,sec)); if(S.playing)play(); else drawWave()}
function select(pid,noUI){
 var prev=S.active; S.active=pid; if(pid!=="dry")S.lastWet=pid;
 if(S.ctx){var t=S.ctx.currentTime; IDS.forEach(function(id){var g=S.gains[id];if(!g)return;g.gain.cancelScheduledValues(t);g.gain.setValueAtTime(g.gain.value,t);g.gain.linearRampToValueAtTime(id===pid?1:0,t+0.012)})}
 setGainMatch(); if(!noUI){renderCards(); updateReadouts(); updateAB();} drawWave();
}
function updatePlayBtn(){var b=$("playBtn");b.textContent=S.playing?"❚❚":"▶";b.classList.toggle("on",S.playing);b.setAttribute("aria-label",S.playing?"Pause":"Play")}
function nameOf(pid){return pid==="dry"?"DRY (−16 LUFS Ref)":(P[pid].term)}
function updateAB(){
 var q=!!S.quiz; $("abWetName").textContent=q?"???":nameOf(S.lastWet);
 $("abDry").classList.toggle("active",S.active==="dry"); $("abWet").classList.toggle("active",S.active!=="dry");
 $("abDry").setAttribute("aria-pressed",S.active==="dry"); $("abWet").setAttribute("aria-pressed",S.active!=="dry");
 var seg=S.data.segments[S.seg];
 $("nowPlaying").textContent="SEG "+(S.seg+1)+" · "+fmtMS(seg.start_s)+"–"+fmtMS(seg.end_s)+" · "+(q&&S.active!=="dry"?"MYSTERY":nameOf(S.active).toUpperCase());
}
function updateReadouts(){
 var c=clipInfo(S.active); var hide=S.quiz&&S.active!=="dry";
 $("roLufs").textContent=hide?"??.?":c.lufs.toFixed(1); $("roTp").textContent=hide?"??.?":fmtDb(c.true_peak); $("roLra").textContent=hide?"?.?":c.lra.toFixed(1);
 $("roTp").classList.toggle("hot",!hide&&c.true_peak>-0.05); updateAB();
}
function renderInspector(){
 var t=S.data.track; var cells=[["SOURCE",(t.source.sample_rate/1000)+" kHz · "+t.source.bit_depth+"-bit"],["BPM","≈ "+t.bpm_estimate+" (분석)"],
 ["WINDOW",t.window.label],["SEGMENTS","10 s × 6"],["CLIPS","MP3 192k · 44.1k"],["RELEASE",t.release],["VERSION",VERSION]];
 $("inspGrid").innerHTML=cells.map(function(c){return '<div class="cell"><span>'+c[0]+'</span><b>'+c[1]+'</b></div>'}).join("");
}
function renderPads(){
 $("pads").innerHTML=S.data.segments.map(function(s,i){return '<button class="pad'+(i===S.seg?' active':'')+'" data-i="'+i+'" aria-pressed="'+(i===S.seg)+'"><b>0'+(i+1)+'</b><small>'+s.title+'</small><span class="sel-pill">선택됨</span></button>'}).join("");
}
function renderSegDesc(){var s=S.data.segments[S.seg];$("segDesc").innerHTML="<b>0"+(S.seg+1)+" · "+s.title+"</b> — "+s.desc+" <span class='mono'>("+fmtMS(s.start_s)+"–"+fmtMS(s.end_s)+")</span>"}
function tagFor(mode){return mode==="pro"?'<span class="tag t-pro">PRO</span>':mode==="live"?'<span class="tag t-live">LIVE</span>':'<span class="tag t-tr">TRAINING</span>'}
function renderCards(){
 $("levelGrid").innerHTML=LEVELS.map(function(L){
  var cards=L.items.map(function(it){
   if(it==="ladder"){var cur=LADDER.some(function(l){return l[0]===S.active});
     return '<div class="card'+(cur?' active':'')+'"><div class="ch"><span class="term">LUFS · True Peak 사다리 <span class="sel-pill ladder-pill">선택됨</span></span>'+tagFor("pro")+'</div>'+
     '<div class="params">Integrated LUFS / dBTP 실측 비교</div><div class="guide">음압 단계를 올려 보며 오른쪽 미터의 LUFS·True Peak 숫자를 확인하세요. −14는 스트리밍 표준이에요.</div><div class="ladder">'+
     LADDER.map(function(l){return '<button data-p="'+l[0]+'" class="'+(S.active===l[0]?'active':'')+'">'+l[1]+'</button>'}).join("")+'</div></div>'}
   if(it.indexOf("live:")===0){var l=LIVE[it];var on=(it==="live:mb"&&S.mb);
     return '<button class="card'+(on?' active':'')+'" data-live="'+it+'"><div class="ch"><span class="term">'+l.term+(on?' <span class="sel-pill">ON</span>':'')+'</span>'+tagFor("live")+'</div><div class="params">'+l.params+'</div><div class="guide">'+l.guide+'</div></button>'}
   var p=P[it]; var c=clipInfo(it); var dim=(p.mode!==S.mode);
   return '<button class="card'+(S.active===it?' active':'')+(dim?' dim':'')+(p.fail?' fail':'')+'" data-p="'+it+'" aria-pressed="'+(S.active===it)+'"><div class="ch"><span class="term">'+p.term+(S.active===it?' <span class="sel-pill">✓ 선택됨</span>':'')+'</span>'+tagFor(p.mode)+'</div>'+
    '<div class="params">'+p.params+'</div><div class="guide"><b>'+p.ko+'</b> · '+p.guide+'</div><div class="meas">실측 '+c.lufs.toFixed(1)+' LUFS · '+fmtDb(c.true_peak)+' dBTP</div></button>';
  }).join("");
  return '<div class="level"><div class="level-h"><b>'+L.n+'</b><span>'+L.name+'</span><small>'+L.sub+'</small></div>'+cards+'</div>';
 }).join("");
}
function renderPacks(){
 var h='<div class="pack on"><div class="pn">01 · STARTER</div><div class="pt">Nature\'s Aria</div><div class="ps">Yongtae Kim</div><span class="pst">FREE · UNLOCKED</span></div>';
 h+=PACKS.map(function(p,i){return '<div class="pack lock"><div class="pn">0'+(i+2)+' · GENRE PACK</div><div class="pt">'+p[0]+'</div><div class="ps">'+p[1]+'</div><span class="pst">🔒 COMING SOON</span></div>'}).join("");
 $("packRow").innerHTML=h;
}
function setMode(m){S.mode=m;document.querySelectorAll(".ct-btn").forEach(function(b){b.classList.toggle("active",b.dataset.mode===m);b.setAttribute("aria-selected",b.dataset.mode===m)});
 var n=$("modeNotice");n.textContent=NOTICE[m];n.classList.toggle("pro",m==="pro");
 var want=m==="pro"?"pro_stream":"tr_eq_hpf"; if(S.active!=="dry"&&P[S.active]&&P[S.active].mode!==m) select(want); else renderCards();
 if(S.active==="dry") S.lastWet=want, updateAB();}

/* ---- Canvas drawing ---- */
function fitCanvas(c){var r=c.getBoundingClientRect(),d=window.devicePixelRatio||1;var w=Math.max(1,Math.round(r.width*d)),h=Math.max(1,Math.round(r.height*d));if(c.width!==w||c.height!==h){c.width=w;c.height=h}return d}
function drawWave(){
 var c=$("wave"),d=fitCanvas(c),x=c.getContext("2d"),W=c.width,H=c.height; x.clearRect(0,0,W,H);
 if(!S.data)return; var seg=S.data.segments[S.seg]; var dry=seg.clips.dry, cur=seg.clips[S.active]; var n=cur.peaks.length, bw=W/n, mid=H/2;
 x.strokeStyle="rgba(255,255,255,.05)";x.lineWidth=1;for(var s=1;s<10;s++){var gx=Math.round(s/10*W)+.5;x.beginPath();x.moveTo(gx,0);x.lineTo(gx,H);x.stroke()}
 x.fillStyle="rgba(255,255,255,.07)";for(var i=0;i<n;i++){var a=dry.peaks[i]*mid*.92;x.fillRect(i*bw+1,mid-a,Math.max(1,bw-2),a*2)}
 var pos=curPos(), px=pos/10*W; var gr=x.createLinearGradient(0,0,0,H);var hot=S.quiz&&S.active!=="dry";
 gr.addColorStop(0,hot?"#9d8cff":"#38d6f5");gr.addColorStop(.5,hot?"#6f5cf0":"#2ee6a6");gr.addColorStop(1,hot?"#9d8cff":"#38d6f5");
 for(i=0;i<n;i++){var p=cur.peaks[i]*mid*.92,r=cur.rms[i]*mid*.92;x.globalAlpha=(i*bw<px)?1:.55;x.fillStyle=gr;x.fillRect(i*bw+1,mid-p,Math.max(1,bw-2),p*2);
  x.fillStyle="rgba(255,255,255,.35)";x.fillRect(i*bw+1,mid-r,Math.max(1,bw-2),r*2)}
 x.globalAlpha=1; x.fillStyle="#fff";x.shadowColor="#38d6f5";x.shadowBlur=12*d;x.fillRect(px-1*d,0,2*d,H);x.shadowBlur=0;
 x.fillStyle="rgba(133,146,168,.8)";x.font=(10*d)+"px ui-monospace,monospace";for(s=0;s<10;s+=2)x.fillText(s+"s",s/10*W+4*d,12*d);
 $("timeRead").textContent=fmtT(pos)+" / 00:10.00";
}
var pkHold=[0,0],pkT=[0,0];
function drawMeters(){
 var c=$("rta"),d=fitCanvas(c),x=c.getContext("2d"),W=c.width,H=c.height; x.clearRect(0,0,W,H);
 var fmin=20,fmax=20000; function fx(f){return Math.log(f/fmin)/Math.log(fmax/fmin)*W}
 x.strokeStyle="rgba(255,255,255,.06)";x.fillStyle="rgba(133,146,168,.75)";x.font=(9.5*d)+"px ui-monospace,monospace";
 [50,100,200,500,1000,2000,5000,10000].forEach(function(f){var gx=Math.round(fx(f))+.5;x.beginPath();x.moveTo(gx,0);x.lineTo(gx,H);x.stroke();x.fillText(f>=1000?(f/1000)+"k":f,gx+3*d,H-4*d)});
 [-20,-40,-60,-80].forEach(function(db){var gy=Math.round(-db/100*H)+.5;x.beginPath();x.moveTo(0,gy);x.lineTo(W,gy);x.stroke()});
 var live=S.ctx&&S.playing;
 if(live){
  A.an.getFloatFrequencyData(A.freq); var sr=S.ctx.sampleRate,N=A.freq.length,cols=Math.floor(W/(4*d));
  var g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,"#ffb547");g.addColorStop(.35,"#2ee6a6");g.addColorStop(1,"rgba(56,214,245,.15)");
  x.beginPath();x.moveTo(0,H);
  for(var k=0;k<=cols;k++){var f=fmin*Math.pow(fmax/fmin,k/cols),f2=fmin*Math.pow(fmax/fmin,(k+1)/cols);var b1=Math.floor(f/(sr/2)*N),b2=Math.max(b1+1,Math.floor(f2/(sr/2)*N));
   var m=-140;for(var b=b1;b<b2&&b<N;b++)m=Math.max(m,A.freq[b]);var tilt=4.5*Math.log2(f/1000);var v=Math.min(0,m+tilt+12);var y=-v/100*H;x.lineTo(k/cols*W,Math.min(H,y))}
  x.lineTo(W,H);x.closePath();x.fillStyle=g;x.globalAlpha=.85;x.fill();x.globalAlpha=1;x.strokeStyle="#7ff3d0";x.lineWidth=1.2*d;x.stroke();
  A.aL.getFloatTimeDomainData(A.tl);A.aR.getFloatTimeDomainData(A.tr);
  var pl=0,pr=0,sl=0,sr2=0,slr=0;for(var i=0;i<A.tl.length;i++){var l=A.tl[i],r=A.tr[i];pl=Math.max(pl,Math.abs(l));pr=Math.max(pr,Math.abs(r));sl+=l*l;sr2+=r*r;slr+=l*r}
  setMeter(0,pl);setMeter(1,pr); var corr=(sl>1e-9&&sr2>1e-9)?slr/Math.sqrt(sl*sr2):0;
  $("corrDot").style.left="calc("+((corr+1)/2*100).toFixed(1)+"% - 2px)";
  $("roLive").textContent=db(pl).toFixed(1)+" / "+db(pr).toFixed(1);
 } else { x.fillStyle="rgba(133,146,168,.5)";x.font=(11*d)+"px ui-monospace,monospace";x.fillText("▶ PLAY 하면 실시간 스펙트럼이 표시돼요",14*d,26*d); setMeter(0,0);setMeter(1,0) }
}
function db(v){return v>1e-6?20*Math.log10(v):-120}
function setMeter(ch,v){var dv=db(v),pct=Math.max(0,Math.min(100,(dv+60)/60*100));$(ch?"mR":"mL").style.height=pct+"%";
 var now=performance.now();if(pct>=pkHold[ch]||now-pkT[ch]>1200){pkHold[ch]=pct;pkT[ch]=now}else pkHold[ch]=Math.max(pct,pkHold[ch]-0.4);$(ch?"pkR":"pkL").style.bottom=pkHold[ch]+"%"}
function loop(){ if(S.data){ if(S.playing||S._lastDraw!==S.off) drawWave(); drawMeters(); } requestAnimationFrame(loop)}

/* ---- Quiz ---- */
function rankOf(n){var r=RANKS[0][1];RANKS.forEach(function(x){if(n>=x[0])r=x[1]});return r}
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}
function newQuiz(){
 var pool=Object.keys(P).filter(function(k){return P[k].mode===S.diff});
 var ans=pool[Math.floor(Math.random()*pool.length)]; var others=shuffle(pool.filter(function(k){return k!==ans}));
 if(S.diff==="pro"){others=others.concat(shuffle(["tr_comp","tr_eq_air","tr_wide"]))}
 var opts=shuffle([ans].concat(others.slice(0,3)));
 S.quiz={ans:ans,done:false}; var seg=Math.floor(Math.random()*6);
 $("qDry").disabled=$("qMystery").disabled=false; $("qMsg").className="q-msg"; $("qMsg").textContent="0"+(seg+1)+"번 구간에 숨겨진 프리셋이 걸렸어요. A/B를 번갈아 듣고 골라 보세요.";
 $("qChoices").innerHTML=opts.map(function(o){return '<button data-o="'+o+'">'+P[o].ko+'<br><small class="mono">'+P[o].term+'</small></button>'}).join("");
 S.off=0; S.lastWet=ans; S.active=ans; S.playing=true;
 var go=function(){ select(ans); quizAB(true); };
 if(seg!==S.seg||!S.buffers[seg+"_dry"]){initAudio(); loadSeg(seg).then(go)} else {initAudio(); play(); go()}
}
function quizAB(m){ if(!S.quiz)return; select(m?S.quiz.ans:"dry"); $("qDry").classList.toggle("active",!m); $("qMystery").classList.toggle("active",m)}
function answer(o,btn){
 var q=S.quiz; if(!q||q.done)return; q.done=true; S.total++; var ok=o===q.ans; if(ok)S.score++;
 document.querySelectorAll("#qChoices button").forEach(function(b){if(b.dataset.o===q.ans)b.classList.add("right");else if(b===btn)b.classList.add("wrong")});
 $("qMsg").className="q-msg "+(ok?"ok":"no"); $("qMsg").textContent=(ok?"정답이에요! ":"아쉬워요. 정답은 ")+P[q.ans].ko+" · "+P[q.ans].term+(ok?"":"")+" — "+P[q.ans].params;
 $("qScore").textContent=S.score+" / "+S.total; $("qRank").textContent=rankOf(S.score);
 S.quiz=null; $("qDry").disabled=$("qMystery").disabled=true; renderCards(); updateReadouts(); drawWave();
}

/* ---- Events ---- */
function bind(){
 $("playBtn").onclick=function(){S.playing?pause():play()};
 $("loopBtn").onclick=function(){S.loop=!S.loop;this.setAttribute("aria-pressed",S.loop?"true":"false");S.sources.forEach(function(s){s.loop=S.loop});
   if(S.playing){S.off=curPos();play()}};
 $("pads").onclick=function(e){var b=e.target.closest(".pad");if(!b)return;S.off=0;initAudio();loadSeg(+b.dataset.i)};
 $("wave").onclick=function(e){var r=this.getBoundingClientRect();seek((e.clientX-r.left)/r.width*10)};
 $("abDry").onclick=function(){if(S.quiz)return quizAB(false);select("dry")};
 $("abWet").onclick=function(){if(S.quiz)return quizAB(true);select(S.lastWet)};
 $("gainMatch").onchange=function(){S.gm=this.checked;this.parentNode.classList.toggle("on",S.gm);setGainMatch()};
 $("outGain").oninput=setOut;
 $("fadeInBtn").onclick=function(){initAudio();var t=S.ctx.currentTime;A.fade.gain.cancelScheduledValues(t);A.fade.gain.setValueAtTime(0,t);A.fade.gain.linearRampToValueAtTime(1,t+3);S.off=0;play()};
 $("fadeOutBtn").onclick=function(){if(!S.playing||!S.ctx)return;var t=S.ctx.currentTime;A.fade.gain.cancelScheduledValues(t);A.fade.gain.setValueAtTime(A.fade.gain.value,t);A.fade.gain.linearRampToValueAtTime(0,t+3);
   setTimeout(function(){pause();A.fade.gain.cancelScheduledValues(0);A.fade.gain.value=1},3050)};
 $("mbBtn").onclick=function(){initAudio();setMB(!S.mb)};
 document.querySelectorAll(".ct-btn").forEach(function(b){b.onclick=function(){setMode(b.dataset.mode)}});
 $("levelGrid").onclick=function(e){var b=e.target.closest("[data-p],[data-live]");if(!b)return;if(S.quiz)return;
   if(b.dataset.p){initAudio();select(b.dataset.p);if(!S.playing)play();return}
   var l=b.dataset.live; if(l==="live:mb"){initAudio();setMB(!S.mb)} else if(l==="live:fade"){$("fadeInBtn").click()} else if(l==="live:vol"){$("outGain").focus()} else if(l==="live:rta"){if(!S.playing)play()}};
 document.querySelectorAll("[data-diff]").forEach(function(b){b.onclick=function(){S.diff=b.dataset.diff;document.querySelectorAll("[data-diff]").forEach(function(x){x.classList.toggle("active",x===b)})}});
 $("qStart").onclick=newQuiz; $("qDry").onclick=function(){quizAB(false)}; $("qMystery").onclick=function(){quizAB(true)};
 $("qChoices").onclick=function(e){var b=e.target.closest("button");if(b)answer(b.dataset.o,b)};
 document.addEventListener("keydown",function(e){if(e.target.tagName==="INPUT")return;if(e.code==="Space"){e.preventDefault();$("playBtn").click()}
   else if(e.key==="a"||e.key==="A"){$("abDry").click()}else if(e.key==="b"||e.key==="B"){$("abWet").click()}else if(/^[1-6]$/.test(e.key)){S.off=0;initAudio();loadSeg(+e.key-1)}});
 window.addEventListener("resize",function(){drawWave()});
}
fetch(DATA_URL).then(function(r){if(!r.ok)throw new Error("data "+r.status);return r.json()}).then(function(d){
 S.data=d; renderInspector(); renderPads(); renderSegDesc(); renderPacks(); bind(); setMode("training"); renderCards(); updateReadouts(); drawWave(); requestAnimationFrame(loop);
}).catch(function(e){document.body.insertAdjacentHTML("afterbegin",'<p style="color:#ff5d6c;padding:12px">데이터를 불러오지 못했어요: '+e.message+'</p>')});
})();
