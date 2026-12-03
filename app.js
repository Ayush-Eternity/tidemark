const K='tidemark.v1',COL=['#6FB08F','#7FB2CC','#E3B66B','#C99BB8'];
const f=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const ago=n=>{const d=new Date();d.setDate(d.getDate()-n);return d};
const $=s=>document.querySelector(s);
const esc=x=>String(x).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const hx=(h,k)=>h.sk&&!h.ed?t('s'+h.id+k):({n:h.name,t:h.note,m:h.mn})[k];
const hn=h=>hx(h,'n');
const cap=i=>(CAP[LANG]||{})[i]||ART[i];
const LOC={en:'en',hi:'hi-IN',es:'es'};
// ---- state ----
function seed(){const h=[{id:1,name:'Morning walk',note:'Ten minutes of daylight',mn:'Just step outside',c:COL[0]},{id:2,name:'Read 10 pages',note:'Before bed',mn:'One page',c:COL[1]},{id:3,name:'Drink water',note:'A glass after waking',mn:'One sip',c:COL[2]}].map(x=>({...x,freq:'Daily',time:'08:00',created:f(ago(40)),sk:1}));
const log={};for(let i=2;i<=34;i++){if(i%9===0)continue;const d={};h.forEach(x=>{if(x.id===3||(i*7+x.id*3)%5>1)d[x.id]=(i+x.id)%6===0?'m':'f'});log[f(ago(i))]=d}
return{v:3,welcomed:false,habits:h,log,notes:{},refl:{},ms:['first','w1','w3'],p:{remind:true,streak:false,dark:null,tone:'Gentle',lang:'en'},pause:null,wb:false,last:f(new Date()),sample:true}}
let S;try{S=JSON.parse(localStorage.getItem(K))}catch(e){}S=S||seed();
if(S.v!==3){const lg={};for(const k in S.log){const a=S.log[k];if(Array.isArray(a)){lg[k]={};a.forEach(id=>lg[k][id]='f')}else lg[k]=a}S.log=lg;
S.habits.forEach(h=>{if(h.id>1e12&&!h.created)h.created=f(new Date(h.id))});S.notes=S.notes||{};S.refl=S.refl||{};S.ms=S.ms||[];S.pause=null;S.wb=false;S.last=f(new Date());S.p=Object.assign({remind:true,streak:false,dark:null,tone:'Gentle',lang:'en'},S.p);S.v=3}
S.habits.forEach(h=>{h.freq=h.freq||'Daily';h.time=h.time||'';h.created=h.created||'';h.mn=h.mn||''});
{const d=S.last?Math.round((new Date(f(new Date())+'T12:00')-new Date(S.last+'T12:00'))/864e5):0;if(S.welcomed&&d>=3)S.wb=true;S.last=f(new Date())}
LANG=S.p.lang||'en';
const save=()=>{try{localStorage.setItem(K,JSON.stringify(S))}catch(e){}};
const blank=()=>({id:null,name:'',c:COL[0],freq:'Daily',time:'08:00',note:'',mn:''});
let view=S.welcomed?'today':'welcome',N=blank(),armed='',OP=0,mi=0;
// ---- helpers ----
function toast(x){const e=$('#toast');e.textContent=x;e.classList.add('show');setTimeout(()=>e.classList.remove('show'),2200)}
function go(v){if(v==='new'&&(view!=='new'||N.id))N=blank();view=v;armed='';OP=0;render();$('#screen').scrollTop=0}
const sys=matchMedia('(prefers-color-scheme: dark)');
const isDark=()=>S.p.dark??sys.matches;
function theme(){document.documentElement.dataset.theme=isDark()?'dark':'light';document.documentElement.lang=LANG}
sys.addEventListener('change',theme);
const live=()=>S.habits.filter(h=>!h.gr);
function dueOn(d){const k=f(d),w=d.getDay();return live().filter(h=>{if(h.created>k)return false;if(h.freq==='Weekdays')return w>0&&w<6;if(h.freq==='Weekly')return w===new Date((h.created||'2026-01-05')+'T12:00').getDay();return true})}
const st=(d,id)=>(S.log[f(d)]||{})[id]||'';
const isDone=s=>s==='f'||s==='m';
const doneN=d=>dueOn(d).filter(h=>isDone(st(d,h.id))).length;
const ratio=d=>{const a=dueOn(d),r=a.filter(h=>st(d,h.id)==='r').length,n=a.length-r;return n?doneN(d)/n:0};
const restOnly=d=>!doneN(d)&&dueOn(d).some(h=>st(d,h.id)==='r');
const paused=()=>S.pause&&S.pause>=f(new Date());
function streak(){let n=0;for(let i=0;i<365;i++){const d=ago(i);if(!dueOn(d).length)continue;if(doneN(d))n++;else if(restOnly(d))continue;else if(i)break}return n}
const totalDays=()=>Object.keys(S.log).filter(k=>Object.values(S.log[k]).some(isDone)).length;
function gradCand(){const now=new Date();return live().find(h=>{if(h.snz&&h.snz>f(now))return false;if(h.created>f(ago(28)))return false;let due=0,ok=0;for(let i=1;i<=28;i++){const d=ago(i);if(dueOn(d).includes(h)){due++;if(isDone(st(d,h.id)))ok++}}return due>=14&&ok/due>=.8})}
function weekKey(){const d=new Date();d.setDate(d.getDate()-((d.getDay()+6)%7));return f(d)}
const sched=h=>[h.freq==='Weekly'?t('Weekly')+', '+new Date((h.created||'2026-01-05')+'T12:00').toLocaleDateString(LOC[LANG],{weekday:'long'}):t(h.freq),S.p.remind&&h.time].filter(Boolean).join(' · ');
// ---- actions ----
function setSt(id,s){const k=f(new Date()),d=S.log[k]=S.log[k]||{};if(!s||d[id]===s)delete d[id];else d[id]=s;S.wb=false;save()}
function tap(id){const was=st(new Date(),id);setSt(id,was?'':'f');if(!was&&!milestone())toast(t('tn_'+S.p.tone));render(true)}
function mark(id,s){setSt(id,s);if(isDone(s)&&!milestone()){}render(true)}
function setNote(id,v){const k=f(new Date()),n=S.notes[k]=S.notes[k]||{};if(v)n[id]=v;else delete n[id];save()}
function opt(id){OP=OP===id?0:id;render(true)}
function milestone(){const n=totalDays(),pick=n>=30&&!S.ms.includes('w3')?'w3':n>=7&&!S.ms.includes('w1')?'w1':n>=1&&!S.ms.includes('first')?'first':'';if(!pick)return false;S.ms.push(pick);save();render(true);moment('ms',null,{art:{first:0,w1:5,w3:10}[pick],kick:t('ms_k'),title:t('ms_'+pick),line:t('ms_'+pick+'_l')});return true}
function grad(id){const h=S.habits.find(x=>x.id===id);h.gr=f(new Date());if(!S.ms.includes('grad'))S.ms.push('grad');save();N=blank();view='today';OP=0;render(true);moment('grad',null,{art:7,kick:t('gr_k'),title:hn(h),line:t('gr_l')})}
function snooze(id){const d=ago(-14);S.habits.find(x=>x.id===id).snz=f(d);save();render(true)}
function pause(n){S.pause=f(ago(1-n));save();go('today')}
function resume(){S.pause=null;save();render(true)}
function setLang(c){S.p.lang=c;LANG=c;save();theme();render(true)}
function tryBack(){S.wb=true;save();go('today')}
function doneBack(){S.wb=false;save();toast(t('tn_'+S.p.tone));render(true)}
function reflT(k){const w=weekKey(),r=S.refl[w]=S.refl[w]||{h:[]},i=r.h.indexOf(k);i<0?r.h.push(k):r.h.splice(i,1);save();render(true)}
function clearSample(){const ids=S.habits.filter(h=>h.sk).map(h=>h.id);S.habits=S.habits.filter(h=>!h.sk);for(const k in S.log)ids.forEach(i=>delete S.log[k][i]);for(const k in S.notes)ids.forEach(i=>delete S.notes[k][i]);S.sample=false;save();render(true)}
function begin(first){S.welcomed=true;if(first){S.habits=[];S.log={};S.notes={};S.refl={};S.ms=[];S.sample=false}save();N=blank();go(first?'first':'today')}
function editH(id){const h0=S.habits.find(h=>h.id===id);N={...h0,name:hx(h0,'n'),note:hx(h0,'t'),mn:hx(h0,'m')};view='new';armed='';OP=0;render();$('#screen').scrollTop=0}
function saveH(){const name=N.name.trim();if(!name){toast(t('need_name'));return}
const data={name,note:N.note.trim(),mn:N.mn.trim(),c:N.c,freq:N.freq,time:N.time},isNew=!N.id;
if(isNew)S.habits.push({id:Date.now(),created:f(new Date()),...data});else Object.assign(S.habits.find(h=>h.id===N.id),data,{ed:1});
S.welcomed=true;save();N=blank();toast(t(isNew?'added':'saved'));go('today')}
function delH(){if(armed!=='del'){armed='del';render(true);return}S.habits=S.habits.filter(h=>h.id!==N.id);save();N=blank();toast(t('deleted'));go('today')}
function reset(){if(armed!=='reset'){armed='reset';render(true);return}try{localStorage.removeItem(K)}catch(e){}S=seed();LANG='en';theme();go('welcome')}
// ---- hope moments ----
function moment(kind,i,c){cancelAnimationFrame(vr);const e=$('#m');e.classList.remove('voy');let idx,a;
if(c){idx=c.art;a=[c.kick,c.title]}else{S.mi=i??((S.mi??-1)+1)%ART.length;idx=mi=S.mi;save();a=cap(idx)}
const br=kind==='break';
e.innerHTML=`<div class="kick"><span>${c?c.kick:t('mh_'+kind)}</span><span>${c?'':idx+1+' / '+ART.length}</span></div><div class="stage"><div class="frame">${art(idx)}</div></div>${c?'':`<div class="kick" style="justify-content:center">${a[0]}</div>`}<h2 style="margin-top:8px">${esc(a[c?1:1])}</h2>${c?`<p class="sub" style="text-align:center">${c.line}</p>`:''}${br?`<div style="height:100px;display:grid;place-items:center"><div class="orb"></div></div><p class="sub" style="text-align:center">${t('m_breathe')}</p>`:''}<button class="btn" id="mc" onclick="closeM()">${t(br?'m_ready':'m_cont')}</button>${c?'':`<button class="ghost" onclick="moment('${kind}',${(idx+1)%ART.length})">${t('m_more')}</button>`}`;
e.hidden=false;e.scrollTop=0;$('#screen').inert=$('#nav').inert=true;$('#mc').focus({preventScroll:true})}
function closeM(){cancelAnimationFrame(vr);$('#m').hidden=true;$('#screen').inert=$('#nav').inert=false}
// ---- views ----
const welcome=()=>`<div class="rise"><h1>${t('w_h')}</h1><p class="sub">${t('w_s')}</p><div class="welcome-art">${art(0)}</div></div>
<div style="position:absolute;left:22px;right:22px;bottom:26px"><button class="btn" onclick="begin(true)">${t('w_first')}</button><button class="ghost" onclick="begin(false)">${t('w_demo')}</button></div>`;
function panel(h){const s=st(new Date(),h.id),n=(S.notes[f(new Date())]||{})[h.id]||'';
return`<div class="opts"><div class="chips">${['f','m','r'].map(x=>`<button class="chip ${s===x?'on':''}" aria-pressed="${s===x}" onclick="mark(${h.id},'${x}')">${t('st_'+x)}</button>`).join('')}</div>${hx(h,'m')?`<div class="nt" style="margin-top:8px">${t('st_m')}: ${esc(hx(h,'m'))}</div>`:''}${s?`<input type="text" maxlength="120" placeholder="${esc(t('note_ph'))}" value="${esc(n)}" oninput="setNote(${h.id},this.value)">`:''}<div class="chips"><button class="chip" onclick="editH(${h.id})">${t('editlbl')}</button></div></div>`}
function card(h,i,on){const now=new Date(),s=st(now,h.id),d=isDone(s);
return`<div class="item rise" style="animation-delay:${.15+i*.07}s"><div class="ir">${on?`<button class="card hab ${d?'done':''} st-${s||'n'}" style="--c:${h.c};width:100%;text-align:left" onclick="tap(${h.id})" aria-pressed="${d}"><span class="chk"></span>`:`<div class="card hab" style="opacity:.65">`}<span class="grow"><div class="nm">${esc(hn(h))}</div>${hx(h,'t')?`<div class="nt">${esc(hx(h,'t'))}</div>`:''}<div class="nt">${sched(h)}</div></span>${on?'</button>':'</div>'}<button class="edit" onclick="opt(${h.id})" aria-label="${esc(t('more',{name:hn(h)}))}">⋯</button></div>${OP===h.id?panel(h):''}</div>`}
function today(){const now=new Date(),hr=now.getHours(),g=t(hr<12?'gm':hr<18?'ga':'ge'),list=dueOn(now),rest=live().filter(h=>!list.includes(h)),rs=list.filter(h=>st(now,h.id)==='r').length,tt=list.length-rs,n=doneN(now),C=276.5,off=C*(1-(tt?n/tt:0));
const m=!list.length?t('nd'):!tt?t('rest_all'):n===tt?t('all_done'):n?t('prog'):dueOn(ago(1)).length&&!doneN(ago(1))?t('yp'):t('fresh'),k=streak(),gc=gradCand();
const head=`<h1 class="rise">${g}</h1><p class="sub">${now.toLocaleDateString(LOC[LANG],{weekday:'long',day:'numeric',month:'long'})}</p>`;
const hero=`<button class="hero rise" onclick="moment('break')" aria-label="${esc(t('brk'))}">${art(now.getDate()%ART.length)}<span>${t('brk')}</span></button>`;
if(paused())return head+`<div class="card rise" style="margin-top:20px"><h2>${t('pz')}</h2><p class="sub">${t('pz_s',{d:new Date(S.pause+'T12:00').toLocaleDateString(LOC[LANG],{weekday:'long',day:'numeric',month:'short'})})}</p><button class="btn" style="margin-top:16px" onclick="resume()">${t('back_now')}</button></div>`+hero;
return head+(S.wb?`<div class="card rise" style="margin-top:20px"><h2>${t('wb_t')}</h2><p class="sub">${t('wb_s')}</p><button class="btn" style="margin-top:14px" onclick="doneBack()">${t('wb_b')}</button></div>`:'')+
`<div class="card row rise" style="margin-top:20px;animation-delay:.1s"><svg width="104" height="104" viewBox="0 0 104 104" style="flex:none"><circle cx="52" cy="52" r="44" fill="none" stroke="var(--line)" stroke-width="9"/><circle class="ring" cx="52" cy="52" r="44" fill="none" stroke="var(--foam)" stroke-width="9" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${off}" transform="rotate(-90 52 52)" opacity="${n?1:0}"/><text x="52" y="58" text-anchor="middle" font-size="20" font-weight="600" fill="var(--ink)">${n}/${tt}</text></svg><div class="grow"><h2>${m}</h2>${S.p.streak?`<p class="sub">${t('streak',{n:k,s:k===1?'':'s'})}</p>`:''}</div></div>
<button class="row-on" onclick="voyage()">${t('row')}</button>${hero}
${gc&&!S.wb?`<div class="card rise" style="margin-top:14px"><h2>${t('gr_q',{name:esc(hn(gc))})}</h2><div class="chips"><button class="chip on" onclick="grad(${gc.id})">${t('gr_y')}</button><button class="chip" onclick="snooze(${gc.id})">${t('gr_n')}</button></div></div>`:''}
${list.map((h,i)=>card(h,i,true)).join('')}${rest.length?`<label style="margin-top:26px">${t('notdue')}</label>`+rest.map((h,i)=>card(h,i,false)).join(''):''}${S.habits.length?'':`<p class="sub" style="margin-top:30px">${t('nohab')}</p>`}`}
function newh(first){const ideas=[1,2,3,4];
return`<h1 class="rise">${t(first?'f_h':N.id?'e_h':'n_h')}</h1><p class="sub">${t(first?'f_s':'n_s')}</p>
${first?`<label>${t('f_idea')}</label><div class="chips">${ideas.map(i=>`<button class="chip" onclick="N.name=t('i${i}');N.mn=t('i${i}m');render(true)">${t('i'+i)}</button>`).join('')}</div>`:''}
<label for="nm">${t('l_name')}</label><input type="text" id="nm" maxlength="60" value="${esc(N.name)}" placeholder="${esc(t('ph_name'))}" oninput="N.name=this.value">
<label for="mn">${t('l_mn')}</label><input type="text" id="mn" maxlength="60" value="${esc(N.mn)}" placeholder="${esc(t('ph_mn'))}" oninput="N.mn=this.value">
<label>${t('l_col')}</label><div class="chips">${COL.map((c,i)=>`<button class="sw ${N.c===c?'on':''}" style="background:${c}" aria-label="${['Green','Blue','Amber','Rose'][i]}" aria-pressed="${N.c===c}" onclick="N.c='${c}';render(true)"></button>`).join('')}</div>
<label>${t('l_freq')}</label><div class="chips">${['Daily','Weekdays','Weekly'].map(x=>`<button class="chip ${N.freq===x?'on':''}" aria-pressed="${N.freq===x}" onclick="N.freq='${x}';render(true)">${t(x)}</button>`).join('')}</div>
<label for="tm">${t('l_time')}</label><input type="time" id="tm" value="${esc(N.time)}" oninput="N.time=this.value">
<label for="nt">${t('l_note')}</label><textarea id="nt" rows="2" maxlength="140" placeholder="${esc(t('ph_note'))}" oninput="N.note=this.value">${esc(N.note)}</textarea>
<button class="btn" style="margin-top:24px" onclick="saveH()">${t(N.id?'savec':'save')}</button>
${N.id?`<button class="ghost" onclick="grad(${N.id})">${t('gr_btn')}</button><button class="ghost" onclick="delH()">${armed==='del'?t('del2'):t('del')}</button><button class="ghost" style="padding-top:4px" onclick="go('today')">${t('cancel')}</button>`:first?'':''}`}
function progress(){const days=[...Array(7)].map((_,i)=>ago(6-i)),R=(S.refl[weekKey()]||{h:[]}).h,gh=S.habits.filter(h=>h.gr);let act=0;for(let i=0;i<30;i++)if(ratio(ago(i))>0)act++;
const MS=['first','w1','w3','grad'];
return`<h1 class="rise">${t('p_h')}</h1><p class="sub">${t('p_s')}</p>${S.sample?`<p class="sub">${t('p_samp')}</p><button class="ghost" style="text-align:left;padding:8px 0" onclick="clearSample()">${t('p_clr')}</button>`:''}
<div class="card rise" style="margin-top:20px"><h2>${t('rf_h')}</h2><p class="sub">${t('rf_s')}</p><div class="chips">${['sh','sv','rw','st'].map(k=>`<button class="chip ${R.includes(k)?'on':''}" aria-pressed="${R.includes(k)}" onclick="reflT('${k}')">${t('rf_'+k)}</button>`).join('')}</div></div>
<div class="card rise" style="margin-top:14px"><h2>${t('wk')}</h2><div class="bars">${days.map((d,i)=>`<div class="bar ${restOnly(d)?'rs':''}" style="height:${Math.max(ratio(d),.05)*100}%;animation-delay:${i*.08}s"></div>`).join('')}</div><div style="display:flex">${days.map(d=>`<div class="bl">${d.toLocaleDateString(LOC[LANG],{weekday:'narrow'})}</div>`).join('')}</div></div>
<div class="card rise" style="margin-top:14px"><h2>${t('mo')}</h2><div class="grid">${[...Array(35)].map((_,i)=>{const d=ago(34-i),r=ratio(d);return`<div class="cell ${r>=.99?'cf':r>0?'cm2':restOnly(d)?'cr':''}" style="animation-delay:${i*.02}s">${d.getDate()}</div>`}).join('')}</div><div class="lg"><span><i style="background:var(--foam)"></i>${t('lg_f')}</span><span><i style="background:color-mix(in srgb,var(--foam) 40%,transparent)"></i>${t('lg_p')}</span><span><i style="box-shadow:inset 0 0 0 1.5px var(--foam)"></i>${t('lg_r')}</span></div></div>
<div class="card rise" style="margin-top:14px"><h2>${t('ms_h')}</h2>${MS.map(k=>`<div class="msr"><span class="dot ${S.ms.includes(k)?'':'o'}"></span><div><div class="nm">${t('ms_'+k)}</div><div class="nt">${t('ms_'+k+'_l')}</div></div></div>`).join('')}</div>
${gh.length?`<div class="card rise" style="margin-top:14px"><h2>${t('gh')}</h2>${gh.map(h=>`<div class="msr"><span class="dot" style="background:${h.c}"></span><div class="nm">${esc(hn(h))}</div></div>`).join('')}</div>`:''}
<div class="card rise" style="margin-top:14px"><div class="nm">${t('act',{n:act})}</div><div class="nt">${t('act_s')}</div></div>
<h2 style="margin-top:20px">${t('gal')}</h2><div class="gal">${ART.map((a,i)=>`<button class="thumb" onclick="moment('see',${i})" aria-label="${cap(i)[0]}">${art(i,true)}</button>`).join('')}</div>`}
function settings(){const p=S.p,T=(k,l,s,on,fn)=>`<div class="card row" style="margin-top:12px"><div class="grow"><div class="nm">${l}</div><div class="nt">${s}</div></div><button class="tg ${on?'on':''}" role="switch" aria-checked="${!!on}" aria-label="${l}" onclick="${fn}"></button></div>`,first=live()[0];
return`<h1 class="rise">${t('s_h')}</h1><p class="sub">${t('s_s')}</p>${T('remind',t('s_rem'),t('s_rem_s'),p.remind,"S.p.remind=!S.p.remind;save();render(true)")}${T('streak',t('s_str'),t('s_str_s'),p.streak,"S.p.streak=!S.p.streak;save();render(true)")}${T('dark',t('s_dark'),t(p.dark===null?'s_dark_a':'s_dark_b'),isDark(),"S.p.dark=!isDark();save();theme();render(true)")}
<label>${t('s_tone')}</label><div class="chips">${['Gentle','Quiet','Cheerful'].map(x=>`<button class="chip ${p.tone===x?'on':''}" onclick="S.p.tone='${x}';save();render(true)">${t(x)}</button>`).join('')}</div>
${first?`<div class="card" style="margin-top:12px"><div class="nt">${t('s_prev')}</div><div class="nm" style="margin-top:4px">${t('rp_'+p.tone,{name:esc(hn(first))})}</div></div>`:''}
<label>${t('s_lang')}</label><div class="chips">${[['en','English'],['hi','हिन्दी'],['es','Español']].map(([c,n])=>`<button class="chip ${LANG===c?'on':''}" aria-pressed="${LANG===c}" onclick="setLang('${c}')">${n}</button>`).join('')}</div>
<label>${t('s_pz')}</label><p class="nt">${t('s_pz_s')}</p><div class="chips">${[[1,'pz1'],[3,'pz3'],[7,'pz7']].map(([n,k])=>`<button class="chip" onclick="pause(${n})">${t(k)}</button>`).join('')}</div>
<button class="ghost" style="margin-top:20px;text-align:left" onclick="tryBack()">${t('wb_try')}</button>
<button class="ghost" style="text-align:left" onclick="reset()">${armed==='reset'?t('s_reset2'):t('s_reset')}</button>`}
function render(still){if(!still){const q=$('#screen');q.classList.remove('nv');void q.offsetWidth;q.classList.add('nv')}$('#screen').classList.toggle('still',!!still);
$('#screen').innerHTML={welcome,first:()=>newh(true),today,new:()=>newh(false),progress,settings}[view]();const nv=$('#nav');nv.hidden=view==='welcome'||view==='first';
nv.innerHTML=[['today','nav_today'],['new','nav_add'],['progress','nav_prog'],['settings','nav_set']].map(([k,l])=>`<button class="${view===k?'on':''}" onclick="go('${k}')">${t(l)}</button>`).join('')}
theme();render();voyage();
