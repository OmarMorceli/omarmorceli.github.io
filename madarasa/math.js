/* الرياضيات، الفصل الأول (الأسابيع 1-12 من المخطط السنوي 2025، وكتاب السنة الأولى ص14-58). التمارين من إعدادنا. */
window.N2W=['صِفْر','وَاحِد','اِثْنَان','ثَلَاثَة','أَرْبَعَة','خَمْسَة','سِتَّة','سَبْعَة','ثَمَانِيَة','تِسْعَة','عَشَرَة','أَحَدَ عَشَرَ','اِثْنَا عَشَرَ','ثَلَاثَةَ عَشَرَ','أَرْبَعَةَ عَشَرَ','خَمْسَةَ عَشَرَ','سِتَّةَ عَشَرَ','سَبْعَةَ عَشَرَ','ثَمَانِيَةَ عَشَرَ','تِسْعَةَ عَشَرَ','عِشْرُون'];
window.MSAY={
 countTap:'عُدَّ: اِضْغَطْ عَلَى كُلِّ وَاحِدٍ',countHow:'كَمْ عَدَدُهَا؟',
 findGroup:'أَيْنَ المَجْمُوعَةُ الَّتِي فِيهَا',
 more:'أَيْنَ الأَكْثَرُ؟',less:'أَيْنَ الأَقَلُّ؟',same:'بِقَدْر',eqHint:'إِذَا كَانَتَا بِقَدْرٍ وَاحِدٍ، اِضْغَطْ عَلَى: بِقَدْر',
 makeSet:'ضَعْ فِي السَّلَّةِ',check:'تَحَقَّقْ',notYet:'لَيْسَ بَعْدُ، عُدَّ مَرَّةً أُخْرَى',
 traceNum:'مَرِّرْ إِصْبَعَكَ عَلَى الرَّقْمِ',
 ten:'كَمْ يَنْقُصُ لِنَصِلَ إِلَى عَشَرَة؟',
 seq:'مَا العَدَدُ النَّاقِصُ؟',bigger:'أَيُّ عَدَدٍ أَكْبَرُ؟',smaller:'أَيُّ عَدَدٍ أَصْغَرُ؟',
 longer:'أَيُّ قَلَمٍ أَطْوَلُ؟',shorter:'أَيُّ قَلَمٍ أَقْصَرُ؟',
 look:'اُنْظُرْ جَيِّدًا',came:'ثُمَّ جَاءَ',went:'ثُمَّ ذَهَبَ',howNow:'كَمْ أَصْبَحَ العَدَدُ الآنَ؟',
 sign:'أَيُّ إِشَارَةٍ نَضَعُ؟ زَائِد أَمْ نَاقِص؟',plus:'زَائِد',minus:'نَاقِص',equals:'يُسَاوِي',
 decomp:'كَمْ نُضِيفُ لِنَحْصُلَ عَلَى العَدَدِ؟',
 teens:'كَمْ عُودًا هُنَا؟ فِي الحُزْمَةِ عَشَرَةُ أَعْوَاد',
 tableMost:'أَيُّ فَاكِهَةٍ عَدَدُهَا أَكْبَرُ فِي الجَدْوَلِ؟',
 test:'هَذَا اخْتِبَارٌ صَغِيرٌ. أَجِبْ وَحْدَكَ، بِدُونِ مُسَاعَدَةٍ'
};
window.POS={
 fawq:{w:'فَوْقَ',q:'أَيْنَ العُصْفُورُ فَوْقَ الطَّاوِلَةِ؟'},
 ala:{w:'عَلَى',q:'أَيْنَ القِطُّ عَلَى الطَّاوِلَةِ؟'},
 taht:{w:'تَحْتَ',q:'أَيْنَ القِطُّ تَحْتَ الطَّاوِلَةِ؟'},
 janb:{w:'بِجَانِبِ',q:'أَيْنَ القِطُّ بِجَانِبِ الطَّاوِلَةِ؟'},
 amam:{w:'أَمَامَ',q:'أَيْنَ القِطُّ أَمَامَ الطَّاوِلَةِ؟'},
 waraa:{w:'وَرَاءَ',q:'أَيْنَ القِطُّ وَرَاءَ الطَّاوِلَةِ؟'},
 bayn:{w:'بَيْنَ',q:'أَيْنَ القِطُّ بَيْنَ الشَّجَرَتَيْنِ؟'},
 yamin:{w:'يَمِين',q:'أَيْنَ القِطُّ عَلَى يَمِينِ الشَّجَرَةِ؟'},
 yasar:{w:'يَسَار',q:'أَيْنَ القِطُّ عَلَى يَسَارِ الشَّجَرَةِ؟'}
};
window.ORD=['الأَوَّل','الثَّانِي','الثَّالِث','الرَّابِع','الخَامِس'];
window.ORDQ=ORD.map(o=>`اِضْغَطْ عَلَى ${o} فِي الطَّابُورِ`);
window.DEST=[['المَدْرَسَة','🏫'],['البَيْت','🏠'],['الحَدِيقَة','🌳']];
window.DESTQ=DEST.map(d=>`أَيُّ طَرِيقٍ يُوصِلُ إِلَى ${d[0]}؟`);
window.FRUIT=[['تُفَّاح','🍎','كَمْ تُفَّاحَةً فِي الجَدْوَلِ؟'],['مَوْز','🍌','كَمْ مَوْزَةً فِي الجَدْوَلِ؟'],['إِجَّاص','🍐','كَمْ إِجَّاصَةً فِي الجَدْوَلِ؟'],['فَرَاوِلَة','🍓','كَمْ حَبَّةَ فَرَاوِلَةٍ فِي الجَدْوَلِ؟']];
const OBJ=['🍎','⚽','🐟','⭐','🚗','🎈','🐤','🍓','✏️','🌸','🐞','🧁'];

