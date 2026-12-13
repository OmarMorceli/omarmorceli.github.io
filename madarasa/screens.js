/* الشاشات: البداية، المواد، مسار العربية، الجوائز، الوليّ، نهاية الدرس */
const ALL=AR_UNITS.flatMap((U,u)=>U.lessons.map(l=>Object.assign(l,{u})));
ALL.forEach((l,i)=>l.n=i);
const lTitle=l=>l.type==='letter'?LT.name(LET[l.c].n):l.title;
const lGift=l=>l.type==='letter'?LET[l.c].gift:l.gift;
const isDone=l=>!!(S.les[l.id]&&S.les[l.id].stars);
const lastDone=()=>{let k=-1;ALL.forEach((l,i)=>{if(isDone(l))k=i});return k};
const isOpen=l=>S.set.all||l.n<=lastDone()+1;
const nextLesson=()=>ALL.find(l=>!isDone(l)&&isOpen(l))||ALL[ALL.length-1];
const PLANS={
 vocab:[vocabIntro,vocabPick,claps],ears:[sameDiff,claps],story:[storyPlay,storyQ],
 letter:[discover,findLetter,listen,pictures,build,readSent],review:[findMix,listenMix,picMix,readWord],test:[testRun]
};
const totalStars=()=>ALL.reduce((a,l)=>a+((S.les[l.id]||{}).stars||0),0);
const mm=s=>Math.round(s/60);

/* ---------- الهيكل والتنقّل ---------- */
function shell(tab,html){
 stopAll();
 app.innerHTML=`<main class="page">${html}</main>
 <nav class="nav">${[['home','الرَّئِيسِيَّة',ICON.home],['gifts','جَوَائِزِي',ICON.gift],['parent','لِلوَلِيّ',ICON.adult]].map(([k,t,i])=>`<button data-t="${k}" class="${k===tab?'on':''}">${i}<span>${t}</span></button>`).join('')}</nav>`;
 app.querySelectorAll('.nav button').forEach(b=>b.onclick=()=>({home:subjects,gifts:gifts,parent:gate})[b.dataset.t]());
}
const ring=(used,lim)=>{const p=lim===Infinity?0:Math.min(1,used/Math.max(1,lim));const R=26,L=2*Math.PI*R;return `<svg class="ring" viewBox="0 0 64 64"><circle cx="32" cy="32" r="${R}" class="rb"/><circle cx="32" cy="32" r="${R}" class="rf" stroke-dasharray="${L}" stroke-dashoffset="${L*(1-p)}"/></svg>`};

/* ---------- الملف ---------- */
function welcome(back){
 app.innerHTML=`<div class="onb">${owl}<h1>مُدَارَسَة</h1><p>اُكْتُبِ اسْمَ الطِّفْلِ وَاخْتَرْ صُورَتَهُ</p>
 <input id="nm" maxlength="20" placeholder="الاسم" autocomplete="off" value="${esc(S.name)}">
 <div class="avs">${AVATARS.map(a=>`<button class="tile av" data-a="${a}">${a}</button>`).join('')}</div>
 <button class="cta" id="ok">${ICON.play}هَيَّا نَبْدَأ</button></div>`;
 let av=S.av||AVATARS[0];
 const mark=()=>app.querySelectorAll('[data-a]').forEach(x=>x.classList.toggle('lit',x.dataset.a===av));mark();
 app.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{av=b.dataset.a;mark();popEl(b)});
 $('#ok').onclick=()=>{S.name=$('#nm').value.trim().slice(0,20);S.av=av;save();tone(1);if(back)back();else{say(SAY.welcome);subjects()}};
}

