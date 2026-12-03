// Hope moments: Ayush's paintings (made with Nano Banana). Motion lives in live.js
// title, line, file, vertical focus when cropped, trimmed area of the original painting (motion is mapped on the original)
const ART=[
['Paper boat','Small and light still floats.','paper-boat',0.55,[0.0000,0.0000,1.0000,1.0000]],
['Heart island','Speak to yourself the way you would to a friend.','heart-island',0.65,[0.0781,0.0770,0.8464,0.8532]],
['New leaf','You are allowed to begin again, as often as you need.','sprout',0.8,[0.0859,0.0654,0.8333,0.8590]],
['Lift','Let one heavy thought go. See how high you rise.','balloon',0.26,[0.0859,0.0698,0.8307,0.8663]],
['Golden branch','Growth is quiet until suddenly it is everywhere.','mimosa',0.45,[0.0807,0.0625,0.8385,0.8779]],
['The lighthouse','Hard nights are real. So is the morning after them.','lighthouse',0.5,[0.0833,0.0828,0.8411,0.8445]]];
const SRC=n=>(window.ART_DATA||{})[n]||`art/${n}.jpg`;
const art=(i,small)=>`<img class="paint${small?'':' live'}" data-i="${i}" src="${SRC(ART[i][2])}" style="object-position:50% ${ART[i][3]*100}%" alt="${ART[i][0]}">`;
