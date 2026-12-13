{
const $=s=>document.querySelector(s);
const app=$('#app');
const strip=s=>s.replace(/[ً-ْٰـ]/g,'');
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const pick=a=>a[Math.random()*a.length|0];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const V={a:'َ',u:'ُ',i:'ِ'};
const LONG={a:'َا',u:'ُو',i:'ِي'};
const ICON={
 home:'<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 3 2 12h3v8h5v-5h4v5h5v-8h3z"/></svg>',
 ear:'<svg viewBox="0 0 24 24"><path fill="currentColor" d="M3 9v6h4l5 5V4L7 9zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg>',
 next:'<svg viewBox="0 0 24 24"><path fill="currentColor" d="M15 5 8 12l7 7z"/></svg>',
 play:'<svg viewBox="0 0 24 24"><path fill="currentColor" d="M17 5v14L6 12z"/></svg>',
 map:'<svg viewBox="0 0 24 24"><path fill="currentColor" d="M15 4 9 2 3 4v18l6-2 6 2 6-2V2zm-1 15.5-4-1.4V4.5l4 1.4z"/></svg>',
 gift:'<svg viewBox="0 0 24 24"><path fill="currentColor" d="M20 7h-2.2A3 3 0 0 0 12 3.8 3 3 0 0 0 6.2 7H4a1 1 0 0 0-1 1v3h8V7h2v4h8V8a1 1 0 0 0-1-1zM9 7a1 1 0 1 1 1-1v1zm5 0V6a1 1 0 1 1 1 1zM4 13v7a1 1 0 0 0 1 1h6v-8zm9 0v8h6a1 1 0 0 0 1-1v-7z"/></svg>',
 adult:'<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 12a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9zm0 2c-4 0-8 2-8 5v2h16v-2c0-3-4-5-8-5z"/></svg>',
 lock:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="12" fill="#5d7fa6"/><path fill="#fff" d="M8 11V9a4 4 0 0 1 8 0v2h1v7H7v-7zm2 0h4V9a2 2 0 0 0-4 0z"/></svg>'
};
const star=on=>`<svg viewBox="0 0 24 24"><use href="#star" fill="${on?'#ffc21a':'currentColor'}" opacity="${on?1:.2}"/></svg>`;
const owl='<svg class="owl" viewBox="0 0 100 100" aria-hidden="true"><use href="#owl"/></svg>';

/* ---------- state ---------- */
const KEY='madarasa-app-v1';
let S=null;
try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){}
if(!S||!S.L){S={name:'',av:'',open:1,all:false,L:{},days:{}};
 try{const old=JSON.parse(localStorage.getItem('madarasa-proto-v1'));if(old&&old.L){S.L=old.L;S.open=old.open||1}}catch(e){}}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const rec=c=>S.L[c]||(S.L[c]={stars:0,tries:0,secs:0,last:null});
const today=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
const addTime=s=>{const k=today();S.days[k]=(S.days[k]||0)+s;save()};

/* ---------- sound: ملفات مسجّلة، ثم صوت الهاتف احتياطًا ---------- */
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
   player.onended=()=>{if(my===token)fin()};player.onerror=fin;player.src='a/'+h+'.mp3';player.playbackRate=o.slow?0.85:1;
   const p=player.play();if(p&&p.catch)p.catch(fin);setTimeout(fin,8000);return;
  }
  if(!synth){setTimeout(fin,500);return}
  const u=new SpeechSynthesisUtterance(t);u.lang=voice?voice.lang:'ar-SA';if(voice)u.voice=voice;u.rate=.85;
  u.onend=fin;u.onerror=fin;setTimeout(fin,1200+t.length*160);synth.speak(u);
 });
}
let AC=null;
function tone(ok){
 try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const t=AC.currentTime;
  (ok?[[660,0],[880,.11],[1175,.22]]:[[220,0],[180,.12]]).forEach(([f,d])=>{const o=AC.createOscillator(),g=AC.createGain();o.type=ok?'triangle':'sine';o.frequency.value=f;g.gain.setValueAtTime(.0001,t+d);g.gain.exponentialRampToValueAtTime(.2,t+d+.02);g.gain.exponentialRampToValueAtTime(.0001,t+d+.25);o.connect(g).connect(AC.destination);o.start(t+d);o.stop(t+d+.3)})
 }catch(e){}
}
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const shake=el=>{el.classList.remove('shake');void el.offsetWidth;el.classList.add('shake')};
const popEl=el=>{el.classList.remove('pop');void el.offsetWidth;el.classList.add('pop')};
const hl=(w,c)=>{let o='';for(let i=0;i<w.length;i++){let k=i+1;while(k<w.length&&/[ً-ْٰ]/.test(w[k]))k++;const seg=w.slice(i,k);o+=w[i]===c?`<span class="hl">${seg}</span>`:seg;i=k-1}return o};

