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
 const pool=[...new Set([...learned,...L.sim])].filter(x=>x!==L.c&&!'اةى'.includes(x));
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