/* ---------- الرئيسية: اختيار المادة ---------- */
function subjects(){
 const sub=[{k:'ar',t:'العَرَبِيَّة',ic:'أ ب',on:true,done:ALL.filter(isDone).length,tot:ALL.length},{k:'ma',t:'الرِّيَاضِيَّات',ic:'١ ٢',on:false}];
 shell('home',`<header class="hero"><div class="me">${esc(S.av||'🦁')}</div><div><h1>أَهْلًا${S.name?' '+esc(S.name):''}</h1><p>اِخْتَرِ المَادَّةَ</p></div><div class="score">${star(1)}<span>${totalStars()}</span></div></header>
 <div class="subs">${sub.map(s=>{const used=usedSecs(s.k),lim=s.on?limitSecs(s.k):0;const left=timeLeft(s.k);
  return `<button class="subj ${s.k} ${s.on?'':'soon'}" data-k="${s.k}"><span class="sic ar">${s.ic}</span><span class="st"><b>${s.t}</b><small>${s.on?(S.set.mins[s.k]?(left>0?`بَقِيَ ${Math.max(1,Math.ceil(left/60))} دَقِيقَة اليَوْمَ`:'اِنْتَهَى وَقْتُ اليَوْمِ'):'بِدُونِ حَدٍّ لِلْوَقْتِ'):'قَرِيبًا'}</small>${s.on?`<i class="bar2"><i style="width:${s.done/s.tot*100}%"></i></i>`:''}</span>${s.on?`<span class="rw">${ring(used,S.set.mins[s.k]?lim:Infinity)}<em>${mm(used)}</em></span>`:`<span class="rw">${ICON.lock}</span>`}</button>`}).join('')}</div>`);
 app.querySelectorAll('.subj').forEach(b=>b.onclick=()=>{if(b.dataset.k==='ar')arMap();else{shake(b);say(SAY2.soon)}});
}

/* ---------- مسار العربية ---------- */
function arMap(){
 const N=nextLesson();const over=timeLeft('ar')<=0;
 shell('home',`<div class="bar"><button class="round" id="bk">${ICON.back}</button><h2 class="ttl">العَرَبِيَّة: الفَصْلُ الأَوَّل</h2></div>
 <button class="today ${over?'over':''}" id="td"><span class="c ar">${N.type==='letter'?N.c:N.icon}</span><span><b>${over?'اِنْتَهَى وَقْتُ اليَوْمِ':'دَرْسُ اليَوْمِ'}</b><small>${lTitle(N)}</small></span>${over?ICON.moon:ICON.play}</button>
 ${AR_UNITS.map((U,u)=>`<h2 class="unit">${U.t}</h2><div class="path">${ALL.filter(l=>l.u===u).map(l=>{const r=S.les[l.id];const st=!isOpen(l)?'lock':isDone(l)?'done':(l===N?'next':'');
  return `<button class="stone ${st} ${l.type}" data-n="${l.n}" aria-label="${esc(lTitle(l))}"><span class="c">${l.type==='letter'?l.c:`<span class="ic">${l.icon}</span>`}${st==='lock'?ICON.lock:''}</span>${l.type!=='letter'?`<span class="lb">${l.title}</span>`:''}${stars3((r||{}).stars||0)}</button>`}).join('')}</div>`).join('')}`);
 $('#bk').onclick=subjects;
 $('#td').onclick=()=>startLesson(N);
 app.querySelectorAll('.stone').forEach(b=>b.onclick=()=>{const l=ALL[+b.dataset.n];if(!isOpen(l)){shake(b);tone(0);say(SAY.locked);return}startLesson(l)});
 const nx=app.querySelector('.stone.next');if(nx)nx.scrollIntoView({block:'center'});
}

/* ---------- الجوائز ---------- */
function gifts(){
 shell('gifts',`<header class="hero">${owl}<div><h1>جَوَائِزِي</h1><p>كُلُّ دَرْسٍ يُعْطِيكَ جَائِزَةً</p></div><div class="score">${star(1)}<span>${totalStars()}</span></div></header>
 ${AR_UNITS.map((U,u)=>`<h2 class="unit">${U.t}</h2><div class="gifts">${ALL.filter(l=>l.u===u).map(l=>{const r=S.les[l.id];const got=r&&r.stars;return `<button class="tile gf ${got?'':'off'}" data-n="${l.n}"><span class="em">${got?lGift(l):'❔'}</span><span class="gl">${l.type==='letter'?`<span class="ar">${l.c}</span>`:l.title}</span>${stars3(got||0)}</button>`}).join('')}</div>`).join('')}`);
 say(SAY.gifts);
 app.querySelectorAll('.gf').forEach(b=>b.onclick=()=>{popEl(b);const l=ALL[+b.dataset.n];if(l.type==='letter')say(LT.name(LET[l.c].n))});
}