/* ---------- shell: bottom nav ---------- */
function shell(tab,html){
 app.innerHTML=`<main class="page">${html}</main>
 <nav class="nav">${[['map','المَسَار',ICON.map],['gifts','جَوَائِزِي',ICON.gift],['parent','لِلوَلِيّ',ICON.adult]].map(([k,t,i])=>`<button data-t="${k}" class="${k===tab?'on':''}">${i}<span>${t}</span></button>`).join('')}</nav>`;
 app.querySelectorAll('.nav button').forEach(b=>b.onclick=()=>({map:home,gifts:gifts,parent:parent})[b.dataset.t]());
}
const totalStars=()=>Object.values(S.L).reduce((a,r)=>a+(r.stars||0),0);
const openCount=()=>S.all?LETTERS.length:S.open;
const nextIdx=()=>{const o=openCount();for(let i=0;i<o;i++)if(!(S.L[LETTERS[i].c]||{}).stars)return i;return Math.min(o,LETTERS.length)-1};

/* ---------- onboarding ---------- */
function welcome(){
 app.innerHTML=`<div class="onb">${owl}<h1>مُدَارَسَة</h1><p>اُكْتُبِ اسْمَ الطِّفْلِ وَاخْتَرْ صُورَتَهُ</p>
 <input id="nm" maxlength="20" placeholder="الاسم" autocomplete="off" value="${esc(S.name)}">
 <div class="avs">${AVATARS.map(a=>`<button class="tile av ${a===S.av?'lit':''}" data-a="${a}">${a}</button>`).join('')}</div>
 <button class="cta" id="ok">${ICON.play}هَيَّا نَبْدَأ</button></div>`;
 let av=S.av||AVATARS[0];
 app.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{av=b.dataset.a;app.querySelectorAll('[data-a]').forEach(x=>x.classList.toggle('lit',x===b));popEl(b)});
 if(!S.av)app.querySelector('[data-a]').classList.add('lit');
 $('#ok').onclick=()=>{S.name=$('#nm').value.trim().slice(0,20);S.av=av;save();tone(true);say(SAY.welcome);home()};
}

/* ---------- home / map ---------- */
function home(){
 stopAll();
 const open=openCount(),ni=nextIdx(),N=LETTERS[ni];
 const mins=Math.round((S.days[today()]||0)/60);
 shell('map',`<header class="hero"><div class="me">${esc(S.av||'🦁')}</div><div><h1>أَهْلًا${S.name?' '+esc(S.name):''}</h1><p>اليَوْمَ: ${mins} دَقِيقَة</p></div><div class="score">${star(1)}<span>${totalStars()}</span></div></header>
 <button class="today" id="td"><span class="c ar">${N.c}</span><span><b>دَرْسُ اليَوْمِ</b><small>حَرْفُ ${N.n}</small></span>${ICON.play}</button>
 ${UNITS.map(U=>`<h2 class="unit">${U.t}</h2><div class="path">${LETTERS.slice(U.from,U.to).map((L,j)=>{const i=U.from+j;const r=S.L[L.c];const st=i>=open?'lock':(r&&r.stars?'done':(i===ni?'next':''));
  return `<button class="stone ${st}" data-i="${i}" aria-label="حرف ${L.c}"><span class="c">${L.c}${st==='lock'?ICON.lock:''}</span><span class="stars">${[1,2,3].map(k=>star(r&&r.stars>=k)).join('')}</span></button>`}).join('')}</div>`).join('')}`);
 $('#td').onclick=()=>lesson(ni);
 app.querySelectorAll('.stone').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(i>=open){shake(b);tone(false);say(SAY.locked);return}lesson(i)});
}

