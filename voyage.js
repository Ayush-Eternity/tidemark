// "Row on": Ayush's boat artwork, animated. Layers live in voyage-art.js
let vr=0;
function voyage(){
const e=$('#m'),still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const im=(s,x='')=>`<image x="${s[0]}" y="${s[1]}" width="${s[2]}" height="${s[3]}" href="${s[4]}" ${x}/>`;
const order=[0,1,2,5,3,6,4,7,8,9,10],when=[];order.forEach((n,i)=>when[n]=.5+i*.85);
const flow=['M-20 690C120 740 180 790 250 850S300 990 370 1050S430 1200 440 1330','M-20 880C100 900 150 990 220 1080S350 1150 370 1250S390 1340 420 1390','M-20 1010C90 1060 110 1160 210 1200S300 1290 330 1360S390 1420 410 1450','M945 560C840 700 800 780 700 850S640 980 590 1070S510 1190 500 1330','M945 840C860 900 840 990 760 1060S660 1190 590 1240S540 1330 525 1390','M945 1000C880 1090 820 1130 750 1230S640 1300 600 1360S560 1430 535 1460'];
const stars=[[281,690],[380,682],[394,917],[497,886],[482,957],[450,1036],[539,1044],[496,1130],[630,682],[755,492],[826,175],[261,523]];
e.innerHTML=`<canvas id="sea" width="925" height="2000" aria-hidden="true"></canvas>
<svg id="ov" viewBox="0 0 925 2000" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Refuse internal consumption. Negative self talk, fear of failure, neglecting your mental health, comparison with others, staying in your comfort zone, the need to be perfect. Change the status quo.">
<defs>${VA.text.map((t,i)=>`<mask id="tm${i}" maskUnits="userSpaceOnUse" x="0" y="0" width="925" height="2000"><path class="pen" d="${t[5]}" pathLength="100" stroke-width="${t[6]}" style="animation-delay:${when[i]}s"/></mask>`).join('')}</defs>
${flow.map((d,i)=>`<path class="cur" d="${d}" style="animation-duration:${5+i%3}s"/>`).join('')}
${stars.map((s,i)=>`<circle class="glow" cx="${s[0]}" cy="${s[1]}" r="3.5" fill="#FBEFD2" style="animation-delay:${-i*.37}s"/>`).join('')}
<g class="ripl">${im(VA.rip)}</g>
<g id="bt"><g class="oarL">${im(VA.oarL)}</g><g class="oarR">${im(VA.oarR)}</g>${im(VA.boat)}</g>
${VA.text.map((t,i)=>`<g mask="url(#tm${i})">${im(t)}</g>`).join('')}
</svg><button class="btn vb" id="mc" onclick="closeM()">Step ashore</button>`;
e.classList.add('voy');e.hidden=false;e.scrollTop=0;$('#screen').inert=$('#nav').inert=true;
const c=$('#sea'),gl=c.getContext('webgl'),img=new Image();
img.onload=()=>{if(!c.isConnected)return;if(!gl){c.style.background=`url(${VA.bg}) center/cover`;return}
const p=gl.createProgram();[[gl.VERTEX_SHADER,'attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0,1);}'],
[gl.FRAGMENT_SHADER,'precision mediump float;varying vec2 v;uniform sampler2D s;uniform float t;void main(){float w=smoothstep(.22,.36,v.y)*(1.-smoothstep(.74,.8,v.y));vec2 o=vec2(sin(v.y*34.-t*1.7)+.5*sin(v.y*71.+v.x*13.-t*2.6),.6*sin(v.x*19.+v.y*23.-t*1.4));gl_FragColor=texture2D(s,v+o*w*vec2(.0075,.0038));}']].forEach(([k,src])=>{const h=gl.createShader(k);gl.shaderSource(h,src);gl.compileShader(h);gl.attachShader(p,h)});
gl.linkProgram(p);gl.useProgram(p);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
for(const k of ['WRAP_S','WRAP_T'])gl.texParameteri(gl.TEXTURE_2D,gl['TEXTURE_'+k],gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,img);const u=gl.getUniformLocation(p,'t');
const draw=n=>{if(e.hidden||!c.isConnected)return;gl.uniform1f(u,still?0:n/1000);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);if(!still)vr=requestAnimationFrame(draw)};cancelAnimationFrame(vr);draw(performance.now())};
img.src=VA.bg}
