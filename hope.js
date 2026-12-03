// Hope moments: Ayush's paintings (made with Nano Banana). Motion lives in live.js
// title, line, file, vertical focus when cropped
const ART=[
['Paper boat','Small and light still floats.','paper-boat',.56],
['Heart island','Speak to yourself the way you would to a friend.','heart-island',.58],
['New leaf','You are allowed to begin again, as often as you need.','sprout',.68],
['Lift','Let one heavy thought go. See how high you rise.','balloon',.34],
['Golden branch','Growth is quiet until suddenly it is everywhere.','mimosa',.44],
['The lighthouse','Hard nights are real. So is the morning after them.','lighthouse',.45]];
const SRC=n=>(window.ART_DATA||{})[n]||`art/${n}.jpg`;
const art=(i,small)=>`<img class="paint${small?'':' live'}" data-i="${i}" src="${SRC(ART[i][2])}" style="object-position:50% ${ART[i][3]*100}%" alt="${ART[i][0]}">`;