/* ---------- gifts ---------- */
function gifts(){
 stopAll();
 shell('gifts',`<header class="hero">${owl}<div><h1>جَوَائِزِي</h1><p>كُلُّ حَرْفٍ يُعْطِيكَ جَائِزَةً</p></div><div class="score">${star(1)}<span>${totalStars()}</span></div></header>
 <div class="gifts">${LETTERS.map(L=>{const r=S.L[L.c];const got=r&&r.stars;return `<button class="tile gf ${got?'':'off'}" data-c="${L.c}"><span class="em">${got?L.gift:'❔'}</span><span class="ar">${L.c}</span><span class="stars">${[1,2,3].map(k=>star(got>=k)).join('')}</span></button>`}).join('')}</div>`);
 say(SAY.gifts);
 app.querySelectorAll('.gf').forEach(b=>b.onclick=()=>{popEl(b);const L=LETTERS.find(x=>x.c===b.dataset.c);say(LT.name(L.n))});
}

/* ---------- lesson runner ---------- */
let cur=null;
const STEPS=[discover,findLetter,listen,pictures,build,readSent];
function lesson(i){
 const L=LETTERS[i];cur={i,L,step:0,miss:Array(STEPS.length).fill(0),t0:Date.now()};
 rec(L.c).tries++;save();runStep();
}
function leave(){if(cur){addTime(Math.round((Date.now()-cur.t0)/1000));cur=null}home()}
function frame(text){
 const n=STEPS.length;
 app.innerHTML=`<div class="lesson"><div class="bar"><button class="round" id="hm" aria-label="الرئيسية">${ICON.home}</button><div class="dots">${Array.from({length:n},(_,k)=>`<i class="${k<cur.step?'on':k===cur.step?'cur':''}"></i>`).join('')}</div><button class="round" id="rp" aria-label="أعد">${ICON.ear}</button></div>
 <div class="guide">${owl}<div class="bubble" id="bub">${text}</div></div><div class="stage" id="st"></div></div>`;
 $('#hm').onclick=leave;
 return $('#st');
}
function setPrompt(text,speak){$('#bub').innerHTML=text;$('#rp').onclick=speak}
function miss(el){cur.miss[cur.step]++;tone(false);if(el)shake(el)}
const alive=c=>cur===c;
function nextStep(){cur.step++;if(cur.step>=STEPS.length)finish();else runStep()}
function runStep(){STEPS[cur.step](cur.L,cur)}

/* 1. اكتشف */
function discover(L,C){
 const st=frame(`هَذَا حَرْفُ ${L.n}`);
 const syl=[L.c+V.a,L.c+V.u,L.c+V.i,L.c+LONG.a,L.c+LONG.u,L.c+LONG.i];
 st.innerHTML=`<button class="tile big" id="bigL">${L.c}</button>
 <div class="grid g3">${syl.map(s=>`<button class="tile syl" data-s="${s}">${s}</button>`).join('')}</div>
 <div class="grid g3">${L.forms.map(f=>`<button class="tile pic" data-w="${f[1]}"><span class="f">${f[0]}</span><span class="em">${f[2]}</span><span class="w">${hl(f[1],L.c)}</span></button>`).join('')}</div>
 <button class="cta" id="nx" disabled>${ICON.next}التَّالِي</button>`;
 const seen=new Set();const nx=$('#nx');
 const intro=()=>say(LT.intro(L.n));
 setPrompt(`هَذَا حَرْفُ ${L.n}`,intro);intro();
 $('#bigL').onclick=e=>{popEl(e.currentTarget);say(LT.name(L.n))};
 st.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{popEl(b);b.classList.add('lit');say(b.dataset.s,{slow:1});seen.add(b.dataset.s);if(seen.size>=3)nx.disabled=false});
 st.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{popEl(b);say(b.dataset.w)});
 nx.onclick=()=>{if(nx.disabled){say(SAY.tap3);return}nextStep()};
}

