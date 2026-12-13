/* الشاشات: البداية، المواد، المسارات، الجوائز، الوليّ، نهاية الدرس */
const AR_WK={p0:1,p1:1,p2:2,p3:3,p4:4,s0:4,s1:5,'م':5,'ب':5,'ر':6,'ل':6,'ت':7,'د':7,r1:8,s2:9,'ع':9,'ه':9,'ج':10,'ح':10,'س':11,'ش':11,r2:11,t1:12};
const SUBJ={ar:{t:'العَرَبِيَّة',ic:'أ ب',units:AR_UNITS},ma:{t:'الرِّيَاضِيَّات',ic:'<bdi dir="ltr">123</bdi>',units:MA_UNITS}};
const ALL=[];
for(const k in SUBJ)SUBJ[k].units.forEach((U,u)=>U.lessons.forEach(l=>{l.sub=k;l.u=u;if(k==='ma')l.type='math';if(k==='ar')l.wk=AR_WK[l.id];ALL.push(l)}));
ALL.forEach((l,i)=>l.n=i);
const LS=k=>ALL.filter(l=>l.sub===k);
const lTitle=l=>l.type==='letter'?LT.name(LET[l.c].n):l.title;
const lGift=l=>l.type==='letter'?LET[l.c].gift:l.gift;
const isDone=l=>!!(S.les[l.id]&&S.les[l.id].stars);
const lastDone=k=>{let x=-1;LS(k).forEach((l,i)=>{if(isDone(l))x=i});return x};
const isOpen=l=>S.set.all||LS(l.sub).indexOf(l)<=lastDone(l.sub)+1;
const nextLesson=k=>LS(k).find(l=>!isDone(l)&&isOpen(l))||LS(k).slice(-1)[0];
const PLANS={
 vocab:[vocabIntro,vocabPick,wordMatch,firstSound],ears:[sameDiff,firstSound],lines:[traceShapes],story:[storyPlay,storyQ],
 letter:[discover,findLetter,traceLetter,listen,pictures,build,readSent],review:[findMix,listenMix,picMix,readWord],test:[testRun]
};
const stepsOf=l=>l.type==='math'?l.plan.map(([a,p])=>(Ls,C)=>MA[a](Ls,C,p)):PLANS[l.type];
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
 shell('home',`<header class="hero"><div class="me">${esc(S.av||'🦁')}</div><div><h1>أَهْلًا${S.name?' '+esc(S.name):''}</h1><p>اِخْتَرِ المَادَّةَ</p></div><div class="score">${star(1)}<span>${totalStars()}</span></div></header>
 <div class="subs">${Object.entries(SUBJ).map(([k,s])=>{const used=usedSecs(k),lim=limitSecs(k),left=timeLeft(k);const ls=LS(k),d=ls.filter(isDone).length;
  return `<button class="subj ${k}" data-k="${k}"><span class="sic ar">${s.ic}</span><span class="st"><b>${s.t}</b><small>${S.set.mins[k]?(left>0?`بَقِيَ ${Math.max(1,Math.ceil(left/60))} دَقِيقَة اليَوْمَ`:'اِنْتَهَى وَقْتُ اليَوْمِ'):'بِدُونِ حَدٍّ لِلْوَقْتِ'}</small><i class="bar2"><i style="width:${d/ls.length*100}%"></i></i></span><span class="rw">${ring(used,S.set.mins[k]?lim:Infinity)}<em>${mm(used)}</em></span></button>`}).join('')}</div>`);
 app.querySelectorAll('.subj').forEach(b=>b.onclick=()=>subjMap(b.dataset.k));
}

