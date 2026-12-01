/* RSM Scouting — page « Un joueur comme… » : montage de l'interface commune comme-ui.js (photos, écussons, jauge, radar, filtres, message client). */
(function(){
'use strict';
function init(){
  var el=document.getElementById('cmRoot');if(!el||!window.RSMComme)return;
  var A=window.RSM_AGENCY_BASE||'https://rsmagency.fr/';
  var m=window.RSMComme.mount(el,{data:window.COMME||{refs:[],joueurs:[]},t:function(k,v){return window.tr?window.tr('cm_'+k,v):k},agencyBase:A,scoutBase:'',crestBase:'',site:'scouting',
    shareUrl:'https://rsm-scouting.vercel.app/comme.html',otherUrl:A+'un-joueur-comme.html'});
  window.__rerender=m.refresh}
if(document.readyState!=='loading')init();else document.addEventListener('DOMContentLoaded',init);
})();