/* ---------- الدرس ---------- */
function timeUp(){
 shell('home',`<div class="fin">${owl.replace('class="owl"','class="owl" style="width:150px;height:150px"')}<h2>${SAY2.timeUp}</h2><p class="mut">يستطيع الوليّ إضافة وقت من قسم «للوليّ».</p><button class="cta blue" id="hm2">${ICON.home}الرَّئِيسِيَّة</button></div>`);
 say(SAY2.timeUp);$('#hm2').onclick=subjects;
}
function startLesson(l){
 if(timeLeft('ar')<=0){timeUp();return}
 const L=l.type==='letter'?LET[l.c]:null;
 cur={les:l,L,i:L?L.i:0,step:0,steps:PLANS[l.type],miss:Array(PLANS[l.type].length).fill(0),t0:Date.now()};
 rec(l.id).tries++;save();runStep();
}
function leaveLesson(){if(cur){addTime('ar',Math.round((Date.now()-cur.t0)/1000));cur=null}arMap()}
function finishLesson(){
 const C=cur,l=C.les;const m=C.miss.reduce((a,b)=>a+b,0);const secs=Math.round((Date.now()-C.t0)/1000);
 let s;if(l.type==='test'){const n=C.score;s=n>=11?3:n>=8?2:1}else s=m<=2?3:m<=6?2:1;
 const r=rec(l.id);const first=!r.stars;r.stars=Math.max(r.stars,s);r.secs+=secs;
 r.last={stars:s,miss:C.miss,secs,at:Date.now()};if(l.type==='test'){r.last.score=C.score;r.last.of=l.letters.length;r.last.byL=C.byL}
 S.log.unshift({id:l.id,at:Date.now(),stars:s,secs,miss:m,score:C.score});S.log=S.log.slice(0,40);
 addTime('ar',secs);save();cur=null;
 const nx=nextLesson();const over=timeLeft('ar')<=0;
 const head=l.type==='test'?`<h2>${SAY2.testEnd}</h2><p class="note2">${C.score} / ${l.letters.length}</p>`:`<h2>${l.type==='letter'?`أَحْسَنْتَ! تَعَلَّمْتَ حَرْفَ <span class="hl ar">${l.c}</span>`:'أَحْسَنْتَ! أَكْمَلْتَ الدَّرْسَ'}</h2>`;
 app.innerHTML=`<div class="fin">${first?`<div class="giftbig">${lGift(l)}</div>`:owl.replace('class="owl"','class="owl" style="width:130px;height:130px"')}${head}<div class="stars">${[1,2,3].map(k=>star(s>=k)).join('')}</div>
 ${first?'<p class="note2">رَبِحْتَ جَائِزَةً جَدِيدَةً!</p>':''}
 ${over?`<p class="note2">${SAY.rest}</p>`:(nx&&!isDone(nx))?`<button class="cta" id="nx">${ICON.next}${lTitle(nx)}</button>`:''}
 <button class="cta blue" id="hm2">${ICON.map}المَسَار</button></div>`;
 const cf=document.createElement('div');cf.className='conf';cf.innerHTML=Array.from({length:40},()=>`<i style="left:${Math.random()*100}%;background:${pick(['#ffc21a','#ff6a4d','#22a861','#1f5fae','#b06cff'])};animation-delay:${Math.random()*.8}s"></i>`).join('');document.body.appendChild(cf);setTimeout(()=>cf.remove(),3800);
 tone(1);(async()=>{await say(l.type==='letter'?LT.done(LET[l.c].n):l.type==='test'?SAY2.testEnd:SAY2.lessonDone);if(cur)return;if(over)say(SAY.rest)})();
 const b=$('#nx');if(b)b.onclick=()=>startLesson(nx);$('#hm2').onclick=arMap;
}