/* 2. أين الحرف؟ */
function findLetter(L,C){
 const st=frame(`أَيْنَ حَرْفُ ${L.n}؟`);
 const others=[...L.sim];const tiles=shuffle([L.c,L.c,L.c,L.c,...shuffle(Array.from({length:8},(_,k)=>others[k%others.length]))]);
 st.innerHTML=`<div class="grid g4">${tiles.map(t=>`<button class="tile let" data-t="${t}">${t}</button>`).join('')}</div>`;
 const p=()=>say(LT.find(L.n));setPrompt(`اِضْغَطْ عَلَى كُلِّ <span class="hl ar">${L.c}</span>`,p);p();
 let left=4;
 st.querySelectorAll('.tile').forEach(b=>b.onclick=async()=>{
  if(b.classList.contains('ok')||!left)return;
  if(b.dataset.t===L.c){b.classList.add('ok');left--;tone(true);popEl(b);if(!left){await wait(300);await say(pick(PRAISE));if(alive(C))nextStep()}}
  else{miss(b);say(SAY.retry)}
 });
}

/* 3. اسمع واختر */
function listen(L,C){
 const st=frame('اِسْمَعْ وَاخْتَرْ');
 const learned=LETTERS.slice(0,C.i).map(x=>x.c).reverse();
 const pool=[...new Set([...learned,...L.sim])].filter(x=>x!==L.c);
 const rounds=[{opts:['a','u','i'].map(v=>L.c+V[v])},{opts:['a','u','i'].map(v=>L.c+LONG[v])}];
 for(let k=0;k<2;k++){const v=pick(['a','u','i']);const oth=shuffle(pool.slice(0,4)).slice(0,2);rounds.push({opts:[L.c,...oth].map(c=>c+V[v]),fixed:L.c+V[v]})}
 let r=0;
 const play=async()=>{
  if(!alive(C))return;
  const R=rounds[r];const target=R.fixed||pick(R.opts);
  st.innerHTML=`<button class="ear" id="ear" aria-label="اسمع">${ICON.ear}</button><div class="grid g3">${shuffle(R.opts).map(s=>`<button class="tile syl" data-s="${s}">${s}</button>`).join('')}</div><div class="dots">${rounds.map((_,k)=>`<i class="${k<r?'on':k===r?'cur':''}"></i>`).join('')}</div>`;
  const hear=()=>say(target,{slow:1});
  $('#ear').onclick=hear;setPrompt('اِسْمَعْ وَاخْتَرِ الصَّوْتَ',async()=>{await say(SAY.listenPick);hear()});
  if(r===0)await say(SAY.listenGood);
  hear();
  let busy=false;
  st.querySelectorAll('[data-s]').forEach(b=>b.onclick=async()=>{
   if(busy)return;
   if(b.dataset.s===target){busy=true;b.classList.add('ok');tone(true);popEl(b);await say(pick(PRAISE));if(!alive(C))return;r++;if(r<rounds.length)play();else nextStep()}
   else{miss(b);await wait(350);hear()}
  });
 };
 play();
}

