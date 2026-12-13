/* مدارسة: النواة (الحالة، الصوت، أدوات الواجهة) */
const $=s=>document.querySelector(s);
const app=$('#app');
const strip=s=>s.replace(/[ً-ْٰـ]/g,'');
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const pick=a=>a[Math.random()*a.length|0];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const V={a:'َ',u:'ُ',i:'ِ'};
const LONG={a:'َا',u:'ُو',i:'ِي'};
const LET={};LETTERS.forEach((L,i)=>{L.i=i;LET[L.c]=L});
const ICON={
 home:'<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 3 2 12h3v8h5v-5h4v5h5v-8h3z"/></svg>',
 back:'<svg viewBox="0 0 24 24"><path fill="currentColor" d="M9 5l7 7-7 7z"/></svg>',
 ear:'<svg viewBox="0 0 24 24"><path fill="currentColor" d="M3 9v6h4l5 5V4L7 9zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg>',
 next:'<svg viewBox="0 0 24 24"><path fill="currentColor" d="M15 5 8 12l7 7z"/></svg>',
 play:'<svg viewBox="0 0 24 24"><path fill="currentColor" d="M17 5v14L6 12z"/></svg>',
 map:'<svg viewBox="0 0 24 24"><path fill="currentColor" d="M15 4 9 2 3 4v18l6-2 6 2 6-2V2zm-1 15.5-4-1.4V4.5l4 1.4z"/></svg>',
 gift:'<svg viewBox="0 0 24 24"><path fill="currentColor" d="M20 7h-2.2A3 3 0 0 0 12 3.8 3 3 0 0 0 6.2 7H4a1 1 0 0 0-1 1v3h8V7h2v4h8V8a1 1 0 0 0-1-1zM9 7a1 1 0 1 1 1-1v1zm5 0V6a1 1 0 1 1 1 1zM4 13v7a1 1 0 0 0 1 1h6v-8zm9 0v8h6a1 1 0 0 0 1-1v-7z"/></svg>',
 adult:'<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 12a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9zm0 2c-4 0-8 2-8 5v2h16v-2c0-3-4-5-8-5z"/></svg>',
 lock:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="12" fill="#5d7fa6"/><path fill="#fff" d="M8 11V9a4 4 0 0 1 8 0v2h1v7H7v-7zm2 0h4V9a2 2 0 0 0-4 0z"/></svg>',
 moon:'<svg viewBox="0 0 24 24"><path fill="currentColor" d="M20 15.5A8.5 8.5 0 0 1 8.5 4a8.5 8.5 0 1 0 11.5 11.5z"/></svg>'
};
const star=on=>`<svg viewBox="0 0 24 24"><use href="#star" fill="${on?'#ffc21a':'currentColor'}" opacity="${on?1:.2}"/></svg>`;
const stars3=n=>`<span class="stars">${[1,2,3].map(k=>star(n>=k)).join('')}</span>`;
const owl='<svg class="owl" viewBox="0 0 100 100" aria-hidden="true"><use href="#owl"/></svg>';

