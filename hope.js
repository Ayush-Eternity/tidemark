// Twelve hope moments, drawn in the same flowing style as the boat design
const ART=[
['First light','Today does not need yesterday’s permission.'],['Set sail','You can change direction with one small turn.'],
['The lighthouse','Hard nights are real. So is the morning after them.'],['Golden branch','Growth is quiet until suddenly it is everywhere.'],
['Soft heart','Speak to yourself the way you would to a friend.'],['Paper boat','Small and light still floats.'],
['Lift','Let one heavy thought go. See how high you rise.'],['New leaf','You are allowed to begin again, as often as you need.'],
['Night crossing','Even in the dark, you are still moving forward.'],['Kite weather','Hope likes a little wind.'],
['The whole sky','Joy can be small: a breath, a window, a bit of blue.'],['Open water','A better chapter can start on an ordinary day.']];
let UID=0;
function art(i,small){
const u='h'+(++UID);let seed=i*733+29;const rnd=(a,b=0)=>{seed=seed*16807%2147483647;return b+seed/2147483647*(a-b)};
const dusk=[2,8].includes(i),sky=dusk?'#425567':['#F6D9C0','#BFD6D6','','#C7DAD3','#F2CFC0','#F9E4CA','#B5CFD8','#F7E2BB','','#BCD5D8','#F5D5C4','#F3C9AC'][i];
const P=(d,f,x='')=>`<path d="${d}" fill="${f}" ${x}/>`,L=(d,c,w,x='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`,C=(x,y,r,f,e='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e}/>`;
const cols=dusk?['#6F8391','#6E97AE','#82A795','#F9E4CA']:['#82A795','#6E97AE','#6F8391','#425567'];
const bands=cols.map((c,k)=>{const y=228+k*38,a=rnd(26,12),s=rnd(40,-40),d=`M-60 ${y}C${20+s} ${y-a} ${80+s} ${y+a} ${150+s} ${y}S${280+s} ${y-a} 360 ${y+4}`;
return`<g class="${k%2?'w2':'w1'}">${P(d+'V440H-60Z',c)}${[9,21].map(o=>L(d,'#F6F1E6',1.1,`transform="translate(0 ${o})" stroke-dasharray="${rnd(34,14)} ${rnd(80,35)}" opacity=".55" class="cur2"`)).join('')}</g>`}).join('');
const heart=(x,y,s,c='#F7E3C3')=>`<g transform="translate(${x} ${y}) scale(${s})">${P('M0 30C-42 4 -34 -28 -16 -26Q-4 -25 0 -13Q5 -26 18 -25C37 -23 40 6 0 30Z',c)}</g>`;
const moon=(x,y)=>P(`M${x} ${y}c-20 12 -18 48 22 46c-24-4-33-27-22-46Z`,'#EBCF9E');
const sun=(x,y,r,c='#F3B987')=>C(x,y,r*1.5,c,'opacity=".28" class="glow"')+C(x,y,r,c);
const boat=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><g class="bob">${P('M-22 -66H22Q46 -30 48 8Q42 52 0 84Q-42 52 -48 8Q-46 -30 -22 -66Z','#E7A671','stroke="#4A3028" stroke-width="3"')}${L('M-38 -26H38M-43 6H43M-39 34H39','#7B4630',2.5)}${L('M-4 10L-84 40M4 10L84 40','#4A3A34',3.5)}${C(0,16,11,'#2F3B45')}</g></g>`;
const star=dusk?[...Array(26)].map(()=>C(rnd(300),rnd(210),rnd(2,.7),'#FBEFD2','class="glow"')).join(''):'';
const m=[
()=>sun(150,200,46),
()=>sun(232,70,24)+`<g class="bob">${P('M146 78C100 120 92 170 96 214L146 208Z','#FDF1DF')}${P('M158 100C196 134 208 175 206 213L158 208Z','#E59A7F')}${L('M152 70V232','#4A3A34',3)}${P('M82 224Q150 240 224 222Q206 264 182 266H120Q94 258 82 224Z','#C9885A','stroke="#4A3028" stroke-width="3"')}</g>`,
()=>moon(60,55)+P('M205 108L-20 60V170Z','#F7E3C3','opacity=".2" class="glow"')+P('M188 250L196 122H218L228 250Z','#F9E4CA')+P('M193 160H221L222 184H192ZM190 205H224L226 228H189Z','#D98B76')+P('M196 100H218V122H196Z','#F2C77E')+P('M190 102Q207 74 224 102Z','#2F3E4C'),
()=>L('M320 40C220 60 160 120 80 190M214 80Q200 140 150 190','#5E7F66',4)+`<g class="sway">${[...Array(70)].map((_,k)=>{const t=k%24/24;return C(300-t*210+rnd(22,-22),52+t*135+rnd(26,-18),rnd(7,3.5),k%3?'#EFC15F':'#E5A944')}).join('')}</g>`,
()=>`<g class="breath">${heart(150,128,2.5,'#E59A8C')}</g>`+heart(232,62,.6,'#F9E4CA')+heart(66,205,.45,'#E59A8C'),
()=>sun(76,86,27)+`<g class="bob">${P('M70 212Q150 224 232 210L194 254H108Z','#FFF8EC')}${P('M108 214L152 132L194 215Z','#F1E0C6')}${L('M152 134L148 252','#CBB294',1.2)}</g>`,
()=>`<g class="bob">${P('M150 38C84 38 64 102 94 148Q122 182 137 198H163Q178 182 206 148C236 102 216 38 150 38Z','#E59A7F')}${P('M150 38C116 52 112 140 139 198H161C188 140 184 52 150 38Z','#F2D08F')}${L('M139 198L141 217M161 198L159 217','#4A3A34',1.5)}${P('M135 216H165L161 238H139Z','#B47B55')}</g>`,
()=>sun(150,112,54,'#F0C77C')+L('M150 244C136 208 158 180 150 138','#5E7F66',6)+`<g class="sway">${P('M150 177C115 185 82 160 82 124C125 118 152 142 150 177Z','#82A795')}${P('M150 148C147 100 180 76 226 82C224 128 190 154 150 148Z','#9DBB92')}</g>`,
()=>moon(228,48)+boat(146,262,.9)+heart(72,82,.55),
()=>sun(58,66,22)+`<g class="bob">${P('M188 45L238 112L184 188L134 112Z','#E59A7F')}${P('M188 45L184 188L134 112Z','#F2C79E')}${L('M184 188C132 222 214 232 166 262','#425567',1.5)}${heart(176,228,.28,'#E5A944')}</g>`,
()=>['#D98B7C','#E9AE7E','#F0CD85','#9DBB92','#7FA3B8'].map((c,k)=>L(`M${28+k*15} 250C${28+k*15} ${68+k*20} ${272-k*15} ${68+k*20} ${272-k*15} 250`,c,13)).join(''),
()=>sun(150,188,40,'#F7E3C3')+boat(150,288,.72)+L('M60 92q9-9 18 0q9-9 18 0M200 66q7-7 14 0q7-7 14 0','#425567',2)][i];
// boats sit on the water, everything else rises behind it
const front=[8,11].includes(i);
return`<svg viewBox="0 0 300 380" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${ART[i][0]} artwork"><rect width="300" height="380" fill="${sky}"/>${star}${small?'':`<filter id="${u}e" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".08" numOctaves="3"/><feDisplacementMap in="SourceGraphic" scale="6" xChannelSelector="R" yChannelSelector="G"/></filter>`}<g ${small?'':`filter="url(#${u}e)"`}>${front?bands+m():m()+bands}</g>${small?'':`<filter id="${u}"><feTurbulence type="fractalNoise" baseFrequency=".7 .45" numOctaves="2"/><feColorMatrix values="0 0 0 0 .5 0 0 0 0 .45 0 0 0 0 .4 0 0 0 .7 -.25"/></filter><rect width="300" height="380" filter="url(#${u})" opacity=".4"/>`}</svg>`}
