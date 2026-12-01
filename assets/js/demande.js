/* RSM Scouting — « POUR LES CLUBS : DEMANDE DE JOUEUR » (Labo idée 76, 29/11/2026). Le club décrit le profil (poste précis, âge, pied, taille, temps de jeu),
   obtient une présélection classée (adéquation au poste estimée, agence d'abord à égalité), coche les profils et envoie la demande à l'agence par WhatsApp. Données : window.PLAYERS. */
(function(){
'use strict';
var P=window.PLAYERS||[],C=window.CLUBS||{};
var $=function(i){return document.getElementById(i)};
function fr(){return(document.documentElement.lang||'fr').slice(0,2)==='fr'}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var POS=[['GK','Gardien','Goalkeeper'],['CB','Défenseur central','Centre-back'],['LB','Latéral gauche','Left-back'],['RB','Latéral droit','Right-back'],['DM','Milieu défensif','Defensive midfielder'],
 ['CM','Milieu central','Central midfielder'],['AM','Milieu offensif','Attacking midfielder'],['WM','Milieu excentré','Wide midfielder'],['LW','Ailier gauche','Left winger'],['RW','Ailier droit','Right winger'],['SS','Second attaquant','Second striker'],['CF','Avant-centre','Centre-forward']];
var T={fr:{pos:'Poste recherché',age:'Âge maximum',foot:'Pied',any:'Indifférent',right:'Droit',left:'Gauche',h:'Taille minimale (cm)',mins:'Temps de jeu minimum cette saison (min)',ag:'Joueurs RSM Agency seulement',
 res:'Présélection',none:'Aucun joueur ne correspond : élargissez un critère.',fit:'adéquation',club:'Votre club',ct:'Votre nom et fonction',note:'Précisions (budget, date, style…)',send:'Envoyer la demande à l’agence (WhatsApp)',
 pick:'Cochez les profils à recevoir en dossier.',y:'ans',msg1:'Bonjour RSM Agency, demande de joueur via RSM Scouting.',msg2:'Profil : ',msg3:'Profils qui nous intéressent :',src:'Adéquation au poste estimée d’après le poste déclaré, le numéro, le pied et la taille ; à confirmer sur la vidéo.'},
 en:{pos:'Position wanted',age:'Maximum age',foot:'Foot',any:'Any',right:'Right',left:'Left',h:'Minimum height (cm)',mins:'Minimum playing time this season (min)',ag:'RSM Agency players only',
 res:'Shortlist',none:'No player matches: widen a criterion.',fit:'fit',club:'Your club',ct:'Your name and role',note:'Details (budget, timing, style…)',send:'Send the request to the agency (WhatsApp)',
 pick:'Tick the profiles you want a file on.',y:'y/o',msg1:'Hello RSM Agency, player request via RSM Scouting.',msg2:'Profile: ',msg3:'Profiles we are interested in:',src:'Position fit estimated from declared position, shirt number, foot and height; to be confirmed on video.'}};
function t(k){var g=window.tr?window.tr('dm_'+k):null;return(g&&g!=='dm_'+k)?g:(T[fr()?'fr':'en'])[k]}
function fit(p,code){var m=String(p[26]||'').split(',').map(function(x){return x.split(':')}).filter(function(x){return x[0]===code})[0];return m?+m[1]:0}
var st={pos:'CF',age:99,foot:'',h:0,mins:0,ag:false,sel:{}};
function liste(){
  return P.map(function(p){return[p,fit(p,st.pos)]}).filter(function(x){var p=x[0];return x[1]>=40&&(p[4]==null?st.age>=99:p[4]<=st.age)&&(!st.foot||p[23]===st.foot||p[23]==='both')&&(!st.h||(p[22]&&p[22]>=st.h))&&(p[7]||0)>=st.mins&&(!st.ag||p[14])})
   .sort(function(a,b){return b[1]-a[1]||(b[0][14]-a[0][14])||((b[0][7]||0)-(a[0][7]||0))}).slice(0,12)}
function form(){
  var L=fr()?1:2;
  return'<div class="dm-f"><label>'+esc(t('pos'))+'<select id="dmPos">'+POS.map(function(x){var g=window.tr?window.tr('dm_p_'+x[0]):'';return'<option value="'+x[0]+'"'+(x[0]===st.pos?' selected':'')+'>'+esc(g&&g!=='dm_p_'+x[0]?g:x[L])+'</option>'}).join('')+'</select></label>'+
  '<label>'+esc(t('age'))+'<select id="dmAge">'+[[99,'—'],[30,'30'],[25,'25'],[23,'23'],[21,'21'],[19,'19']].map(function(x){return'<option value="'+x[0]+'"'+(x[0]===st.age?' selected':'')+'>'+x[1]+'</option>'}).join('')+'</select></label>'+
  '<label>'+esc(t('foot'))+'<select id="dmFoot"><option value="">'+esc(t('any'))+'</option><option value="right"'+(st.foot==='right'?' selected':'')+'>'+esc(t('right'))+'</option><option value="left"'+(st.foot==='left'?' selected':'')+'>'+esc(t('left'))+'</option></select></label>'+
  '<label>'+esc(t('h'))+'<input id="dmH" type="number" min="0" max="210" step="1" value="'+(st.h||'')+'"></label>'+
  '<label>'+esc(t('mins'))+'<input id="dmMin" type="number" min="0" step="90" value="'+(st.mins||'')+'"></label>'+
  '<label class="dm-tg"><input type="checkbox" id="dmAg"'+(st.ag?' checked':'')+'> '+esc(t('ag'))+'</label></div>'}
function draw(){
  var el=$('dmRoot');if(!el)return;var L=liste();
  var h=form()+'<h3 class="dm-h">'+esc(t('res'))+' ('+L.length+')</h3>';
  if(!L.length)h+='<p class="muted">'+esc(t('none'))+'</p>';
  else h+='<p class="small muted">'+esc(t('pick'))+'</p><div class="dm-l">'+L.map(function(x){var p=x[0],c=C[p[2]]?C[p[2]][1]:p[2];
    return'<label class="dm-c"><input type="checkbox" data-s="'+esc(p[0])+'"'+(st.sel[p[0]]?' checked':'')+'><img class="crest" src="assets/crests/'+esc(p[2])+'.png" alt=""><span><a href="joueur/'+esc(p[0])+'.html">'+esc(p[1])+'</a>'+(p[14]?' <em class="badge rsm">RSM</em>':'')+
    '<small>'+esc(c)+(p[4]!=null?' · '+p[4]+' '+esc(t('y')):'')+(p[22]?' · '+p[22]+' cm':'')+' · '+(p[7]||0)+' min</small></span><b>'+x[1]+'<small>'+esc(t('fit'))+'</small></b></label>'}).join('')+'</div>';
  h+='<div class="dm-m"><label>'+esc(t('club'))+'<input id="dmClub" type="text" maxlength="80"></label><label>'+esc(t('ct'))+'<input id="dmCt" type="text" maxlength="80"></label><label class="w">'+esc(t('note'))+'<textarea id="dmNote" rows="2" maxlength="400"></textarea></label>'+
     '<a class="btn gold" id="dmSend" target="_blank" rel="noopener" href="#">'+esc(t('send'))+'</a></div><p class="src">'+esc(t('src'))+'</p>';
  var keep={club:($('dmClub')||{}).value||'',ct:($('dmCt')||{}).value||'',note:($('dmNote')||{}).value||''};
  el.innerHTML=h;$('dmClub').value=keep.club;$('dmCt').value=keep.ct;$('dmNote').value=keep.note;bind();lien()}
function lien(){
  var a=$('dmSend');if(!a)return;var L=fr()?1:2,px=POS.filter(function(x){return x[0]===st.pos})[0],g0=window.tr?window.tr('dm_p_'+px[0]):'',po=(g0&&g0!=='dm_p_'+px[0])?g0:px[L];
  var crit=[po,st.age<99?('≤ '+st.age+' '+t('y')):'',st.foot?t(st.foot):'',st.h?('≥ '+st.h+' cm'):''].filter(Boolean).join(', ');
  var sel=P.filter(function(p){return st.sel[p[0]]}).map(function(p){return'- '+p[1]+' ('+(C[p[2]]?C[p[2]][1]:p[2])+') '+location.origin+location.pathname.replace(/[^/]*$/,'')+'joueur/'+p[0]+'.html'});
  var txt=[t('msg1'),($('dmClub').value?t('club')+' : '+$('dmClub').value:''),($('dmCt').value?$('dmCt').value:''),t('msg2')+crit,($('dmNote').value?$('dmNote').value:''),sel.length?t('msg3'):'',sel.join('\n')].filter(Boolean).join('\n');
  a.href=(window.RSM_WA||'https://wa.me/22678228232')+'?text='+encodeURIComponent(txt)}
function bind(){
  $('dmPos').onchange=function(){st.pos=this.value;draw()};$('dmAge').onchange=function(){st.age=+this.value;draw()};$('dmFoot').onchange=function(){st.foot=this.value;draw()};
  $('dmH').onchange=function(){st.h=+this.value||0;draw()};$('dmMin').onchange=function(){st.mins=+this.value||0;draw()};$('dmAg').onchange=function(){st.ag=this.checked;draw()};
  Array.prototype.forEach.call(document.querySelectorAll('#dmRoot [data-s]'),function(c){c.onchange=function(){if(c.checked)st.sel[c.dataset.s]=1;else delete st.sel[c.dataset.s];lien()}});
  ['dmClub','dmCt','dmNote'].forEach(function(i){$(i).oninput=lien})}
function css(){var s=document.createElement('style');s.textContent='.dm-f{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,190px),1fr));gap:10px 14px}.dm-f label,.dm-m label{display:flex;flex-direction:column;gap:4px;font-size:13px;font-weight:600}'
 +'.dm-f select,.dm-f input,.dm-m input,.dm-m textarea{font:inherit;padding:7px 9px;border:1px solid var(--line,#ccc);border-radius:8px;background:var(--card,#fff);color:inherit}.dm-tg{flex-direction:row!important;align-items:center;gap:8px!important}'
 +'.dm-h{margin:18px 0 6px}.dm-l{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:8px}.dm-c{display:grid;grid-template-columns:auto 22px 1fr auto;gap:8px;align-items:center;border:1px solid var(--line,#ddd);border-radius:10px;padding:8px 10px;cursor:pointer}'
 +'.dm-c small{display:block;opacity:.7;font-size:12px}.dm-c b{font-size:20px;text-align:right}.dm-c b small{font-weight:500}.dm-c .crest{width:22px;height:22px}.dm-m{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:10px 14px;margin-top:16px;align-items:end}.dm-m .w{grid-column:1/-1}';
 document.head.appendChild(s)}
document.addEventListener('DOMContentLoaded',function(){css();draw();var s=$('lang');if(s)s.addEventListener('change',function(){setTimeout(draw,80)})});
})();