/* ---------- الحالة ---------- */
const KEY='madarasa-v2';
const DEF=()=>({v:2,name:'',av:'',set:{mins:{ar:12,ma:10},rate:1,sfx:true,all:false},les:{},days:{},extra:{},err:{},merr:{},log:[]});
let S=null;
try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){}
if(!S||S.v!==2){
 S=DEF();
 try{const o=JSON.parse(localStorage.getItem('madarasa-app-v1'))||JSON.parse(localStorage.getItem('madarasa-proto-v1'));
  if(o){S.name=o.name||'';S.av=o.av||'';S.set.all=!!o.all;for(const c in (o.L||{}))S.les[c]=o.L[c];for(const d in (o.days||{}))S.days[d]={ar:o.days[d]}}}catch(e){}
}
S.set=Object.assign(DEF().set,S.set||{});S.set.mins=Object.assign({ar:12,ma:10},S.set.mins||{});
['les','days','extra','err','merr'].forEach(k=>S[k]=S[k]||{});S.log=S.log||[];
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const rec=id=>S.les[id]||(S.les[id]={stars:0,tries:0,secs:0,last:null});
const dkey=d=>{d=d||new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const today=()=>dkey();
const usedSecs=sub=>(S.days[today()]||{})[sub]||0;
const limitSecs=sub=>(S.set.mins[sub]||0)*60+((S.extra[today()]||{})[sub]||0);
const timeLeft=sub=>!S.set.mins[sub]?Infinity:limitSecs(sub)-usedSecs(sub);
const addTime=(sub,s)=>{const k=today();S.days[k]=S.days[k]||{};S.days[k][sub]=(S.days[k][sub]||0)+s;save()};

/* ---------- الصوت: ملفات مسجّلة، ثم صوت الجهاز احتياطًا ---------- */
const player=new Audio();player.preload='auto';
const synth=window.speechSynthesis;let voice=null;
function pickVoice(){if(!synth)return;const vs=synth.getVoices();voice=vs.find(v=>/^ar/i.test(v.lang))||null}
if(synth){pickVoice();synth.onvoiceschanged=pickVoice}
let token=0,pend=null;
function stopAll(){token++;if(pend)pend();try{player.pause()}catch(e){}try{synth&&synth.cancel()}catch(e){}}
function say(t,o={}){
 stopAll();const my=token;
 return new Promise(res=>{
  let done=false;const fin=()=>{if(!done){done=true;if(pend===fin)pend=null;res()}};pend=fin;
  const h=hash(t);
  if(window.AUD&&AUD.has(h)){
   player.onended=()=>{if(my===token)fin()};player.onerror=fin;player.src='a/'+h+'.mp3';
   player.playbackRate=(S.set.rate||1)*(o.slow?0.85:1);
   const p=player.play();if(p&&p.catch)p.catch(fin);setTimeout(fin,9000);return;
  }
  if(!synth){setTimeout(fin,400);return}
  const u=new SpeechSynthesisUtterance(t);u.lang=voice?voice.lang:'ar-SA';if(voice)u.voice=voice;u.rate=.85*(S.set.rate||1);
  u.onend=fin;u.onerror=fin;setTimeout(fin,1200+t.length*160);synth.speak(u);
 });
}
let AC=null;
function tone(ok){
 if(!S.set.sfx)return;
 try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const t=AC.currentTime;
  (ok===2?[[520,0]]:ok?[[660,0],[880,.11],[1175,.22]]:[[220,0],[180,.12]]).forEach(([f,d])=>{const o=AC.createOscillator(),g=AC.createGain();o.type=ok?'triangle':'sine';o.frequency.value=f;g.gain.setValueAtTime(.0001,t+d);g.gain.exponentialRampToValueAtTime(.2,t+d+.02);g.gain.exponentialRampToValueAtTime(.0001,t+d+.25);o.connect(g).connect(AC.destination);o.start(t+d);o.stop(t+d+.3)})
 }catch(e){}
}
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const shake=el=>{el.classList.remove('shake');void el.offsetWidth;el.classList.add('shake')};
const popEl=el=>{el.classList.remove('pop');void el.offsetWidth;el.classList.add('pop')};
const hl=(w,c)=>{let o='';for(let i=0;i<w.length;i++){let k=i+1;while(k<w.length&&/[ً-ْٰ]/.test(w[k]))k++;const seg=w.slice(i,k);o+=w[i]===c?`<span class="hl">${seg}</span>`:seg;i=k-1}return o};
const dots=(n,r)=>`<div class="dots">${Array.from({length:n},(_,k)=>`<i class="${k<r?'on':k===r?'cur':''}"></i>`).join('')}</div>`;

/* ---------- مشغّل الدرس ---------- */
let cur=null;
function frame(text){
 const n=cur.steps.length;
 app.innerHTML=`<div class="lesson"><div class="bar"><button class="round" id="hm" aria-label="رجوع">${ICON.map}</button>${dots(n,cur.step)}<button class="round" id="rp" aria-label="أعد">${ICON.ear}</button></div>
 <div class="guide">${owl}<div class="bubble" id="bub">${text}</div></div><div class="stage" id="st"></div></div>`;
 $('#hm').onclick=leaveLesson;
 return $('#st');
}
function setPrompt(text,speak){$('#bub').innerHTML=text;$('#rp').onclick=speak}
function miss(el,c){cur.miss[cur.step]++;c=c||(cur.L&&cur.L.c);if(c){S.err[c]=(S.err[c]||0)+1}tone(false);if(el)shake(el)}
const alive=c=>cur===c;
function nextStep(){cur.step++;if(cur.step>=cur.steps.length)finishLesson();else runStep()}
function runStep(){cur.steps[cur.step](cur.L||cur.les,cur)}