window.MA_UNITS=[
 {t:'الأَعْدَادُ مِنْ 1 إِلَى 9',lessons:[
  {id:'m1',wk:1,title:'الأَعْدَادُ مِنْ 1 إِلَى 5',icon:'🖐️',gift:'🎲',plan:[['count',{min:1,max:5,n:4}],['findGroup',{min:1,max:5,n:3}]]},
  {id:'m2',wk:1,title:'أَمَامَ، وَرَاءَ، بَيْنَ، بِجَانِبِ',icon:'🧸',gift:'🧸',plan:[['position',{set:['amam','waraa','janb','bayn'],n:4}]]},
  {id:'m3',wk:2,title:'أَكْثَرُ، أَقَلُّ، بِقَدْر',icon:'⚖️',gift:'🪀',plan:[['compare',{max:5,n:5}]]},
  {id:'m4',wk:2,title:'الأَعْدَادُ مِنْ 6 إِلَى 9',icon:'🔢',gift:'🎨',plan:[['count',{min:6,max:9,n:3}],['findGroup',{min:5,max:9,n:3}]]},
  {id:'m5',wk:3,title:'فَوْقَ، تَحْتَ، عَلَى',icon:'📦',gift:'🪁',plan:[['position',{set:['fawq','ala','taht'],n:4}]]},
  {id:'m6',wk:3,title:'الأَعْدَادُ مِنْ 1 إِلَى 9',icon:'🎯',gift:'🚂',plan:[['compare',{max:9,n:4}],['findGroup',{min:1,max:9,n:3}]]},
  {id:'m7',wk:4,title:'تَشْكِيلُ كَمِّيَّات',icon:'🧺',gift:'🧺',plan:[['makeSet',{max:9,n:4}]]},
  {id:'m8',wk:4,title:'العَدَدُ 0',icon:'🍽️',gift:'🍩',plan:[['findGroup',{min:0,max:4,n:3,zero:true}],['traceNum',{d:['0','1']}]]}]},
 {t:'العَدَدُ 10 وَالرُّتْبَة',lessons:[
  {id:'m9',wk:5,title:'العَدَدُ 10',icon:'🔟',gift:'🏀',plan:[['count',{min:10,max:10,n:1}],['tenFrame',{n:4}],['traceNum',{d:['4','5']}]]},
  {id:'m10',wk:5,title:'عَدُّ كَمِّيَّاتٍ صَغِيرَة',icon:'🧮',gift:'🧮',plan:[['count',{min:3,max:9,n:3,mixed:true}],['traceNum',{d:['2','3']}]]},
  {id:'m11',wk:6,title:'العَدَدُ لِتَعْيِينِ رُتْبَة',icon:'🥇',gift:'🥇',plan:[['ordinal',{n:5}],['traceNum',{d:['8','9']}]]},
  {id:'m12',wk:6,title:'يَمِينٌ وَيَسَارٌ',icon:'👐',gift:'🧤',plan:[['position',{set:['yamin','yasar'],n:4}],['traceNum',{d:['6','7']}]]},
  {id:'m13',wk:7,title:'مُتَتَالِيَةُ الأَعْدَادِ إِلَى 10',icon:'📏',gift:'🚀',plan:[['sequence',{max:10,n:4}],['compareNum',{max:10,n:4}],['traceNum',{d:['10']}]]},
  {id:'m14',wk:7,title:'مُقَارَنَةُ أَطْوَال',icon:'✏️',gift:'🖍️',plan:[['lengths',{n:5}]]},
  {id:'m15',wk:5,title:'اِسْتِخْرَاجُ مَعْلُومَات',icon:'📋',gift:'🍉',plan:[['table',{n:4}]]},
  {id:'mr1',wk:8,title:'أُجَنِّدُ مَعَارِفِي 1',icon:'⭐',gift:'🏅',plan:[['count',{min:1,max:10,n:2,mixed:true}],['compare',{max:10,n:2}],['sequence',{max:10,n:2}],['ordinal',{n:2}]]}]},
 {t:'الجَمْعُ وَالطَّرْحُ وَالأَعْدَادُ إِلَى 19',lessons:[
  {id:'m16',wk:9,title:'المَسَالِك',icon:'🛤️',gift:'🗺️',plan:[['paths',{n:3}]]},
  {id:'m17',wk:9,title:'وَضْعِيَّاتُ جَمْعٍ أَوْ طَرْح',icon:'🐦',gift:'🐦',plan:[['addSub',{op:'mix',max:9,n:4}]]},
  {id:'m18',wk:9,title:'الرَّمْزَانِ + وَ =',icon:'➕',gift:'🍭',plan:[['addSub',{op:'+',max:10,n:4,sym:true}]]},
  {id:'m19',wk:10,title:'الرَّمْزُ −',icon:'➖',gift:'🎡',plan:[['addSub',{op:'-',max:10,n:4,sym:true}],['pickSign',{n:3}]]},
  {id:'m20',wk:10,title:'الكِتَابَاتُ المُخْتَلِفَةُ لِعَدَد',icon:'🎲',gift:'🎪',plan:[['decomp',{n:4}]]},
  {id:'m21',wk:11,title:'الأَعْدَادُ إِلَى 19',icon:'🪵',gift:'🦒',plan:[['teens',{n:4}],['sequence',{max:19,min:10,n:2}]]}]},
 {t:'تَقْوِيمُ الفَصْلِ الأَوَّل',lessons:[
  {id:'mt1',wk:12,title:'تَقْوِيمُ الرِّيَاضِيَّات',icon:'🎓',gift:'👑',test:true,plan:[['count',{min:3,max:9,n:2}],['compareNum',{max:10,n:2}],['ordinal',{n:2}],['addSub',{op:'mix',max:10,n:2,sym:true}],['teens',{n:2}],['sequence',{max:10,n:2}]]}]}
];