/* ---------- مسار المادة ---------- */
function subjMap(k){
 const N=nextLesson(k);const over=timeLeft(k)<=0;const SB=SUBJ[k];
 shell('home',`<div class="bar"><button class="round" id="bk">${ICON.back}</button><h2 class="ttl">${SB.t}: الفَصْلُ الأَوَّل</h2></div>
 <button class="today ${over?'over':''} ${k}" id="td"><span class="c ar">${N.type==='letter'?N.c:`<span class="ic">${N.icon}</span>`}</span><span><b>${over?'اِنْتَهَى وَقْتُ اليَوْمِ':'دَرْسُ اليَوْمِ'}</b><small>${lTitle(N)}</small></span>${over?ICON.moon:ICON.play}</button>
 ${SB.units.map((U,u)=>`<h2 class="unit">${U.t}</h2><div class="path">${LS(k).filter(l=>l.u===u).map(l=>{const r=S.les[l.id];const st=!isOpen(l)?'lock':isDone(l)?'done':(l===N?'next':'');
  return `<button class="stone ${st} ${l.type}" data-n="${l.n}" aria-label="${esc(lTitle(l))}"><span class="c">${l.type==='letter'?l.c:`<span class="ic">${l.icon}</span>`}${st==='lock'?ICON.lock:''}</span>${l.type!=='letter'?`<span class="lb">${l.title}</span>`:''}${stars3((r||{}).stars||0)}</button>`}).join('')}</div>`).join('')}`);
 $('#bk').onclick=subjects;
 $('#td').onclick=()=>startLesson(N);
 app.querySelectorAll('.stone').forEach(b=>b.onclick=()=>{const l=ALL[+b.dataset.n];if(!isOpen(l)){shake(b);tone(0);say(SAY.locked);return}startLesson(l)});
 const nx=app.querySelector('.stone.next');if(nx)nx.scrollIntoView({block:'center'});
}
const arMap=()=>subjMap('ar');

/* ---------- الجوائز ---------- */
function gifts(){
 shell('gifts',`<header class="hero">${owl}<div><h1>جَوَائِزِي</h1><p>كُلُّ دَرْسٍ يُعْطِيكَ جَائِزَةً</p></div><div class="score">${star(1)}<span>${totalStars()}</span></div></header>
 ${Object.entries(SUBJ).map(([k,SB])=>`<h2 class="unit big">${SB.t}</h2><div class="gifts">${LS(k).map(l=>{const r=S.les[l.id];const got=r&&r.stars;return `<button class="tile gf ${got?'':'off'}" data-n="${l.n}"><span class="em">${got?lGift(l):'❔'}</span><span class="gl">${l.type==='letter'?`<span class="ar">${l.c}</span>`:l.title}</span>${stars3(got||0)}</button>`}).join('')}</div>`).join('')}`);
 say(SAY.gifts);
 app.querySelectorAll('.gf').forEach(b=>b.onclick=()=>{popEl(b);const l=ALL[+b.dataset.n];if(l.type==='letter')say(LT.name(LET[l.c].n))});
}

