// Natural motion for still paintings: a small WebGL shader bends only the parts that would move
(()=>{
const FS=`precision highp float;varying vec2 q;uniform sampler2D s;uniform float t,k;uniform vec4 crop,area;
float box(vec2 p,vec2 a,vec2 b){vec2 m=smoothstep(a-.025,a+.025,p)*(1.-smoothstep(b-.025,b+.025,p));return m.x*m.y;}
float blob(vec2 p,vec2 c,vec2 r){return 1.-smoothstep(.65,1.35,length((p-c)/r));}
vec2 water(vec2 p){return vec2(sin(p.y*95.-t*1.6+sin(p.x*9.))*.0045+sin(p.y*41.+p.x*14.-t*1.1)*.003,sin(p.x*23.+p.y*37.-t*1.35)*.0018);}
void main(){vec2 p=area.xy+(crop.xy+q*crop.zw)*area.zw,o=vec2(0.);
if(k<.5){float w=smoothstep(0.,.05,p.y-(.51-.14*p.x));float b=blob(p,vec2(.40,.555),vec2(.17,.062)),l=blob(p,vec2(.668,.605),vec2(.14,.034));
 o=water(p)*w*(1.-b)*(1.-l);o+=b*vec2(sin(t*.8)*.006,sin(t*1.7)*.0055);o+=l*vec2(sin(t*.6+2.)*.005,sin(t*1.5+1.)*.003);
 o.x+=sin(t*1.4+p.x*30.+p.y*18.)*.0035*(1.-w)*smoothstep(.04,.2,abs(sin(p.y*40.)));}
else if(k<1.5){float w=box(p,vec2(0.,.41),vec2(1.,1.))*(1.-blob(p,vec2(.50,.592),vec2(.31,.115)));o=water(p)*w;
 o.x+=sin(p.y*28.+t*.35)*.006*box(p,vec2(0.,0.),vec2(1.,.385));}
else if(k<2.5){o=water(p)*box(p,vec2(0.,.34),vec2(1.,.585));o.y+=sin(t*1.1+p.x*5.)*.0045*blob(p,vec2(.5,.595),vec2(.7,.035));
 float h=clamp((.785-p.y)/.09,0.,1.);o.x+=sin(t*1.8)*.012*h*blob(p,vec2(.5,.73),vec2(.12,.07));}
else if(k<3.5){float b=blob(p,vec2(.662,.245),vec2(.17,.125));o+=b*vec2(sin(t*.45)*.014,sin(t*.8)*.011);
 o.x+=sin(t*.22+p.y*9.)*.008*box(p,vec2(0.,0.),vec2(1.,.53))*(1.-b);
 o.x+=sin(t*1.7+p.x*26.)*.006*smoothstep(.8,.9,p.y)*box(p,vec2(0.,.78),vec2(1.,1.));}
else if(k<4.5){float w=box(p,vec2(.17,.15),vec2(.9,.82)),r=clamp((.93-p.x)/.7,0.,1.);
 o=vec2(sin(t*1.05+p.y*7.)*.007,sin(t*1.3+p.x*6.+p.y*3.)*.01)*r*w;}
else{float sea=box(p,vec2(.36,.49),vec2(1.,.585+max(p.x-.45,0.)*.4))*(1.-blob(p,vec2(.66,.465),vec2(.29,.075)));o=water(p)*sea;
 float g=box(p,vec2(.09,.77),vec2(.34,.93))+blob(p,vec2(.42,.81),vec2(.14,.04))+blob(p,vec2(.3,.62),vec2(.2,.035))*step(.33,p.x);
 o.x+=sin(t*1.9+p.x*31.+p.y*11.)*.005*min(g,1.);}
gl_FragColor=texture2D(s,(p+o-area.xy)/area.zw);}`;
const still=matchMedia('(prefers-reduced-motion: reduce)'),live=new Map();
function start(img){const box=img.parentElement,i=+img.dataset.i,c=document.createElement('canvas');c.className='alive';c.setAttribute('aria-hidden','true');
const gl=c.getContext('webgl');if(!gl)return;
try{const p=gl.createProgram();for(const[type,src]of[[gl.VERTEX_SHADER,'attribute vec2 a;varying vec2 q;void main(){q=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0,1);}'],[gl.FRAGMENT_SHADER,FS]]){const h=gl.createShader(type);gl.shaderSource(h,src);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(h));gl.attachShader(p,h)}
gl.linkProgram(p);gl.useProgram(p);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());for(const w of['WRAP_S','WRAP_T'])gl.texParameteri(gl.TEXTURE_2D,gl['TEXTURE_'+w],gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,img);
const u=n=>gl.getUniformLocation(p,n);gl.uniform1f(u('k'),i);gl.uniform4fv(u('area'),ART[i][4]);box.insertBefore(c,img.nextSibling);
if(i===4)for(let n=0;n<14;n++){const d=document.createElement('i');d.className='petal';d.style.cssText=`left:${15+n*53%75}%;top:${8+n*29%62}%;animation-delay:${-n*.83}s;animation-duration:${7+n%5}s`;box.append(d)}
live.set(c,{gl,img,i,t:u('t'),crop:u('crop')})}catch(e){console.warn(e)}}
function frame(n){for(const[c,v]of live){if(!c.isConnected){v.gl.getExtension('WEBGL_lose_context')?.loseContext();live.delete(c);continue}
const w=c.clientWidth,h=c.clientHeight;if(!w||c.closest('[hidden]'))continue;const r=Math.min(devicePixelRatio||1,2);
if(c.width!==Math.round(w*r)){c.width=Math.round(w*r);c.height=Math.round(h*r)}c.height!==Math.round(h*r)&&(c.height=Math.round(h*r));v.gl.viewport(0,0,c.width,c.height);
const ia=v.img.naturalWidth/v.img.naturalHeight,ba=w/h,sx=Math.min(1,ba/ia),sy=Math.min(1,ia/ba);
v.gl.uniform4f(v.crop,(1-sx)/2,(1-sy)*ART[v.i][3],sx,sy);v.gl.uniform1f(v.t,still.matches?0:n/1000);v.gl.drawArrays(v.gl.TRIANGLE_STRIP,0,4)}
requestAnimationFrame(frame)}
const scan=()=>document.querySelectorAll('img.live:not([data-on])').forEach(img=>{img.dataset.on=1;img.decode().then(()=>img.isConnected&&start(img)).catch(()=>{})});
new MutationObserver(scan).observe(document.getElementById('app'),{childList:true,subtree:true});scan();requestAnimationFrame(frame)})();