/* ---------- أدوات ---------- */
const grp=(n,e,cls='')=>`<span class="grp ${cls}">${Array.from({length:n},()=>`<i>${e}</i>`).join('')}</span>`;
const sayN=n=>say(N2W[n]);
function mskill(a){S.merr=S.merr||{};S.merr[a]=(S.merr[a]||0)+1}
/* جولة اختيار عامة */
function qround(C,st,o){
 st.innerHTML=o.html;setPrompt(o.prompt,o.speak);
 return new Promise(res=>{
  let busy=false,tries=0;
  st.querySelectorAll('[data-v]').forEach(b=>b.onclick=async()=>{
   if(busy||!alive(C))return;const ok=b.dataset.v===String(o.ans);
   if(C.test){busy=true;b.classList.add('lit');tone(2);C.total++;if(ok)C.score++;else{cur.miss[cur.step]++;mskill(o.skill)}await wait(400);res();return}
   if(ok){busy=true;b.classList.add('ok');tone(1);popEl(b);if(o.okSay)await o.okSay();await say(pick(PRAISE));res()}
   else{tries++;cur.miss[cur.step]++;mskill(o.skill);tone(0);shake(b);if(o.hint)o.hint(tries)}
  });
  if(o.speak&&!o.noAuto)o.speak();
 });
}
async function loop(C,N,fn){for(let r=0;r<N;r++){if(!alive(C))return;await fn(r)}if(alive(C))nextStep()}
const opts3=(ans,lo,hi)=>{const s=new Set([ans]);let g=0;while(s.size<3&&g++<50){const v=ans+pick([-2,-1,1,2,3]);if(v>=lo&&v<=hi)s.add(v)}while(s.size<3)s.add(s.size+hi);return shuffle([...s])};
const rnd=(a,b)=>a+(Math.random()*(b-a+1)|0);

