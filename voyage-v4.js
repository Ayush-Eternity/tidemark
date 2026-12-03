// Translates the voyage button and honours the in-app "Reduce motion" switch.
const voyageBase=voyage;
voyage=function(){
voyageBase();
document.querySelector('#m .vb').textContent=t('vo_ok');
if(document.documentElement.hasAttribute('data-rm'))cancelAnimationFrame(vr);
};
