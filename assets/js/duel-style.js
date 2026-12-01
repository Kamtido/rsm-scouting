/* RSM Scouting — COMPARATEUR DE STYLE À DEUX JOUEURS (Labo idée 84, 29/11/2026). Données : window.COMME.joueurs (centiles par critère dans le groupe de poste,
   minutes, part du jeu observée sur nos vidéos). Radar superposé + barres critère par critère + écart ; la part observée est affichée en clair pour chaque joueur. */
(function(){
'use strict';
var D=(window.COMME||{}).joueurs||[];
var tr=function(k,v,d){var s=window.tr?window.tr(k,v):k;return(!s||s===k)?d:s};
function fr(){return(document.documentElement.lang||'fr').slice(0,2)==='fr'}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var CRIT_FR={aeriens90:'Duels aériens',passes_courtes90:'Passes courtes',passes90:'Passes',passes_longues90:'Passes longues',interceptions90:'Interceptions',tacles90:'Tacles',dribbles90:'Dribbles',tirs90:'Tirs',duels_def90:'Duels défensifs',duels_aeriens90:'Duels aériens',passes_avant90:'Passes vers l’avant',degagements90:'Dégagements',relances90:'Relances'};
var CRIT_EN={aeriens90:'Aerial duels',passes_courtes90:'Short passes',passes90:'Passes',passes_longues90:'Long passes',interceptions90:'Interceptions',tacles90:'Tackles',dribbles90:'Dribbles',tirs90:'Shots',duels_def90:'Defensive duels',duels_aeriens90:'Aerial duels',passes_avant90:'Forward passes',degagements90:'Clearances',relances90:'Distribution'};
function lab(c){var t=tr('cm_c_'+c,null,null);return t?t.replace(/ ?\/90$/,''):((fr()?CRIT_FR:CRIT_EN)[c]||c)}
function X(k,f,e){var t=tr('ds_'+k,null,null);return t||(fr()?f:e)}
var st={a:-1,b:-1};
function radar(K,A,B){var n=K.length,R=92,cx=120,cy=120;if(n<3)return'';
  function pt(v,i){var a=-Math.PI/2+2*Math.PI*i/n,r=R*Math.max(0,Math.min(100,v||0))/100;return[(cx+r*Math.cos(a)).toFixed(1),(cy+r*Math.sin(a)).toFixed(1)]}
  var g='';[25,50,75,100].forEach(function(l){g+='<polygon points="'+K.map(function(_,i){return pt(l,i).join(',')}).join(' ')+'" fill="none" stroke="currentColor" stroke-opacity=".15"/>'});
  K.forEach(function(k,i){var p=pt(118,i);g+='<text x="'+p[0]+'" y="'+p[1]+'" font-size="9" text-anchor="middle" fill="currentColor" opacity=".75">'+esc(lab(k))+'</text>'});
  function poly(M,col){return'<polygon points="'+K.map(function(k,i){return pt(M[k],i).join(',')}).join(' ')+'" fill="'+col+'" fill-opacity=".25" stroke="'+col+'" stroke-width="2"/>'}
  return'<svg viewBox="-20 -10 280 260" class="ds-rad" role="img" aria-label="radar">'+g+poly(A,'#C8102E')+poly(B,'#2b6c96')+'</svg>'}
function draw(){
  var el=document.getElementById('duelStyle');if(!el||D.length<2)return;
  var L=D.filter(function(x){return x.c&&Object.keys(x.c).length>=3});if(L.length<2){el.innerHTML='';return}
  if(st.a<0){st.a=Math.max(0,L.map(function(x){return!!x.ag}).indexOf(true));st.b=-1}
  if(st.b<0){st.b=L.map(function(x,j){return j!==st.a&&x.po===L[st.a].po&&x.eq!==L[st.a].eq}).indexOf(true);if(st.b<0)st.b=st.a===0?1:0}
  if(st.a>=L.length)st.a=0;if(st.b>=L.length)st.b=Math.min(1,L.length-1);
  var A=L[st.a],B=L[st.b],K=Object.keys(A.c).filter(function(k){return B.c[k]!=null});
  function opt(i){return L.map(function(x,j){return'<option value="'+j+'"'+(j===i?' selected':'')+'>'+esc(x.n)+(x.ag?' (RSM)':'')+(x.po?' · '+esc(x.po):'')+'</option>'}).join('')}
  function obs(x){var p=x.obs!=null?x.obs:null;return(fr()?'observé : ':'observed: ')+(p!=null?p.toLocaleString(fr()?'fr':'en')+' % '+(fr()?'de son temps de jeu':'of his playing time'):'—')+(x.ms?' · '+x.ms+' min':'')}
  var h='<div class="ds-bar"><label><span class="ds-dot" style="background:#C8102E"></span><select id="dsA">'+opt(st.a)+'</select></label><span class="ds-vs">vs</span><label><span class="ds-dot" style="background:#2b6c96"></span><select id="dsB">'+opt(st.b)+'</select></label></div>';
  if(A.po&&B.po&&A.po!==B.po)h+='<p class="ds-warn">'+esc(X('pos','Postes différents : chaque centile est calculé dans son propre groupe de poste, la comparaison reste indicative.','Different positions: each percentile is computed within its own position group; comparison is indicative.'))+'</p>';
  if(K.length<3){h+='<p class="ds-warn">'+esc(X('few','Pas assez de critères communs (moins de 3).','Not enough common criteria (fewer than 3).'))+'</p>';el.innerHTML=h;bind();return}
  var dif=K.map(function(k){return[k,A.c[k]-B.c[k]]}).sort(function(x,y){return Math.abs(y[1])-Math.abs(x[1])});
  var proche=Math.round(100-K.reduce(function(s,k){return s+Math.abs(A.c[k]-B.c[k])},0)/K.length);
  h+='<div class="ds-g">'+radar(K,A.c,B.c)+'<div><div class="ds-score"><b>'+proche+' %</b> '+esc(X('score','de style commun (écart moyen des centiles)','shared style (mean percentile gap)'))+'</div>';
  h+=K.map(function(k){var a=Math.round(A.c[k]),b=Math.round(B.c[k]);return'<div class="ds-r"><span>'+esc(lab(k))+'</span><span class="ds-t"><i style="width:'+a+'%;background:#C8102E"></i></span><b>'+a+'</b><span class="ds-t"><i style="width:'+b+'%;background:#2b6c96"></i></span><b>'+b+'</b></div>'}).join('');
  var g=dif[0];h+='<p class="ds-n">'+esc(X('gap','Plus grand écart : ','Biggest gap: ')+lab(g[0])+' ('+(g[1]>0?A.n:B.n)+' +'+Math.abs(Math.round(g[1]))+')')+'</p></div></div>';
  h+='<p class="ds-lim">'+esc(X('lim','Comparaison sur le jeu observé : centiles dans le groupe de poste de la ligue, par 90 minutes.','Comparison on observed play: percentiles within the league position group, per 90 minutes.'))+'</p>';
  el.innerHTML=h;bind()}
function bind(){var a=document.getElementById('dsA'),b=document.getElementById('dsB');
  if(a)a.onchange=function(){st.a=+a.value;draw()};if(b)b.onchange=function(){st.b=+b.value;draw()}}
function css(){var s=document.createElement('style');s.textContent='.ds-bar{display:flex;flex-wrap:wrap;gap:10px;align-items:center}.ds-bar label{display:flex;align-items:center;gap:6px}.ds-bar select{max-width:72vw}.ds-dot{width:12px;height:12px;border-radius:50%;display:inline-block}.ds-vs{font-weight:800;opacity:.6}'
 +'.ds-obs{display:flex;flex-wrap:wrap;gap:6px 18px;font-size:12.5px;opacity:.8;margin:8px 0}.ds-warn{font-size:13px;color:#b5860b}.ds-g{display:grid;grid-template-columns:minmax(0,260px) minmax(0,1fr);gap:16px;align-items:center}@media(max-width:640px){.ds-g{grid-template-columns:minmax(0,1fr)}}'
 +'.ds-rad{width:100%;max-width:300px;color:inherit}.ds-score{margin-bottom:8px}.ds-score b{font-size:24px}.ds-r{display:grid;grid-template-columns:minmax(90px,1fr) 2fr 28px 2fr 28px;gap:6px;align-items:center;font-size:13px;margin:3px 0}'
 +'.ds-t{height:8px;background:rgba(127,127,127,.2);border-radius:4px;overflow:hidden}.ds-t i{display:block;height:100%}.ds-n,.ds-lim{font-size:12.5px;opacity:.8}';document.head.appendChild(s)}
document.addEventListener('DOMContentLoaded',function(){css();draw();var s=document.getElementById('lang');if(s)s.addEventListener('change',function(){setTimeout(draw,80)})});
var old=window.__rerender;window.__rerender=function(){if(old)old();draw()};
})();
