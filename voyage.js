// "Row on": an original side-view rowing scene drawn on canvas
const LINES=['You can start from here','One stroke is enough today','Fear may ride along. Row anyway','Resting is not turning back','Be on your own side','Look how far the water has carried you'];
let vr=0;
function voyage(){
const e=$('#m');e.innerHTML=`<canvas id="sea" aria-hidden="true"></canvas><div class="vt" aria-live="polite"><p id="vl"></p></div><button class="btn vb" id="mc" onclick="closeM()">Step ashore</button>`;
e.classList.add('voy');e.hidden=false;e.scrollTop=0;$('#screen').inert=$('#nav').inert=true;
const c=$('#sea'),x=c.getContext('2d'),W=e.clientWidth,H=e.clientHeight,r=Math.min(devicePixelRatio||1,2);c.width=W*r;c.height=H*r;x.scale(r,r);
const still=matchMedia('(prefers-reduced-motion: reduce)').matches,start=performance.now();let shown=-1;
const lin=(y0,y1,...s)=>{const g=x.createLinearGradient(0,y0,0,y1);s.forEach((k,i)=>g.addColorStop(i/(s.length-1),k));return g};
const wy=(px,base,amp,len,t,sp)=>base+Math.sin(px/len+t*sp)*amp+Math.sin(px/(len*.47)-t*sp*.7+base)*amp*.35;
function swell(base,amp,len,t,sp,a,b){x.beginPath();x.moveTo(-5,H);for(let p=-5;p<=W+8;p+=6)x.lineTo(p,wy(p,base,amp,len,t,sp));x.lineTo(W+8,H);x.fillStyle=lin(base-amp,base+170,a,b);x.fill();
for(let k=0;k<4;k++){x.beginPath();for(let p=-5;p<=W+8;p+=6){const y=wy(p,base,amp,len,t,sp)+k*11+Math.sin(p/23+k+t)*1.5;p<0?x.moveTo(p,y):x.lineTo(p,y)}x.strokeStyle=`rgba(255,250,235,${k?.22-k*.04:.65})`;x.lineWidth=k?1:1.8;x.setLineDash(k?[34+k*13,46]:[]);x.lineDashOffset=t*(18+k*7);x.stroke()}x.setLineDash([])}
const shape=(d,f)=>{x.fillStyle=f;x.fill(new Path2D(d))};
const limb=(pts,c2,w)=>{x.beginPath();x.moveTo(...pts[0]);pts.slice(1).forEach(p=>x.lineTo(...p));x.strokeStyle=c2;x.lineWidth=w;x.lineCap=x.lineJoin='round';x.stroke()};
function rower(t){const bx=W*.5,base=H*.69,y=wy(bx,base,9,70,t,1.1),tilt=(wy(bx+40,base,9,70,t,1.1)-wy(bx-40,base,9,70,t,1.1))/190;
const ph=t*2.1,s=Math.sin(ph),lean=s*9,hx=8+Math.cos(ph)*15,hy=-30+s*4,tx=62+Math.cos(ph)*34,ty=18+Math.max(-14,s*22);
x.save();x.translate(bx,y-6);x.rotate(tilt);x.scale(Math.min(1.25,W/320),Math.min(1.25,W/320));
limb([[-8,-15],[18,-30],[34,-8]],'#2C4A5A',9);limb([[-8,-17],[-12+lean,-48]],'#E9776A',17);
x.fillStyle='#F2BE98';x.beginPath();x.arc(-11+lean*1.35,-67,10,0,7);x.fill();
shape(`M${-24+lean*1.35} -70Q${-11+lean*1.35} -90 ${3+lean*1.35} -70Z`,'#FFD36E');
limb([[-10+lean,-47],[lean*.5+2,-29],[hx,hy]],'#F2BE98',5.5);
limb([[hx-12,hy-8],[tx,ty]],'#7A4E38',3.5);x.save();x.translate(tx,ty);x.rotate(Math.atan2(ty-hy,tx-hx));x.fillStyle='#B9734F';x.beginPath();x.ellipse(8,0,15,5,0,0,7);x.fill();x.restore();
shape('M-72 -20Q0 -6 78 -26Q66 14 34 19H-38Q-62 14 -72 -20Z',lin(-24,20,'#D98B66','#8A4A40'));limb([[-64,-9],[0,0],[68,-13]],'#FFE0B8',2);
x.restore();
if(s>.2)for(let k=1;k<4;k++){x.beginPath();x.ellipse(bx+tx,y+14,k*9+s*5,k*2.5,0,0,7);x.strokeStyle=`rgba(255,252,240,${.7-k*.18})`;x.lineWidth=1.3;x.stroke()}}
function draw(now){if(e.hidden||!c.isConnected)return;const t=still?1.4:(now-start)/1000,hz=H*.56;
x.fillStyle=lin(0,hz,'#7FB9D8','#CFE3E4','#FFD9BC','#FFE7A8');x.fillRect(0,0,W,H);
const sy=hz-14-Math.min(t*3,46);let g=x.createRadialGradient(W*.68,sy,4,W*.68,sy,190);g.addColorStop(0,'rgba(255,244,196,1)');g.addColorStop(.22,'rgba(255,225,150,.65)');g.addColorStop(1,'rgba(255,220,150,0)');x.fillStyle=g;x.fillRect(0,0,W,H);
x.fillStyle='#FFF7D8';x.beginPath();x.arc(W*.68,sy,34,0,7);x.fill();
x.save();x.filter='blur(7px)';x.fillStyle='rgba(255,250,244,.75)';for(let k=0;k<4;k++){const cx=((k*137+t*(5+k))%(W+180))-90,cy=H*(.3+k*.055);for(let j=0;j<5;j++){x.beginPath();x.ellipse(cx+j*19-38,cy+Math.sin(j*2+k)*5,24,8+j%3*3,0,0,7);x.fill()}}x.restore();
swell(hz,5,48,t,.6,'#C9E3D9','#8DC3C6');swell(H*.62,8,58,t,-.8,'#9BCFCC','#5FA4B3');
rower(t);swell(H*.705,9,70,t,1.1,'rgba(88,160,176,.93)','#357894');swell(H*.79,12,82,t,-1,'#438AA3','#275F7D');swell(H*.89,13,96,t,.9,'#2D6985','#1B4862');
const n=Math.floor(t/4.2)%LINES.length;if(n!==shown){shown=n;$('#vl').innerHTML=LINES[n].split(' ').map((w,i)=>`<span style="animation-delay:${i*.22}s">${w}</span>`).join(' ')}
if(!still)vr=requestAnimationFrame(draw)}
cancelAnimationFrame(vr);draw(start)}