/* ---------- الدرس ---------- */
function timeUp(k){
 shell('home',`<div class="fin">${owl.replace('class="owl"','class="owl" style="width:150px;height:150px"')}<h2>${SAY2.timeUp}</h2><p class="mut">يستطيع الوليّ إضافة وقت من قسم «للوليّ».</p><button class="cta blue" id="hm2">${ICON.home}الرَّئِيسِيَّة</button></div>`);
 say(SAY2.timeUp);$('#hm2').onclick=subjects;
}
function startLesson(l){
 if(timeLeft(l.sub)<=0){timeUp(l.sub);return}
 const L=l.type==='letter'?LET[l.c]:null;const steps=stepsOf(l);
 cur={les:l,L,i:L?L.i:0,step:0,steps,miss:Array(steps.length).fill(0),t0:Date.now(),test:!!(l.test||l.type==='test'),score:0,total:0};
 rec(l.id).tries++;save();runStep();
}
function leaveLesson(){if(cur){const k=cur.les.sub;addTime(k,Math.round((Date.now()-cur.t0)/1000));cur=null;subjMap(k)}else subjects()}
function finishLesson(){
 const C=cur,l=C.les;const m=C.miss.reduce((a,b)=>a+b,0);const secs=Math.round((Date.now()-C.t0)/1000);
 let s;if(C.test){const q=C.score/Math.max(1,C.total);s=q>=.9?3:q>=.65?2:1}else s=m<=2?3:m<=6?2:1;
 const r=rec(l.id);const first=!r.stars;r.stars=Math.max(r.stars,s);r.secs+=secs;
 r.last={stars:s,miss:C.miss,secs,at:Date.now()};if(C.test){r.last.score=C.score;r.last.of=C.total;r.last.byL=C.byL||{}}
 S.log.unshift({id:l.id,at:Date.now(),stars:s,secs,miss:m,score:C.test?C.score:null,of:C.total});S.log=S.log.slice(0,60);
 addTime(l.sub,secs);save();cur=null;
 const nx=nextLesson(l.sub);const over=timeLeft(l.sub)<=0;
 const head=C.test?`<h2>${SAY2.testEnd}</h2><p class="note2">${C.score} / ${C.total}</p>`:`<h2>${l.type==='letter'?`أَحْسَنْتَ! تَعَلَّمْتَ حَرْفَ <span class="hl ar">${l.c}</span>`:'أَحْسَنْتَ! أَكْمَلْتَ الدَّرْسَ'}</h2>`;
 app.innerHTML=`<div class="fin">${first?`<div class="giftbig">${lGift(l)}</div>`:owl.replace('class="owl"','class="owl" style="width:130px;height:130px"')}${head}<div class="stars">${[1,2,3].map(k=>star(s>=k)).join('')}</div>
 ${first?'<p class="note2">رَبِحْتَ جَائِزَةً جَدِيدَةً!</p>':''}
 ${over?`<p class="note2">${SAY.rest}</p>`:(nx&&!isDone(nx))?`<button class="cta" id="nx">${ICON.next}${lTitle(nx)}</button>`:''}
 <button class="cta blue" id="hm2">${ICON.map}المَسَار</button></div>`;
 const cf=document.createElement('div');cf.className='conf';cf.innerHTML=Array.from({length:40},()=>`<i style="left:${Math.random()*100}%;background:${pick(['#ffc21a','#ff6a4d','#22a861','#1f5fae','#b06cff'])};animation-delay:${Math.random()*.8}s"></i>`).join('');document.body.appendChild(cf);setTimeout(()=>cf.remove(),3800);
 tone(1);(async()=>{await say(l.type==='letter'?LT.done(LET[l.c].n):C.test?SAY2.testEnd:SAY2.lessonDone);if(cur)return;if(over)say(SAY.rest)})();
 const b=$('#nx');if(b)b.onclick=()=>startLesson(nx);$('#hm2').onclick=()=>subjMap(l.sub);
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
const SKILL={count:'العدّ',findGroup:'ربط العدد بالكمية',compare:'المقارنة (أكثر/أقل)',makeSet:'تشكيل كمية',position:'المواقع في الفضاء',tenFrame:'الإتمام إلى 10',ordinal:'الرتبة',sequence:'متتالية الأعداد',compareNum:'أكبر/أصغر',lengths:'الأطوال',paths:'المسالك',addSub:'الجمع والطرح',pickSign:'الرمزان + و −',decomp:'الكتابات المختلفة لعدد',teens:'الأعداد إلى 19',table:'قراءة جدول'};
/* أنشطة مقترحة للوليّ خارج الشاشة، لكل وحدة */
const TIPS={
 ar:['اقرأ له قصة قصيرة كل مساء واسأله: من؟ أين؟ ماذا حدث؟ واطلب منه أن يسمّي أفراد العائلة وأشياء البيت بالعربية الفصحى.',
     'ابحثا معًا عن الحرف الجديد في لافتات الشارع وأغلفة العلب، واطلب منه أن يكتبه على الرمل أو بالعجين قبل الورقة.',
     'العبا «أنا أفكّر في شيء يبدأ بصوت سَ…»، واجعله يقرأ لك كلمات الدرس من دفتره بصوت عالٍ.',
     'راجع معه الحروف التي يكثر فيها خطؤه (تظهر أعلاه) بلعبة بطاقات: تقول الصوت ويرفع البطاقة.'],
 ma:['عُدّا معًا الدرج والصحون والأصابع، واستعمل كلمات المكان: فوق الطاولة، تحت الكرسي، بجانب الباب.',
     'رتّبا أفراد العائلة في طابور واسأله: من الأول؟ من الثالث؟ وقارنا طول أقلام وأعواد في البيت.',
     'اصنعا قصص جمع وطرح بالحلوى أو الأزرار: معي 4، أعطيتك 1، كم بقي؟ ثم اكتباها بالأرقام.',
     'اسأله عن نتيجة التقويم وأعد معه المهارة الأضعف (تظهر أعلاه) بأشياء من البيت.']
};
const fmtD=t=>new Date(t).toLocaleDateString('ar-DZ',{weekday:'short',day:'numeric',month:'numeric'});
const schoolWeek=()=>{const d=new Date();const y=d.getMonth()>=8?d.getFullYear():d.getFullYear()-1;const st=new Date(y,8,21);return Math.max(1,Math.floor((d-st)/(7*864e5))+1)};
function parent(){
 const days=Array.from({length:7},(_,k)=>{const d=new Date();d.setDate(d.getDate()-6+k);return d});
 const mx=Math.max(60,...days.map(d=>{const x=S.days[dkey(d)]||{};return Math.max(x.ar||0,x.ma||0)}));
 const week=days.map(d=>{const x=S.days[dkey(d)]||{};return `<div class="drow2"><span>${d.toLocaleDateString('ar-DZ',{weekday:'short'})}</span><span class="bars"><i class="ar" style="width:${(x.ar||0)/mx*100}%"></i><i class="ma" style="width:${(x.ma||0)/mx*100}%"></i></span><b>${mm(x.ar||0)} + ${mm(x.ma||0)} د</b></div>`}).join('');
 const wkTotal=days.reduce((a,d)=>{const x=S.days[dkey(d)]||{};return a+(x.ar||0)+(x.ma||0)},0);
 const sw=schoolWeek();
 const subjBlock=k=>{const SB=SUBJ[k];const ls=LS(k);const done=ls.filter(isDone);const reach=done.length?Math.max(...done.map(l=>l.wk||1)):0;
  const units=SB.units.map((U,u)=>{const us=ls.filter(l=>l.u===u);const d=us.filter(isDone).length;return `<div class="urow"><span>${U.t}</span><i class="bar2"><i style="width:${d/us.length*100}%"></i></i><b>${d}/${us.length}</b></div>`}).join('');
  const tl=ls.find(l=>l.test||l.type==='test');const T=tl&&S.les[tl.id]&&S.les[tl.id].last;
  let weak='';
  if(k==='ar'){const w=Object.entries(S.err).filter(([c,n])=>LET[c]&&n>=3).sort((a,b)=>b[1]-a[1]).slice(0,4);weak=w.length?`<div class="weak">${w.map(([c,n])=>`<span><b class="ar">${c}</b>${n} أخطاء</span>`).join('')}</div>`:''}
  else{const w=Object.entries(S.merr||{}).filter(([a,n])=>n>=3).sort((a,b)=>b[1]-a[1]).slice(0,4);weak=w.length?`<div class="weak">${w.map(([a,n])=>`<span>${SKILL[a]||a} · ${n}</span>`).join('')}</div>`:''}
  const curU=Math.min(SB.units.length-1,(nextLesson(k)||{u:0}).u);
  return `<section><h3>${k==='ar'?'العربية':'الرياضيات'}</h3>
  <div class="kpis"><div><b>${done.length}/${ls.length}</b><span>دروس مكتملة</span></div><div><b>${reach||'—'}</b><span>آخر أسبوع وصل إليه في المخطط</span></div><div><b>${mm(usedSecs(k))}</b><span>دقيقة اليوم من ${S.set.mins[k]||'∞'}</span></div></div>
  ${units}
  <h4>يحتاج مراجعة</h4>${weak||'<p class="mut">لا شيء بعد. يظهر هنا ما يكثر فيه الخطأ.</p>'}
  ${T?`<h4>تقويم الفصل الأول</h4><p class="big2">${T.score} / ${T.of}</p>${k==='ar'&&Object.keys(T.byL||{}).length?`<p class="mut">أخطأ في: <span class="ar">${Object.keys(T.byL).join(' ، ')}</span></p>`:''}`:''}
  <h4>نشاط مقترح معه هذا الأسبوع</h4><p class="tip">${TIPS[k][curU]||TIPS[k][0]}</p>
  <button class="btn" data-ex="${k}">أضف 10 دقائق اليوم</button></section>`};
 const log=S.log.slice(0,12).map(e=>{const l=ALL.find(x=>x.id===e.id);if(!l)return '';return `<tr><td>${l.sub==='ar'?'ع':'ر'}</td><td>${lTitle(l)}</td><td>${fmtD(e.at)}</td><td>${e.stars}/3</td><td>${Math.max(1,mm(e.secs))} د</td><td>${e.score!=null?`${e.score}/${e.of}`:e.miss}</td></tr>`}).join('');
 const sel=(id,v,opts)=>`<select id="${id}">${opts.map(([k,t])=>`<option value="${k}" ${String(k)===String(v)?'selected':''}>${t}</option>`).join('')}</select>`;
 const minOpts=[[5,'5 دقائق'],[8,'8 دقائق'],[10,'10 دقائق'],[12,'12 دقيقة'],[15,'15 دقيقة'],[20,'20 دقيقة'],[30,'30 دقيقة'],[0,'بلا حد']];
 shell('parent',`<div class="pp">
 <div class="phead"><div class="me sm">${esc(S.av||'🦁')}</div><div><h2>${S.name?esc(S.name):'لوحة الوليّ'}</h2><p class="mut">في المدرسة الآن تقريبًا: الأسبوع ${sw} من المخطط السنوي</p></div></div>
 <section><h3>هذا الأسبوع</h3><div class="kpis"><div><b>${mm(wkTotal)}</b><span>دقيقة في 7 أيام</span></div><div><b>${ALL.filter(isDone).length}/${ALL.length}</b><span>دروس مكتملة</span></div><div><b>${totalStars()}</b><span>نجمة</span></div></div>
 <div class="legend"><span><i class="ar"></i>العربية</span><span><i class="ma"></i>الرياضيات</span></div>${week}
 <button class="btn" id="cp">انسخ ملخّص التقرير</button><span class="mut" id="cpm"></span></section>
 ${subjBlock('ar')}${subjBlock('ma')}
 <section><h3>آخر الدروس</h3>${log?`<div class="scroll"><table><thead><tr><th></th><th>الدرس</th><th>اليوم</th><th>النجوم</th><th>المدة</th><th>أخطاء / نتيجة</th></tr></thead><tbody>${log}</tbody></table></div>`:'<p class="mut">لم يكمل أي درس بعد.</p>'}</section>
 <section><h3>الإعدادات</h3>
 <label class="set"><span>وقت العربية اليومي</span>${sel('mar',S.set.mins.ar,minOpts)}</label>
 <label class="set"><span>وقت الرياضيات اليومي</span>${sel('mma',S.set.mins.ma,minOpts)}</label>
 <label class="set"><span>سرعة الصوت</span>${sel('rate',S.set.rate,[[1,'عادية'],[0.85,'بطيئة']])}</label>
 <label class="set"><span>مؤثرات صوتية (الجرس)</span>${sel('sfx',S.set.sfx?1:0,[[1,'مفعّلة'],[0,'متوقفة']])}</label>
 <label class="set"><span>ترتيب الدروس</span>${sel('all',S.set.all?1:0,[[0,'بالترتيب (يُفتح درس بعد درس)'],[1,'كلها مفتوحة']])}</label>
 <div class="row"><button class="btn" id="tv">جرّب الصوت</button><button class="btn" id="pf">الاسم والصورة</button><button class="btn warn" id="rs">امسح التقدّم</button></div>
 <p class="mut">${standalone()?'التطبيق مثبّت على هذا الجهاز.':'لتثبيته: في Chrome افتح القائمة ⋮ ثم «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية». في iPhone: زر المشاركة ثم «إضافة إلى الشاشة الرئيسية».'}</p></section>
 <section><h3>عن المحتوى</h3><p class="mut">ترتيب الدروس من المخطط السنوي لبناء التعلّمات للسنة الأولى ابتدائي (الأسابيع 1 إلى 12)، وترتيب الحروف وكلمات التمهيدي من كتاب السنة الأولى، ودروس الرياضيات من فهرس كتاب الرياضيات (ص14 إلى 58). القصص والجمل والتمارين من إعداد مدارسة، والأصوات مولّدة آليًا. التقدّم محفوظ في هذا الجهاز فقط.</p></section></div>`);
 const ch=(id,f)=>$('#'+id).onchange=e=>{f(e.target.value);save()};
 ch('mar',v=>S.set.mins.ar=+v);ch('mma',v=>S.set.mins.ma=+v);ch('rate',v=>S.set.rate=+v);ch('sfx',v=>S.set.sfx=v==='1');ch('all',v=>S.set.all=v==='1');
 app.querySelectorAll('[data-ex]').forEach(b=>b.onclick=()=>{const k=today(),sb=b.dataset.ex;S.extra[k]=S.extra[k]||{};S.extra[k][sb]=(S.extra[k][sb]||0)+600;save();parent()});
 $('#tv').onclick=()=>say(SAY.test);
 $('#pf').onclick=()=>welcome(parent);
 $('#cp').onclick=async()=>{const t=reportText();try{await navigator.clipboard.writeText(t);$('#cpm').textContent=' نُسخ. ألصقه في رسالة.'}catch(e){$('#cpm').textContent=' لم يُسمح بالنسخ في هذا المتصفح.'}};
 let armed=false;$('#rs').onclick=e=>{if(!armed){armed=true;e.target.textContent='اضغط مرة أخرى للتأكيد';return}const keep={name:S.name,av:S.av,set:S.set};S=Object.assign(DEF(),keep);save();parent()};
}
function reportText(){
 const days=Array.from({length:7},(_,k)=>{const d=new Date();d.setDate(d.getDate()-6+k);return S.days[dkey(d)]||{}});
 const sum=k=>mm(days.reduce((a,x)=>a+(x[k]||0),0));
 const line=k=>{const ls=LS(k);return `${k==='ar'?'العربية':'الرياضيات'}: ${ls.filter(isDone).length}/${ls.length} دروس، ${sum(k)} دقيقة هذا الأسبوع`};
 const w=Object.entries(S.err).filter(([c,n])=>LET[c]&&n>=3).sort((a,b)=>b[1]-a[1]).slice(0,4).map(x=>x[0]);
 const wm=Object.entries(S.merr||{}).filter(([a,n])=>n>=3).sort((a,b)=>b[1]-a[1]).slice(0,3).map(x=>SKILL[x[0]]||x[0]);
 return `مدارسة: تقرير ${S.name||'الطفل'} (${today()})\n${line('ar')}\n${line('ma')}\nنجوم: ${totalStars()}`+(w.length?`\nحروف للمراجعة: ${w.join('، ')}`:'')+(wm.length?`\nمهارات رياضيات للمراجعة: ${wm.join('، ')}`:'');
}
const standalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;

/* ---------- البداية ---------- */
$('#go').onclick=()=>{$('#start').remove();
 tone(1);if(!S.av)welcome();else{say(SAY.hello);subjects()}};
if('serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost')){navigator.serviceWorker.register('sw.js').catch(()=>{});let rl=false;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!rl&&!cur&&navigator.serviceWorker.controller){rl=true;location.reload()}})}
