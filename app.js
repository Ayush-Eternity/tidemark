const K='tidemark.v1',COL=['#3D8996','#6178A6','#AD7F1F','#C0653F'],ACC=['#EDC25E','#A9CBD2','#B9CFA8','#E8B49E'];
const VIVID={'#14A89B':0,'#1F8FDE':1,'#FFB400':2,'#FF6B4A':3};
const OLDC={'#6FB08F':0,'#7FB2CC':1,'#E3B66B':2,'#C99BB8':3};
const f=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const ago=n=>{const d=new Date();d.setDate(d.getDate()-n);return d};
const day=k=>new Date(k+'T12:00');
const $=s=>document.querySelector(s);
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const LOC={en:'en',hi:'hi-IN',es:'es'};
const fd=(d,o)=>d.toLocaleDateString(LOC[LANG],o);
// the six paintings reuse the translated lines of these earlier moments
const OLD=[5,4,7,6,3,2];
const cap=i=>(CAP[LANG]||{})[OLD[i]]||ART[i];
// singular wording for a count of exactly 1, and the tide labels (key:[English, Hindi, Spanish])
{const X={ph_ses1:['1 session','1 बार','1 sesión'],n_week1:['Once a week','हफ़्ते में 1 बार','1 vez por semana'],n_month1:['Once a month','महीने में 1 बार','1 vez al mes'],un1_pages:['page','पन्ना','página'],un1_glasses:['glass','गिलास','vaso'],un1_times:['time','बार','vez'],td_lo:['Low tide','भाटा','Marea baja'],td_mid:['The tide is rising','ज्वार चढ़ रहा है','La marea sube'],td_hi:['High tide','पूर्ण ज्वार','Marea alta']};for(const k in X){L.en[k]=X[k][0];L.hi[k]=X[k][1];L.es[k]=X[k][2]}}
// ---- fixed lists ----
const IC={walk:'M13 4a1.5 1.5 0 1 0 .1 0M11 21l2-6-3-3 1-5-4 2-1 4M11 7l3 4 3 1M13 15l3 6',book:'M12 6C10 4 7 4 4 5v14c3-1 6-1 8 1 2-2 5-2 8-1V5c-3-1-6-1-8 1v14',drop:'M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11Z',leaf:'M5 19C5 9 11 5 20 4c0 10-5 15-12 14M5 20l9-10',moon:'M20 14A8 8 0 1 1 10 4a7 7 0 0 0 10 10Z',sun:'M12 8a4 4 0 1 0 .1 0M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2',heart:'M12 20C3 14 3 8 6 6s5 0 6 2c1-2 3-4 6-2s3 8-6 14Z',pen:'M4 20l4-1L19 8l-3-3L5 16ZM14 7l3 3',weight:'M3 10v4M6 7v10M18 7v10M21 10v4M6 12h12',music:'M9 18V6l10-2v12M9 18a2.5 2.5 0 1 1-.1 0M19 16a2.5 2.5 0 1 1-.1 0',star:'M12 3l2.7 5.8 6.3.7-4.7 4.3 1.3 6.2-5.6-3.2L6.4 20l1.3-6.2L3 9.5l6.3-.7Z',wave:'M3 9c3-3 6 3 9 0s6-3 9 0M3 15c3-3 6 3 9 0s6-3 9 0'};
const icon=(k,s=18)=>`<svg class="ic" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${IC[k]||IC.wave}"/></svg>`;
const CATS=['health','fit','learn','well','pers'],ALLCATS=[...CATS,'prod'],TRK=['yn','cnt','qty','dur'],FQ=['daily','days','week','month'],INTS=['Apple Health','Health Connect','Strava','in_cal','in_widgets'];
const TPL={read:{trk:'cnt',unit:'pages',goal:10,min:2,more:20,icon:'book',cat:'learn',c:COL[1]},water:{trk:'qty',unit:'glasses',goal:6,min:2,more:8,icon:'drop',cat:'health',c:COL[1]},walk:{trk:'dur',unit:'min',goal:10,min:5,more:20,icon:'walk',cat:'fit',c:COL[0]},med:{trk:'dur',unit:'min',goal:5,min:2,more:10,icon:'leaf',cat:'well',c:COL[3]},jour:{trk:'yn',icon:'pen',cat:'pers',c:COL[2]},str:{trk:'dur',unit:'min',goal:5,min:1,more:10,icon:'sun',cat:'fit',c:COL[0]}};
const SAMPLE={1:{...TPL.walk},2:{...TPL.read},3:{...TPL.water},
11:{trk:'dur',unit:'min',goal:30,min:10,more:45,icon:'walk',cat:'fit',c:COL[0]},12:{trk:'dur',unit:'min',goal:20,min:5,more:30,icon:'book',cat:'learn',c:COL[1]},
13:{trk:'qty',unit:'litres',goal:2,min:1,more:3,icon:'drop',cat:'health',c:COL[1]},14:{trk:'dur',unit:'min',goal:10,min:2,more:15,icon:'pen',cat:'pers',c:COL[2]},15:{trk:'dur',unit:'min',goal:5,min:1,more:10,icon:'leaf',cat:'well',c:COL[3]}};
const OLDCUE={1:'After breakfast',2:'In bed',3:'After waking'};
// ---- state ----
const defP=()=>({remind:true,theme:'system',acc:0,fs:0,rm:false,hap:true,tone:'Gentle',lang:'en',qh:false,qa:'22:00',qb:'07:00',nc:{hab:true,ms:true,refl:false}});
const blank=()=>({id:null,name:'',trk:'yn',unit:'',goal:'',min:'',more:'',freq:'daily',days:[1,2,3,4,5],times:3,cat:'pers',icon:'wave',c:COL[0],cue:'',note:'',desc:'',mn:'',rem:false,time:'08:00'});
function seed(){const h=[11,12,13,14,15].map(id=>({...blank(),id,name:L.en['s'+id+'n'],note:L.en['s'+id+'t'],mn:L.en['s'+id+'m'],cue:L.en['s'+id+'c'],...SAMPLE[id],rem:true,created:f(ago(40)),pauses:[],sk:1}));
const log={};log[f(new Date())]={13:{s:'f',a:2},14:{s:'f',a:10}};for(let i=1;i<=34;i++){if(i%9===0)continue;const d={};h.forEach(x=>{if(x.id===13||(i*7+x.id*3)%5>1){const s=(i+x.id)%6===0?'m':'f';d[x.id]={s,a:s==='m'?x.min:x.goal}}else if((i+x.id)%7===0)d[x.id]={s:'k'}});log[f(ago(i))]=d}
return{v:4,welcomed:false,name:'',habits:h,log,notes:{},refl:{},ms:['first','w1','w3'],p:defP(),pause:null,pauses:[],busy:'',wb:false,last:f(new Date()),sample:true}}
// ---- upgrade and clean (also used for restored backups) ----
const num=v=>v===''||v==null||!isFinite(+v)||+v<0?'':+v;
const str=(v,n=140)=>typeof v==='string'?v.slice(0,n):'';
const isDate=k=>/^\d{4}-\d\d-\d\d$/.test(k);
const isTime=k=>/^\d\d:\d\d$/.test(k);
function cleanH(h,old){const x={...blank(),pauses:[]};x.id=Number(h.id);
['name','note','mn','cue','desc','unit'].forEach(k=>x[k]=str(h[k]));
x.c=COL.includes(h.c)?h.c:COL[VIVID[h.c]??OLDC[h.c]??0];x.time=isTime(h.time)?h.time:'';x.created=isDate(h.created)?h.created:(x.id>1e12?f(new Date(x.id)):'');
if(old){const w=h.freq==='Weekly'?day(x.created||'2026-01-05').getDay():null;x.freq=h.freq==='Weekdays'||h.freq==='Weekly'?'days':'daily';x.days=w===null?[1,2,3,4,5]:[w];x.rem=!!x.time;if(h.sk&&!h.ed)Object.assign(x,SAMPLE[x.id]||{},{cue:OLDCUE[x.id]||''})}
else{x.trk=TRK.includes(h.trk)?h.trk:'yn';['goal','min','more'].forEach(k=>x[k]=num(h[k]));x.freq=FQ.includes(h.freq)?h.freq:'daily';x.days=Array.isArray(h.days)?h.days.map(Number).filter(d=>d>=0&&d<7):[1,2,3,4,5];x.times=Math.max(1,Math.min(31,Number(h.times)||3));x.cat=ALLCATS.includes(h.cat)?h.cat:'pers';x.icon=IC[h.icon]?h.icon:'wave';x.rem=!!h.rem;x.pauses=(Array.isArray(h.pauses)?h.pauses:[]).filter(p=>Array.isArray(p)&&isDate(p[0])&&isDate(p[1]))}
['arch','gr','snz','pausedUntil'].forEach(k=>{if(isDate(h[k]))x[k]=h[k]});if(h.sk)x.sk=1;if(h.ed)x.ed=1;return x}
function upgrade(o){const old=o.v!==4,s={...seed(),...o,v:4,log:{},notes:{},refl:{}};
s.habits=(o.habits||[]).map(h=>cleanH(h,old));
const byId=Object.fromEntries(s.habits.map(h=>[h.id,h]));
for(const k in o.log||{}){if(!isDate(k))continue;let d=o.log[k];if(Array.isArray(d))d=Object.fromEntries(d.map(i=>[i,'f']));const out={};
for(const id in d){const h=byId[id];if(!h)continue;let e=d[id];if(typeof e==='string'){e={s:e};if(h.trk!=='yn'&&(e.s==='f'||e.s==='m'))e.a=e.s==='f'?h.goal:h.min}
if(!e||!['m','f','x','p','r','k'].includes(e.s))continue;out[id]={s:e.s};if(num(e.a)!=='')out[id].a=+e.a;if(Number(e.at))out[id].at=+e.at}s.log[k]=out}
for(const k in o.notes||{}){if(!isDate(k))continue;s.notes[k]={};for(const id in o.notes[k])if(byId[id])s.notes[k][id]=str(o.notes[k][id],120)}
for(const k in o.refl||{})if(isDate(k))s.refl[k]={h:(o.refl[k].h||[]).filter(x=>['sh','sv','rw','st'].includes(x))};
s.ms=(o.ms||[]).filter(x=>['first','w1','w3','grad'].includes(x));
const p=o.p||{},d=defP();s.p={...d};for(const k in d)if(typeof p[k]===typeof d[k])s.p[k]=p[k];
if(!['system','light','dark'].includes(s.p.theme))s.p.theme='system';if(old&&typeof p.dark==='boolean')s.p.theme=p.dark?'dark':'light';
if(!ACC[s.p.acc])s.p.acc=0;if(![0,1,2].includes(s.p.fs))s.p.fs=0;if(!['Gentle','Quiet','Cheerful'].includes(s.p.tone))s.p.tone='Gentle';if(!L[s.p.lang])s.p.lang='en';
s.p.nc={...d.nc,...s.p.nc};if(!isTime(s.p.qa))s.p.qa=d.qa;if(!isTime(s.p.qb))s.p.qb=d.qb;
s.pause=isDate(o.pause)?o.pause:null;s.pauses=(o.pauses||[]).filter(x=>Array.isArray(x)&&isDate(x[0])&&isDate(x[1]));s.busy=isDate(o.busy)?o.busy:'';s.wb=!!o.wb;s.welcomed=!!o.welcomed;s.name=str(o.name,40);s.sample=!!o.sample;s.last=isDate(o.last)?o.last:f(new Date());return s}
let S;try{const raw=JSON.parse(localStorage.getItem(K));if(raw)S=upgrade(raw)}catch(e){}S=S||seed();
{const d=S.last?Math.round((day(f(new Date()))-day(S.last))/864e5):0;if(S.welcomed&&d>=3)S.wb=true;S.last=f(new Date())}
LANG=S.p.lang||'en';
const save=()=>{try{localStorage.setItem(K,JSON.stringify(S))}catch(e){}};
save();
let ERR={},view=S.welcomed?'today':'welcome',N=blank(),armed='',OP=0,mi=0,sel=0,cur=0,adv=false,undoSnap=null,tt0,afterM='';
// ---- text helpers ----
const hx=(h,k)=>h.sk&&!h.ed?t('s'+h.id+k):({n:h.name,t:h.note,m:h.mn,c:h.cue})[k];
const hn=h=>hx(h,'n');
const unitL=(h,a)=>{const u=h.unit||(h.trk==='dur'?'min':'times'),p=a===1&&L.en['un1_'+u]?'un1_':'un_';return L.en[p+u]?t(p+u):u};
const amt=(h,a)=>a+' '+unitL(h,a);
const H=id=>S.habits.find(h=>h.id===id);
// ---- schedule ----
const live=()=>S.habits.filter(h=>!h.gr&&!h.arch);
const selD=()=>ago(sel);
const entry=(d,id)=>(S.log[f(d)]||{})[id];
const st=(d,id)=>entry(d,id)?.s||'';
const isDone=s=>s==='f'||s==='m'||s==='x'||s==='p';
const inR=(k,list)=>list.some(p=>k>=p[0]&&k<=p[1]);
const pausedOn=(h,d)=>{const k=f(d);return inR(k,h.pauses)||inR(k,S.pauses)};
const flex=h=>h.freq==='week'||h.freq==='month';
function periodStart(h,d){const x=new Date(d);if(h.freq==='week')x.setDate(x.getDate()-((x.getDay()+6)%7));else x.setDate(1);return x}
function periodCount(h,d,includeDay){let n=0;const x=periodStart(h,d),end=f(d);while(f(x)<=end){if((includeDay||f(x)<end)&&isDone(st(x,h.id)))n++;x.setDate(x.getDate()+1)}return n}
function isDue(h,d){if(h.created>f(d)||pausedOn(h,d))return false;if(h.freq==='days')return h.days.includes(d.getDay());if(flex(h))return !!entry(d,h.id)||periodCount(h,d,false)<h.times;return true}
const dueOn=d=>live().filter(h=>isDue(h,d));
// Planned opportunities over the last n days. Rest and skip are neutral; an unlogged today is not counted yet.
function planned(h,n=28){let c=0,p=0;const today=f(new Date());
if(flex(h)){const seen={};for(let i=n-1;i>=0;i--){const d=ago(i);if(h.created>f(d))continue;const k=f(periodStart(h,d));seen[k]=seen[k]||{done:0,current:k===f(periodStart(h,new Date()))};if(isDone(st(d,h.id)))seen[k].done++}
for(const k in seen){const x=seen[k],got=Math.min(x.done,h.times);c+=got;p+=x.current?got:h.times}return{c,p}}
for(let i=0;i<n;i++){const d=ago(i),s=st(d,h.id);if(!isDue(h,d)||s==='r'||s==='k'||(f(d)===today&&!s))continue;p++;if(isDone(s))c++}return{c,p}}
const totalDays=()=>Object.keys(S.log).filter(k=>Object.values(S.log[k]).some(e=>isDone(e.s))).length;
function totals(h){let n=0,a=0;for(const k in S.log){const e=S.log[k][h.id];if(e&&isDone(e.s)){n++;a+=e.a||0}}return{n,a:Math.round(a*100)/100}}
function gradCand(){const now=f(new Date());return live().find(h=>{if(flex(h)||(h.snz&&h.snz>now)||h.created>f(ago(28)))return false;const x=planned(h,29);return x.p>=14&&x.c/x.p>=.8})}
function weekStats(){const start=day(weekKey()),today=f(new Date()),days=[];let done=0,plan=0,max=0;
for(let i=0;i<7;i++){const d=new Date(start);d.setDate(d.getDate()+i);const fut=f(d)>today;let dn=0,pl=0;
if(!fut)live().concat(S.habits.filter(h=>h.gr||h.arch)).forEach(h=>{const s=st(d,h.id);if(isDone(s)){dn++;pl++}else if(s!=='r'&&s!=='k'&&!h.gr&&!h.arch&&isDue(h,d))pl++});
done+=dn;plan+=pl;max=Math.max(max,pl);days.push({d,done:dn,fut})}return{days,done,plan,max}}
function monthActive(){const d=new Date(),y=d.getFullYear(),m=d.getMonth();let n=0;for(let i=1;i<=d.getDate();i++){const k=f(new Date(y,m,i));if(Object.values(S.log[k]||{}).some(e=>isDone(e.s)))n++}return{n,d:d.getDate()}}
function weekKey(){const d=new Date();d.setDate(d.getDate()-((d.getDay()+6)%7));return f(d)}
const paused=()=>S.pause&&S.pause>=f(new Date());
const busy=()=>S.busy===f(new Date());
const hPaused=h=>h.pausedUntil&&h.pausedUntil>=f(new Date());
const wdName=(d,w='short')=>fd(new Date(2026,0,4+d),{weekday:w});
const nTimes=(fq,n)=>t(n===1?(fq==='week'?'n_week1':'n_month1'):(fq==='week'?'n_week':'n_month'),{n});
function freqText(h){if(h.freq==='week'||h.freq==='month')return nTimes(h.freq,h.times);if(h.freq==='daily'||h.days.length===7)return t('fq_daily');const s=[...h.days].sort().join('');if(s==='12345')return t('pre_wd');if(s==='06')return t('pre_we');return [...h.days].sort().map(d=>wdName(d)).join(', ')}
const timeText=h=>S.p.remind&&h.rem&&h.time?h.time:'';
// ---- toast, haptics ----
function toast(x,undo){const e=$('#toast');e.innerHTML=esc(x)+(undo?` <button class="undo" onclick="undoLast()">${t('undo')}</button>`:'');e.classList.add('show');clearTimeout(tt0);tt0=setTimeout(()=>e.classList.remove('show'),undo?5000:2200)}
const buzz=()=>{if(S.p.hap&&navigator.vibrate&&navigator.userActivation?.hasBeenActive!==false)navigator.vibrate(12)};
function go(v){ERR={};$('#toast').classList.remove('show');if(v==='new'){N=blank();adv=false}if(v==='today'&&view!=='today')sel=0;view=v;armed='';OP=0;render();$('#screen').scrollTop=0}
function openH(id){cur=id;view='detail';armed='';OP=0;render();$('#screen').scrollTop=0}
const sys=matchMedia('(prefers-color-scheme: dark)');
const isDark=()=>S.p.theme==='system'?sys.matches:S.p.theme==='dark';
function theme(){const r=document.documentElement;r.dataset.theme=isDark()?'dark':'light';r.lang=LANG;r.style.setProperty('--foam',ACC[S.p.acc]);r.style.setProperty('--fs',[1,1.12,1.25][S.p.fs]);r.toggleAttribute('data-rm',S.p.rm)}
sys.addEventListener('change',theme);
// ---- logging ----
function level(h,a){if(h.goal!==''&&a>h.goal)return'x';if(h.goal===''||a>=h.goal)return'f';if(h.min===''||a>=h.min)return'm';return'p'}
function amountFor(h,s){if(h.trk==='yn')return'';const g=h.goal===''?1:h.goal;if(s==='m')return h.min===''?Math.min(1,g):h.min;if(s==='x')return h.more===''?g*2:h.more;return g}
function write(id,e){const k=f(selD()),d=S.log[k]=S.log[k]||{};undoSnap={k,id,prev:d[id],wb:S.wb};if(e)d[id]={...e,at:Date.now()};else{delete d[id];if(S.notes[k])delete S.notes[k][id]}S.wb=false;save()}
function undoLast(){if(!undoSnap)return;const{k,id,prev}=undoSnap,d=S.log[k]=S.log[k]||{};if(prev)d[id]=prev;else delete d[id];S.wb=undoSnap.wb;undoSnap=null;save();render(true);toast(t('undone'))}
function after(msg){buzz();render(true);if(!milestone())toast(msg,true);else afterM=msg}
function entryFor(h,s){const e={s};if(s!=='r'&&s!=='k'){const a=amountFor(h,s);if(a!=='')e.a=a}return e}
function tap(id){const h=H(id);if(entry(selD(),id)){write(id,null);render(true);toast(t('cleared'),true);return}write(id,entryFor(h,busy()&&!sel?'m':'f'));after(t('tn_'+S.p.tone))}
function mark(id,s){const h=H(id);if(st(selD(),id)===s){write(id,null);render(true);toast(t('cleared'),true);return}write(id,entryFor(h,s));after(t(s==='r'||s==='k'?'st_'+s:'tn_'+S.p.tone))}
function amount(id,v){const h=H(id),a=num(v);if(a==='')return;if(!a){write(id,null);render(true);toast(t('cleared'),true);return}write(id,{s:level(h,a),a});after(t('tn_'+S.p.tone))}
function setNote(id,v){const k=f(selD()),n=S.notes[k]=S.notes[k]||{};if(v)n[id]=v;else delete n[id];save()}
function opt(id){OP=OP===id?0:id;render(true)}
function pick(i){sel=i;OP=0;render(true)}
function milestone(){const n=totalDays(),m=n>=30&&!S.ms.includes('w3')?'w3':n>=7&&!S.ms.includes('w1')?'w1':n>=1&&!S.ms.includes('first')?'first':'';if(!m)return false;S.ms.push(m);save();render(true);moment('ms',null,{art:{first:2,w1:0,w3:3}[m],kick:t('ms_k'),title:t('ms_'+m),line:t('ms_'+m+'_l')});return true}
// ---- habit actions ----
function grad(id){const h=H(id);h.gr=f(new Date());if(!S.ms.includes('grad'))S.ms.push('grad');save();view='today';OP=0;render(true);moment('grad',null,{art:2,kick:t('gr_k'),title:hn(h),line:t('gr_l')})}
function snooze(id){H(id).snz=f(ago(-14));save();render(true)}
function endPause(list){const y=f(ago(1)),today=f(new Date());return list.map(p=>p[1]>=today?[p[0],y]:p).filter(p=>p[1]>=p[0])}
function pause(n){const to=f(ago(1-n));S.pause=to;S.pauses=[...endPause(S.pauses),[f(new Date()),to]];save();go('today')}
function resume(){S.pause=null;S.pauses=endPause(S.pauses);save();render(true)}
function pauseH(id,n){const h=H(id),to=f(ago(1-n));h.pausedUntil=to;h.pauses=[...endPause(h.pauses),[f(new Date()),to]];save();render(true)}
function resumeH(id){const h=H(id);delete h.pausedUntil;h.pauses=endPause(h.pauses);save();render(true)}
function dupH(id){const h=H(id),n={...h,id:Date.now(),name:t('copy_of',{n:hn(h)}),note:hx(h,'t'),mn:hx(h,'m'),cue:hx(h,'c'),created:f(new Date()),days:[...h.days],pauses:[]};delete n.sk;delete n.ed;delete n.arch;delete n.gr;delete n.pausedUntil;S.habits.push(n);save();toast(t('dup_t'));openH(n.id)}
function archH(id){H(id).arch=f(new Date());save();go('today');toast(t('arch_t'))}
function restoreH(id){const h=H(id);delete h.arch;delete h.gr;h.snz=f(ago(-28));save();render(true)}
function forget(ids){S.habits=S.habits.filter(h=>!ids.includes(h.id));for(const k in S.log)ids.forEach(i=>delete S.log[k][i]);for(const k in S.notes)ids.forEach(i=>delete S.notes[k][i])}
function delH(id){if(armed!=='del'){armed='del';render(true);return}forget([id]);undoSnap=null;save();go('today');toast(t('deleted'))}
function clearSample(){forget(S.habits.filter(h=>h.sk).map(h=>h.id));S.sample=false;if(S.name==='Alex')S.name='';if(!S.habits.length){S.ms=[];S.refl={}}save();if(!S.habits.length){N=blank();adv=false;go('first')}else render(true)}
function setLang(c){S.p.lang=c;LANG=c;save();theme();render(true)}
function toggleBusy(){S.busy=busy()?'':f(new Date());save();render(true)}
function tryBack(){S.wb=true;save();go('today')}
function back(how){S.wb=false;if(how==='easy'){S.busy=f(new Date());toast(t('wb_easy_t'))}save();if(how==='more'){pause(3);return}render(true)}
function reflT(k){const w=weekKey(),r=S.refl[w]=S.refl[w]||{h:[]},i=r.h.indexOf(k);i<0?r.h.push(k):r.h.splice(i,1);save();render(true)}
function begin(first){if(!first&&!S.habits.length){const p=S.p;S={...seed(),p}}if(!first&&!S.name)S.name='Alex';S.welcomed=true;if(first){S.habits=[];S.log={};S.notes={};S.refl={};S.ms=[];S.sample=false}save();N=blank();adv=false;go(first?'first':'today')}
function editH(id){ERR={};const h=H(id);N={...blank(),...h,days:[...h.days],name:hn(h),note:hx(h,'t'),mn:hx(h,'m'),cue:hx(h,'c')};cur=id;view='edit';adv=false;armed='';OP=0;render();$('#screen').scrollTop=0}
function tpl(k){const keep=blank();if(k==='custom')N=keep;else N={...keep,...TPL[k],name:t('tp_'+k),mn:k==='jour'?t('tp_jour_m'):''};render(true)}
function setTrk(k){N.trk=k;N.unit=k==='dur'?'min':'';if(k==='yn')N.goal=N.min=N.more='';render(true)}
function togDay(d){const i=N.days.indexOf(d);i<0?N.days.push(d):N.days.splice(i,1);render(true)}
function saveH(){const name=N.name.trim();ERR={};
const yn=N.trk==='yn';let goal=yn?'':num(N.goal),min=yn?'':num(N.min),more=yn?'':num(N.more);
if(!name)ERR.name='e_name';if(N.freq==='days'&&!N.days.length)ERR.days='e_days';
if(!yn&&(goal===''||goal<=0||(min!==''&&(min<=0||min>goal))||(more!==''&&more<goal))){ERR.goal='e_goal';if(min!==''||more!=='')adv=true}
const bad=Object.keys(ERR);if(bad.length){render(true);const el=$({name:'#nm',days:'.days',goal:'#gl'}[bad[0]]);if(el){el.scrollIntoView({block:'center'});(el.matches('input')?el:el.querySelector('button'))?.focus({preventScroll:true})}toast(t('e_sum'));return}
if(!yn&&min==='')min=Math.min(goal,Math.max(1,Math.round(goal/4)))
const times=Math.max(1,Math.min(N.freq==='week'?7:31,Number(N.times)||1));
const data={name,note:N.note.trim(),desc:N.desc.trim(),mn:N.mn.trim(),cue:N.cue.trim(),unit:yn?'':String(N.unit).trim(),trk:N.trk,goal,min,more,freq:N.freq,days:[...N.days],times,cat:N.cat,icon:N.icon,c:N.c,rem:N.rem,time:N.time};
const isNew=!N.id;let id=N.id;if(isNew){id=Date.now();S.habits.push({id,created:f(new Date()),pauses:[],...data})}else Object.assign(H(id),data,{ed:1});
S.welcomed=true;save();toast(t(isNew?'added':'saved'));if(isNew)go('today');else openH(id)}
// ---- data ----
function download(name,type,text){try{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),1000);toast(t('exp_t'))}catch(e){toast(t('exp_f'))}}
function csvText(){const q=v=>{let s=String(v??'');if(/^[=+\-@]/.test(s))s="'"+s;return'"'+s.replace(/"/g,'""')+'"'},rows=[['date','habit','status','amount','unit','note','logged_at']];
const NAME={m:'a little',f:'usual',x:'a little more',p:'partly',r:'rest',k:'skipped'};
Object.keys(S.log).sort().forEach(k=>{for(const id in S.log[k]){const h=H(+id),e=S.log[k][id];if(h)rows.push([k,hn(h),NAME[e.s],e.a??'',h.trk==='yn'?'':unitL(h),(S.notes[k]||{})[id]||'',e.at?new Date(e.at).toISOString():''])}});
return rows.map(r=>r.map(q).join(',')).join('\n')}
const expCSV=()=>download('tidemark.csv','text/csv;charset=utf-8','\ufeff'+csvText());
const expJSON=()=>download('tidemark-backup.json','application/json',JSON.stringify(S,null,1));
function restoreText(text){try{const o=JSON.parse(text);if(!o||!Array.isArray(o.habits)||typeof o.log!=='object'||o.habits.some(h=>!h||!isFinite(+h.id)))throw 0;S=upgrade(o);S.welcomed=true;LANG=S.p.lang;undoSnap=null;save();theme();if(view==='welcome'||view==='first')view='today';render(true);toast(t('rs_ok'));return true}catch(e){toast(t('rs_bad'));return false}}
function restoreFile(input){const file=input.files[0];if(file)file.text().then(restoreText)}
function reset(){if(armed!=='reset'){armed='reset';render(true);return}try{localStorage.removeItem(K)}catch(e){}S=seed();S.habits=[];S.log={};S.ms=[];S.sample=false;LANG='en';undoSnap=null;save();theme();go('welcome')}
// ---- hope moments ----
function moment(kind,i,c){cancelAnimationFrame(vr);const e=$('#m');e.classList.remove('voy');let idx,a;
if(c){idx=c.art;a=[c.kick,c.title]}else{S.mi=i??((S.mi??-1)+1)%ART.length;idx=mi=S.mi;save();a=cap(idx)}
const br=kind==='break';
e.innerHTML=`<div class="kick"><span>${c?c.kick:t('mh_'+kind)}</span><span>${c?'':idx+1+' / '+ART.length}</span></div><div class="stage"><div class="frame">${art(idx)}</div></div>${c?'':`<div class="kick" style="justify-content:center">${a[0]}</div>`}<h2 style="margin-top:8px">${esc(a[1])}</h2>${c?`<p class="sub" style="text-align:center">${c.line}</p>`:''}${br?`<div style="height:100px;display:grid;place-items:center"><div class="orb"></div></div><p class="sub" style="text-align:center">${t('m_breathe')}</p>`:''}<button class="btn" id="mc" onclick="closeM()">${t(br?'m_ready':'m_cont')}</button>${c?'':`<button class="ghost" onclick="moment('${kind}',${(idx+1)%ART.length})">${t('m_more')}</button>`}`;
e.hidden=false;e.scrollTop=0;$('#screen').inert=$('#nav').inert=true;$('#mc').focus({preventScroll:true})}
function closeM(){cancelAnimationFrame(vr);$('#m').hidden=true;$('#screen').inert=$('#nav').inert=false;if(afterM){const m=afterM;afterM='';if(undoSnap)toast(m,true)}}
// ---- shared pieces ----
const chip=(on,label,fn,cls='')=>`<button class="chip ${cls} ${on?'on':''}" aria-pressed="${!!on}" onclick="${fn}">${label}</button>`;
const sw=(label,sub,on,fn)=>`<div class="card row" style="margin-top:16px"><div class="grow"><div class="nm">${label}</div><div class="nt">${sub}</div></div><button class="tg ${on?'on':''}" role="switch" aria-checked="${!!on}" aria-label="${esc(label)}" onclick="${fn}"></button></div>`;
const box=(title,body)=>`<div class="card rise" style="margin-top:16px">${title?`<h2>${title}</h2>`:''}${body}</div>`;
function panel(h){const d=selD(),e=entry(d,h.id),s=e?.s||'',n=(S.notes[f(d)]||{})[h.id]||'';
const sub=x=>h.trk!=='yn'?amt(h,amountFor(h,x)):(x==='m'&&hx(h,'m'))||'';
return`<div class="opts"><div class="nt" style="margin-top:8px">${t('lv_q')}</div><div class="lvls">${['m','f','x'].map(x=>`<button class="lv ${s===x?'on':''}" aria-pressed="${s===x}" onclick="mark(${h.id},'${x}')"><span class="nm">${t('st_'+x)}</span><span class="nt">${esc(sub(x))}</span></button>`).join('')}</div>
${h.trk!=='yn'?`<label for="am${h.id}">${esc(t('l_amt',{u:unitL(h)}))}</label><input type="number" id="am${h.id}" class="am" min="0" step="any" inputmode="decimal" value="${e?.a??''}" onchange="amount(${h.id},this.value)">`:''}
<div class="chips">${chip(s==='r',t('st_r'),`mark(${h.id},'r')`)}${chip(s==='k',t('k_btn'),`mark(${h.id},'k')`)}</div>
${s?`<input type="text" class="note" maxlength="120" placeholder="${esc(t('note_ph'))}" value="${esc(n)}" oninput="setNote(${h.id},this.value)">`:''}
<div class="chips"><button class="chip" onclick="openH(${h.id})">${t('details')}</button><button class="chip" onclick="editH(${h.id})">${t('editlbl')}</button></div></div>`}
function card(h,i,on){const d=selD(),e=entry(d,h.id),s=e?.s||'',done=isDone(s),bz=busy()&&!sel,lines=[];
if(hx(h,'c'))lines.push(esc(hx(h,'c')));
if(e&&e.a!=null)lines.push(`<b>${esc(amt(h,e.a))}</b> · ${t('st_'+s)}`);else if(s)lines.push(t('st_'+s));
else if(bz){if(h.trk!=='yn')lines.push(esc(t('min_l')+': '+amt(h,amountFor(h,'m'))));else if(hx(h,'m'))lines.push(esc(t('min_l')+': '+hx(h,'m')))}
else if(h.trk!=='yn')lines.push(esc(t('goal_l')+': '+amt(h,h.goal)));
if(flex(h))lines.push(t(h.freq==='week'?'pw':'pm',{c:periodCount(h,d,true),n:h.times}));
if(!bz){const x=[hx(h,'t')&&esc(hx(h,'t')),timeText(h)].filter(Boolean).join(' · ');if(x)lines.push(x)}
const inner=`<span class="chk"></span><span class="grow"><div class="nm"><span class="hi" style="--c:${h.c}">${icon(h.icon)}</span>${esc(hn(h))}</div>${lines.map(l=>`<div class="nt">${l}</div>`).join('')}</span>`;
return`<div class="item rise" style="animation-delay:${.1+i*.05}s"><div class="ir">${on?`<button class="card hab ${done?'done':''} st-${s||'n'}" style="--c:${h.c};width:100%;text-align:left" onclick="tap(${h.id})" aria-pressed="${done}">${inner}</button>`:`<div class="card hab off st-${s||'n'} ${done?'done':''}" style="--c:${h.c}">${inner}</div>`}<button class="edit" onclick="opt(${h.id})" aria-label="${esc(t('more',{name:hn(h)}))}">⋯</button></div>${OP===h.id?panel(h):''}</div>`}
function cellClass(d,list){let done=0,min=0,rest=0,skip=0,n=0;list.forEach(h=>{const s=st(d,h.id),due=isDue(h,d);if(isDone(s)){done++;if(s==='m'||s==='p')min++}if(s==='r')rest++;else if(s==='k')skip++;else if(due||isDone(s))n++});
if(done)return done>=n?(min===done?'cmin':'cf'):'cm2';return rest?'cr':skip?'ck':''}
function calendar(list){return`<div class="grid">${[...Array(35)].map((_,i)=>{const d=ago(34-i);return`<div class="cell ${cellClass(d,list)}" style="animation-delay:${i*.01}s">${d.getDate()}</div>`}).join('')}</div><div class="lg">${[['cf','lg_f'],['cm2','lg_p'],['cmin','lg_m'],['cr','lg_r'],['ck','lg_k']].map(([c,k])=>`<span><i class="${c}"></i>${t(k)}</span>`).join('')}</div>`}
// ---- views ----
const LOGO=`<svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="17" fill="var(--brand)"/><path d="M7 20c2.8-3 5.6 3 8.4 0s5.6-3 8.4 0 3.6 2 5.2 1" fill="none" stroke="var(--paper)" stroke-width="2.4" stroke-linecap="round"/><path d="M9 25.5c2.4-1.6 4.8 1.6 7.2 0s4.8-1.6 7.2 0" fill="none" stroke="var(--paper)" stroke-width="1.6" stroke-linecap="round" opacity=".7"/><circle cx="24" cy="11.5" r="3.2" fill="var(--sun)"/></svg>`;
const welcome=()=>`<div class="rise wel"><div class="logo" role="img" aria-label="${t('logo_l')}">${LOGO}<span>Tidemark</span></div><h1>${t('w_h')}</h1><p class="sub">${t('w_s')}</p><div class="welcome-art">${art(0)}</div></div>
<div class="wel-cta"><button class="btn" id="go" onclick="begin(false)">${t('w_go')}</button><label class="ghost file wel-have">${t('w_have')}<span class="nt">${t('w_have_s')}</span><input type="file" accept=".json,application/json" aria-label="${esc(t('w_have_s'))}" onchange="restoreFile(this)"></label></div>`;
function today(){const now=new Date(),d=selD(),hr=now.getHours(),g=t(hr<12?'gm':hr<18?'ga':'ge'),all=live(),active=sel?all:all.filter(h=>!hPaused(h)),list=active.filter(h=>isDue(h,d)),rest=active.filter(h=>!list.includes(h)),held=sel?[]:all.filter(hPaused);
const neutral=list.filter(h=>['r','k'].includes(st(d,h.id))).length,tot=list.length-neutral,n=list.filter(h=>isDone(st(d,h.id))).length;
const y=dueOn(ago(1)),m=!list.length?t('nd'):!tot?t('rest_all'):n===tot?t('all_done'):n?t('prog'):y.length&&!y.some(h=>isDone(st(ago(1),h.id)))?t('yp'):t('fresh'),gc=sel?null:gradCand();
const head=`<div class="tk rise">${t(tot&&n===tot?'td_hi':n?'td_mid':'td_lo')}</div><h1 class="rise">${g}${S.name?', '+esc(S.name):''}</h1><p class="sub">${fd(d,{weekday:'long',day:'numeric',month:'long'})}</p>`;
const hero=`<button class="hero rise" onclick="moment('break')" aria-label="${esc(t('brk'))}">${art(now.getDate()%ART.length)}<span>${t('brk')}</span></button>`;
if(paused())return head+`<div class="card rise" style="margin-top:24px"><h2>${t('pz')}</h2><p class="sub">${t('pz_s',{d:fd(day(S.pause),{weekday:'long',day:'numeric',month:'short'})})}</p><button class="btn" style="margin-top:16px" onclick="resume()">${t('back_now')}</button></div>`+hero;
if(!all.length)return head+`<div class="card rise" style="margin-top:24px"><h2>${t('nohab')}</h2><p class="sub">${t('nohab_s')}</p><button class="btn" style="margin-top:16px" onclick="go('new')">${t('n_h')}</button></div>`+hero;
const strip=`<div class="strip rise" role="group" aria-label="${esc(t('strip_l'))}">${[6,5,4,3,2,1,0].map(i=>{const x=ago(i);return`<button class="sd ${sel===i?'on':''}" aria-pressed="${sel===i}" aria-label="${esc(fd(x,{weekday:'long',day:'numeric',month:'long'}))}" onclick="pick(${i})"><span>${fd(x,{weekday:'narrow'})}</span><b>${x.getDate()}</b><i class="${cellClass(x,all)}"></i></button>`}).join('')}</div>`;
const path=(k,fn)=>`<button class="lv" onclick="${fn}"><span class="nm">${t(k)}</span><span class="nt">${t(k+'s')}</span></button>`;
const wb=S.wb&&!sel?`<div class="card rise wb" style="margin-top:24px"><button class="x" onclick="back()" aria-label="${esc(t('dismiss'))}">×</button><h2>${t('wb_t')}</h2><p class="sub">${t('wb_s')}</p><p class="nt" style="margin-top:8px">${t('wb_q')}</p><div class="paths">${path('wb_c','back()')}${path('wb_e',"back('easy')")}${path('wb_m',"back('more')")}</div></div>`:'';
const past=sel?`<div class="card rise" style="margin-top:16px"><h2>${t('past_h',{d:fd(d,{weekday:'long',day:'numeric',month:'short'})})}</h2><p class="sub">${t('past_s')}</p><button class="ghost" onclick="pick(0)">${t('back_today')}</button></div>`:'';
return head+strip+wb+past+
`<div class="card row rise tc"><div class="tide" role="img" aria-label="${esc(t(tot===1?'sum1':'sum',{n,tot}))}" style="--p:${tot?n/tot:0}"><span>${n}/${tot}</span></div><div class="grow"><p class="sumline">${t(tot===1?'sum1':'sum',{n,tot})}</p><h2>${m}</h2></div></div>
${sel?'':sw(t('busy'),t(busy()?'busy_on':'busy_s'),busy(),'toggleBusy()')}
${list.map((h,i)=>card(h,i,true)).join('')}${rest.length?`<label style="margin-top:24px">${t('notdue')}</label>`+rest.map((h,i)=>card(h,i,false)).join(''):''}${held.length?`<label style="margin-top:24px">${t('pz_list')}</label>`+held.map(h=>`<div class="card row held" style="margin-top:8px"><button class="grow plain" onclick="openH(${h.id})"><div class="nm">${esc(hn(h))}</div><div class="nt">${t('h_until',{d:fd(day(h.pausedUntil),{day:'numeric',month:'short'})})}</div></button><button class="chip" onclick="resumeH(${h.id})">${t('h_resume')}</button></div>`).join(''):''}
${sel?'':gc&&!S.wb?`<div class="card rise" style="margin-top:16px"><h2>${t('gr_q',{name:esc(hn(gc))})}</h2><p class="sub">${t('gr_s')}</p><div class="chips"><button class="chip on" onclick="grad(${gc.id})">${t('gr_y')}</button><button class="chip" onclick="snooze(${gc.id})">${t('gr_n')}</button></div></div>`:''}${sel?'':`<button class="addh" onclick="go('new')"><span aria-hidden="true">+</span> ${t('add_h')}</button>${S.sample&&S.habits.some(h=>h.sk)?`<button class="ghost" onclick="clearSample()">${t('clr_s')}</button>`:''}<button class="row-on" onclick="voyage()">${t('row')}</button>${hero}`}`}
function form(first){const yn=N.trk==='yn',editing=view==='edit';
const err=k=>ERR[k]?`<p class="err" id="err-${k}" role="alert">${t(ERR[k])}</p>`:'';
const inv=k=>ERR[k]?` aria-invalid="true" aria-describedby="err-${k}"`:'';
const clr=k=>`if(ERR.${k}){delete ERR.${k};this.removeAttribute('aria-invalid');document.getElementById('err-${k}')?.remove()}`;
const field=(id,label,key,ph='',max=60)=>`<label for="${id}">${label}</label><input type="text" id="${id}" maxlength="${max}" value="${esc(N[key])}" placeholder="${esc(ph)}"${inv(key==='name'?'name':'')} oninput="N.${key}=this.value;${key==='name'?clr('name'):''}">${key==='name'?err('name'):''}`;
const nf=(id,label,key)=>`<div><label for="${id}">${label}</label><input type="number" id="${id}" min="0" step="any" inputmode="decimal" value="${esc(N[key])}"${inv('goal')} oninput="N.${key}=this.value;${clr('goal')}"></div>`;
const tpls=editing?'':`<label>${t(first?'f_idea':'l_tpl')}</label><div class="chips">${[...Object.keys(TPL),'custom'].map(k=>chip(false,t('tp_'+k),`tpl('${k}')`,'tpl')).join('')}</div>`;
const cats=`<label>${t('l_cat')}</label><div class="chips">${(CATS.includes(N.cat)?CATS:[...CATS,N.cat]).map(k=>chip(N.cat===k,t('cat_'+k),`N.cat='${k}';render(true)`)).join('')}</div>`;
const freq=`<label>${t('l_freq')}</label><div class="chips">${chip(N.freq==='daily',t('fq_daily'),`N.freq='daily';render(true)`)}${chip(N.freq==='days',t('fq_days'),`N.freq='days';render(true)`)}${chip(flex(N),t('fq_custom'),`if(!flex(N))N.freq='week';render(true)`,'cust')}</div>
${N.freq==='days'?`<div class="days"${inv('days')}>${[1,2,3,4,5,6,0].map(d=>`<button class="dy ${N.days.includes(d)?'on':''}" aria-pressed="${N.days.includes(d)}" aria-label="${wdName(d,'long')}" onclick="togDay(${d})">${wdName(d,'narrow')}</button>`).join('')}</div>${err('days')}<div class="chips">${chip(false,t('pre_wd'),'N.days=[1,2,3,4,5];render(true)')}${chip(false,t('pre_we'),'N.days=[6,0];render(true)')}</div>`:''}
${flex(N)?`<div class="chips">${chip(N.freq==='week',t('fq_week'),`N.freq='week';N.times=Math.min(N.times,7);render(true)`)}${chip(N.freq==='month',t('fq_month'),`N.freq='month';render(true)`)}</div><div class="row step"><button class="chip" onclick="N.times=Math.max(1,N.times-1);render(true)" aria-label="${t('less')}">−</button><div class="nm grow">${nTimes(N.freq,N.times)}</div><button class="chip" onclick="N.times=Math.min(${N.freq==='week'?7:31},N.times+1);render(true)" aria-label="${t('more_n')}">+</button></div><p class="nt">${t('flex_s')}</p>`:''}`;
const goal=yn?'':`<div class="two">${nf('gl',t('l_goal'),'goal')}${N.trk==='dur'?'':`<div><label for="un">${t('l_unit')}</label><input type="text" id="un" maxlength="20" value="${esc(N.unit)}" placeholder="${esc(t('ph_unit'))}" oninput="N.unit=this.value"></div>`}</div>${err('goal')}`;
const rem=`${sw(t('rem_on'),t('l_rem'),N.rem,'N.rem=!N.rem;render(true)')}${N.rem?`<input type="time" id="tm" aria-label="${esc(t('l_rem'))}" value="${esc(N.time)}" oninput="N.time=this.value">`:''}`;
const basic=`${field('nm',t('l_name'),'name',t('ph_name'))}${cats}
<label>${t('l_trk')}</label><div class="chips">${TRK.map(k=>chip(N.trk===k,t('trk_'+k),`setTrk('${k}')`)).join('')}</div>${goal}${freq}
<label>${t('l_rem_p')}</label>${rem}`;
const more=`${yn?'':`<div class="two">${nf('mi',t('l_min'),'min')}${nf('mo',t('l_more'),'more')}</div>`}
${field('mn',t('l_mn'),'mn',t('ph_mn'))}${field('cu',t('l_cue'),'cue',t('ph_cue'))}
<label>${t('l_icon')}</label><div class="chips">${Object.keys(IC).map(k=>`<button class="ib ${N.icon===k?'on':''}" aria-pressed="${N.icon===k}" aria-label="${t('ic_'+k)}" onclick="N.icon='${k}';render(true)">${icon(k,22)}</button>`).join('')}</div>
<label>${t('l_col')}</label><div class="chips">${COL.map((c,i)=>`<button class="sw ${N.c===c?'on':''}" style="background:${c}" aria-label="${t('col_'+i)}" aria-pressed="${N.c===c}" onclick="N.c='${c}';render(true)"></button>`).join('')}</div>
<label for="nt">${t('l_note')}</label><textarea id="nt" rows="2" maxlength="140" placeholder="${esc(t('ph_note'))}" oninput="N.note=this.value">${esc(N.note)}</textarea>
<label for="ds">${t('l_desc')}</label><textarea id="ds" rows="2" maxlength="140" oninput="N.desc=this.value">${esc(N.desc)}</textarea>`;
return`<h1 class="rise">${t(first?'f_h':editing?'e_h':'n_h')}</h1><p class="sub">${t(first?'f_s':'n_s')}</p>${tpls}${basic}
<button class="ghost" id="adv" aria-expanded="${adv}" onclick="adv=!adv;render(true)">${t(adv?'adv_hide':'adv_show')}</button>${adv?more:''}
<div class="actions"><button class="btn" onclick="saveH()">${t(editing?'savec':'save')}</button><button class="ghost" onclick="${editing?`openH(${N.id})`:'go(\'today\')'}">${t('cancel')}</button></div>`}
function detail(){const h=H(cur);if(!h)return today();const x=totals(h),rows=Object.keys(S.log).filter(k=>S.log[k][h.id]).sort().reverse().slice(0,10),info=(k,v)=>v?`<div class="msr"><div class="grow"><div class="nt">${k}</div><div class="nm">${esc(v)}</div></div></div>`:'';
const targets=h.trk==='yn'?'':[h.min!==''&&t('min_l')+' '+h.min,t('goal_l')+' '+h.goal,h.more!==''&&t('more_l')+' '+h.more].filter(Boolean).join(' · ')+' '+unitL(h);
const state=h.arch?t('archived'):h.gr?t('graduated'):'';
return`<button class="ghost back" onclick="go('today')">‹ ${t('back')}</button><h1 class="rise"><span class="hi" style="--c:${h.c}">${icon(h.icon,30)}</span>${esc(hn(h))}</h1><p class="sub">${t('cat_'+h.cat)}${state?' · '+state:''}${hx(h,'t')?' · '+esc(hx(h,'t')):''}</p>${h.desc?`<p class="sub">${esc(h.desc)}</p>`:''}
${box('',info(t('d_sched'),freqText(h)+(timeText(h)?' · '+timeText(h):''))+info(t('goal_l'),targets)+info(t('st_m'),hx(h,'m'))+info(t('d_cue'),hx(h,'c'))+info(t('d_ses'),String(x.n))+(h.trk==='yn'?'':info(t('d_tot'),amt(h,x.a))))}
${box(t('mo'),calendar([h]))}
${box(t('d_hist'),rows.length?rows.map(k=>{const e=S.log[k][h.id],n=(S.notes[k]||{})[h.id];return`<div class="msr hist"><div class="grow"><div class="nm">${fd(day(k),{weekday:'short',day:'numeric',month:'short'})}</div><div class="nt">${t('st_'+e.s)}${e.a!=null?' · '+esc(amt(h,e.a)):''}${n?' · '+esc(n):''}</div></div></div>`}).join(''):`<p class="sub">${t('d_none')}</p>`)}
${h.arch||h.gr?`<button class="btn" style="margin-top:16px" onclick="restoreH(${h.id})">${t('restore')}</button>`:`<button class="btn" style="margin-top:16px" onclick="editH(${h.id})">${t('editlbl')}</button>
${hPaused(h)?`<p class="sub">${t('h_until',{d:fd(day(h.pausedUntil),{day:'numeric',month:'short'})})}</p><div class="chips">${chip(false,t('h_resume'),`resumeH(${h.id})`)}</div>`:`<label>${t('h_pause')}</label><div class="chips">${[[1,'pz1'],[3,'pz3'],[7,'pz7']].map(([n,k])=>chip(false,t(k),`pauseH(${h.id},${n})`,'hp')).join('')}</div>`}
<div class="chips">${chip(false,t('h_dup'),`dupH(${h.id})`)}${chip(false,t('h_arch'),`archH(${h.id})`)}</div>
<button class="ghost" onclick="grad(${h.id})">${t('gr_btn')}</button>`}
<button class="ghost" onclick="delH(${h.id})">${armed==='del'?t('del2'):t('del')}</button><p class="nt" style="text-align:center">${t('del_s')}</p>`}
function progress(){const R=(S.refl[weekKey()]||{h:[]}).h,gh=S.habits.filter(h=>h.gr),list=live(),any=Object.values(S.log).some(d=>Object.keys(d).length);
const gallery=`<h2 style="margin-top:24px">${t('gal')}</h2><div class="gal">${ART.map((a,i)=>`<button class="thumb" onclick="moment('see',${i})" aria-label="${cap(i)[0]}">${art(i,true)}</button>`).join('')}</div>`;
const head=`<h1 class="rise">${t('p_h')}</h1><p class="sub">${t('p_s')}</p>${S.sample?`<p class="sub">${t('p_samp')}</p><button class="ghost" style="text-align:left;padding:8px 0" onclick="clearSample()">${t('p_clr')}</button>`:''}`;
if(!any)return head+box(t('p_empty'),`<p class="sub">${t('p_empty_s')}</p>`)+gallery;
const each=list.map(h=>({h,...planned(h),tot:totals(h)})),C=each.reduce((a,x)=>a+x.c,0),P=each.reduce((a,x)=>a+x.p,0),practices=S.habits.reduce((a,h)=>a+totals(h).n,0);
const stat=(v,k)=>`<div class="stat"><b>${v}</b><span>${t(k)}</span></div>`;
const W=weekStats(),A=monthActive(),best=each.filter(x=>x.p).sort((a,b)=>b.c/b.p-a.c/a.p||b.c-a.c)[0];
const recent=Object.keys(S.log).filter(k=>k<=f(new Date())).sort().reverse().flatMap(k=>Object.entries(S.log[k]).map(([id,e])=>({k,h:H(+id),e}))).filter(x=>x.h).slice(0,5);
const week=box(t('wk_h'),`<div class="bars" role="img" aria-label="${esc(W.days.map(d=>t('bar_l',{d:fd(d.d,{weekday:'long'}),n:d.done})).join(', '))}">${W.days.map((d,i)=>`<div class="bar ${d.fut?'fut':''} ${d.d.toDateString()===new Date().toDateString()?'now':''}" style="height:${W.max?Math.max(d.done/W.max*100,d.fut?0:6):6}%;animation-delay:${i*.05}s"></div>`).join('')}</div><div class="row">${W.days.map(d=>`<span class="bl">${fd(d.d,{weekday:'narrow'})}</span>`).join('')}</div>
${best?`<div class="most"><span class="hi" style="--c:${best.h.c}">${icon(best.h.icon)}</span><div class="grow"><div class="nt">${t('most_h')}</div><div class="nm">${esc(hn(best.h))}</div><div class="nt">${t('most_v',{c:best.c,p:best.p})}</div></div></div>`:''}<p class="nt wk-note">${t('wk_note')}</p>`);
return head+`<div class="stats rise">${stat(W.done,'wk_done')}${stat(W.plan?Math.round(W.done/W.plan*100)+'%':'–','wk_rate')}${stat(A.n+'/'+A.d,'act_h')}</div>`+week+
(each.length?box(t('ph_h'),each.map(x=>`<button class="msr ph plain" onclick="openH(${x.h.id})"><span class="hi" style="--c:${x.h.c}">${icon(x.h.icon)}</span><div class="grow"><div class="nm">${esc(hn(x.h))}</div><div class="nt">${x.p?t('ph_line',{c:x.c,n:x.p}):t('ph_none')} · ${x.tot.n===1?t('ph_ses1'):t('ph_ses',{n:x.tot.n})}${x.h.trk==='yn'||!x.tot.a?'':' · '+esc(t('ph_tot',{a:x.tot.a,u:unitL(x.h,x.tot.a)}))}</div><div class="meter"><i style="width:${x.p?x.c/x.p*100:0}%"></i></div></div></button>`).join('')):'')+
box(t('mo'),calendar(S.habits.filter(h=>!h.arch&&!h.gr)))+
(recent.length?box(t('rec_h'),recent.map(x=>`<button class="msr plain rec" onclick="openH(${x.h.id})"><span class="dot ${isDone(x.e.s)?'':'o'}" style="${isDone(x.e.s)?'background:'+x.h.c:''}"></span><div class="grow"><div class="nm">${esc(hn(x.h))}</div><div class="nt">${fd(day(x.k),{weekday:'short',day:'numeric',month:'short'})} · ${t('st_'+x.e.s)}${x.e.a!=null?' · '+esc(amt(x.h,x.e.a)):''}</div></div></button>`).join('')):'')+
box(t('rf_h'),`<p class="sub">${t('rf_s')}</p><div class="chips">${['sh','sv','rw','st'].map(k=>chip(R.includes(k),t('rf_'+k),`reflT('${k}')`)).join('')}</div>`)+
box(t('ms_h'),['first','w1','w3','grad'].map(k=>`<div class="msr"><span class="dot ${S.ms.includes(k)?'':'o'}"></span><div><div class="nm">${t('ms_'+k)}</div><div class="nt">${t('ms_'+k+'_l')}</div></div></div>`).join(''))+
(gh.length?box(t('gh'),gh.map(h=>`<button class="msr plain" onclick="openH(${h.id})"><span class="dot" style="background:${h.c}"></span><div class="nm">${esc(hn(h))}</div></button>`).join('')):'')+gallery}
function settings(){const p=S.p,first=live()[0],arch=S.habits.filter(h=>h.arch),sec=k=>`<h2 class="sec">${t(k)}</h2>`,tg=(path)=>`S.p.${path}=!S.p.${path};save();theme();render(true)`,set=(k,v)=>`S.p.${k}=${v};save();theme();render(true)`;
const row=(k,fn)=>`<button class="card row link" onclick="${fn}"><span class="grow nm">${t(k)}</span><span aria-hidden="true">›</span></button>`;
return`<h1 class="rise">${t('s_h')}</h1><p class="sub">${t('s_s')}</p>
${sec('sec_acc')}<label for="pn">${t('pn_l')}</label><input type="text" id="pn" maxlength="40" autocomplete="given-name" value="${esc(S.name)}" placeholder="${esc(t('pn_ph'))}" onchange="S.name=this.value.trim();save()"><p class="nt" style="margin-top:8px">${t('acc_note')}</p>
<button class="ghost left danger" onclick="reset()">${armed==='reset'?t('s_reset2'):t('s_reset')}</button><p class="nt">${t('s_reset_s')}</p>
${sec('sec_pref')}<label>${t('s_lang')}</label><div class="chips">${[['en','English'],['hi','हिन्दी'],['es','Español']].map(([c,n])=>chip(LANG===c,n,`setLang('${c}')`)).join('')}</div>
<label>${t('s_theme')}</label><div class="chips">${['system','light','dark'].map(x=>chip(p.theme===x,t('th_'+x),set('theme',`'${x}'`),'th')).join('')}</div>
<label>${t('s_acc')}</label><div class="chips">${ACC.map((c,i)=>`<button class="sw acc ${p.acc===i?'on':''}" style="background:${c}" aria-label="${t('col_'+i)}" aria-pressed="${p.acc===i}" onclick="${set('acc',i)}"></button>`).join('')}</div>
<label>${t('s_fs')}</label><div class="chips">${[0,1,2].map(i=>chip(p.fs===i,t('fs_'+i),set('fs',i),'fsz')).join('')}</div>
${sw(t('s_rm'),t('s_rm_s'),p.rm,tg('rm'))}${sw(t('s_hap'),t('s_hap_s'),p.hap,tg('hap'))}
${sec('sec_notif')}<p class="nt">${t('notif_note')}</p>${sw(t('rem_all'),t('rem_all_s'),p.remind,tg('remind'))}
${live().map(h=>`<div class="card row rm" style="margin-top:8px"><div class="grow"><div class="nm">${esc(hn(h))}</div>${h.rem?`<input type="time" aria-label="${esc(hn(h))}" value="${h.time}" onchange="H(${h.id}).time=this.value;save()">`:''}</div><button class="tg ${h.rem?'on':''}" role="switch" aria-checked="${!!h.rem}" aria-label="${esc(t('rem_on')+': '+hn(h))}" onclick="const h=H(${h.id});h.rem=!h.rem;h.time=h.time||'08:00';save();render(true)"></button></div>`).join('')}
${sw(t('qh'),t('qh_s'),p.qh,tg('qh'))}${p.qh?`<div class="two">${[['qa','qh_a'],['qb','qh_b']].map(([k,l])=>`<div><label for="${k}">${t(l)}</label><input type="time" id="${k}" value="${p[k]}" onchange="S.p.${k}=this.value;save()"></div>`).join('')}</div>`:''}
${['hab','ms','refl'].map(k=>sw(t('nc_'+k),'',p.nc[k],tg('nc.'+k))).join('')}
<label>${t('s_tone')}</label><div class="chips">${['Gentle','Quiet','Cheerful'].map(x=>chip(p.tone===x,t(x),set('tone',`'${x}'`))).join('')}</div>
${first?`<div class="card" style="margin-top:16px"><div class="nt">${t('s_prev')}</div><div class="nm" style="margin-top:4px">${t('rp_'+p.tone,{name:esc(hn(first))})}</div></div>`:''}
${sec('sec_rout')}<label>${t('s_pz')}</label><p class="nt">${t('s_pz_s')}</p><div class="chips">${[[1,'pz1'],[3,'pz3'],[7,'pz7']].map(([n,k])=>chip(false,t(k),`pause(${n})`)).join('')}</div>
${arch.length?`<label>${t('archived')}</label>${arch.map(h=>`<div class="card row arch" style="margin-top:8px"><button class="grow plain" onclick="openH(${h.id})"><div class="nm">${esc(hn(h))}</div></button><button class="chip" onclick="restoreH(${h.id})">${t('restore')}</button></div>`).join('')}`:''}
<button class="ghost left" onclick="tryBack()">${t('wb_try')}</button>
${sec('sec_priv')}<p class="nt">${t('priv_s')}</p><div class="chips">${chip(false,t('exp_csv'),'expCSV()')}${chip(false,t('exp_json'),'expJSON()')}<label class="chip file">${t('imp_json')}<input type="file" id="imp" accept=".json,application/json" onchange="restoreFile(this)"></label></div>

${sec('sec_about')}${row('pg_help',"page('help')")}${row('pg_priv',"page('priv')")}${row('pg_terms',"page('terms')")}
<p class="nt" style="margin-top:16px">${t('int_line')}</p><p class="concept">${t('concept')}</p><p class="nt">${t('ver')}</p>`}
let PG='help';function page(k){PG=k;go('page')}
const pageV=()=>`<button class="ghost back" onclick="go('settings')">‹ ${t('back')}</button><h1 class="rise">${t('pg_'+PG)}</h1><div class="card rise pg">${t(PG+'_b').split('|').map(x=>`<p>${x}</p>`).join('')}</div><p class="concept">${t('concept')}</p>`;
function render(still){const q=$('#screen');if(!still){q.classList.remove('nv');void q.offsetWidth;q.classList.add('nv')}q.classList.toggle('still',!!still);
q.innerHTML={welcome,first:()=>form(true),today,new:()=>form(false),edit:()=>form(false),detail,progress,settings,page:pageV}[view]();const nv=$('#nav');nv.hidden=view==='welcome'||view==='first';
nv.innerHTML=[['today','nav_today'],['new','nav_add'],['progress','nav_prog'],['settings','nav_set']].map(([k,l])=>`<button class="${view===k||(k==='settings'&&view==='page')?'on':''}" ${view===k?'aria-current="page"':''} onclick="go('${k}')">${t(l)}</button>`).join('')}
theme();render();voyage();