/* 4. الصورة */
function pictures(L,C){
 const st=frame(`فِي أَيِّ صُورَةٍ صَوْتُ ${L.n}؟`);
 const pos=shuffle(BANK.filter(b=>strip(b[0]).includes(L.c)));
 const neg=BANK.filter(b=>!strip(b[0]).includes(L.c));
 let r=0;const N=3;
 const play=async()=>{
  if(!alive(C))return;
  const opts=shuffle([pos[r],...shuffle(neg).slice(0,2)]);const ans=pos[r][0];
  st.innerHTML=`<div class="grid g3 pics">${opts.map(o=>`<button class="tile pic" data-w="${o[0]}"><span class="em">${o[1]}</span><span class="w">${o[0]}</span></button>`).join('')}</div><div class="dots">${Array.from({length:N},(_,k)=>`<i class="${k<r?'on':k===r?'cur':''}"></i>`).join('')}</div>`;
  const bs=[...st.querySelectorAll('[data-w]')];
  let busy=true;
  const names=async()=>{busy=true;for(const b of bs){if(!alive(C))return;b.classList.add('lit');await say(b.dataset.w);await wait(200);b.classList.remove('lit')}busy=false};
  const intro=async()=>{await say(LT.pics(L.n));await names()};
  setPrompt(`فِي أَيِّ كَلِمَةٍ صَوْتُ <span class="hl ar">${L.c}</span>؟`,intro);
  intro();
  bs.forEach(b=>b.onclick=async()=>{
   if(busy)return;
   if(b.dataset.w===ans){busy=true;b.querySelector('.w').innerHTML=hl(ans,L.c);b.classList.add('ok');bs.forEach(x=>x!==b&&x.classList.add('dim'));tone(true);popEl(b);await say(ans);await say(pick(PRAISE));await wait(300);if(!alive(C))return;r++;if(r<N)play();else nextStep()}
   else{miss(b);say(b.dataset.w)}
  });
 };
 play();
}

/* 5. ركّب الكلمة */
function build(L,C){
 const st=frame('رَكِّبِ الكَلِمَةَ');
 const words=L.build.slice(0,2);
 const learned=LETTERS.slice(0,C.i+1).map(x=>x.c);
 const forms=[V.a,V.u,V.i,LONG.a,LONG.u,LONG.i];
 let r=0;
 const play=async()=>{
  if(!alive(C))return;
  const W=words[r];const full=W.p.join('');
  const dist=[];let g=0;while(dist.length<2&&g++<60){const s=pick(learned)+pick(forms);if(!W.p.includes(s)&&!dist.includes(s))dist.push(s)}
  const tiles=shuffle([...W.p,...dist]);
  st.innerHTML=`<div class="emo">${W.e}</div><div class="slots">${W.p.map(()=>'<div class="slot"></div>').join('')}</div><div class="word" id="wd" hidden></div><div class="grid g4">${tiles.map(t=>`<button class="tile syl" data-s="${t}">${t}</button>`).join('')}</div>`;
  const slots=[...st.querySelectorAll('.slot')];let pos=0;
  const hear=()=>say(full);
  setPrompt('اِسْمَعْ وَرَكِّبِ الكَلِمَةَ',async()=>{await say(SAY.build2);hear()});
  if(r===0)await say(SAY.build1);
  hear();
  st.querySelectorAll('[data-s]').forEach(b=>b.onclick=async()=>{
   if(b.disabled||pos>=W.p.length)return;
   if(b.dataset.s===W.p[pos]){slots[pos].textContent=b.dataset.s;slots[pos].classList.add('f');b.disabled=true;b.classList.add('dim');tone(true);say(b.dataset.s,{slow:1});pos++;
    if(pos===W.p.length){await wait(600);if(!alive(C))return;$('.slots').hidden=true;const wd=$('#wd');wd.hidden=false;wd.innerHTML=hl(full,L.c);popEl(wd);await say(full);await say(pick(PRAISE));await wait(400);if(!alive(C))return;r++;if(r<words.length)play();else nextStep()}}
   else{miss(b);await wait(300);say(W.p[pos],{slow:1})}
  });
 };
 play();
}

