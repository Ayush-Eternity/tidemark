// Opening scene: the boat rows across a night sea, the design ripples out from its wake,
// stars reflect in the dark water, and the caption and button have their own strip
// (measured at run time) so nothing can overlap the artwork on any screen.
const vxTr=(k,d)=>{const v=t(k);return v&&v!==k?v:d};
const vxEase=p=>p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2;
const VX={R0:2,R1:5.6,W0:5,VB:1780};
const vxNight=Array.from({length:30},(_,i)=>[(i*331+80)%880+20,30+(i*173)%700,1.6+i%3*.7]);
const vxStars=[[281,690],[380,682],[394,917],[497,886],[482,957],[450,1036],[539,1044],[496,1130],[630,682],[755,492],[826,175],[261,523],[570,1020],[120,260],[860,310]];
function vxFit(){const e=document.querySelector('#m'),s=document.querySelector('#ov'),v=document.querySelector('#vt');if(!s||!v||e.hidden)return;
const W=e.clientWidth,H=e.clientHeight,R=v.offsetHeight,sc=Math.max(W/925,(H-R)/VX.VB,.01),wu=W/sc,hu=H/sc;
s.setAttribute('viewBox',`${f1((925-wu)/2)} ${f1(VX.VB+R/sc-hu)} ${f1(wu)} ${f1(hu)}`)}
voyage=function(){
const e=document.querySelector('#m'),$q=s=>e.querySelector(s),still=matchMedia('(prefers-reduced-motion: reduce)').matches||document.documentElement.hasAttribute('data-rm');
const grd=(id,a,b)=>`<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="500" x2="260" y2="1600"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const soft=(id,c)=>`<radialGradient id="${id}"><stop stop-color="${c}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
const glow=(x,y,r,c,o)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="url(#${c})" opacity="${o}"/>`;
const sea=[...Array(9)].map((_,i)=>{const y=830+i*105+i%2*30,a=12+i*2;return`<path class="sl" style="animation-duration:${5+i%4*1.3}s;animation-delay:${-i*.9}s" d="${spline([-60,115,290,465,640,815,990].map(x=>[x,y+Math.sin(i+x/150)*a]))}"/>`}).join('');
const nightSky=vxNight.map(([x,y,r],i)=>`<circle class="glow" cx="${x}" cy="${y}" r="${r}" fill="#E9EEFF" style="animation-delay:${-i*.41}s"/><path class="rf" d="M${x} ${1530-y}v${10+i%4*6}" style="animation-delay:${-i*.37}s"/>`).join('');
e.innerHTML=`<style>
#ov{position:absolute;left:0;top:0;width:100%;height:100%;display:block}
#vt{position:absolute;left:0;right:0;bottom:0;display:flex;flex-direction:column;align-items:center;gap:10px;padding:14px 20px calc(20px + env(safe-area-inset-bottom,0px));pointer-events:none}
#vt>*{pointer-events:auto}
#vt .vc{font-family:'Patrick Hand',cursive;font-size:clamp(17px,4.6vw,21px);line-height:1.3;color:#5E676C;text-align:center;max-width:34ch;margin:0;animation:fade 1s 9.2s both}
#m #vt .vb{position:static;transform:none;width:auto;min-width:168px;max-width:100%;margin:0;padding:12px 34px;min-height:48px;box-shadow:0 0 0 1.5px #F9E4CA66;animation:fade .8s 3s both}
.rf{fill:none;stroke:#CFDDF5;stroke-width:2.4;stroke-linecap:round;opacity:.4;animation:rfl 2.8s ease-in-out infinite;transform-box:fill-box;transform-origin:center}
@keyframes rfl{0%,100%{opacity:.15;transform:translateX(-2px) scaleY(.8)}50%{opacity:.6;transform:translateX(2px) scaleY(1.15)}}
.sl{fill:none;stroke:#BFD3E6;stroke-width:2.4;stroke-linecap:round;opacity:.22;stroke-dasharray:160 260;animation:slf 5s linear infinite}
@keyframes slf{to{stroke-dashoffset:-840}}
[data-rm] .ink{animation:none!important;stroke-dashoffset:0!important;opacity:1!important}
[data-rm] #vt .vc,[data-rm] #vt .vb{animation:none!important}
@media(prefers-reduced-motion:reduce){#vt .vc,#m #vt .vb,.sl,.rf{animation:none!important}}
</style>
<svg id="ov" viewBox="0 0 925 1780" preserveAspectRatio="xMidYMid slice" shape-rendering="geometricPrecision" role="img" aria-label="Refuse internal consumption. Negative self talk, fear of failure, neglecting your mental health, comparison with others, staying in your comfort zone, the need to be perfect. Change the status quo.">
<defs>${grd('sg','#7F9F96','#86AB98')}${grd('bl','#678AA4','#739BAE')}${grd('gy','#6B7F8F','#718A98')}${grd('nv','#435567','#3F5264')}${soft('lt','#9DB4BE')}${soft('dk','#2B3C4E')}${soft('wm','#FFF3DF')}
<linearGradient id="wd" x1="0" x2="1"><stop stop-color="#D4925F"/><stop offset=".5" stop-color="#EFB47F"/><stop offset="1" stop-color="#CE8B5B"/></linearGradient>
<linearGradient id="ns" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="1780"><stop stop-color="#1F2147"/><stop offset=".4" stop-color="#2D3563"/><stop offset=".43" stop-color="#5E73A0"/><stop offset=".46" stop-color="#37537A"/><stop offset="1" stop-color="#27425F"/></linearGradient>
<clipPath id="rv"><path id="rvp" d="M470 1480h1z"/></clipPath></defs>
<rect x="-600" y="-600" width="2200" height="3600" fill="url(#ns)"/>${nightSky}${sea}
<g clip-path="url(#rv)"><g id="art"><rect x="-600" y="-600" width="2200" height="3600" fill="#F9E4CA"/>${glow(462,1780,520,'wm',.5)}
${BANDS.map(b=>`<path class="bd" fill="url(#${b[0]})"/>`).join('')}
${glow(160,230,430,'lt',.12)}${glow(720,420,330,'dk',.3)}${glow(330,640,300,'dk',.22)}
${FLOW.map((d,i)=>`<path class="cur" pathLength="1000" style="animation-duration:${9+i%3*2}s;animation-delay:${-i*1.3}s"/>`).join('')}
${vxStars.map((s,i)=>`<circle class="glow" cx="${s[0]}" cy="${s[1]}" r="${2.4+i%3}" fill="#FBEFD2" style="animation-delay:${-i*.37}s"/><path class="rf" d="M${s[0]} ${s[1]+10}v${12+i%3*5}" style="animation-delay:${-i*.5}s"/>`).join('')}
<path d="M798 621C778 612 757 594 758 574C759 548 790 545 800 567C808 546 840 546 843 572C845 594 820 613 798 621Z" fill="#F7E3C3" class="bob"/>
<path d="M672 647C649 654 647 692 677 697C685 698 692 697 697 693C672 692 659 669 672 647Z" fill="#EBCF9E"/></g></g>
<path id="wk" fill="none" stroke="#FFF3DF" stroke-width="4" stroke-linecap="round" opacity="0"/>
<g fill="none" stroke="#86A3AE" stroke-width="3.5" stroke-linecap="round" class="ripl"><path d="M318 1455C330 1475 308 1492 320 1515S322 1540 330 1550M298 1520C286 1540 292 1565 306 1580M628 1462C614 1482 634 1500 622 1522S620 1548 612 1556M648 1497C662 1522 650 1550 634 1568"/></g>
${boatSvg()}</svg>
<div id="vt"><p class="vc">${vxTr('vo_l1','One gentle stroke at a time,')}<br>${vxTr('vo_l2','you can leave what drains you behind.')}</p><button class="btn vb" id="mc" onclick="closeM()">${vxTr('vo_ok','Step ashore')}</button></div>`;
e.classList.add('voy');e.hidden=false;e.scrollTop=0;$('#screen').inert=$('#nav').inert=true;
vxFit();if(!window.vxBound){window.vxBound=1;addEventListener('resize',vxFit)}if(document.fonts)document.fonts.ready.then(vxFit);
WORDS.forEach(w=>{const g=document.createElementNS(NS,'g');g.setAttribute('class','wd');$q('#art').append(g);letter(g,[w[0],w[1],w[2],w[3],still?0:VX.W0+(w[4]-.4)*.6])});
const bd=[...e.querySelectorAll('.bd')],cu=[...e.querySelectorAll('.cur')],rvp=$q('#rvp'),wk=$q('#wk'),t0=performance.now();
const draw=n=>{if(e.hidden||!bd[0].isConnected)return;const el=still?99:(n-t0)/1000,p=Math.min(1,Math.max(0,(el-VX.R0)/(VX.R1-VX.R0))),r=p>=1?2600:p<=0?1:40+1900*vxEase(p),t=still?0:el;
const ring=spline([...Array(49)].map((_,k)=>{const a=k%48/48*Math.PI*2,m=1+.02*Math.sin(a*5+el*2.4)*(1-p*.6);return[470+Math.cos(a)*r*m,1480+Math.sin(a)*r*m*.92]}));
rvp.setAttribute('d',ring+'Z');wk.setAttribute('d',ring);wk.setAttribute('opacity',p>0&&p<1?(.6*(1-p)).toFixed(2):0);
bd.forEach((q,i)=>q.setAttribute('d',bandPath(BANDS[i],t,i)));cu.forEach((q,i)=>q.setAttribute('d',spline(flowAt(FLOW[i],t,i%4))));
if(!still)vr=requestAnimationFrame(draw)};
cancelAnimationFrame(vr);draw(performance.now())};