/* ---------- بوابة الوليّ ---------- */
let gateOK=0;
function gate(){
 if(Date.now()-gateOK<10*60*1000){parent();return}
 const a=6+(Math.random()*4|0),b=3+(Math.random()*7|0);
 shell('parent',`<div class="gate"><h2>لِلوَلِيّ فقط</h2><p>اكتب ناتج: <b dir="ltr">${a} × ${b}</b></p><input id="ga" inputmode="numeric" pattern="[0-9]*" autocomplete="off"><button class="cta blue" id="gk">دخول</button><p class="mut" id="gm"></p></div>`);
 const go=()=>{if(+$('#ga').value===a*b){gateOK=Date.now();parent()}else{$('#gm').textContent='الجواب غير صحيح.';shake($('#ga'))}};
 $('#gk').onclick=go;$('#ga').onkeydown=e=>{if(e.key==='Enter')go()};
}

/* ---------- قسم الوليّ ---------- */
const STEPN={vocab:['تعرّف','اسمع واختر','المقاطع'],ears:['متشابهان؟','المقاطع'],story:['الاستماع','الأسئلة'],letter:['اكتشف','أين الحرف','اسمع واختر','الصورة','ركّب','الجملة'],review:['أين الحرف','اسمع','الصورة','اقرأ'],test:['الاختبار']};
const fmtD=t=>new Date(t).toLocaleDateString('ar-DZ',{weekday:'short',day:'numeric',month:'numeric'});
function parent(){
 const days=Array.from({length:7},(_,k)=>{const d=new Date();d.setDate(d.getDate()-6+k);return d});
 const lim=S.set.mins.ar*60||1;
 const week=days.map(d=>{const s=(S.days[dkey(d)]||{}).ar||0;return `<div class="drow"><span>${d.toLocaleDateString('ar-DZ',{weekday:'short'})}</span><i style="width:${Math.min(100,s/Math.max(lim,s,1)*100)}%"></i><b>${mm(s)} د</b></div>`}).join('');
 const units=AR_UNITS.map((U,u)=>{const ls=ALL.filter(l=>l.u===u);const d=ls.filter(isDone).length;return `<div class="urow"><span>${U.t}</span><i class="bar2"><i style="width:${d/ls.length*100}%"></i></i><b>${d}/${ls.length}</b></div>`}).join('');
 const weak=Object.entries(S.err).filter(([c,n])=>LET[c]&&n>=3).sort((a,b)=>b[1]-a[1]).slice(0,4);
 const T=S.les.t1&&S.les.t1.last;
 const log=S.log.slice(0,10).map(e=>{const l=ALL.find(x=>x.id===e.id);if(!l)return '';return `<tr><td>${lTitle(l)}</td><td>${fmtD(e.at)}</td><td>${e.stars}/3</td><td>${Math.max(1,mm(e.secs))} د</td><td>${e.score!=null&&l.type==='test'?`النتيجة ${e.score}/${l.letters.length}`:e.miss}</td></tr>`}).join('');
 const sel=(id,v,opts)=>`<select id="${id}">${opts.map(([k,t])=>`<option value="${k}" ${String(k)===String(v)?'selected':''}>${t}</option>`).join('')}</select>`;
 const minOpts=[[5,'5 دقائق'],[8,'8 دقائق'],[10,'10 دقائق'],[12,'12 دقيقة'],[15,'15 دقيقة'],[20,'20 دقيقة'],[30,'30 دقيقة'],[0,'بلا حد']];
 shell('parent',`<div class="pp">
 <h2>لوحة الوليّ</h2>
 <section><h3>اليوم</h3><div class="kpis"><div><b>${mm(usedSecs('ar'))}</b><span>دقيقة عربية من ${S.set.mins.ar||'∞'}</span></div><div><b>${ALL.filter(isDone).length}/${ALL.length}</b><span>دروس مكتملة</span></div><div><b>${totalStars()}</b><span>نجمة</span></div></div>
 <button class="btn" id="ex">أضف 10 دقائق لليوم</button></section>
 <section><h3>آخر 7 أيام (العربية)</h3>${week}</section>
 <section><h3>التقدّم في الفصل الأول</h3>${units}</section>
 <section><h3>حروف تحتاج مراجعة</h3>${weak.length?`<div class="weak">${weak.map(([c,n])=>`<span><b class="ar">${c}</b>${n} أخطاء</span>`).join('')}</div><p class="mut">أعد معه درس الحرف أو درس الإدماج، واطلب منه أن ينطق الحرف بصوت عالٍ.</p>`:'<p class="mut">لا شيء بعد. تظهر هنا الحروف التي تكثر فيها الأخطاء.</p>'}</section>
 ${T?`<section><h3>تقويم الفصل الأول</h3><p class="big2">${T.score} / ${T.of}</p>${Object.keys(T.byL||{}).length?`<p class="mut">أخطأ في: <span class="ar">${Object.keys(T.byL).join(' ، ')}</span></p>`:'<p class="mut">بلا أخطاء.</p>'}</section>`:''}
 <section><h3>آخر الدروس</h3>${log?`<div class="scroll"><table><thead><tr><th>الدرس</th><th>اليوم</th><th>النجوم</th><th>المدة</th><th>الأخطاء</th></tr></thead><tbody>${log}</tbody></table></div>`:'<p class="mut">لم يكمل أي درس بعد.</p>'}</section>
 <section><h3>الإعدادات</h3>
 <label class="set"><span>وقت العربية اليومي</span>${sel('mar',S.set.mins.ar,minOpts)}</label>
 <label class="set"><span>وقت الرياضيات اليومي (قريبًا)</span>${sel('mma',S.set.mins.ma,minOpts)}</label>
 <label class="set"><span>سرعة الصوت</span>${sel('rate',S.set.rate,[[1,'عادية'],[0.85,'بطيئة']])}</label>
 <label class="set"><span>مؤثرات صوتية (الجرس)</span>${sel('sfx',S.set.sfx?1:0,[[1,'مفعّلة'],[0,'متوقفة']])}</label>
 <label class="set"><span>فتح كل الدروس</span>${sel('all',S.set.all?1:0,[[0,'بالترتيب'],[1,'كلها مفتوحة']])}</label>
 <div class="row"><button class="btn" id="tv">جرّب الصوت</button><button class="btn" id="pf">الاسم والصورة</button><button class="btn warn" id="rs">امسح التقدّم</button></div>
 <p class="mut">${standalone()?'التطبيق مثبّت على هذا الجهاز.':'لتثبيته: في Chrome افتح القائمة ⋮ ثم «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية». في iPhone: زر المشاركة ثم «إضافة إلى الشاشة الرئيسية».'}</p>
 <p class="mut">التقدّم محفوظ في هذا الجهاز فقط. ترتيب الدروس من المخطط السنوي للسنة الأولى ابتدائي (الأسابيع 1 إلى 12). القصص والكلمات والجمل من إعداد مدارسة، والأصوات مولّدة آليًا.</p></section></div>`);
 const ch=(id,f)=>$('#'+id).onchange=e=>{f(e.target.value);save()};
 ch('mar',v=>S.set.mins.ar=+v);ch('mma',v=>S.set.mins.ma=+v);ch('rate',v=>S.set.rate=+v);ch('sfx',v=>S.set.sfx=v==='1');ch('all',v=>S.set.all=v==='1');
 $('#ex').onclick=()=>{const k=today();S.extra[k]=S.extra[k]||{};S.extra[k].ar=(S.extra[k].ar||0)+600;save();parent()};
 $('#tv').onclick=()=>say(SAY.test);
 $('#pf').onclick=()=>welcome(parent);
 let armed=false;$('#rs').onclick=e=>{if(!armed){armed=true;e.target.textContent='اضغط مرة أخرى للتأكيد';return}const keep={name:S.name,av:S.av,set:S.set};S=Object.assign(DEF(),keep);save();parent()};
}
const standalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;

/* ---------- البداية ---------- */
$('#go').onclick=()=>{$('#start').remove();
 tone(1);if(!S.av)welcome();else{say(SAY.hello);subjects()}};
if('serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost')){navigator.serviceWorker.register('sw.js').catch(()=>{});let rl=false;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!rl&&!cur&&navigator.serviceWorker.controller){rl=true;location.reload()}})}
