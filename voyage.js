// "Row on": Ayush's boat design in pure curves.
// Water edges are cubic B-splines (continuous curvature), recomputed every frame.
let vr=0;
const pts=s=>s.split(' ').map(p=>p.split(',').map(Number));
const BANDS=[
['sg','-60,1120 40,1124 112,1176 190,1225 265,1285 312,1372 362,1462 420,1540 466,1612','990,1075 900,1115 826,1178 785,1268 702,1325 620,1398 572,1498 522,1572 476,1612'],
['bl','-60,968 60,990 150,1052 255,1100 342,1162 370,1262 390,1368 428,1452 470,1535','990,895 900,990 818,1082 712,1160 622,1238 566,1312 535,1400 502,1480 470,1535'],
['gy','-60,825 50,842 165,888 250,962 272,1060 312,1138 400,1202 427,1298 428,1385 462,1480','990,718 888,805 792,948 690,1046 615,1152 542,1232 515,1330 494,1412 468,1480'],
['nv','-60,560 80,630 238,734 330,850 358,968 420,1060 462,1160 456,1280 446,1370 468,1430','990,350 870,488 732,678 642,792 620,930 570,1058 506,1160 488,1270 489,1370 470,1430']].map(b=>[b[0],pts(b[1]),pts(b[2])]);
const FLOW=['-20,690 90,735 190,795 262,872 300,950','-20,760 80,778 140,820 200,880','-10,905 100,935 190,1000 285,1075 372,1135 398,1215','-20,1040 70,1058 125,1120 205,1170 300,1225 340,1320','945,540 860,630 780,715 700,775 665,860','920,840 850,920 770,985 695,1075 640,1150 570,1205','940,990 860,1075 790,1125 735,1210 640,1275 590,1340','640,1020 590,1110 530,1180 508,1290'].map(pts);
const f1=n=>Math.round(n*10)/10;
// uniform cubic B-spline as Bezier segments, ends clamped
function spline(p,join='M'){const q=[p[0],p[0],...p,p[p.length-1],p[p.length-1]];let d=`${join}${p[0]}`;
for(let i=0;i<q.length-3;i++){const[a,b,c,e]=q.slice(i,i+4),m=(k,u,v,w,s)=>f1((u*a[k]+v*b[k]+w*c[k]+s*e[k])/6);
d+=`C${m(0,0,4,2,0)},${m(1,0,4,2,0)} ${m(0,0,2,4,0)},${m(1,0,2,4,0)} ${m(0,0,1,4,1)},${m(1,0,1,4,1)}`}return d}
// one long swell travelling down the stream, calm near the boat
const flowAt=(p,t,i)=>p.map(([x,y])=>{const k=Math.max(0,Math.min(1,(1520-y)/450)),a=y/125-t*1.25-i*.55;return[x+Math.sin(a)*11*k,y+Math.cos(a*.8+x/260)*6*k]});
const bandPath=(b,t,i)=>'M-60,-60L990,-60L'+spline(flowAt(b[2],t,i),'')+spline(flowAt(b[1],t,i).reverse(),'L')+'Z';
// single-stroke hand lettering on a 10 x 14 grid, drawn with round pens
const GL={A:'M0 14Q3 3 5 0Q7 3 10 14M2 9H8',B:'M1 0V14M1 0Q9 0 8 3.5Q8 7 1 7Q10 7 10 10.5Q10 14 1 14',C:'M9 2Q7 0 5 0Q0 0 0 7Q0 14 5 14Q8 14 9 12',D:'M1 0V14M1 0Q10 0 10 7Q10 14 1 14',E:'M9 0H1V14H9M1 7H7',F:'M9 0H1V14M1 7H7',G:'M9 2Q7 0 5 0Q0 0 0 7Q0 14 5 14Q10 14 10 8H6',H:'M1 0V14M9 0V14M1 7H9',I:'M5 0V14',K:'M1 0V14M9 0L1 8M4 5.5L9 14',L:'M1 0V14H8',M:'M0 14L1 0L5 8L9 0L10 14',N:'M1 14V0L9 14V0',O:'M5 0C-1.7 0 -1.7 14 5 14C11.7 14 11.7 0 5 0',P:'M1 14V0Q10 0 10 4Q10 8 1 8',Q:'M5 0C-1.7 0 -1.7 14 5 14C11.7 14 11.7 0 5 0M6 10L10 15',R:'M1 14V0Q10 0 10 4Q10 8 1 8M5 8L9 14',S:'M9 2Q7 0 5 0Q1 0 1 3.5Q1 6 5 7Q9 8 9 10.5Q9 14 5 14Q2 14 1 12',T:'M0 0H10M5 0V14',U:'M1 0V9Q1 14 5 14Q9 14 9 9V0',V:'M0 0L5 14L10 0',W:'M0 0L2.5 14L5 4L7.5 14L10 0',Y:'M0 0L5 7L10 0M5 7V14',Z:'M1 0H9L1 14H9'};
const WORDS=[ // text, baseline spline, cap height, colour, start time
['REFUSE INTERNAL','345,797 470,795 605,797',23,'#F7F1E4',.4],['CONSUMPTION','368,838 475,836 585,838',23,'#F7F1E4',1.1],
['NEGATIVE SELF TALK','146,822 215,880 262,935 275,1010 296,1055 316,1085',22,'#F7F1E4',1.8],
['COMPARISON WITH OTHERS','580,1170 625,1125 645,1075 650,995 668,935 730,880',18,'#F7F1E4',2.7],
['FEAR OF FAILURE','54,935 110,965 165,1010 205,1072',18,'#F7F1E4',3.6],
['STAYING IN YOUR COMFORT ZONE','560,1283 640,1250 692,1210 712,1115 750,1020 806,955',18,'#F7F1E4',4.4],
['NEGLECTING YOUR MENTAL HEALTH','12,1048 85,1090 130,1150 195,1185 270,1230 325,1315',17,'#F7F1E4',5.3],
['THE NEED TO BE PERFECT','628,1326 710,1285 780,1240 815,1180 872,1105',19,'#F7F1E4',6.2],
['CHANGE THE STATUS QUO','240,1708 462,1708 686,1708',30,'#34495A',7.1]];
const NS='http://www.w3.org/2000/svg';
function letter(svg,[text,base,size,col,at]){const guide=document.createElementNS(NS,'path');guide.setAttribute('d',spline(pts(base)));svg.append(guide);
const L=guide.getTotalLength(),adv=c=>c===' '?7:c==='I'?5.5:13.2;const total=[...text].reduce((n,c)=>n+adv(c),-3);
let s=size/14,sx=Math.min(s*1.15,L/total),u=(L-total*sx)/2,out='',n=0;
for(const c of text){const w=c==='I'?2.5:10;if(c!==' '){const mid=u+w*sx/2,a=guide.getPointAtLength(Math.max(0,mid-6)),b=guide.getPointAtLength(Math.min(L,mid+6)),p=guide.getPointAtLength(mid),r=Math.atan2(b.y-a.y,b.x-a.x)*180/Math.PI;
out+=`<path class="ink" d="${GL[c]}" pathLength="1" transform="translate(${f1(p.x)} ${f1(p.y)}) rotate(${f1(r)}) scale(${sx.toFixed(3)} ${s.toFixed(3)}) translate(${c==='I'?-5:-5} -7)" style="animation-delay:${(at+n++*.045).toFixed(2)}s" stroke="${col}" stroke-width="${((size>25?4.8:3.2)/s).toFixed(2)}"/>`}u+=adv(c)*sx}
guide.remove();svg.insertAdjacentHTML('beforeend',out)}
function boatSvg(){const hull='M471 1346C492 1346 503 1349 508 1356C530 1390 541 1432 540 1478C538 1540 508 1590 471 1620C434 1590 404 1540 402 1478C401 1432 412 1390 434 1356C439 1349 450 1346 471 1346Z',inner='M471 1359C488 1359 496 1361 500 1366C518 1397 529 1435 528 1477C526 1532 502 1575 471 1603C440 1575 416 1532 414 1477C413 1435 424 1397 442 1366C446 1361 454 1359 471 1359Z';
const oar=(l,c)=>`<g class="${c}"><path d="M${l?'468 1498L338 1557':'474 1498L604 1541'}" stroke="#4A3A36" stroke-width="4.5" stroke-linecap="round"/><path d="${l?'M347 1547C335 1546 318 1556 321 1565C325 1574 347 1565 354 1553Z':'M595 1531C607 1530 626 1538 624 1548C621 1558 598 1550 589 1540Z'}" fill="#CBD6D4" stroke="#4A3A36" stroke-width="3" stroke-linejoin="round"/></g>`;
return`<g id="bt"><path d="${hull}" fill="url(#wd)" stroke="#51352C" stroke-width="4"/><clipPath id="hc"><path d="${inner}"/></clipPath><g clip-path="url(#hc)"><rect x="400" y="1340" width="145" height="280" fill="#C88A60"/><path d="M400 1340H545V1412Q471 1420 400 1412Z" fill="#EFB084"/><path d="M400 1568Q471 1560 545 1568V1620H400Z" fill="#E9A98B"/><g stroke="#8B5841" stroke-width="2" stroke-linecap="round" opacity=".85">${[428,445,462,480,497,514].map(x=>`<path d="M${x} 1421V1466M${x} 1534V1560"/>`).join('')}<path d="M418 1383Q471 1389 524 1383M416 1418Q471 1423 526 1418M413 1442Q471 1447 529 1442M413 1469Q471 1474 529 1469M416 1531Q471 1536 526 1531M424 1562Q471 1567 518 1562M471 1470V1560" fill="none"/></g></g><path d="${inner}" fill="none" stroke="#6A4435" stroke-width="2.5"/>
${oar(1,'oarL')}${oar(0,'oarR')}<g stroke="#34434F" stroke-width="2" stroke-linejoin="round"><path d="M461 1517C457 1505 453 1486 458 1483C465 1479 470 1485 470 1495L470 1516ZM474 1516L476 1493C478 1483 486 1480 490 1486C493 1494 486 1508 483 1518Z" fill="#8E9EAA"/><path d="M450 1518Q461 1510 471 1519Q482 1510 494 1519Q486 1540 472 1534Q458 1541 450 1518Z" fill="#303E49"/><circle cx="471" cy="1529" r="11" fill="#27323B"/></g></g>`}
function voyage(){
const e=$('#m'),still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const stars=[[281,690],[380,682],[394,917],[497,886],[482,957],[450,1036],[539,1044],[496,1130],[630,682],[755,492],[826,175],[261,523],[570,1020],[120,260],[860,310]];
const grd=(id,a,b)=>`<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="500" x2="260" y2="1600"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const glow=(x,y,r,c,o)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="url(#${c})" opacity="${o}"/>`;
const soft=(id,c)=>`<radialGradient id="${id}"><stop stop-color="${c}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
e.innerHTML=`<svg id="ov" viewBox="0 0 925 2000" preserveAspectRatio="xMidYMid slice" shape-rendering="geometricPrecision" role="img" aria-label="Refuse internal consumption. Negative self talk, fear of failure, neglecting your mental health, comparison with others, staying in your comfort zone, the need to be perfect. Change the status quo.">
<defs>${grd('sg','#7F9F96','#86AB98')}${grd('bl','#678AA4','#739BAE')}${grd('gy','#6B7F8F','#718A98')}${grd('nv','#435567','#3F5264')}${soft('lt','#9DB4BE')}${soft('dk','#2B3C4E')}${soft('wm','#FFF3DF')}
<linearGradient id="wd" x1="0" x2="1"><stop stop-color="#D4925F"/><stop offset=".5" stop-color="#EFB47F"/><stop offset="1" stop-color="#CE8B5B"/></linearGradient></defs>
<rect width="925" height="2000" fill="#F9E4CA"/>${glow(462,1780,520,'wm',.5)}
${BANDS.map(b=>`<path class="bd" fill="url(#${b[0]})"/>`).join('')}
${glow(160,230,430,'lt',.12)}${glow(720,420,330,'dk',.3)}${glow(330,640,300,'dk',.22)}
${FLOW.map((d,i)=>`<path class="cur" pathLength="1000" style="animation-duration:${9+i%3*2}s;animation-delay:${-i*1.3}s"/>`).join('')}
${stars.map((s,i)=>`<circle class="glow" cx="${s[0]}" cy="${s[1]}" r="${2.4+i%3}" fill="#FBEFD2" style="animation-delay:${-i*.37}s"/>`).join('')}
<path d="M798 621C778 612 757 594 758 574C759 548 790 545 800 567C808 546 840 546 843 572C845 594 820 613 798 621Z" fill="#F7E3C3" class="bob"/>
<path d="M672 647C649 654 647 692 677 697C685 698 692 697 697 693C672 692 659 669 672 647Z" fill="#EBCF9E"/>
<g fill="none" stroke="#86A3AE" stroke-width="3.5" stroke-linecap="round" class="ripl"><path d="M318 1455C330 1475 308 1492 320 1515S322 1540 330 1550M298 1520C286 1540 292 1565 306 1580M628 1462C614 1482 634 1500 622 1522S620 1548 612 1556M648 1497C662 1522 650 1550 634 1568"/></g>
${boatSvg()}
<g class="rise" style="animation-delay:8.4s" text-anchor="middle" font-family="'Patrick Hand',cursive" fill="#6C7478" font-size="25"><text x="462" y="1760">One gentle stroke at a time,</text><text x="462" y="1792">you can leave what drains you behind.</text></g></svg><button class="btn vb" id="mc" onclick="closeM()">Step ashore</button>`;
e.classList.add('voy');e.hidden=false;e.scrollTop=0;$('#screen').inert=$('#nav').inert=true;
WORDS.forEach(w=>letter($('#ov'),w));
const bd=[...e.querySelectorAll('.bd')],cu=[...e.querySelectorAll('.cur')];
const draw=n=>{if(e.hidden||!bd[0].isConnected)return;const t=still?0:n/1000;bd.forEach((p,i)=>p.setAttribute('d',bandPath(BANDS[i],t,i)));cu.forEach((p,i)=>p.setAttribute('d',spline(flowAt(FLOW[i],t,i%4))));if(!still)vr=requestAnimationFrame(draw)};
cancelAnimationFrame(vr);draw(performance.now())}