// ---- Brief alignment, round 2 (loaded last, so a problem here cannot stop the app) ----
// Welcome: secondary option reads "I already have an account" (restores a backup; there is no server account).
// Settings > Account: optional email address (kept on this device) and a Log out button (back to Welcome, data kept).
(()=>{try{
const X={
w_have:['I already have an account','मेरा पहले से खाता है','Ya tengo una cuenta'],
w_have_s:['Tidemark keeps data on your device. Restore from a backup file.','Tidemark डेटा आपके डिवाइस पर रखता है। बैकअप फ़ाइल से वापस लाएँ।','Tidemark guarda los datos en tu dispositivo. Recupera desde una copia de seguridad.'],
em_l:['Email address (optional)','ईमेल पता (वैकल्पिक)','Correo electrónico (opcional)'],
em_ph:['you@example.com','you@example.com','tu@ejemplo.com'],
acc_note:['Your name and email stay on this device. Tidemark has no sign-in, so nothing is sent anywhere.','आपका नाम और ईमेल इसी डिवाइस पर रहते हैं। Tidemark में साइन-इन नहीं है, इसलिए कुछ भी कहीं नहीं भेजा जाता।','Tu nombre y tu correo se quedan en este dispositivo. Tidemark no tiene inicio de sesión, así que no se envía nada.'],
s_out:['Log out','लॉग आउट','Cerrar sesión'],
s_out_s:['Returns to the welcome screen. Your habits stay on this device.','स्वागत स्क्रीन पर लौटता है। आपकी आदतें इसी डिवाइस पर रहती हैं।','Vuelve a la pantalla de inicio. Tus hábitos se quedan en este dispositivo.']
};
for(const k in X){L.en[k]=X[k][0];L.hi[k]=X[k][1];L.es[k]=X[k][2]}
window.logout=()=>{S.welcomed=false;save();go('welcome')};
const base=settings;
settings=function(){let h=base();
const note='<p class="nt" style="margin-top:8px">'+t('acc_note'),erase='<button class="ghost left danger"';
const email='<label for="em">'+t('em_l')+'</label><input type="text" inputmode="email" id="em" maxlength="80" autocomplete="email" value="'+esc(S.email||'')+'" placeholder="'+esc(t('em_ph'))+'" onchange="S.email=this.value.trim().slice(0,80);save()">';
const out='<button class="ghost left" onclick="logout()">'+t('s_out')+'</button><p class="nt">'+t('s_out_s')+'</p>';
return h.replace(note,email+note).replace(erase,out+erase)};
render(true)
}catch(e){console.warn(e)}})();