/* 6. اقرأ الجملة */
function readSent(L,C){
 const st=frame('نَقْرَأُ جُمْلَةً');
 const ws=L.sent.split(' ');const tg=ws.filter(w=>strip(w).includes(L.c)).length;
 st.innerHTML=`<div class="sent">${ws.map(w=>`<button class="tile" data-w="${w}"><span>${w}</span></button>`).join('')}</div><button class="cta" id="ls">${ICON.ear}اِسْمَعِ الجُمْلَةَ</button>`;
 const bs=[...st.querySelectorAll('[data-w]')];let phase=0,found=0,busy=false;
 const karaoke=async()=>{busy=true;for(const b of bs){if(!alive(C))return;b.classList.add('lit');await say(b.dataset.w);b.classList.remove('lit')}await say(L.sent);busy=false};
 const ask=()=>say(LT.sent(L.n));
 setPrompt('اِسْمَعِ الجُمْلَةَ',()=>say(SAY.sent2));
 say(SAY.sent1);
 $('#ls').onclick=async()=>{
  if(busy)return;await karaoke();if(!alive(C))return;
  if(phase===0){phase=1;$('#ls').hidden=true;setPrompt(`أَيْنَ <span class="hl ar">${L.c}</span>؟ اِضْغَطْ عَلَى كَلِمَاتِهِ`,ask);ask()}
 };
 bs.forEach(b=>b.onclick=async()=>{
  if(busy)return;
  if(phase===0){popEl(b);say(b.dataset.w);return}
  if(b.classList.contains('ok')){say(b.dataset.w);return}
  if(strip(b.dataset.w).includes(L.c)){b.classList.add('ok');b.innerHTML=`<span>${hl(b.dataset.w,L.c)}</span>`;tone(true);popEl(b);await say(b.dataset.w);found++;
   if(found===tg){busy=true;await wait(300);await say(pick(PRAISE));await say(L.sent);if(alive(C))nextStep()}}
  else{miss(b);say(b.dataset.w)}
 });
}

/* ---------- finish ---------- */
function finish(){
 const L=cur.L,m=cur.miss.reduce((a,b)=>a+b,0);const s=m<=2?3:m<=6?2:1;const secs=Math.round((Date.now()-cur.t0)/1000);
 const r=rec(L.c);const first=!r.stars;r.stars=Math.max(r.stars,s);r.secs+=secs;r.last={stars:s,miss:cur.miss,secs,at:new Date().toLocaleString('ar-DZ')};
 if(cur.i+1>=S.open)S.open=Math.min(LETTERS.length,cur.i+2);save();addTime(secs);
 const i=cur.i;cur=null;
 const nxt=LETTERS[i+1];const tired=(S.days[today()]||0)>=12*60;
 app.innerHTML=`<div class="fin">${first?`<div class="giftbig">${L.gift}</div>`:owl.replace('class="owl"','class="owl" style="width:130px;height:130px"')}<h2>أَحْسَنْتَ! تَعَلَّمْتَ حَرْفَ <span class="hl ar">${L.c}</span></h2><div class="stars">${[1,2,3].map(k=>star(s>=k)).join('')}</div>
 ${first?'<p class="note2">رَبِحْتَ جَائِزَةً جَدِيدَةً!</p>':''}
 ${tired?`<p class="note2">${SAY.rest}</p>`:nxt?`<button class="cta" id="nx">${ICON.next}الحَرْفُ التَّالِي: <span class="ar">${nxt.c}</span></button>`:`<p class="note2">${SAY.all}</p>`}
 <button class="cta blue" id="hm2">${ICON.map}المَسَار</button></div>`;
 const cf=document.createElement('div');cf.className='conf';cf.innerHTML=Array.from({length:40},()=>`<i style="left:${Math.random()*100}%;background:${pick(['#ffc21a','#ff6a4d','#22a861','#1f5fae','#b06cff'])};animation-delay:${Math.random()*.8}s"></i>`).join('');document.body.appendChild(cf);setTimeout(()=>cf.remove(),3800);
 tone(true);(async()=>{await say(LT.done(L.n));if(cur)return;if(tired)say(SAY.rest);else if(!nxt)say(SAY.all)})();
 if(nxt&&!tired)$('#nx').onclick=()=>lesson(i+1);$('#hm2').onclick=home;
}

