// "Row on": Ayush's boat design redrawn as vectors. Lettering traced in lettering.js
let vr=0;
const BANDS=[
['#82A795','M925 1100C880 1120 830 1160 810 1220C780 1300 690 1320 640 1370C590 1420 590 1480 540 1540L470 1622','C390 1500 370 1480 340 1440C300 1390 310 1330 255 1280C200 1230 130 1225 100 1185C80 1150 60 1125 -20 1122'],
['#6E97AE','M925 940C880 1010 850 1060 790 1100C720 1160 680 1210 620 1240C560 1280 550 1340 525 1420L470 1520','L425 1440C385 1400 380 1340 370 1260C360 1180 320 1135 230 1095C150 1060 90 990 -20 975'],
['#6F8391','M925 760C860 830 850 900 790 950C710 1010 700 1060 660 1110C600 1180 530 1200 520 1300L505 1390L470 1450','L440 1400C420 1390 410 1370 420 1300C430 1220 380 1180 300 1140C250 1100 270 1040 250 960C190 900 90 840 -20 835'],
['#425567','M925 420C850 520 800 610 720 690C640 770 625 830 620 900C615 990 590 1040 540 1100C490 1170 490 1260 490 1370','L450 1370C440 1350 455 1320 458 1250C465 1150 440 1100 385 1040C340 990 370 920 330 850C240 730 120 660 -20 590']];
const FLOW=['M10 690C120 740 220 790 290 870','M0 745C90 770 150 820 200 880','M30 900C120 920 180 990 260 1040S380 1110 400 1200','M0 1040C80 1050 130 1130 200 1160S320 1220 335 1300','M300 1180C380 1230 400 1280 390 1360','M915 560C850 640 800 700 740 750','M900 850C860 920 790 970 750 1010S680 1090 640 1140','M915 1020C870 1070 830 1100 780 1150S690 1220 640 1260','M600 1050C575 1120 520 1160 505 1240','M650 1290C600 1330 570 1390 545 1440'];
// gentle current: warp only the painted streams
function flowSea(c,still){const art=paintSea(),gl=c.getContext('webgl');
if(!gl){c.width=art.width;c.height=art.height;c.getContext('2d').drawImage(art,0,0);return}
c.width=Math.min(925*1.5,gl.getParameter(gl.MAX_TEXTURE_SIZE));c.height=art.height;gl.viewport(0,0,c.width,c.height);
const p=gl.createProgram();[[gl.VERTEX_SHADER,'attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0,1);}'],
[gl.FRAGMENT_SHADER,'precision mediump float;varying vec2 v;uniform sampler2D s;uniform float t;void main(){float w=smoothstep(.2,.34,v.y)*(1.-smoothstep(.7,.8,v.y));vec2 o=vec2(sin(v.y*30.-t*1.5)+.4*sin(v.y*63.+v.x*11.-t*2.3),.7*sin(v.x*15.+v.y*20.-t*1.2));gl_FragColor=texture2D(s,v+o*w*vec2(.008,.004));}']].forEach(([k,src])=>{const h=gl.createShader(k);gl.shaderSource(h,src);gl.compileShader(h);gl.attachShader(p,h)});
gl.linkProgram(p);gl.useProgram(p);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
for(const k of ['WRAP_S','WRAP_T'])gl.texParameteri(gl.TEXTURE_2D,gl['TEXTURE_'+k],gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,art);const u=gl.getUniformLocation(p,'t');
const draw=n=>{if($('#m').hidden||!c.isConnected)return;gl.uniform1f(u,still?0:n/1000);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);if(!still)vr=requestAnimationFrame(draw)};cancelAnimationFrame(vr);draw(performance.now())}
function boatSvg(){const rib=[1418,1436,1468,1500,1532,1558].map(y=>`<path d="M422 ${y}H520" stroke="#7B4630" stroke-width="3"/>`).join('');
const oar=(s,c)=>`<g class="${c}"><path d="${s<0?'M466 1498L336 1556':'M476 1498L606 1540'}" stroke="#4A3A34" stroke-width="5" stroke-linecap="round"/><path d="${s<0?'M346 1546Q318 1550 322 1566Q340 1574 354 1553Z':'M596 1530Q624 1532 622 1548Q604 1558 590 1540Z'}" fill="#C9D3CF" stroke="#4A3A34" stroke-width="4"/></g>`;
return`<g id="bt"><path d="M437 1348H502Q535 1398 540 1470Q536 1556 471 1620Q406 1556 402 1470Q406 1398 437 1348Z" fill="#E7A671" stroke="#4A3028" stroke-width="5"/>
<clipPath id="hc"><path d="M440 1360H499Q524 1404 529 1470Q525 1548 471 1604Q417 1548 413 1470Q418 1404 440 1360Z"/></clipPath>
<g clip-path="url(#hc)"><rect x="400" y="1340" width="150" height="280" fill="#C9885A"/><path d="M400 1340H550V1414H400Z" fill="#F0AF80"/><path d="M400 1566H550V1620H400Z" fill="#EDA98A"/>${[428,446,464,482,500,516].map(x=>`<path d="M${x} 1420V1466M${x+6} 1530V1562" stroke="#8A5436" stroke-width="2.5"/>`).join('')}<path d="M471 1470V1566" stroke="#8A5436" stroke-width="4"/>${rib}<path d="M418 1380H525" stroke="#7B4630" stroke-width="3"/></g>
<path d="M440 1360H499Q524 1404 529 1470Q525 1548 471 1604Q417 1548 413 1470Q418 1404 440 1360Z" fill="none" stroke="#5C3A2C" stroke-width="3"/>
${oar(-1,'oarL')}${oar(1,'oarR')}
<path d="M450 1518Q471 1500 494 1520Q482 1540 470 1532Q458 1542 450 1518Z" fill="#2F3B45"/><path d="M459 1516L455 1486Q463 1478 470 1488L471 1514ZM476 1514L480 1486Q490 1480 492 1490L486 1518Z" fill="#8D9BA6" stroke="#34434E" stroke-width="2"/><circle cx="471" cy="1527" r="12" fill="#27313A"/></g>`}
function voyage(){
const e=$('#m'),still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const order=[0,1,2,5,3,6,4,7,8],when=[];order.forEach((n,i)=>when[n]=.5+i*.85);
const stars=[[281,690],[380,682],[394,917],[497,886],[482,957],[450,1036],[539,1044],[496,1130],[630,682],[755,492],[826,175],[261,523],[570,1020],[120,260],[860,310]];
e.innerHTML=`<canvas id="sea" aria-hidden="true"></canvas><svg id="ov" viewBox="0 0 925 2000" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Refuse internal consumption. Negative self talk, fear of failure, neglecting your mental health, comparison with others, staying in your comfort zone, the need to be perfect. Change the status quo.">
<defs><filter id="br" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".09" numOctaves="3"/><feDisplacementMap in="SourceGraphic" scale="5" xChannelSelector="R" yChannelSelector="G"/></filter><linearGradient id="nv" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#405264"/><stop offset=".6" stop-color="#455869"/><stop offset="1" stop-color="#3D5062"/></linearGradient>
<filter id="gr" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".55 .35" numOctaves="3"/><feColorMatrix values="0 0 0 0 .5 0 0 0 0 .45 0 0 0 0 .4 0 0 0 .7 -.25"/></filter>
${LT.map((t,i)=>`<mask id="tm${i}" maskUnits="userSpaceOnUse" x="0" y="0" width="925" height="2000"><path class="pen" d="${t[1]}" pathLength="100" stroke-width="${t[2]}" style="animation-delay:${when[i]}s"/></mask>`).join('')}</defs>
${FLOW.map((d,i)=>`<path class="cur" d="${d}" style="animation-duration:${5+i%4}s;animation-delay:${-i*.7}s"/>`).join('')}
${stars.map((s,i)=>`<circle class="glow" cx="${s[0]}" cy="${s[1]}" r="${2.5+i%3}" fill="#FBEFD2" style="animation-delay:${-i*.37}s"/>`).join('')}
<path d="M798 622C748 590 758 548 782 552Q796 554 800 567Q806 552 822 553C848 556 846 594 798 622Z" fill="#F7E3C3" class="bob"/>
<path d="M672 647C650 660 652 698 696 695C670 692 660 668 672 647Z" fill="#EBCF9E"/>
<g fill="none" stroke="#7E9CA8" stroke-width="4" stroke-linecap="round" class="ripl"><path d="M318 1452q16 22 2 42t6 44M296 1520q-10 30 6 56M334 1578l18 26M628 1462q-16 24 -2 44t-8 46M648 1496q8 32 -10 62M604 1574l-12 24"/></g>
<g filter="url(#br)">${boatSvg()}</g>
${LT.map((t,i)=>`<path mask="url(#tm${i})" d="${t[0]}" fill="${i===8?'#2F4352':'#F6F1E6'}" fill-rule="evenodd"/>`).join('')}
<g class="rise" style="animation-delay:8s" text-anchor="middle" font-family="'Patrick Hand',cursive" fill="#6C7478" font-size="25"><text x="462" y="1748">One gentle stroke at a time,</text><text x="462" y="1780">you can leave what drains you behind.</text></g>
</svg><button class="btn vb" id="mc" onclick="closeM()">Step ashore</button>`;
e.classList.add('voy');e.hidden=false;e.scrollTop=0;$('#screen').inert=$('#nav').inert=true;
flowSea($('#sea'),still)}
