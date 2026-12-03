// A tiny gouache-style painter: soft ragged edges, mottled tone and dry-brush strokes
function painter(x,w,h,seed=7){
const r=(a=1,b=0)=>{seed=seed*16807%2147483647;return b+seed/2147483647*(a-b)};
const blot=(cx,cy,rad,c,a)=>{const g=x.createRadialGradient(cx,cy,0,cx,cy,rad);g.addColorStop(0,`rgba(${c},${a})`);g.addColorStop(1,`rgba(${c},0)`);x.fillStyle=g;x.fillRect(cx-rad,cy-rad,rad*2,rad*2)};
function shape(d,color,slope=()=>0,density=1){const p=new Path2D(d);
// feathered, uneven edge
for(let i=0;i<14;i++){x.save();x.translate(r(5,-5),r(5,-5));x.globalAlpha=.16;x.fillStyle=color;x.fill(p);x.restore()}
x.fillStyle=color;x.fill(p);x.save();x.clip(p);
for(let i=0;i<90*density;i++)blot(r(w),r(h),r(150,40),i%2?'255,248,232':'20,38,52',r(.075,.02));
x.lineCap='round';
for(let i=0;i<2600*density;i++){const px=r(w),py=r(h),a=slope(px,py)+r(.12,-.12),l=r(60,12);x.beginPath();x.moveTo(px,py);x.quadraticCurveTo(px+Math.cos(a)*l/2+r(5,-5),py+Math.sin(a)*l/2+r(5,-5),px+Math.cos(a)*l,py+Math.sin(a)*l);x.strokeStyle=i%2?`rgba(255,246,228,${r(.085,.02)})`:`rgba(18,34,48,${r(.07,.015)})`;x.lineWidth=r(4.5,.8);x.stroke()}
x.restore();
// broken chalky rim
for(let k=0;k<3;k++){x.save();x.translate(r(4,-4),r(4,-4));x.setLineDash([r(26,4),r(30,8),r(8,2),r(40,10)]);x.strokeStyle=`rgba(255,246,230,${.13-k*.03})`;x.lineWidth=r(2.6,1);x.stroke(p);x.restore()}}
function grain(n){for(let i=0;i<n;i++){x.fillStyle=i%2?`rgba(255,250,238,${r(.2,.03)})`:`rgba(30,35,40,${r(.14,.02)})`;x.fillRect(r(w),r(h),r(2.2,.7),r(2.2,.7))}}
return{shape,grain,r}}
function paintSea(){const c=document.createElement('canvas');c.width=925*1.5;c.height=2000*1.5;const x=c.getContext('2d');x.scale(1.5,1.5);const p=painter(x,925,2000,11);
const diag=(px,py)=>(px<462?1:-1)*(.35+.65*Math.max(0,Math.min(1,(py-700)/600)));
p.shape('M-30 -30H955V2030H-30Z','#F9E4CA',()=>.05,.18);
BANDS.forEach((b,i)=>p.shape('M-30 -30L955 -30L955 '+b[1].slice(5)+b[2]+'Z',b[0],i===3?(px,py)=>py<600?r0(px,py):diag(px,py):diag,i===3?1.3:1));
p.grain(26000);return c}
const r0=(px,py)=>Math.sin(px/190+py/140)*.3;
function paintHeader(dark){const c=document.createElement('canvas');c.width=780;c.height=400;const x=c.getContext('2d');x.scale(2,2);const p=painter(x,390,200,23);
[['#82A795','M-20 -20H410V150C330 190 290 120 215 145S90 195 -20 135Z'],['#6E97AE','M-20 -20H410V118C320 160 270 90 200 120S80 158 -20 104Z'],['#6F8391','M-20 -20H410V86C325 125 255 62 185 92S75 120 -20 72Z'],['#425567','M-20 -20H410V55C310 95 250 35 170 64S65 82 -20 44Z']].forEach(b=>p.shape(b[1],b[0],px=>Math.sin(px/55)*.35,.4));
return c.toDataURL()}
function paintTexture(){const c=document.createElement('canvas');c.width=c.height=500;const x=c.getContext('2d'),p=painter(x,500,500,41);p.shape('M-9 -9H509V509H-9Z','#808080',(a,b)=>Math.sin(a/80+b/60)*.4,.8);p.grain(7000);return c.toDataURL()}
const css=document.documentElement.style;css.setProperty('--hdr',`url(${paintHeader()})`);css.setProperty('--tex',`url(${paintTexture()})`);
