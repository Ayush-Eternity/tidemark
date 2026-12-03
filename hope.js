// Original artwork and lines for Tidemark's hope moments
const R=(x,y,w,h,c,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" ${e}/>`,
O=(x,y,r,c,e='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${e}/>`,
P=(d,c,e='')=>`<path d="${d}" fill="${c}" ${e}/>`,
L=(d,c,w=3)=>P(d,'none',`stroke="${c}" stroke-width="${w}" stroke-linecap="round"`);
const wave=(y,c,a=14,cls='w1')=>`<g class="${cls}">${P(`M-300 ${y}q75 ${-a} 150 0${' t150 0'.repeat(5)}V420H-300Z`,c)}</g>`;
const sea=(y=250)=>wave(y,'#8CC9D3')+wave(y+34,'#4FA3B8',18,'w2')+wave(y+78,'#2E7A94',12);
const sun=(x,y,r,c='#FFC95C')=>`<g class="glow">${O(x,y,r*1.7,c,'opacity=".18"')}${O(x,y,r*1.3,c,'opacity=".3"')}</g>${O(x,y,r,c)}`;
const sky=(a,b,i)=>`<defs><linearGradient id="s${i}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs>${R(0,0,300,380,`url(#s${i})`)}`;
const bird=(x,y)=>L(`M${x} ${y}q7-8 14 0q7-8 14 0`,'#35606E',2);
const flowers=(pts,c,r)=>pts.map(([x,y],i)=>`<g class="sway" style="animation-delay:${-i*.4}s">${[0,72,144,216,288].map(a=>O(x+Math.cos(a*Math.PI/180)*r,y+Math.sin(a*Math.PI/180)*r,r,c)).join('')}${O(x,y,r*.6,'#FFE08A')}</g>`).join('');
const boat=(x,y,s,sail='#FFF8EC')=>`<g class="bob"><g transform="translate(${x} ${y}) scale(${s})">${P('M0-92V-8H-52Z',sail)}${P('M6-74V-8H46Z','#F28C6F')}${L('M3-96V0','#6B4A36')}${P('M-60 0H62L42 24H-38Z','#B8664A')}</g></g>`;
const ART=[
['First light','Today does not need yesterday’s permission.','#FFD9B0','#FFF3DC',()=>sun(150,235,55)+bird(60,90)+bird(105,70)+sea(240)],
['Set sail','You can change direction with one small turn.','#BFE6F2','#FFF5E1',()=>sun(235,75,30)+sea(265)+boat(145,265,1.15)],
['The lighthouse','Hard nights are real. So is the morning after them.','#33547A','#F4B99A',()=>P('M205 120L0 60V170Z','#FFE9A8','opacity=".45" class="glow"')+P('M190 280L200 130H228L240 280Z','#FFF6E8')+R(196,175,36,24,'#E9765B')+R(193,225,43,24,'#E9765B')+R(198,108,32,24,'#FFD66B')+P('M194 108L214 88L234 108Z','#2F4858')+sea(275)],
['Golden branch','Growth is quiet until suddenly it is everywhere.','#9FD3EA','#E9F7F4',()=>L('M310 40Q200 80 90 190M230 76Q220 140 170 215M160 124Q110 110 55 125','#4E7D55',5)+[...Array(60)].map((_,i)=>{const t=(i%20)/20;return O(280-t*210+(i*37%31)-15,60+t*130+(i*53%47)-20,5+i%4,i%3?'#FFD23F':'#F7B500')}).join('')+sea(305)],
['A warm wall','Rest is part of the journey, not a step back.','#A9DCF0','#FDF1E0',()=>sun(60,70,28)+P('M40 250H300V380H40Z','#EBCB9C')+`<g class="breath">${P('M95 250q5-62 70-62t72 62Z','#E9A15F')}${O(112,220,36,'#F0B274')}${P('M80 205L82 168L106 188ZM120 186L144 167L145 205Z','#F0B274')}${L('M94 218q7 6 14 0M120 218q7 6 14 0M110 233q4 4 8 0','#5C3A26',2.5)}${L('M232 246q35 8 22 38','#E9A15F',12)}</g>`+flowers([[262,60],[232,88],[280,108],[205,52],[255,135]],'#F6A5B5',10)],
['Paper boat','Small and light still floats.','#FFE3C4','#E3F4F1',()=>sun(80,100,34,'#FF9F7A')+sea(235)+`<g class="bob">${P('M70 235H235L195 280H108Z','#FFFDF7')}${P('M108 235L152 160L196 235Z','#E9C9A4')}</g>`],
['Lift','Let one heavy thought go. See how high you rise.','#8FCBEA','#FFF0DA',()=>`<g class="bob">${P('M150 55C75 55 62 140 130 205H170C238 140 225 55 150 55Z','#F28C6F')}${P('M150 55C115 70 115 150 137 205H163C185 150 185 70 150 55Z','#FFD66B')}${L('M132 205L138 232M168 205L162 232','#6B4A36',2)}${R(134,230,32,24,'#9A6A48','rx="5"')}</g>`+bird(45,120)+sea(300)],
['New leaf','You are allowed to begin again, as often as you need.','#FFF0C9','#FDE0CF',()=>sun(150,120,62,'#FFD66B')+P('M0 305Q150 235 300 305V380H0Z','#B98563')+L('M150 270Q145 220 152 175','#4E8A5C',7)+`<g class="sway">${P('M150 205Q85 200 75 145Q140 140 150 205Z','#6FB58A')}${P('M151 185Q170 115 235 118Q225 185 151 185Z','#8FCB8E')}</g>`],
['Night crossing','Even in the dark, you are still moving forward.','#182C4A','#456E86',()=>[...Array(34)].map((_,i)=>O(i*97%300,i*53%200,1+i%2*.8,'#FFF4CF','class="glow"')).join('')+O(220,75,32,'#FFEDB8')+O(235,65,29,'#243B5A')+sea(260)+boat(115,262,.75,'#FFE9C2')],
['Kite weather','Hope likes a little wind.','#A6DDF2','#FFF6DD',()=>`<g class="bob">${P('M185 55L235 115L185 190L135 115Z','#F28C6F')}${P('M185 55V190L135 115Z','#FFB38F')}${L('M185 190Q150 240 180 265T120 330','#35606E',2)}${P('M168 230l-18-8v16ZM168 230l18-8v16Z','#FFC95C')}</g>`+sun(55,65,26)+P('M0 320Q90 260 190 325T300 300V380H0Z','#8CC79A')],
['The whole sky','Joy can be small: a breath, a window, a bit of blue.','#FFC9A8','#CBEAF0',()=>['#F58F7C','#FFB86B','#FFDC78','#9FD3A8','#83BFD8'].map((c,i)=>L(`M${35+i*14} 260A${115-i*14} ${115-i*14} 0 0 1 ${265-i*14} 260`,c,14)).join('')+sea(260)],
['Open water','A better chapter can start on an ordinary Wednesday.','#FFB08A','#FFE9B8',()=>sun(150,190,44,'#FFF0B0')+P('M0 240L70 170L135 240ZM190 240L250 190L300 235V240Z','#7C8F9E')+sea(240)+R(142,252,16,5,'#FFF0B0','class="glow"')+R(128,270,44,5,'#FFF0B0','class="glow"')+bird(200,95)]
];
const art=i=>{const a=ART[i];return`<svg viewBox="0 0 300 380" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${a[0]} artwork">${sky(a[2],a[3],i)}${a[4]()}</svg>`};
