/* أنواع التمارين الجديدة: مفردات، سمع، قصة، إدماج، تقويم */
const picBtn=(w,e,label)=>`<button class="tile pic" data-w="${w}"><span class="em">${e}</span>${label?`<span class="w">${w}</span>`:''}</button>`;

/* مفردات: تعرّف */
function vocabIntro(Ls,C){
 const items=VOCAB[Ls.id];
 const st=frame(Ls.title);
 st.innerHTML=`<div class="grid gauto">${items.map(([w,e])=>picBtn(w,e,true)).join('')}</div><button class="cta" id="nx" disabled>${ICON.next}التَّالِي</button>`;
 const p=()=>say(SAY2.vocabIntro);setPrompt(Ls.title,p);p();
 const seen=new Set();const nx=$('#nx');const need=Math.min(5,items.length);
 st.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{popEl(b);b.classList.add('lit');say(b.dataset.w);seen.add(b.dataset.w);if(seen.size>=need)nx.disabled=false});
 nx.onclick=()=>{if(nx.disabled){say(SAY2.vocabIntro);return}nextStep()};
}
/* مفردات: اسمع واختر الصورة */
function vocabPick(Ls,C){
 const items=VOCAB[Ls.id];const N=4;const order=shuffle(items).slice(0,N);let r=0;
 const st=frame('اِسْمَعْ وَاخْتَرْ');
 const play=async()=>{
  if(!alive(C))return;
  const t=order[r];const opts=shuffle([t,...shuffle(items.filter(x=>x!==t)).slice(0,2)]);
  st.innerHTML=`<button class="ear" id="ear">${ICON.ear}</button><div class="grid g3 pics">${opts.map(([w,e])=>picBtn(w,e,false)).join('')}</div>${dots(N,r)}`;
  const hear=()=>say(t[0]);$('#ear').onclick=hear;
  setPrompt('اِسْمَعْ وَاخْتَرْ',async()=>{await say(SAY2.vocabPick);hear()});
  if(r===0)await say(SAY2.vocabPick);if(!alive(C))return;hear();
  let busy=false;
  st.querySelectorAll('[data-w]').forEach(b=>b.onclick=async()=>{
   if(busy)return;
   if(b.dataset.w===t[0]){busy=true;b.classList.add('ok');b.insertAdjacentHTML('beforeend',`<span class="w">${t[0]}</span>`);tone(1);popEl(b);await say(t[0]);await say(pick(PRAISE));if(!alive(C))return;r++;r<N?play():nextStep()}
   else{miss(b);say(b.dataset.w)}
  });
 };
 play();
}
/* الصوت الأول: أي صورة تبدأ بنفس الصوت؟ (الجولة الأولى تقوم بها البومة كمثال) */
const FIRST=[['ب',[['بَطَّة','🦆'],['بَاب','🚪'],['بَقَرَة','🐄'],['بَيْت','🏠']]],['م',[['مَوْز','🍌'],['مِفْتَاح','🔑'],['مِلْح','🧂'],['مِسْطَرَة','📏']]],
 ['ق',[['قَمَر','🌙'],['قَلَم','✏️'],['قِرْد','🐒'],['قِطّ','🐈']]],['ج',[['جَمَل','🐪'],['جَزَر','🥕'],['جَرَس','🔔']]],['س',[['سَمَكَة','🐟'],['سَاعَة','⌚'],['سَيَّارَة','🚗'],['سِكِّين','🔪']]],
 ['ف',[['فِيل','🐘'],['فَرَاشَة','🦋'],['فَأْس','🪓'],['فَم','👄']]],['د',[['دِيك','🐓'],['دَجَاجَة','🐔'],['دُلْفِين','🐬']]],['ك',[['كِتَاب','📖'],['كُرَة','⚽'],['كَعْكَة','🎂']]],['ح',[['حِصَان','🐎'],['حَلِيب','🥛'],['حَافِلَة','🚌']]]];