/* ---------- التمارين ---------- */
const MA={};
/* عدّ بالضغط ثم اختيار العدد */
MA.count=(Ls,C,p)=>{const st=frame('نَعُدُّ');
 loop(C,p.n,async r=>{
  const n=rnd(p.min,p.max);const items=Array.from({length:n},()=>p.mixed?pick(OBJ):null);const e=pick(OBJ);
  st.innerHTML=`<div class="field">${items.map((x,k)=>`<button class="obj" data-k="${k}">${x||e}</button>`).join('')}</div><div id="ch"></div>${dots(p.n,r)}`;
  setPrompt('عُدَّ الأَشْيَاءَ',()=>say(MSAY.countTap));
  if(!C.test)say(MSAY.countTap);
  let c=0;
  await new Promise(res=>{st.querySelectorAll('.obj').forEach(b=>b.onclick=()=>{if(b.dataset.n)return;c++;b.dataset.n=c;b.classList.add('on');sayN(c);if(c===n)setTimeout(res,700)});});
  if(!alive(C))return;
  const ch=$('#ch');const o=opts3(n,1,20);
  await qround(C,ch,{html:`<div class="grid g3">${o.map(v=>`<button class="tile num" data-v="${v}">${v}</button>`).join('')}</div>`,prompt:'كَمْ عَدَدُهَا؟',speak:()=>say(MSAY.countHow),ans:n,skill:'count',okSay:()=>sayN(n),
   hint:()=>say(MSAY.notYet)});
 });
};
/* أين المجموعة التي فيها n؟ */
MA.findGroup=(Ls,C,p)=>{const st=frame('أَيْنَ المَجْمُوعَة؟');
 loop(C,p.n,async r=>{
  let n=rnd(p.min,p.max);if(p.zero&&r===0)n=0;const e=pick(OBJ);
  const vals=new Set([n]);while(vals.size<3)vals.add(rnd(Math.max(0,p.zero?0:1),Math.max(p.max,3)));
  const o=shuffle([...vals]);
  await qround(C,st,{html:`<div class="bignum">${n}</div><div class="grid g3">${o.map(v=>`<button class="tile gcard" data-v="${v}">${v?grp(v,e):'<span class="empty">🍽️</span>'}</button>`).join('')}</div>${dots(p.n,r)}`,
   prompt:`أَيْنَ المَجْمُوعَةُ الَّتِي فِيهَا <b>${n}</b>؟`,speak:async()=>{await say(MSAY.findGroup);await sayN(n)},ans:n,skill:'findGroup'});
 });
};
/* أكثر، أقل، بقدر */
MA.compare=(Ls,C,p)=>{const st=frame('نُقَارِنُ');
 loop(C,p.n,async r=>{
  const eq=r===p.n-1||Math.random()<.2;let a=rnd(1,p.max),b=eq?a:rnd(1,p.max);while(!eq&&b===a)b=rnd(1,p.max);
  const more=Math.random()<.5;const ans=eq?'eq':((a>b)===more?'a':'b');const e1=pick(OBJ),e2=eq?e1:pick(OBJ);
  await qround(C,st,{html:`<div class="grid g2">${[['a',a,e1],['b',b,e2]].map(([k,v,e])=>`<button class="tile gcard tall" data-v="${k}">${grp(v,e)}</button>`).join('')}</div><button class="tile eqb" data-v="eq">${MSAY.same}</button>${dots(p.n,r)}`,
   prompt:more?'أَيْنَ الأَكْثَرُ؟':'أَيْنَ الأَقَلُّ؟',speak:async()=>{if(r===0&&!C.test){await say(MSAY.eqHint)}await say(more?MSAY.more:MSAY.less)},ans,skill:'compare'});
 });
};
/* ضع n في السلة */
MA.makeSet=(Ls,C,p)=>{const st=frame('ضَعْ فِي السَّلَّةِ');
 loop(C,p.n,async r=>{
  const n=rnd(2,p.max);const e=pick(OBJ);
  st.innerHTML=`<div class="bignum">${n}</div><div class="basket" id="bk"><span class="bl">🧺</span><div class="in"></div></div><div class="field" id="src">${Array.from({length:10},(_,k)=>`<button class="obj" data-k="${k}">${e}</button>`).join('')}</div><button class="cta" id="ck">${MSAY.check}</button>${dots(p.n,r)}`;
  const sp=async()=>{await say(MSAY.makeSet);await sayN(n)};setPrompt(`ضَعْ <b>${n}</b> فِي السَّلَّةِ`,sp);sp();
  const inn=st.querySelector('.in');
  const cnt=()=>inn.children.length;
  st.querySelectorAll('#src .obj').forEach(b=>b.onclick=()=>{b.classList.add('gone');const x=document.createElement('button');x.className='obj';x.textContent=e;x.onclick=()=>{x.remove();b.classList.remove('gone');sayN(cnt())};inn.appendChild(x);sayN(cnt())});
  await new Promise(res=>{$('#ck').onclick=async()=>{if(cnt()===n){tone(1);popEl($('#bk'));await sayN(n);await say(pick(PRAISE));res()}else{cur.miss[cur.step]++;mskill('makeSet');tone(0);shake($('#bk'));say(MSAY.notYet)}}});
 });
};
/* المواقع */
const scene=(pos)=>{
 if(pos==='bayn'||pos==='left2'||pos==='on2'){const cat={bayn:'left:50%;top:62%',left2:'left:12%;top:62%',on2:'left:28%;top:30%'}[pos];return `<span class="scn"><i class="tr" style="left:28%">📦</i><i class="tr" style="left:72%">📦</i><i class="ct" style="${cat}">🐈</i></span>`}
 if(pos==='yamin'||pos==='yasar')return `<span class="scn"><i class="tr big" style="left:50%">🌳</i><i class="ct" style="left:${pos==='yamin'?82:18}%;top:66%">🐈</i></span>`;
 const P={fawq:['🐦','left:50%;top:10%',3],ala:['🐈','left:50%;top:33%',3],taht:['🐈','left:50%;top:76%',3],janb:['🐈','left:12%;top:64%',3],amam:['🐈','left:50%;top:74%;font-size:42px',3],waraa:['🐈','left:50%;top:44%;font-size:26px',1]}[pos];
 return `<span class="scn"><span class="tbl"></span><i class="ct" style="${P[1]};z-index:${P[2]}">${P[0]}</i></span>`;
};
MA.position=(Ls,C,p)=>{const st=frame('أَيْنَ؟');
 const order=shuffle(Array.from({length:p.n},(_,k)=>p.set[k%p.set.length]));
 loop(C,p.n,async r=>{
  const t=order[r];let opts;
  if(t==='bayn')opts=['bayn','left2','on2'];else if(t==='yamin'||t==='yasar')opts=['yamin','yasar'];
  else{const pool=['fawq','ala','taht','janb','amam','waraa'].filter(x=>x!==t&&(t!=='fawq'||x!=='ala')&&(t!=='ala'||x!=='fawq'));opts=[t,...shuffle(pool).slice(0,2)]}
  opts=shuffle(opts);
  await qround(C,st,{html:`<div class="grid ${opts.length===2?'g2':'g3'}">${opts.map(o=>`<button class="tile pcard" data-v="${o}">${scene(o)}</button>`).join('')}</div>${dots(p.n,r)}`,
   prompt:POS[t].q,speak:()=>say(POS[t].q),ans:t,skill:'position'});
 });
};
/* تتبّع الأرقام */
MA.traceNum=(Ls,C,p)=>{const st=frame('أَكْتُبُ الأَرْقَامَ');let r=0;
 const play=async()=>{if(!alive(C))return;const d=p.d[r];
  st.innerHTML=`<div id="tr"></div>${dots(p.d.length,r)}`;
  const sp=async()=>{await say(MSAY.traceNum);await sayN(+d)};setPrompt(`أَكْتُبُ الرَّقْمَ <b>${d}</b>`,sp);sp();
  await tracer($('#tr'),{glyph:d,size:d.length>1?.55:.72,y:.56,need:.8},async()=>{tone(1);await sayN(+d);await say(pick(PRAISE));if(!alive(C))return;r++;r<p.d.length?play():nextStep()});
 };play();
};
/* إطار العشرة */
MA.tenFrame=(Ls,C,p)=>{const st=frame('نُكْمِلُ إِلَى عَشَرَة');
 loop(C,p.n,async r=>{const k=rnd(3,9);const ans=10-k;const o=opts3(ans,1,9);
  await qround(C,st,{html:`<div class="ten">${Array.from({length:10},(_,i)=>`<i class="${i<k?'f':''}"></i>`).join('')}</div><div class="grid g3">${o.map(v=>`<button class="tile num" data-v="${v}">${v}</button>`).join('')}</div>${dots(p.n,r)}`,
   prompt:'كَمْ يَنْقُصُ لِنَصِلَ إِلَى 10؟',speak:()=>say(MSAY.ten),ans,skill:'tenFrame',okSay:()=>sayN(ans)});
 });
};
/* الرتبة في الطابور */
MA.ordinal=(Ls,C,p)=>{const st=frame('الطَّابُور');
 const an=['🐻','🐰','🐱','🐶','🐼'];
 loop(C,p.n,async r=>{const t=C.test?rnd(0,4):(r%5);const row=shuffle(an);
  await qround(C,st,{html:`<div class="queue"><span class="door">🏫</span>${row.map((a,i)=>`<button class="tile qa" data-v="${i}"><span>${a}</span></button>`).join('')}</div><p class="mut ctr">الأَوَّلُ هُوَ الأَقْرَبُ مِنْ بَابِ المَدْرَسَةِ</p>${dots(p.n,r)}`,
   prompt:`اِضْغَطْ عَلَى ${ORD[t]}`,speak:()=>say(ORDQ[t]),ans:t,skill:'ordinal'});
 });
};
/* العدد الناقص في المتتالية */
MA.sequence=(Ls,C,p)=>{const st=frame('العَدَدُ النَّاقِص');
 loop(C,p.n,async r=>{const lo=p.min||1;const start=rnd(lo,Math.max(lo,p.max-4));const row=[0,1,2,3,4].map(k=>start+k);const mi=rnd(1,3);const ans=row[mi];const o=opts3(ans,0,20);
  await qround(C,st,{html:`<div class="strip" dir="ltr">${row.map((v,k)=>`<span class="${k===mi?'gap':''}">${k===mi?'?':v}</span>`).join('')}</div><div class="grid g3">${o.map(v=>`<button class="tile num" data-v="${v}">${v}</button>`).join('')}</div>${dots(p.n,r)}`,
   prompt:'مَا العَدَدُ النَّاقِصُ؟',speak:()=>say(MSAY.seq),ans,skill:'sequence',okSay:()=>sayN(ans)});
 });
};
/* أكبر / أصغر */
MA.compareNum=(Ls,C,p)=>{const st=frame('أَكْبَرُ أَمْ أَصْغَرُ؟');
 loop(C,p.n,async r=>{let a=rnd(0,p.max),b=rnd(0,p.max);while(b===a)b=rnd(0,p.max);const big=Math.random()<.5;const ans=big?Math.max(a,b):Math.min(a,b);
  await qround(C,st,{html:`<div class="grid g2">${[a,b].map(v=>`<button class="tile num huge" data-v="${v}">${v}</button>`).join('')}</div>${dots(p.n,r)}`,
   prompt:big?'أَيُّ عَدَدٍ أَكْبَرُ؟':'أَيُّ عَدَدٍ أَصْغَرُ؟',speak:()=>say(big?MSAY.bigger:MSAY.smaller),ans,skill:'compareNum',okSay:()=>sayN(ans)});
 });
};
/* الأطوال */
MA.lengths=(Ls,C,p)=>{const st=frame('أَطْوَلُ أَمْ أَقْصَرُ؟');
 const cols=['#ff6a4d','#1f5fae','#22a861','#b06cff','#ffb21a'];
 loop(C,p.n,async r=>{const ls=shuffle([35,55,75,95]).slice(0,3);const long=r%2===0;const ans=String(long?Math.max(...ls):Math.min(...ls));
  await qround(C,st,{html:`<div class="pens">${ls.map((l,i)=>`<button class="pen" data-v="${l}"><i style="width:${l}%;--c:${cols[(i+r)%5]}"></i></button>`).join('')}</div>${dots(p.n,r)}`,
   prompt:long?'أَيُّ قَلَمٍ أَطْوَلُ؟':'أَيُّ قَلَمٍ أَقْصَرُ؟',speak:()=>say(long?MSAY.longer:MSAY.shorter),ans,skill:'lengths'});
 });
};
/* المسالك */
MA.paths=(Ls,C,p)=>{const st=frame('المَسَالِك');
 const cols=['#ff6a4d','#1f5fae','#22a861'];
 loop(C,p.n,async r=>{const perm=shuffle([0,1,2]);const xs=[55,150,245];const t=rnd(0,2);const start=perm.indexOf(t);
  const svg=`<svg class="paths" viewBox="0 0 300 270">${[0,1,2].map(i=>{const sx=xs[i],ex=xs[perm[i]];return `<path d="M${sx},34 C${sx},${120+i*12} ${ex},${130-i*10} ${ex},212" stroke="${cols[i]}" stroke-width="9" fill="none" stroke-linecap="round"/>`}).join('')}
   ${DEST.map((d,j)=>`<text x="${xs[j]}" y="252" font-size="40" text-anchor="middle">${d[1]}</text>`).join('')}<text x="150" y="20" font-size="0">.</text></svg>`;
  await qround(C,st,{html:`<div class="pathwrap"><div class="starts">${[0,1,2].map(i=>`<button class="pst" data-v="${i}" style="background:${cols[i]}">🧒</button>`).join('')}</div>${svg}</div>${dots(p.n,r)}`,
   prompt:`أَيُّ طَرِيقٍ يُوصِلُ إِلَى ${DEST[t][0]} ${DEST[t][1]}؟`,speak:()=>say(DESTQ[t]),ans:start,skill:'paths'});
 });
};
/* وضعيات جمع وطرح */
MA.addSub=(Ls,C,p)=>{const st=frame(p.op==='-'?'نَطْرَحُ':'نَجْمَعُ');
 loop(C,p.n,async r=>{const op=p.op==='mix'?(r%2?'-':'+'):p.op;let a,b;
  if(op==='+'){a=rnd(1,p.max-2);b=rnd(1,Math.min(5,p.max-a))}else{a=rnd(3,p.max);b=rnd(1,a-1)}
  const ans=op==='+'?a+b:a-b;const e=pick(['🐦','🐟','🍎','🎈','🐞']);const o=opts3(ans,0,20);
  st.innerHTML=`<div class="story2"><div class="grp big" id="g1">${Array.from({length:a},()=>`<i>${e}</i>`).join('')}</div></div>`;
  setPrompt(MSAY.look,()=>{});
  if(!C.test){await say(MSAY.look);await sayN(a)}else await wait(600);
  if(!alive(C))return;
  const g=$('#g1');
  if(op==='+'){if(!C.test){await say(MSAY.came);await sayN(b)}for(let k=0;k<b;k++){const i=document.createElement('i');i.className='new';i.textContent=e;g.appendChild(i);await wait(250)}}
  else{if(!C.test){await say(MSAY.went);await sayN(b)}const is=[...g.children].slice(-b);for(const i of is){i.classList.add('out');await wait(250)}}
  if(!alive(C))return;
  const eqn=p.sym?`<div class="eqn" dir="ltr">${a} <b>${op==='+'?'+':'−'}</b> ${b} = <span class="gap">?</span></div>`:'';
  const pic=st.querySelector('.story2').outerHTML;
  await qround(C,st,{html:`${pic}${eqn}<div class="grid g3">${o.map(v=>`<button class="tile num" data-v="${v}">${v}</button>`).join('')}</div>${dots(p.n,r)}`,
   prompt:'كَمْ أَصْبَحَ العَدَدُ الآنَ؟',speak:()=>say(MSAY.howNow),ans,skill:'addSub',okSay:async()=>{if(p.sym){await sayN(a);await say(op==='+'?MSAY.plus:MSAY.minus);await sayN(b);await say(MSAY.equals)}await sayN(ans)}});
 });
};
/* أي إشارة؟ */
MA.pickSign=(Ls,C,p)=>{const st=frame('زَائِد أَمْ نَاقِص؟');
 loop(C,p.n,async r=>{const op=Math.random()<.5?'+':'-';let a=rnd(2,7),b=rnd(1,op==='+'?3:a-1);const res=op==='+'?a+b:a-b;const e=pick(['🐦','🍎','🎈']);
  const pic=op==='+'?`${grp(a,e)} <b class="arr">←</b> ${grp(b,e,'new')}`:`${grp(a-b,e)}${grp(b,e,'out')}`;
  await qround(C,st,{html:`<div class="story2">${pic}</div><div class="eqn" dir="ltr">${a} <span class="gap">?</span> ${b} = ${res}</div><div class="grid g2"><button class="tile num" data-v="+">+</button><button class="tile num" data-v="-">−</button></div>${dots(p.n,r)}`,
   prompt:'أَيُّ إِشَارَةٍ نَضَعُ؟',speak:()=>say(MSAY.sign),ans:op,skill:'pickSign',okSay:()=>say(op==='+'?MSAY.plus:MSAY.minus)});
 });
};
/* الكتابات المختلفة لعدد */
MA.decomp=(Ls,C,p)=>{const st=frame('الكِتَابَاتُ المُخْتَلِفَة');
 loop(C,p.n,async r=>{const n=rnd(4,10);const a=rnd(1,n-1);const ans=n-a;const o=opts3(ans,1,9);
  await qround(C,st,{html:`<div class="domino">${Array.from({length:n},(_,i)=>`<i class="${i<a?'f':'g'}"></i>`).join('')}</div><div class="eqn" dir="ltr">${n} = ${a} + <span class="gap">?</span></div><div class="grid g3">${o.map(v=>`<button class="tile num" data-v="${v}">${v}</button>`).join('')}</div>${dots(p.n,r)}`,
   prompt:'كَمْ نُضِيفُ؟',speak:()=>say(MSAY.decomp),ans,skill:'decomp',okSay:async()=>{await sayN(n);await say(MSAY.equals);await sayN(a);await say(MSAY.plus);await sayN(ans)}});
 });
};
/* الأعداد إلى 19: حزمة عشرة وأعواد */
MA.teens=(Ls,C,p)=>{const st=frame('الأَعْدَادُ إِلَى 19');
 loop(C,p.n,async r=>{const k=rnd(1,9);const ans=10+k;const o=opts3(ans,10,19);
  await qround(C,st,{html:`<div class="sticks"><span class="bundle">${'<i></i>'.repeat(10)}<b></b></span><span class="loose">${'<i></i>'.repeat(k)}</span></div><div class="grid g3">${o.map(v=>`<button class="tile num" data-v="${v}">${v}</button>`).join('')}</div>${dots(p.n,r)}`,
   prompt:'كَمْ عُودًا هُنَا؟',speak:()=>say(MSAY.teens),ans,skill:'teens',okSay:()=>sayN(ans)});
 });
};
/* استخراج معلومات من جدول */
MA.table=(Ls,C,p)=>{const st=frame('نَقْرَأُ الجَدْوَلَ');
 loop(C,p.n,async r=>{const fr=shuffle(FRUIT).slice(0,3);const cnt=shuffle([2,3,4,5,6,7,8]).slice(0,3);
  const most=r%2===1;const qi=rnd(0,2);const ans=most?fr[cnt.indexOf(Math.max(...cnt))][0]:cnt[qi];
  const tbl=`<table class="ftbl"><tbody>${fr.map((f,i)=>`<tr><td class="fe">${f[1]}</td><td>${f[0]}</td><td class="fn">${cnt[i]}</td></tr>`).join('')}</tbody></table>`;
  const ch=most?fr.map(f=>`<button class="tile pic" data-v="${f[0]}"><span class="em">${f[1]}</span></button>`).join(''):opts3(cnt[qi],1,10).map(v=>`<button class="tile num" data-v="${v}">${v}</button>`).join('');
  await qround(C,st,{html:`${tbl}<div class="grid g3">${ch}</div>${dots(p.n,r)}`,
   prompt:most?'أَيُّ فَاكِهَةٍ عَدَدُهَا أَكْبَرُ؟':`كَمْ ${fr[qi][1]}؟`,speak:()=>say(most?MSAY.tableMost:fr[qi][2]),ans,skill:'table'});
 });
};