/* ---------- parent ---------- */
const STEP_N=['اكتشف','أين الحرف','اسمع واختر','الصورة','ركّب','الجملة'];
function parent(){
 stopAll();
 const rows=LETTERS.map(L=>{const r=S.L[L.c];if(!r||!r.tries)return `<tr><td class="ar lt">${L.c}</td><td colspan="4" class="mut">لم يبدأ بعد</td></tr>`;
  const l=r.last;return `<tr><td class="ar lt">${L.c}</td><td>${r.stars||0}/3</td><td>${r.tries}</td><td>${Math.round(r.secs/6)/10} د</td><td class="sm">${l?l.miss.map((x,k)=>x?`${STEP_N[k]}: ${x}`:'').filter(Boolean).join('، ')||'بلا أخطاء':'لم يُكمل'}</td></tr>`}).join('');
 const days=Object.entries(S.days).slice(-7).map(([d,s])=>`<div class="drow"><span>${d}</span><i style="width:${Math.min(100,s/12/60*100)}%"></i><b>${Math.round(s/60)} د</b></div>`).join('')||'<p class="mut">لا توجد جلسات بعد.</p>';
 shell('parent',`<div class="pp"><h2>لوحة الوليّ</h2>
 <p class="mut">التقدّم محفوظ في هذا الجهاز فقط. المدة المقترحة نحو 12 دقيقة يوميًا، وبعدها يقترح التطبيق على الطفل أن يرتاح.</p>
 <h3>الأيام الأخيرة</h3>${days}
 <h3>الحروف</h3>
 <table><thead><tr><th>الحرف</th><th>النجوم</th><th>المحاولات</th><th>الوقت</th><th>أخطاء آخر محاولة</th></tr></thead><tbody>${rows}</tbody></table>
 <h3>الإعدادات</h3>
 <div class="row"><button class="btn" id="tv">جرّب الصوت</button><button class="btn" id="pf">الاسم والصورة</button><button class="btn" id="ul">${S.all?'أعد قفل الحروف':'افتح كل الحروف'}</button><button class="btn warn" id="rs">امسح التقدّم</button></div>
 <p class="mut">${standalone()?'التطبيق مثبّت على هذا الجهاز.':'لتثبيته: في Chrome افتح القائمة ⋮ ثم «إضافة إلى الشاشة الرئيسية» أو «تثبيت التطبيق». في iPhone: زر المشاركة ثم «إضافة إلى الشاشة الرئيسية».'}</p>
 <p class="mut">الأصوات مولّدة آليًا. ترتيب الحروف من كتاب السنة الأولى ابتدائي، والكلمات والجمل من إعدادنا.</p></div>`);
 $('#tv').onclick=()=>say(SAY.test);
 $('#pf').onclick=welcome;
 $('#ul').onclick=()=>{S.all=!S.all;save();parent()};
 let armed=false;$('#rs').onclick=e=>{if(!armed){armed=true;e.target.textContent='اضغط مرة أخرى للتأكيد';return}S={name:S.name,av:S.av,open:1,all:false,L:{},days:{}};save();parent()};
}
const standalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;

/* ---------- start ---------- */
$('#go').onclick=()=>{$('#start').remove();tone(true);
 // فتح الصوت على iPhone بلمسة المستخدم
 try{player.src='a/'+hash(SAY.welcome)+'.mp3';player.play().catch(()=>{})}catch(e){}
 if(!S.av)welcome();else{say(SAY.hello);home()}};
if('serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost')){navigator.serviceWorker.register('sw.js').catch(()=>{})}
}