function firstSound(Ls,C){
 const N=4;const gs=shuffle(FIRST).slice(0,N);let r=0;
 const st=frame('بِنَفْسِ الصَّوْتِ');
 const play=async()=>{
  if(!alive(C))return;
  const [ch,ws]=gs[r];const [t,ans]=shuffle(ws);const others=shuffle(FIRST.filter(g=>g[0]!==ch)).slice(0,2).map(g=>pick(g[1]));
  const opts=shuffle([ans,...others]);const demo=r===0;
  st.innerHTML=`${demo?'<p class="demo">مِثَال: البُومَةُ تَلْعَبُ أَوَّلًا</p>':''}<button class="tile pic bigpic" id="wd"><span class="em">${t[1]}</span><span class="w">${t[0]}</span></button>
  <div class="grid g3">${opts.map(([w,e])=>`<button class="tile pic" data-w="${w}"><span class="em">${e}</span><span class="w">${w}</span></button>`).join('')}</div>${dots(N,r)}`;
  const bs=[...st.querySelectorAll('[data-w]')];let busy=true;
  const firstHL=(el,w)=>{el.querySelector('.w').innerHTML=`<span class="hl">${w.slice(0,2)}</span>${w.slice(2)}`};
  const names=async()=>{for(const b of bs){if(!alive(C))return;b.classList.add('lit');await say(b.dataset.w);b.classList.remove('lit');await wait(120)}};
  const ask=async()=>{busy=true;await say(SAY2.fs1);if(!alive(C))return;await say(t[0],{slow:1});await names();busy=false};
  $('#wd').onclick=()=>say(t[0],{slow:1});
  setPrompt('أَيُّ صُورَةٍ تَبْدَأُ مِثْلَهَا؟',ask);
  if(demo){
   await say(SAY2.fsDemo);if(!alive(C))return;await ask();busy=true;
   const b=bs.find(x=>x.dataset.w===ans[0]);b.classList.add('ok');firstHL(b,ans[0]);firstHL($('#wd'),t[0]);
   await say(t[0],{slow:1});await say(ans[0],{slow:1});await say(SAY2.fsSame);await wait(500);if(!alive(C))return;
   await say(SAY2.fsYou);r++;play();return;
  }
  await ask();
  bs.forEach(b=>b.onclick=async()=>{
   if(busy)return;
   if(b.dataset.w===ans[0]){busy=true;b.classList.add('ok');firstHL(b,ans[0]);firstHL($('#wd'),t[0]);tone(1);popEl(b);await say(t[0],{slow:1});await say(ans[0],{slow:1});await say(SAY2.fsSame);if(!alive(C))return;r++;r<N?play():nextStep()}
   else{miss(b);await say(b.dataset.w);if(alive(C)){await wait(200);say(t[0],{slow:1})}}
  });
 };
 play();
}
/* القراءة الشاملة (أكتشف الكلمات): أين الكلمة المكتوبة نفسها؟ */
function wordMatch(Ls,C){
 const items=VOCAB[Ls.id];const N=4;const order=shuffle(items).slice(0,N);let r=0;
 const st=frame('أَيْنَ الكَلِمَةُ؟');
 const play=async()=>{
  if(!alive(C))return;
  const t=order[r];const opts=shuffle([t,...shuffle(items.filter(x=>x!==t)).slice(0,2)]);
  st.innerHTML=`<button class="tile pic bigpic" id="wd"><span class="em">${t[1]}</span><span class="w big3">${t[0]}</span></button><div class="grid g3">${opts.map(([w])=>`<button class="tile wbtn" data-w="${w}">${w}</button>`).join('')}</div>${dots(N,r)}`;
  const hear=()=>say(t[0]);$('#wd').onclick=hear;
  setPrompt('اِبْحَثْ عَنْ نَفْسِ الكَلِمَةِ',async()=>{await say(SAY2.wordMatch);hear()});
  if(r===0)await say(SAY2.wordMatch);if(!alive(C))return;hear();
  let busy=false;
  st.querySelectorAll('[data-w]').forEach(b=>b.onclick=async()=>{
   if(busy)return;
   if(b.dataset.w===t[0]){busy=true;b.classList.add('ok');tone(1);popEl(b);await say(t[0]);await say(pick(PRAISE));if(!alive(C))return;r++;r<N?play():nextStep()}
   else{miss(b);say(b.dataset.w)}
  });
 };
 play();
}
/* ---------- الكتابة بالإصبع: محرّك تتبّع مشترك ---------- */
async function tracer(host,shape,onDone){
 const W=Math.min(host.clientWidth||340,360),H=Math.round(W*(shape.h||1));
 host.innerHTML=`<div class="trace"><canvas></canvas><button class="round clr" aria-label="امسح">↺</button></div>`;
 const cv=host.querySelector('canvas'),dpr=window.devicePixelRatio||1;cv.width=W*dpr;cv.height=H*dpr;cv.style.width=W+'px';cv.style.height=H+'px';
 const g=cv.getContext('2d');g.scale(dpr,dpr);
 const fnt=`700 ${Math.round(H*(shape.size||.62))}px "Noto Naskh Arabic","Baloo Bhaijaan 2",serif`;
 if(shape.glyph){try{await document.fonts.load(fnt,shape.glyph)}catch(e){}}
 const drawShape=(c,style)=>{c.save();c.lineCap='round';c.lineJoin='round';
  if(shape.glyph){c.font=fnt;c.textAlign='center';c.textBaseline='middle';c.direction='rtl';if(style==='mask'){c.fillStyle='#000';c.fillText(shape.glyph,W/2,H*(shape.y||.52))}else{c.fillStyle='rgba(31,95,174,.16)';c.fillText(shape.glyph,W/2,H*(shape.y||.52));c.setLineDash([3,7]);c.lineWidth=2.5;c.strokeStyle='rgba(31,95,174,.75)';c.strokeText(shape.glyph,W/2,H*(shape.y||.52))}}
  else{c.beginPath();shape.path(c,W,H);if(style==='mask'){c.lineWidth=W*.07;c.strokeStyle='#000';c.stroke()}else{c.lineWidth=W*.07;c.strokeStyle='rgba(31,95,174,.14)';c.stroke();c.setLineDash([2,12]);c.lineWidth=5;c.strokeStyle='rgba(31,95,174,.8)';c.stroke()}}
  c.restore()};
 const off=document.createElement('canvas');off.width=W;off.height=H;const o=off.getContext('2d');drawShape(o,'mask');
 const px=o.getImageData(0,0,W,H).data;const T=[];const step=Math.max(8,Math.round(W/34));
 for(let y=step/2;y<H;y+=step)for(let x=step/2;x<W;x+=step){if(px[((y|0)*W+(x|0))*4+3]>100)T.push([x,y,0])}
 const R=step*1.6;let hit=0,done=false,last=null,strokes=[];
 const redraw=()=>{g.clearRect(0,0,W,H);drawShape(g,'guide');g.lineCap='round';g.lineJoin='round';g.lineWidth=W*.05;g.strokeStyle='#ff6a4d';strokes.forEach(s=>{g.beginPath();s.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));if(s.length===1)g.lineTo(s[0][0]+.1,s[0][1]);g.stroke()})};
 redraw();
 const pos=e=>{const b=cv.getBoundingClientRect();return [e.clientX-b.left,e.clientY-b.top]};
 const mark=([x,y])=>{for(const t of T)if(!t[2]&&(t[0]-x)**2+(t[1]-y)**2<R*R){t[2]=1;hit++}};
 const check=()=>{if(!done&&hit>=T.length*(shape.need||.8)){done=true;onDone()}};
 cv.onpointerdown=e=>{if(done)return;cv.setPointerCapture(e.pointerId);last=pos(e);strokes.push([last]);mark(last);redraw()};
 cv.onpointermove=e=>{if(!last||done)return;const p=pos(e);const d=Math.hypot(p[0]-last[0],p[1]-last[1]);const n=Math.ceil(d/4);for(let k=1;k<=n;k++)mark([last[0]+(p[0]-last[0])*k/n,last[1]+(p[1]-last[1])*k/n]);strokes[strokes.length-1].push(p);last=p;redraw()};
 cv.onpointerup=cv.onpointercancel=()=>{last=null;check()};
 host.querySelector('.clr').onclick=()=>{if(done)return;strokes=[];T.forEach(t=>t[2]=0);hit=0;redraw()};
 return {cover:()=>hit/T.length};
}
/* أكتب الحرف: منفردًا ثم في أول الكلمة */
function traceLetter(L,C){
 const forms=[L.c,L.forms[0][0]];let r=0;
 const st=frame(`أَكْتُبُ حَرْفَ ${L.n}`);
 const play=async()=>{
  if(!alive(C))return;
  st.innerHTML=`<div id="tr"></div>${dots(forms.length,r)}`;
  setPrompt(`مَرِّرْ إِصْبَعَكَ عَلَى حَرْفِ <span class="hl ar">${L.c}</span>`,()=>say(SAY2.trace));
  if(r===0)say(SAY2.trace);
  await tracer($('#tr'),{glyph:forms[r],size:forms[r].length>1?.5:.62},async()=>{tone(1);await say(pick(PRAISE));if(!alive(C))return;r++;r<forms.length?play():nextStep()});
 };
 play();
}
/* أرسم الخطوط والأشكال (الفترة التمهيدية) */
const SHAPES=[
 {t:'خَطٌّ مِنْ فَوْقُ إِلَى تَحْتُ',p:(c,w,h)=>{c.moveTo(w/2,h*.15);c.lineTo(w/2,h*.85)}},
 {t:'خَطٌّ أُفُقِيّ',p:(c,w,h)=>{c.moveTo(w*.85,h/2);c.lineTo(w*.15,h/2)}},
 {t:'خَطٌّ مَائِل',p:(c,w,h)=>{c.moveTo(w*.8,h*.15);c.lineTo(w*.2,h*.85)}},
 {t:'خَطٌّ مُنْكَسِر',p:(c,w,h)=>{c.moveTo(w*.88,h*.3);[[.72,.7],[.56,.3],[.4,.7],[.24,.3],[.12,.7]].forEach(([x,y])=>c.lineTo(w*x,h*y))}},
 {t:'دَائِرَة',p:(c,w,h)=>{c.arc(w/2,h/2,w*.3,0,Math.PI*2)}},
 {t:'خَطٌّ مُتَمَوِّج',p:(c,w,h)=>{c.moveTo(w*.88,h/2);for(let k=0;k<4;k++){const x0=w*(.88-k*.19);c.quadraticCurveTo(x0-w*.095,h*(k%2?.75:.25),x0-w*.19,h/2)}}},
 {t:'قَوْس',p:(c,w,h)=>{c.moveTo(w*.82,h*.35);c.quadraticCurveTo(w*.5,h*.95,w*.18,h*.35)}}
];
function traceShapes(Ls,C){
 const list=SHAPES;let r=0;
 const st=frame('أَرْسُمُ بِإِصْبَعِي');
 const play=async()=>{
  if(!alive(C))return;
  const S0=list[r];
  st.innerHTML=`<div id="tr"></div>${dots(list.length,r)}`;
  setPrompt(S0.t,()=>say(SAY2.traceLine));
  if(r===0)say(SAY2.traceLine);
  await tracer($('#tr'),{path:S0.p,need:.85},async()=>{tone(1);await say(pick(PRAISE));if(!alive(C))return;r++;r<list.length?play():nextStep()});
 };
 play();
}
/* متشابهان أم مختلفان؟ */
const PAIRS=[['بَ','مَ'],['سَ','شَ'],['دَ','تَ'],['رَ','لَ'],['حَ','هَ'],['جَ','شَ'],['مُ','مِ'],['بَا','بُو'],['عَ','أَ'],['تُ','تِ']];
function sameDiff(Ls,C){
 const N=6;const sameIdx=new Set(shuffle([0,1,2,3,4,5]).slice(0,3));const pairs=shuffle(PAIRS);
 const rounds=Array.from({length:N},(_,k)=>{const p=pairs[k%pairs.length];return sameIdx.has(k)?[p[0],p[0],true]:(Math.random()<.5?[p[0],p[1],false]:[p[1],p[0],false])});
 let r=0;
 const st=frame('مُتَشَابِهَانِ أَمْ مُخْتَلِفَانِ؟');
 const play=async()=>{
  if(!alive(C))return;
  const [a,b,same]=rounds[r];
  st.innerHTML=`<div class="pair"><button class="ear" id="e1">${ICON.ear}</button><button class="ear" id="e2">${ICON.ear}</button></div>
  <div class="grid g2"><button class="tile choice" data-v="1"><span class="shp"><i></i><i></i></span><b>${SAY2.sameW}</b></button><button class="tile choice" data-v="0"><span class="shp"><i></i><i class="sq"></i></span><b>${SAY2.diffW}</b></button></div>${dots(N,r)}`;
  const e1=$('#e1'),e2=$('#e2');
  const hear=async()=>{e1.classList.add('lit');await say(a,{slow:1});e1.classList.remove('lit');if(!alive(C))return;await wait(250);e2.classList.add('lit');await say(b,{slow:1});e2.classList.remove('lit')};
  e1.onclick=()=>say(a,{slow:1});e2.onclick=()=>say(b,{slow:1});
  setPrompt('مُتَشَابِهَانِ أَمْ مُخْتَلِفَانِ؟',async()=>{await say(SAY2.same);hear()});
  if(r===0)await say(SAY2.same);if(!alive(C))return;await hear();
  let busy=false;
  st.querySelectorAll('[data-v]').forEach(x=>x.onclick=async()=>{
   if(busy)return;
   if((x.dataset.v==='1')===same){busy=true;x.classList.add('ok');tone(1);popEl(x);await say(pick(PRAISE));if(!alive(C))return;r++;r<N?play():nextStep()}
   else{miss(x);await wait(300);hear()}
  });
 };
 play();
}
/* قصة: استمع */
function storyPlay(Ls,C){
 const T=STORIES[Ls.id];
 const st=frame(T.title);
 st.innerHTML=`<div class="scene">${T.scene}</div><div class="story">${T.text.map((l,k)=>`<p data-k="${k}">${l}</p>`).join('')}</div><button class="cta" id="pl">${ICON.ear}اِسْمَعِ القِصَّةَ</button><button class="cta blue" id="nx" hidden>${ICON.next}الأَسْئِلَة</button>`;
 const ps=[...st.querySelectorAll('.story p')];let busy=false;
 const read=async()=>{busy=true;for(const p of ps){if(!alive(C))return;p.classList.add('lit');await say(p.textContent);p.classList.remove('lit');await wait(250)}busy=false;$('#nx').hidden=false;$('#pl').innerHTML=ICON.ear+'مَرَّةً أُخْرَى'};
 setPrompt(T.title,()=>say(SAY2.story));
 (async()=>{await say(SAY2.story);if(alive(C)&&!busy)read()})();
 $('#pl').onclick=()=>{if(!busy)read()};
 ps.forEach(p=>p.onclick=()=>{if(!busy)say(p.textContent)});
 $('#nx').onclick=nextStep;
}
/* قصة: أسئلة */
function storyQ(Ls,C){
 const T=STORIES[Ls.id];const N=T.q.length;let r=0;
 const st=frame('أَجِبْ');
 const play=async()=>{
  if(!alive(C))return;
  const Q=T.q[r];const ans=Q.o[0][0];
  st.innerHTML=`<div class="scene sm">${T.scene}</div><div class="grid g3 pics">${shuffle(Q.o).map(([w,e])=>picBtn(w,e,true)).join('')}</div>${dots(N,r)}`;
  const ask=()=>say(Q.q);setPrompt(Q.q,ask);await ask();
  let busy=false;
  st.querySelectorAll('[data-w]').forEach(b=>b.onclick=async()=>{
   if(busy)return;
   if(b.dataset.w===ans){busy=true;b.classList.add('ok');tone(1);popEl(b);await say(ans);await say(pick(PRAISE));if(!alive(C))return;r++;r<N?play():nextStep()}
   else{miss(b);await say(b.dataset.w);if(alive(C))ask()}
  });
 };
 play();
}
/* إدماج: أين الحرف؟ (حروف مختلطة) */
function findMix(Ls,C){
 const ls=[...Ls.letters];const N=4;const order=shuffle(ls).slice(0,N);let r=0;
 const st=frame('أَيْنَ الحَرْفُ؟');
 const play=async()=>{
  if(!alive(C))return;
  const L=LET[order[r]];const others=ls.filter(x=>x!==L.c).concat([...L.sim].slice(0,2));
  const k=3;const tiles=shuffle([...Array(k).fill(L.c),...shuffle(others).slice(0,8-k)]);
  st.innerHTML=`<div class="grid g4">${tiles.map(t=>`<button class="tile let" data-t="${t}">${t}</button>`).join('')}</div>${dots(N,r)}`;
  const p=()=>say(SAY2.whereL(L.n));setPrompt(`أَيْنَ حَرْفُ ${L.n}؟`,p);p();
  let left=k;
  st.querySelectorAll('[data-t]').forEach(b=>b.onclick=async()=>{
   if(b.classList.contains('ok')||!left)return;
   if(b.dataset.t===L.c){b.classList.add('ok');left--;tone(1);popEl(b);if(!left){await say(pick(PRAISE));if(!alive(C))return;r++;r<N?play():nextStep()}}
   else{miss(b,L.c);p()}
  });
 };
 play();
}
/* إدماج: اسمع المقطع (حروف مختلطة) */
function listenMix(Ls,C){
 const ls=[...Ls.letters];const N=4;let r=0;
 const st=frame('اِسْمَعْ وَاخْتَرْ');
 const play=async()=>{
  if(!alive(C))return;
  const v=pick([V.a,V.u,V.i,LONG.a,LONG.u,LONG.i]);const t=pick(ls);const opts=shuffle([t,...shuffle(ls.filter(x=>x!==t)).slice(0,2)]).map(c=>c+v);const target=t+v;
  st.innerHTML=`<button class="ear" id="ear">${ICON.ear}</button><div class="grid g3">${opts.map(s=>`<button class="tile syl" data-s="${s}">${s}</button>`).join('')}</div>${dots(N,r)}`;
  const hear=()=>say(target,{slow:1});$('#ear').onclick=hear;
  setPrompt('اِسْمَعْ وَاخْتَرِ الصَّوْتَ',async()=>{await say(SAY.listenPick);hear()});
  if(r===0)await say(SAY.listenGood);if(!alive(C))return;hear();
  let busy=false;
  st.querySelectorAll('[data-s]').forEach(b=>b.onclick=async()=>{
   if(busy)return;
   if(b.dataset.s===target){busy=true;b.classList.add('ok');tone(1);popEl(b);await say(pick(PRAISE));if(!alive(C))return;r++;r<N?play():nextStep()}
   else{miss(b,t);await wait(300);hear()}
  });
 };
 play();
}
/* إدماج: في أي صورة صوت الحرف؟ */
function picMix(Ls,C){
 const ls=shuffle([...Ls.letters]);const N=3;let r=0;
 const st=frame('أَيُّ صُورَةٍ؟');
 const play=async()=>{
  if(!alive(C))return;
  const L=LET[ls[r]];const pos=pick(BANK.filter(b=>strip(b[0]).includes(L.c)));const neg=shuffle(BANK.filter(b=>!strip(b[0]).includes(L.c))).slice(0,2);
  const opts=shuffle([pos,...neg]);
  st.innerHTML=`<div class="grid g3 pics">${opts.map(([w,e])=>picBtn(w,e,true)).join('')}</div>${dots(N,r)}`;
  const bs=[...st.querySelectorAll('[data-w]')];let busy=true;
  const intro=async()=>{busy=true;await say(LT.pics(L.n));for(const b of bs){if(!alive(C))return;b.classList.add('lit');await say(b.dataset.w);await wait(150);b.classList.remove('lit')}busy=false};
  setPrompt(`فِي أَيِّ كَلِمَةٍ صَوْتُ <span class="hl ar">${L.c}</span>؟`,intro);intro();
  bs.forEach(b=>b.onclick=async()=>{
   if(busy)return;
   if(b.dataset.w===pos[0]){busy=true;b.querySelector('.w').innerHTML=hl(pos[0],L.c);b.classList.add('ok');tone(1);popEl(b);await say(pos[0]);await say(pick(PRAISE));if(!alive(C))return;r++;r<N?play():nextStep()}
   else{miss(b,L.c);say(b.dataset.w)}
  });
 };
 play();
}
/* اقرأ الكلمة واختر صورتها */
function readWord(Ls,C){
 const pool=READW[Ls.id];const N=4;const order=shuffle(pool).slice(0,N);let r=0;
 const st=frame('اِقْرَأْ');
 const play=async()=>{
  if(!alive(C))return;
  const t=order[r];const opts=shuffle([t,...shuffle(pool.filter(x=>x!==t)).slice(0,2)]);
  st.innerHTML=`<div class="word rd">${t[0]}</div><div class="grid g3 pics">${opts.map(([w,e])=>`<button class="tile pic" data-w="${w}"><span class="em">${e}</span></button>`).join('')}</div>${dots(N,r)}`;
  setPrompt('اِقْرَأِ الكَلِمَةَ وَاخْتَرْ صُورَتَهَا',()=>say(SAY2.readWord));
  if(r===0)say(SAY2.readWord);
  let busy=false,wrong=0;
  st.querySelectorAll('[data-w]').forEach(b=>b.onclick=async()=>{
   if(busy)return;
   if(b.dataset.w===t[0]){busy=true;b.classList.add('ok');tone(1);popEl(b);await say(t[0]);await say(pick(PRAISE));if(!alive(C))return;r++;r<N?play():nextStep()}
   else{miss(b,[...strip(t[0])].find(ch=>LET[ch]));wrong++;if(wrong>=2)say(t[0])}
  });
 };
 play();
}
/* تقويم الفصل: 12 سؤالًا بلا مساعدة */
function testRun(Ls,C){
 const ls=[...Ls.letters];const Q=[];
 shuffle(ls).forEach((c,k)=>{const kind=k%3;Q.push({c,kind})});
 C.score=0;C.byL={};let r=0;const N=Q.length;C.total=N;
 const st=frame('اِخْتِبَار');
 const answer=async(ok,q)=>{if(ok)C.score++;else{C.byL[q.c]=(C.byL[q.c]||0)+1;S.err[q.c]=(S.err[q.c]||0)+1;cur.miss[cur.step]++}tone(2);await wait(350);if(!alive(C))return;r++;r<N?play():nextStep()};
 const play=async()=>{
  if(!alive(C))return;
  const q=Q[r];const L=LET[q.c];let done=false;const once=f=>async(...a)=>{if(done)return;done=true;await f(...a)};
  if(q.kind===0){ /* أين الحرف */
   const opts=shuffle([q.c,...shuffle([...L.sim].concat(ls.filter(x=>x!==q.c))).filter((x,i,a)=>a.indexOf(x)===i).slice(0,3)]);
   st.innerHTML=`<button class="ear" id="ear">${ICON.ear}</button><div class="grid g4">${opts.map(t=>`<button class="tile let" data-t="${t}">${t}</button>`).join('')}</div>${dots(N,r)}`;
   const p=()=>say(SAY2.whereL(L.n));$('#ear').onclick=p;setPrompt('أَيْنَ الحَرْفُ؟',p);
   if(r===0){await say(SAY2.test);if(!alive(C))return}p();
   st.querySelectorAll('[data-t]').forEach(b=>b.onclick=once(async()=>{b.classList.add('lit');await answer(b.dataset.t===q.c,q)}));
  }else if(q.kind===1){ /* اسمع المقطع */
   const v=pick([V.a,V.u,V.i,LONG.a,LONG.u,LONG.i]);const opts=shuffle([q.c,...shuffle(ls.filter(x=>x!==q.c)).slice(0,2)]).map(c=>c+v);
   st.innerHTML=`<button class="ear" id="ear">${ICON.ear}</button><div class="grid g3">${opts.map(s=>`<button class="tile syl" data-s="${s}">${s}</button>`).join('')}</div>${dots(N,r)}`;
   const p=()=>say(q.c+v,{slow:1});$('#ear').onclick=p;setPrompt('اِسْمَعْ وَاخْتَرْ',p);p();
   st.querySelectorAll('[data-s]').forEach(b=>b.onclick=once(async()=>{b.classList.add('lit');await answer(b.dataset.s===q.c+v,q)}));
  }else{ /* اقرأ الكلمة */
   const all=[...READW.r1,...READW.r2];const cand=all.filter(x=>strip(x[0]).includes(q.c));const t=pick(cand.length?cand:all);
   const opts=shuffle([t,...shuffle(all.filter(x=>x[1]!==t[1])).slice(0,2)]);
   st.innerHTML=`<div class="word rd">${t[0]}</div><div class="grid g3 pics">${opts.map(([w,e])=>`<button class="tile pic" data-w="${w}"><span class="em">${e}</span></button>`).join('')}</div>${dots(N,r)}`;
   setPrompt('اِقْرَأْ وَاخْتَرِ الصُّورَةَ',()=>say(SAY2.readWord));
   st.querySelectorAll('[data-w]').forEach(b=>b.onclick=once(async()=>{b.classList.add('lit');await answer(b.dataset.w===t[0],q)}));
  }
 };
 play();
}
