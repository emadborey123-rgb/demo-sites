// id, الاسم, القسم, النوع, العبوة, الوزن كجم, الشرايح [كمية, سعر], اللون, الاسم على العبوة, التغيير %
const P=[
['rice','رز عريض الحبة، كسر 5%','البقوليات والحبوب','s','شيكارة 25 كجم',25,[[10,760],[40,738],[120,715]],'#1b3aa6','رز',-1.3],
['rice2','رز رفيع الحبة','البقوليات والحبوب','s','شيكارة 25 كجم',25,[[10,690],[40,672],[120,650]],'#0f7f86','رز رفيع',0],
['sugar','سكر أبيض ناعم','السكر والدقيق','s','شيكارة 50 كجم',50,[[10,1480],[40,1445],[100,1410]],'#d3231c','سكر',2.1],
['flour','دقيق فاخر، استخراج 72%','السكر والدقيق','s','شيكارة 50 كجم',50,[[10,1120],[40,1090],[100,1060]],'#c27a00','دقيق',-0.8],
['lentil','عدس أصفر مجروش','البقوليات والحبوب','s','شيكارة 25 كجم',25,[[10,1325],[30,1290],[80,1255]],'#d8590b','عدس',1.4],
['fava','فول بلدي للتدميس','البقوليات والحبوب','s','شيكارة 25 كجم',25,[[10,1450],[30,1410],[80,1370]],'#74451f','فول',-2.2],
['beans','فاصوليا بيضا','البقوليات والحبوب','s','شيكارة 25 كجم',25,[[10,1625],[30,1585],[80,1540]],'#2f7a3a','فاصوليا',0.6],
['oil','زيت عباد شمس','الزيوت والسمن','c','كرتونة 12 × 800 مل',9.5,[[20,840],[60,818],[200,795]],'#c98a00','زيت',0],
['fry','زيت قلي للمطاعم','الزيوت والسمن','t','صفيحة 16 لتر',15.5,[[10,1290],[30,1255],[80,1220]],'#b3261e','زيت قلي',0],
['ghee','سمنة نباتي','الزيوت والسمن','c','كرتونة 6 × 1.5 كجم',9.8,[[20,735],[60,715],[150,694]],'#0f7f86','سمنة',0],
['pasta','مكرونة قلم','المكرونة والمعجنات','c','كرتونة 20 × 400 جم',8.5,[[25,232],[100,225],[300,217]],'#1b3aa6','مكرونة',0],
['verm','شعرية','المكرونة والمعجنات','c','كرتونة 20 × 400 جم',8.5,[[25,240],[100,232],[300,224]],'#8a2f7a','شعرية',0],
['paste','صلصة طماطم','المعلبات','c','كرتونة 24 × 300 جم',8.6,[[20,408],[80,396],[200,382]],'#d3231c','صلصة',0],
['tuna','تونة قطع','المعلبات','c','كرتونة 48 × 140 جم',9,[[10,1680],[40,1635],[120,1590]],'#165a8c','تونة',0],
['tea','شاي أسود ناعم','الشاي والملح','c','كرتونة 40 × 250 جم',10.8,[[5,2480],[20,2415],[60,2350]],'#7a2413','شاي',0],
['salt','ملح طعام ناعم','الشاي والملح','c','كرتونة 24 × 700 جم',17.5,[[20,132],[80,126],[200,119]],'#4a5a80','ملح',0],
['tea2','شاي أسود ورق','الشاي والملح','c','كرتونة 20 × 500 جم',10.8,[[5,2560],[20,2490],[60,2425]],'#8f3a12','شاي ورق',0],
['salt2','ملح خشن','الشاي والملح','c','كرتونة 24 × 700 جم',17.5,[[20,126],[80,120],[200,114]],'#2f6f8f','ملح خشن',0],
['milk','لبن كامل الدسم','الألبان ومنتجاتها','c','كرتونة 12 × 1 لتر',12.6,[[10,498],[40,486],[120,472]],'#1f6fc0','لبن',0],
['feta','جبنة بيضا','الألبان ومنتجاتها','c','كرتونة 12 × 500 جم',6.5,[[10,690],[40,672],[100,655]],'#2f7a3a','جبنة',0],
['butter','زبدة طبيعي','الألبان ومنتجاتها','c','كرتونة 20 × 200 جم',4.4,[[10,1350],[30,1315],[80,1280]],'#c98a00','زبدة',0],
['cumin','كمون حصى','التوابل والمكملات','s','شيكارة 25 كجم',25,[[4,5000],[10,4900],[20,4790]],'#7a5a1c','كمون',0],
['pepper','فلفل أسود حصى','التوابل والمكملات','s','شيكارة 25 كجم',25,[[4,8750],[10,8600],[20,8400]],'#33363f','فلفل',0],
['coriander','كزبرة ناشفة','التوابل والمكملات','s','شيكارة 25 كجم',25,[[4,2250],[10,2190],[20,2120]],'#6b7a1f','كزبرة',0]
].map(a=>({id:a[0],n:a[1],cat:a[2],k:a[3],pk:a[4],kg:a[5],t:a[6],c:a[7],s:a[8],ch:a[9]})),by=Object.fromEntries(P.map(p=>[p.id,p]));
// ترتيب الأقسام زي ما بتظهر، وصورها في cats.webp بنفس الترتيب
const CATS=['الشاي والملح','البقوليات والحبوب','السكر والدقيق','المكرونة والمعجنات','الزيوت والسمن','الألبان ومنتجاتها','المعلبات','التوابل والمكملات'],POP=['rice','sugar','oil','salt','tea2','tea','salt2','pasta','flour','tuna','milk','fava','ghee','feta','lentil','cumin','paste','rice2','verm','pepper','fry','beans','butter','coriander'],HOT=['rice','sugar','oil','salt','tuna','pasta'];
const Z=[['استلام من المخزن',0,'نفس اليوم'],['القاهرة الكبرى',1,'خلال يوم'],['الدلتا',1.4,'يوم لـ يومين'],['الإسكندرية والبحيرة',1.6,'يومين'],['مدن القناة',1.5,'يومين'],['شمال الصعيد',2.2,'يومين لـ 3 أيام'],['جنوب الصعيد',3,'3 لـ 4 أيام'],['البحر الأحمر ومطروح',2.8,'3 لـ 4 أيام']];
const V=[['ربع نقل',1500,450],['جامبو',5000,1200],['نقل 10 طن',10000,2300],['تريلا',25000,4400]];

