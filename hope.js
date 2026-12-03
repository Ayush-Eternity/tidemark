// Twelve hope moments, painted on canvas in soft watercolour and gouache layers
const ART=[
['First light','Today does not need yesterday’s permission.','coast','dawn'],['Open meadow','You can change direction with one small turn.','meadow','day'],
['Night harbour','Hard nights are real. So is the morning after them.','coast','night'],['Golden hour','Growth is quiet until suddenly it is everywhere.','lake','gold'],
['Still water','Speak to yourself the way you would to a friend.','lake','day'],['Far island','Small and light still floats.','island','dawn'],
['Cloud path','Let one heavy thought go. See how high you rise.','meadow','dawn'],['Spring slope','You are allowed to begin again, as often as you need.','meadow','gold'],
['Moon tide','Even in the dark, you are still moving forward.','island','night'],['Windward','Hope likes a little wind.','coast','day'],
['Blue hour','Joy can be small: a breath, a window, a bit of blue.','lake','night'],['Open water','A better chapter can start on an ordinary day.','island','gold']];
const SKY={dawn:['#9FB9C9','#EBC9C2','#F8E3C8'],day:['#6FA6C8','#B9D6D8','#F3EAD3'],gold:['#8FB0AE','#EFD49A','#F8E7BE'],night:['#101F3D','#26436B','#6D7F9C']};
const CACHE={};
function paintScene(i,w){const key=i+':'+w;if(CACHE[key])return CACHE[key];
const[,,kind,time]=ART[i],H=Math.round(w*1.3),c=document.createElement('canvas');c.width=w;c.height=H;const x=c.getContext('2d');x.scale(w/400,w/400);
let seed=i*911+37;const r=(a=1,b=0)=>{seed=seed*16807%2147483647;return b+seed/2147483647*(a-b)};
const night=time==='night',sky=SKY[time];
const grd=(y0,y1,cs)=>{const g=x.createLinearGradient(0,y0,0,y1);cs.forEach((k,n)=>g.addColorStop(n/(cs.length-1),k));return g};
const smooth=p=>{x.beginPath();const m=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];x.moveTo(...m(p[p.length-1],p[0]));p.forEach((q,n)=>x.quadraticCurveTo(...q,...m(q,p[(n+1)%p.length])));x.closePath()};
const rough=(p,a,d)=>{if(!d)return p;const o=[];p.forEach((q,n)=>{const b=p[(n+1)%p.length],l=Math.hypot(b[0]-q[0],b[1]-q[1]);o.push(q,[(q[0]+b[0])/2+r(a,-a)*l/90,(q[1]+b[1])/2+r(a,-a)*l/90])});return rough(o,a*.72,d-1)};
// watercolour wash: many faint, slightly different copies of one shape
const wash=(p,col,al=.9,j=14)=>{const base=rough(p,j,2);x.fillStyle=col;x.globalAlpha=al*.62;smooth(base);x.fill();for(let n=0;n<9;n++){x.globalAlpha=al*.11;smooth(rough(base,j*.8,2));x.fill()}x.globalAlpha=1};
const dab=(px,py,rx,ry,col,al,rot=0)=>{x.globalAlpha=al;x.fillStyle=col;x.beginPath();x.ellipse(px,py,rx,ry,rot,0,7);x.fill();x.globalAlpha=1};
const glow=(px,py,rad,rgb,al)=>{const g=x.createRadialGradient(px,py,0,px,py,rad);g.addColorStop(0,`rgba(${rgb},${al})`);g.addColorStop(1,`rgba(${rgb},0)`);x.fillStyle=g;x.fillRect(0,0,400,520)};
const cloud=(cx,cy,s,col,shade)=>{for(let n=0;n<130;n++){const a=r(6.3),d=Math.sqrt(r()),px=cx+Math.cos(a)*d*70*s,py=cy+Math.sin(a)*d*24*s-(1-d)*14*s;glow(px,py+7*s,r(20,9)*s,shade,.22);glow(px,py-3*s,r(19,8)*s,col,.38)}};
const ridge=(y,amp,col,al)=>{const p=[[-30,540]];for(let px=-30;px<=430;px+=46)p.push([px,y+r(amp,-amp)]);p.push([430,540]);wash(p,col,al,9)};
const trees=(x0,x1,y,n,cols,s=1)=>{for(let k=0;k<n;k++){const px=r(x1,x0),h=r(34,14)*s,py=y+r(7,-7),col=cols[k%cols.length];for(let t=0;t<9;t++)dab(px+r(3,-3),py-h*t/9,(9-t)*1.15*s+r(2),h/11,col,.82)}};
const water=(y,cols,light)=>{x.fillStyle=grd(y,520,cols);x.fillRect(0,y,400,520-y);for(let n=0;n<330;n++){const py=r(520,y+2),k=(py-y)/(520-y);dab(r(420,-20),py,r(26,5)*(.4+k),r(1.7,.5),n%3?light:cols[2],r(.55,.14))}};
const grass=(y0,y1,cols,n)=>{x.lineCap='round';for(let k=0;k<n;k++){const px=r(420,-20),py=r(y1,y0),d=(py-y0)/(y1-y0+1),len=4+d*26*r(1,.4),bend=Math.sin(px/60+py/45)*len*.8;x.strokeStyle=cols[Math.floor(r(cols.length))];x.globalAlpha=r(.85,.3);x.lineWidth=.6+d*1.5;x.beginPath();x.moveTo(px,py);x.quadraticCurveTo(px+bend*.3,py-len*.7,px+bend,py-len);x.stroke()}x.globalAlpha=1};
x.fillStyle=grd(0,340,sky);x.fillRect(0,0,400,520);
const sx=r(310,90),sy=r(150,90);glow(sx,sy,190,night?'190,206,235':'255,238,196',night?.35:.8);dab(sx,sy,27,27,night?'#F4EBCB':time==='dawn'?'#EFA77F':'#FFF3CF',.96);
if(night)for(let n=0;n<110;n++)dab(r(400),r(250),r(1.3,.3),r(1.3,.3),'#FFF5D8',r(.9,.2));
const cc=night?'122,145,190':time==='dawn'?'255,236,226':'255,251,238',cs=night?'40,62,104':time==='gold'?'214,176,122':'150,172,196';
cloud(r(150,40),r(110,60),r(1.25,.85),cc,cs);cloud(r(380,240),r(205,150),r(1,.6),cc,cs);
if(kind==='coast'){ridge(270,18,night?'#314C73':'#8FA3B4',.8);water(292,night?['#2A4772','#17305A','#0D1E3E']:['#86AFBB','#3F7189','#1F4560'],night?'#9FB4DA':'#E9F1E6');
wash([[-30,255],[45,232],[92,268],[150,318],[118,345],[160,392],[90,430],[120,540],[-30,540]],night?'#16213A':'#B8623F',.95);wash([[-30,300],[30,290],[70,350],[48,420],[75,540],[-30,540]],night?'#0E172B':'#7F3F32',.8);
wash([[430,268],[372,286],[330,330],[286,338],[330,356],[430,372]],night?'#101C35':'#263F55',.96);for(let n=0;n<90;n++)dab(r(185,80),r(480,320),r(12,3),r(1.6,.6),'#F8F2E2',r(.7,.2))}
if(kind==='meadow'){ridge(285,22,night?'#243F5C':'#8FAE8D',.85);ridge(325,18,time==='gold'?'#C2A74F':'#87A650',.95);ridge(380,16,time==='gold'?'#D9BC58':'#A9BF4E',.97);
dab(r(180,70),372,85,17,'#4F6D2E',.34);dab(r(360,250),438,95,20,'#4F6D2E',.34);trees(255,390,330,26,['#4F6B3E','#6D8441','#3F5A38'],.85);
grass(335,540,time==='gold'?['#E9D273','#B8943C','#F6E7A2','#8C7A32']:['#C9D96C','#6F8F34','#E4EC9A','#52752C'],3800);
wash([[190,540],[235,452],[214,404],[236,372],[243,372],[236,405],[285,452],[310,540]],'#EAD9B0',.75,8)}
if(kind==='lake'){const far=night?'#3C5680':'#A9C0C4';wash([[-30,300],[70,190],[112,168],[150,196],[255,300]],far,.82,8);wash([[88,186],[112,168],[137,187],[120,184],[110,196],[100,184]],'#F7F3E8',.9,5);
const leaf=night?['#18304C','#22405C','#2B4A64']:time==='gold'?['#D7A93C','#B98230','#E8C75A','#7C7C34']:['#587C4C','#7D9A55','#3D6048','#C47A45'];
for(let n=0;n<650;n++){const left=n%3===0,px=left?r(95,-15):r(420,235),py=left?r(305,235):r(305,110+Math.abs(px-345)*1.15);if(py<310)dab(px,py,r(12,4),r(9,3),leaf[n%leaf.length],r(.8,.35),r(3))}
water(306,night?['#2E4B73','#1C355B','#101F3B']:['#B9CFC4','#648F91','#2F5561'],night?'#A8BCDD':'#F1F0DC');
for(let n=0;n<100;n++)dab(r(410,250),r(430,310),r(9,2),r(3,1),leaf[n%leaf.length],r(.4,.1));
[[40,478,54,30],[345,456,45,24],[385,505,70,38],[105,515,46,20]].forEach(([a,b,m,n])=>{wash([[a-m,b+8],[a-m*.5,b-n],[a+m*.2,b-n*.8],[a+m,b+6],[a,b+16]],night?'#0A1426':'#243638',.97,8)});
for(let n=0;n<46;n++)dab(r(300,40),r(510,370),r(8,2),r(2.4,1),n%7?'#6F9460':'#F3E8D6',.8)}
if(kind==='island'){water(296,night?['#314E78','#1B345B','#0F2040']:time==='gold'?['#D9C79B','#769CA0','#34647A']:['#B7C8CC','#6C9CAF','#37687F'],night?'#AFC0DF':'#F8F1E4');
wash([[75,318],[110,280],[160,262],[215,268],[262,298],[325,322],[220,334],[130,330]],night?'#1B2B49':'#6E707F',.96,9);
trees(118,258,276,52,night?['#12263C','#1B3348']:['#365443','#6D7840','#B87534','#2C4A3E']);
for(let n=0;n<70;n++)dab(r(335,65),r(340,324),r(17,4),r(1.5,.6),'#FBF6E9',r(.8,.3));for(let n=0;n<26;n++)dab(r(260,130),r(420,335),r(24,6),r(2.5,1),night?'#12233F':'#4C6E7C',r(.45,.15));
if(night){dab(188,263,6,7,'#FFD58A',1);glow(188,263,34,'255,206,120',.7)}
grass(480,545,night?['#2A4260','#142742']:['#D69A4B','#A8632F','#E8C377','#6E6A38'],700)}
x.strokeStyle=night?'#C4D0E8':'#3E5563';x.lineWidth=1.3;for(let n=0;n<6;n++){const px=r(330,70),py=r(235,150);x.beginPath();x.moveTo(px-6,py-3);x.quadraticCurveTo(px-2,py-5,px,py);x.quadraticCurveTo(px+2,py-5,px+6,py-3);x.stroke()}
// paper tooth
for(let n=0;n<w*14;n++){x.fillStyle=n%2?'rgba(255,252,240,.16)':'rgba(60,50,40,.09)';x.fillRect(r(400),r(520),.9,.9)}
return CACHE[key]=c.toDataURL('image/jpeg',.9)}
const art=(i,small)=>`<img class="paint" src="${paintScene(i,small?300:900)}" alt="${ART[i][0]}, a painted landscape">`;