const T0=Object.fromEntries(P.map(p=>[p.id,p.t.map(x=>[...x])])),C0=Object.fromEntries(P.map(p=>[p.id,p.ch]));
const SHELF={rice:12,rice2:12,sugar:24,flour:6,lentil:12,fava:12,beans:12,oil:18,fry:12,ghee:18,pasta:24,verm:24,paste:18,tuna:36,tea:24,salt:36,tea2:24,salt2:36,milk:6,feta:9,butter:12,cumin:24,pepper:24,coriander:24},PALLET={s25:40,s50:20,c:80,t:36};
const DBK='naqla-db-2',BRK='naqla-brand-1',store={get(k,d){try{return JSON.parse(localStorage.getItem(k))||d}catch{return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
let DB={price:{},out:{},st:{},orders:[]};
function loadDB(){DB={price:{},out:{},st:{},orders:[],...store.get(DBK,{})};for(const p of P){const b=+DB.price[p.id],o=T0[p.id],k=b>0?b/o[0][1]:1;p.t=o.map(([m,v],i)=>[m,i?Math.round(v*k):b>0?b:v]);p.ch=k==1?C0[p.id]:Math.round((k-1)*1000)/10;p.out=!!DB.out[p.id]}}
const saveDB=()=>{store.set(DBK,DB);loadDB()};loadDB();
// اسم الشركة وألوانها: من الرابط ?n=الاسم&c=رقم اللون، أو من زرار «خلّيه باسم شركتي»
const PAL=[['أصفر وأزرق','#fbbd1c','#0d3f8f','#d3101f','#01245a'],['أخضر','#a5d86e','#14532d','#c8420c','#10331f'],['سماوي','#8fd0f5','#0b3b82','#d92d23','#0b2550'],['برتقالي','#ff9f55','#5b1e6b','#c0194a','#3a1145']];
const MARK='نقلة';let BR={n:'',c:0,...store.get(BRK,{})};
{const q=new URLSearchParams(location.search),n=q.get('n'),c=q.get('c');if(n!==null||c!==null){if(n!==null)BR.n=n.trim().slice(0,28);if(c!==null)BR.c=PAL[+c]?+c:0;store.set(BRK,BR)}BR.c=PAL[BR.c]?BR.c:0;BR.n=String(BR.n||'')}
const brand=()=>BR.n||MARK;
// الاسم على العربية والمخزن: سطر أو سطرين، وبيتقاس عشان يملى المساحة
function signs(){document.querySelectorAll('.tksg').forEach(e=>{const n=brand(),w=n.split(' '),W=+e.dataset.w,H=+e.dataset.h;let L=[n];
 if(n.length>7&&w.length>1){let b=1,m=1e9;for(let i=1;i<w.length;i++){const k=Math.max(w.slice(0,i).join(' ').length,w.slice(i).join(' ').length);if(k<m){m=k;b=i}}L=[w.slice(0,b).join(' '),w.slice(b).join(' ')]}
 e.setAttribute('text-anchor','middle');e.setAttribute('direction','rtl');e.setAttribute('font-family','Lalezar,Tahoma');e.setAttribute('font-size',100);e.innerHTML='';
 const T=L.map(x=>{const t=document.createElementNS('http://www.w3.org/2000/svg','tspan');t.textContent=x;t.setAttribute('x',0);e.append(t);return t});
 const mw=Math.max(...T.map(t=>t.getComputedTextLength()))||100,z=Math.min(100*W/mw,H/(L.length>1?1.75:.95));e.setAttribute('font-size',z);T.forEach((t,i)=>t.setAttribute('y',z*(L.length>1?(i?.78:-.12):.3)))})}
document.fonts?.ready.then(()=>signs());document.fonts?.load('40px Lalezar','نقلة').then(()=>signs()).catch(()=>{});
function paintBrand(){const[,y,b,r,k]=PAL[BR.c],st=document.documentElement.style;st.setProperty('--yel',y);st.setProperty('--blu',b);st.setProperty('--red',r);st.setProperty('--nk',k);st.setProperty('--nv',BR.c?k:'#01245a');st.setProperty('--sgn',BR.c?b:'#12386f');document.documentElement.classList.toggle('c0',!BR.c);
 st.setProperty('--trim',`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='44' height='22'><path d='M0 0L11 11 0 22zM44 0L33 11 44 22z' fill='${r}'/><path d='M22 2l9 9-9 9-9-9z' fill='${y}'/><path d='M22 7l4 4-4 4-4-4z' fill='#fff'/></svg>`)}")`);
 document.documentElement.classList.toggle('own',!!BR.n);document.documentElement.classList.toggle('long',brand().length>9);document.querySelectorAll('[data-brand]').forEach(e=>e.textContent=brand());signs()}
const brandLink=(page='')=>{const u=new URL(page||'./',location.href);u.search='';u.hash='';if(BR.n)u.searchParams.set('n',BR.n);if(BR.c)u.searchParams.set('c',BR.c);return u.href};
// صور الأصناف: Pexels، رخصة مجانية للاستخدام التجاري
const PH={rice:4187615,rice2:17502263,sugar:11477544,flour:5441094,lentil:14177776,fava:32069318,beans:6585312,oil:5737579,fry:5056853,ghee:20689446,pasta:6287454,verm:36346859,paste:5379435,tuna:12001951,tea:'p-tea.webp',tea2:'p-tea2.webp',salt:'p-salt.webp',salt2:'p-salt2.webp',milk:5618033,feta:19460144,butter:12162627,cumin:10487762,pepper:8614469,coriander:10487771};
// رقم = صورة من Pexels، ونص = صورة مرفوعة مع الموقع
const PHX={8614469:'&crop=focalpoint&fp-x=.86&fp-y=.5&fp-z=2.1',5618033:'&crop=focalpoint&fp-x=.2&fp-y=.55&fp-z=1.8'};
const phUrl=(n,w,h)=>typeof n=='string'?n:`https://images.pexels.com/photos/${n}/pexels-photo-${n}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=${w}&h=${h}${PHX[n]||''}`;
const phImg=(n,w,h,cls='',lazy=1)=>`<img class="${cls}" src="${phUrl(n,w*2,h*2)}" width="${w}" height="${h}" alt="" ${lazy?'loading="lazy"':'decoding="sync"'} onerror="this.remove()">`;
// أكواد الخصم: pct نسبة من البضاعة، max أقصى خصم بالجنيه، ship نقل مجاني، min أقل قيمة بضاعة
const COUPONS={GOMLA5:{t:'خصم 5% على البضاعة',pct:5,min:20000},TAJER10:{t:'خصم 10% لحد 10,000 ج',pct:10,max:10000,min:100000},NAQL:{t:'النقل علينا',ship:1,min:50000}};
