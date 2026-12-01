/* « Un joueur comme… » — interface commune RSM Agency + RSM Scouting (21/11/2026). Aucune image téléchargée : photos = images déjà publiées sur les deux sites (repli : initiales).
   RSMComme.mount(el, {data, t(nom, vars), agencyBase, scoutBase, crestBase, agencyPage, scoutPage, site}) ; .refresh() après un changement de langue. */
(function(){
'use strict';
var ALL=['tirs90','dribbles90','passes90','passes_longues90','passes_courtes90','interceptions90','tacles90','aeriens90'];
var CRIT=['tirs90','dribbles90','passes90','passes_longues90','passes_courtes90','interceptions90','tacles90','aeriens90'];
var CLUB={real:'real-du-faso',cffeb:'cffeb',usfa:'usfa'};
var HUE={milieu:152,'défenseur':212,attaquant:2,gardien:42};
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function ini(n){var p=String(n).split(/\s+/);return((p[0]||'')[0]||'')+((p.length>1?p[p.length-1]:'')[0]||'')}
function css(){
  if(document.getElementById('cmx-css'))return;var s=document.createElement('style');s.id='cmx-css';
  s.textContent='.cmx{--cr:#C8102E;--or:#FCD116;--ink:#14171C;--mu:#6b6252;--bg:#fff;--ln:#e6dcc3;--soft:#faf6ea;font-family:inherit;color:var(--ink)}'+
  '.cmx.dk{--ink:#eceff3;--mu:#a8b0bb;--bg:#171b22;--ln:#2c3440;--soft:#1d232c}.cmx *{box-sizing:border-box}'+
  '.cmx-bar{display:flex;flex-wrap:wrap;gap:12px;align-items:flex-end;margin:6px 0 14px}.cmx-bar label{display:block;font:700 11px system-ui;letter-spacing:.06em;text-transform:uppercase;color:var(--cr);margin-bottom:4px}'+
  '.cmx select{min-width:240px;padding:10px 12px;border-radius:10px;border:1px solid var(--ln);font-size:15px;background:var(--bg);color:var(--ink)}'+
  '.cmx-tg{display:inline-flex;align-items:center;gap:7px;font-size:13.5px;color:var(--ink);cursor:pointer;padding:8px 12px;border:1px solid var(--ln);border-radius:999px;background:var(--bg)}.cmx-tg input{accent-color:var(--cr)}'+
  '.cmx-hero{display:grid;grid-template-columns:auto 1fr auto;gap:18px;align-items:center;background:linear-gradient(135deg,#14171C,#3a0a14);color:#fff;border-radius:18px;padding:18px 20px;margin-bottom:16px;border-bottom:4px solid var(--or)}'+
  '.cmx-av{width:84px;height:84px;border-radius:50%;display:flex;align-items:center;justify-content:center;font:800 28px system-ui;color:#fff;background:hsl(var(--h),52%,34%);border:3px solid var(--or);flex:none;overflow:hidden;position:relative}.cmx-av img{width:100%;height:100%;object-fit:cover;object-position:top;position:absolute;inset:0}'+
  '.cmx-hero h2{margin:0;font-size:26px;line-height:1.1}.cmx-hero .s{color:#d8cfb8;font-size:13.5px;margin:6px 0 0}.cmx-chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}'+
  '.cmx-chip{font:600 12px system-ui;padding:4px 10px;border-radius:999px;background:#ffffff22;color:#fff}.cmx-chip.g{background:#1f7a4a}.cmx-chip.w{background:#ffffff14;color:#cfc7b4}'+
  '.cmx-radar{width:150px;height:150px}'+
  '.cmx h3.cmx-h{margin:18px 0 10px;font-size:18px}'+
  '.cmx-pod{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:14px}'+
  '.cmx-c{position:relative;background:var(--bg);border:1px solid var(--ln);border-radius:16px;overflow:hidden;display:flex;flex-direction:column;cursor:pointer;transition:transform .15s,box-shadow .15s}.cmx-c:hover{transform:translateY(-2px);box-shadow:0 8px 22px #0002}.cmx-c.on{outline:3px solid var(--or)}'+
  '.cmx-ph{height:190px;background:linear-gradient(160deg,hsl(var(--h),45%,30%),#14171C);display:flex;align-items:center;justify-content:center;position:relative;overflow:hidden}.cmx-ph img.p{position:absolute;z-index:1;inset:0;width:100%;height:100%;object-fit:cover;object-position:top}.cmx-ph .i{position:relative;z-index:0}.cmx-ph .i{font:800 54px system-ui;color:#ffffffcc}'+
  '.cmx-rk{position:absolute;top:10px;left:10px;background:var(--or);color:#14171C;font:800 13px system-ui;padding:4px 10px;border-radius:999px}.cmx-cr{position:absolute;top:8px;right:10px;width:34px;height:34px;object-fit:contain;filter:drop-shadow(0 1px 3px #0008)}'+
  '.cmx-rsm{position:absolute;bottom:10px;left:10px;background:var(--cr);color:#fff;font:800 11px system-ui;padding:3px 9px;border-radius:6px;letter-spacing:.06em}'+
  '.cmx-body{padding:12px 14px 14px;display:flex;flex-direction:column;gap:8px}.cmx-nm{font-size:17px;font-weight:800;line-height:1.15}.cmx-nm a{color:inherit;text-decoration:none}.cmx-nm a:hover{text-decoration:underline}.cmx-s{font-size:12.5px;color:var(--mu)}'+
  '.cmx-g{position:absolute;right:12px;bottom:-26px;width:62px;height:62px;filter:drop-shadow(0 2px 4px #0004)}.cmx-ind{position:absolute;right:12px;bottom:10px;background:var(--or);color:#14171C;font:800 11px system-ui;padding:3px 9px;border-radius:999px}'+
  '.cmx-cb{display:grid;grid-template-columns:96px 1fr;align-items:center;gap:8px;font-size:11.5px;color:var(--mu)}.cmx-tk{height:8px;background:var(--soft);border:1px solid var(--ln);border-radius:6px;position:relative}.cmx-fl{position:absolute;left:0;top:0;bottom:0;background:var(--cr);border-radius:6px;opacity:.85}.cmx-mk{position:absolute;top:-4px;width:4px;height:16px;background:var(--or);border:1px solid #14171C;border-radius:2px;transform:translateX(-2px)}'+
  '.cmx-act{display:flex;flex-wrap:wrap;gap:8px;margin-top:4px}.cmx-btn{font:700 12.5px system-ui;padding:7px 12px;border-radius:9px;border:1px solid var(--cr);color:var(--cr);background:transparent;text-decoration:none;cursor:pointer}.cmx-btn.f{background:var(--cr);color:#fff}.cmx-btn.y{background:var(--or);border-color:var(--or);color:#14171C}'+
  '.cmx-row{display:grid;grid-template-columns:44px 1fr auto;gap:12px;align-items:center;padding:9px 12px;border:1px solid var(--ln);border-radius:12px;background:var(--bg);margin-bottom:8px;cursor:pointer}.cmx-row .th{width:44px;height:44px;border-radius:50%;background:hsl(var(--h),45%,32%);color:#fff;display:flex;align-items:center;justify-content:center;font:800 15px system-ui;overflow:hidden;position:relative}.cmx-row .th img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:top}'+
  '.cmx-row b.p{font:800 18px system-ui}.cmx-badge{display:inline-block;font:800 10.5px system-ui;padding:2px 7px;border-radius:5px;background:var(--cr);color:#fff;margin-left:6px;vertical-align:middle}.cmx-badge.p{background:#14171C}'+
  '.cmx-det{margin-top:4px}.cmx-lim{font-size:12.5px;color:var(--mu);margin-top:16px;line-height:1.5}.cmx-none{padding:18px;border:1px dashed var(--ln);border-radius:12px;color:var(--mu);text-align:center}'+
  '@media(max-width:640px){.cmx-hero{grid-template-columns:auto 1fr}.cmx-radar{display:none}}';
  document.head.appendChild(s)}
function radar(ref,pl,t){
  var CRIT=ALL.filter(function(k){return ref[k]!=null});var n=CRIT.length,c=75,R=56,pts=function(v,k){var a=-Math.PI/2+k*2*Math.PI/n,r=R*(v/100);return[(c+r*Math.cos(a)).toFixed(1),(c+r*Math.sin(a)).toFixed(1)]};
  var g='';[25,50,75,100].forEach(function(l){g+='<polygon points="'+CRIT.map(function(_,k){return pts(l,k).join(',')}).join(' ')+'" fill="none" stroke="#ffffff30" stroke-width="1"/>'});
  CRIT.forEach(function(_,k){var p=pts(100,k);g+='<line x1="'+c+'" y1="'+c+'" x2="'+p[0]+'" y2="'+p[1]+'" stroke="#ffffff30"/>'});
  function poly(m,col,f){var ok=CRIT.filter(function(k){return m[k]!=null});if(ok.length<3)return'';return'<polygon points="'+CRIT.map(function(k,i){return pts(m[k]==null?0:m[k],i).join(',')}).join(' ')+'" fill="'+f+'" stroke="'+col+'" stroke-width="2"/>'}
  var L=CRIT.map(function(k,i){var p=pts(122,i);return'<text x="'+p[0]+'" y="'+p[1]+'" text-anchor="middle" font-size="7.5" fill="#d8cfb8">'+esc(t('c_'+k).split(' /')[0].slice(0,16))+'</text>'}).join('');
  return'<svg class="cmx-radar" viewBox="-18 0 186 150" role="img" aria-label="radar">'+g+poly(ref,'#FCD116','#FCD11633')+(pl?poly(pl,'#ff4d63','#C8102E55'):'')+L+'</svg>'}
function gauge(p,t){
  if(p==null)return'<span class="cmx-ind">'+esc(t('ind'))+'</span>';
  var r=26,C=2*Math.PI*r,d=(C*p/100).toFixed(1);
  return'<svg class="cmx-g" viewBox="0 0 62 62"><circle cx="31" cy="31" r="30" fill="#fff"/><circle cx="31" cy="31" r="'+r+'" fill="none" stroke="#e6dcc3" stroke-width="6"/><circle cx="31" cy="31" r="'+r+'" fill="none" stroke="#C8102E" stroke-width="6" stroke-linecap="round" stroke-dasharray="'+d+' '+C.toFixed(1)+'" transform="rotate(-90 31 31)"/><text x="31" y="36" text-anchor="middle" font-size="15" font-weight="800" fill="#14171C">'+p+'</text></svg>'}
function mount(el,cfg){
  css();var D=cfg.data,R=D.refs,PL=D.joueurs||[],t=function(k,v){return cfg.t(k,v)};
  var st={mode:'ref',ref:null,pl:0,sel:0,rsm:false,hide:false,po:''};
  function poOf(e){return e.po||(e.r&&e.r[0]&&e.r[0][2])||''}
  function tt(k,d){var v=t(k);return(!v||v===k||v==='uc_'+k||v==='cm_'+k)?d:v}
  try{var dk=getComputedStyle(document.body).backgroundColor.match(/\d+/g).map(Number);if(dk&&(dk[0]+dk[1]+dk[2])/3<110)el.classList.add('dk')}catch(e){}
  el.classList.add('cmx');
  var q=(location.search.match(/[?&]ref=([^&]+)/)||[])[1];if(q){q=decodeURIComponent(q);if(R.some(function(r){return r.n===q}))st.ref=q}
  if(!st.ref)st.ref=(R.filter(function(r){return r.pr.length})[0]||R[0]).n;
  function mins(x){return x.ms!=null?t('mins',{ms:x.ms,mj:x.mj}):t('mins_v')}
  function photo(x){
    if(x.pt){return(cfg.agencyBase||'')+x.pt}
    if(x.sp&&x.s&&cfg.scoutBase!=null&&(cfg.scoutBase||cfg.site==='scouting'))return(cfg.scoutBase||'')+'assets/photos/'+x.s+'.jpg';return null}
  function fiche(x){if(x.ag)return(cfg.agencyBase||'')+x.ag;if(x.s&&(cfg.scoutBase||cfg.site==='scouting'))return(cfg.scoutBase||'')+'joueur/'+x.s+'.html';return null}
  function av(x,po,cls){var h=HUE[po]||200,p=photo(x);return'<span class="'+(cls||'')+'" style="--h:'+h+'">'+(p?'<img class="p" src="'+esc(p)+'" alt="" loading="lazy" onerror="this.remove()">':'')+'<span class="i">'+esc(ini(x.n).toUpperCase())+'</span></span>'}
  function bars(r,x){return CRIT.filter(function(c){return x.c[c]}).map(function(c){var a=x.c[c][0],b=x.c[c][1];return'<div class="cmx-cb"><span>'+esc(t('c_'+c))+'</span><span class="cmx-tk"><i class="cmx-fl" style="width:'+b+'%"></i><i class="cmx-mk" style="left:'+a+'%" title="'+esc(t('ref_leg'))+' '+Math.round(a)+'"></i></span></div>'}).join('')}
  function liens(x){var h='',f=fiche(x);if(f)h+='<a class="cmx-btn f" href="'+esc(f)+'"'+(x.ag||cfg.site==='scouting'?'':' target="_blank" rel="noopener"')+'>'+esc(t(x.ag?(cfg.site==='agency'?'fiche':'fiche_ag'):(cfg.site==='scouting'?'fiche':'scout')))+' →</a>';
    if(x.ag&&cfg.site==='scouting'){}return h}
  function crest(x){var f=CLUB[x.eq];return f?'<img class="cmx-cr" src="'+esc((cfg.crestBase||'')+'assets/crests/'+f+'.png')+'" alt="" onerror="this.remove()">':''}
  function sorted(l){return l.map(function(x,i){return[x,i]}).sort(function(a,b){var pa=a[0].sc==null?-1:Math.round(a[0].sc*1000),pb=b[0].sc==null?-1:Math.round(b[0].sc*1000);if(pa!==pb)return pb-pa;if(!!a[0].ag!==!!b[0].ag)return a[0].ag?-1:1;return a[1]-b[1]}).map(function(a){return a[0]})}
  function message(r,l){var top=l.slice(0,3).map(function(x){return x.n+(x.p==null?'':' ('+x.p+' %)')}).join(', ');
    return t('msg',{ref:r.n,po:t('p_'+r.po),t:r.g[0]||'?',w:r.g[1]||'?',liste:top,url:cfg.shareUrl+'?ref='+encodeURIComponent(r.n)})}
  function draw(){
    var h='';
    if(st.po){var cr=R.filter(function(r){return r.n===st.ref})[0];if(!cr||cr.po!==st.po){var f1=R.filter(function(r){return r.po===st.po&&r.pr.length})[0];if(f1){st.ref=f1.n;st.sel=0}}
      if(PL[st.pl]&&poOf(PL[st.pl])!==st.po){for(var k=0;k<PL.length;k++)if(poOf(PL[k])===st.po){st.pl=k;break}}}
    h+='<div class="cmx-bar"><div><label>&nbsp;</label><select id="cmxM"><option value="ref">'+esc(t('mode_ref'))+'</option><option value="pl">'+esc(t('mode_pl'))+'</option></select></div>';
    h+='<div><label>'+esc(tt('pick_po','Poste'))+'</label><select id="cmxPo"><option value="">'+esc(tt('all_po','Tous les postes'))+'</option>'+['milieu','défenseur','attaquant','gardien'].filter(function(po){return R.some(function(r){return r.po===po&&r.pr.length})}).map(function(po){return'<option value="'+po+'"'+(st.po===po?' selected':'')+'>'+esc(t('p_'+po))+'</option>'}).join('')+'</select></div>';
    if(st.mode==='ref'){var ord=['milieu','défenseur','attaquant','gardien'].filter(function(po){return !st.po||po===st.po});h+='<div><label>'+esc(t('pick_ref'))+'</label><select id="cmxR">'+ord.map(function(po){var l=R.filter(function(r){return r.po===po&&r.pr.length});return l.length?'<optgroup label="'+esc(t('p_'+po))+'">'+l.map(function(r){return'<option value="'+esc(r.n)+'"'+(r.n===st.ref?' selected':'')+'>'+esc(r.n)+'</option>'}).join('')+'</optgroup>':''}).join('')+'</select></div>'}
    else h+='<div><label>'+esc(t('pick_pl'))+'</label><select id="cmxP">'+PL.map(function(e,i){return(!st.po||poOf(e)===st.po)?'<option value="'+i+'"'+(i===st.pl?' selected':'')+'>'+esc(e.n)+(e.ag?' (RSM)':'')+'</option>':''}).join('')+'</select></div>';
    if(st.mode==='ref')h+='<label class="cmx-tg"><input type="checkbox" id="cmxA"'+(st.rsm?' checked':'')+'> '+esc(t('only_rsm'))+'</label>';
    h+='</div>';
    if(st.mode==='ref')h+=drawRef();else h+=drawPl();
    h+='<p class="cmx-lim">'+esc(t('limits'))+'<br>'+esc(t('src'))+'</p><p class="cmx-print">RSM Agency · rsmagency.fr · RSM Scouting</p>';
    el.innerHTML=h;bind()}
  function drawRef(){
    var r=R.filter(function(x){return x.n===st.ref})[0];if(!r)return'';
    var l=sorted(r.pr);if(st.rsm)l=l.filter(function(x){return x.ag});
    if(st.sel>=l.length)st.sel=0;
    var refc={};CRIT.forEach(function(c){var v=null;r.pr.forEach(function(x){if(v==null&&x.c[c])v=x.c[c][0]});refc[c]=v});
    var plc=null;if(l[st.sel]){plc={};CRIT.forEach(function(c){plc[c]=l[st.sel].c[c]?l[st.sel].c[c][1]:null})}
    var h='<div class="cmx-hero" style="--h:'+(HUE[r.po]||200)+'"><span class="cmx-av" style="--h:'+(HUE[r.po]||200)+'">'+esc(ini(r.n).toUpperCase())+'</span><div><h2>'+esc(r.n)+' <span class="cmx-badge p" style="background:#ffffff22">'+esc(t('p_'+r.po))+'</span></h2><p class="s">'+esc(t('ref',{n:r.mn,pays:r.pa,t:r.g[0]||'?',w:r.g[1]||'?'}))+'</p><div class="cmx-chips">'+
      (r.f.length?r.f.map(function(c){return'<span class="cmx-chip g">▲ '+esc(t('c_'+c))+'</span>'}).join(''):'')+(r.w.length?r.w.map(function(c){return'<span class="cmx-chip w">▽ '+esc(t('c_'+c))+'</span>'}).join(''):'')+(!r.f.length&&!r.w.length?'<span class="cmx-chip w">'+esc(t('none'))+'</span>':'')+'</div></div>'+radar(refc,plc,t)+'</div>';
    var fr_=(document.documentElement.lang||'fr').slice(0,2)==='fr';
    h='<div class="cmx-print"><b>RSM Scouting</b> · '+esc((fr_?'Un joueur comme ':'A player like ')+r.n)+' · '+new Date().toLocaleDateString(fr_?'fr-FR':'en-GB')+'</div>'+h;
    h+='<div class="cmx-act" style="margin-bottom:6px"><button type="button" class="cmx-btn y" id="cmxCp">'+esc(t('copy'))+'</button><button type="button" class="cmx-btn" id="cmxPr">🖨 '+esc(tt('print',fr_?'Imprimer / PDF':'Print / PDF'))+'</button><a class="cmx-btn" id="cmxWa" target="_blank" rel="noopener" href="https://wa.me/?text='+encodeURIComponent(message(r,l))+'">'+esc(t('wa'))+'</a>';
    if(cfg.otherUrl)h+='<a class="cmx-btn" target="_blank" rel="noopener" href="'+esc(cfg.otherUrl+'?ref='+encodeURIComponent(r.n))+'">'+esc(t('same_search'))+' →</a>';
    h+='</div><h3 class="cmx-h">'+esc(t('close'))+'</h3>';
    if(!l.length)return h+'<div class="cmx-none">'+esc(t('no_match'))+'</div>';
    var TOP=8,top=l.slice(0,TOP);
    h+='<div class="cmx-pod">'+top.slice(0,3).map(function(x,i){return card(r,x,i)}).join('')+'</div>';
    if(top.length>3){h+='<div style="margin-top:14px">'+top.slice(3).map(function(x,i){return row(r,x,i+3)}).join('')+'</div>'}
    var ex=l.slice(TOP).filter(function(x){return x.ag}).slice(0,3);          /* joueurs de l'agence plus loin dans le classement : jamais cachés */
    if(ex.length&&!st.rsm){h+='<h3 class="cmx-h">'+esc(t('ag_more'))+'</h3>'+ex.map(function(x){return row(r,x,TOP,t('rg',{rg:x.rg,nt:x.nt}))}).join('')}
    return h}
  function card(r,x,i){var f=fiche(x);
    return'<article class="cmx-c'+(i===st.sel?' on':'')+'" data-i="'+i+'"><div class="cmx-ph" style="--h:'+(HUE[r.po]||200)+'">'+(photo(x)?'<img class="p" src="'+esc(photo(x))+'" alt="" loading="lazy" onerror="this.remove()">':'')+'<span class="i">'+esc(ini(x.n).toUpperCase())+'</span><span class="cmx-rk">'+esc(t('rank',{n:i+1}))+'</span>'+crest(x)+(x.ag?'<span class="cmx-rsm">RSM AGENCY</span>':'')+gauge(x.p,t)+'</div>'+
      '<div class="cmx-body"><div class="cmx-nm">'+(f?'<a href="'+esc(f)+'">'+esc(x.n)+'</a>':esc(x.n))+'</div><div class="cmx-s">'+esc(mins(x))+'</div>'+bars(r,x)+'<div class="cmx-act">'+liens(x)+'</div></div></article>'}
  function row(r,x,i,rk){var f=fiche(x);
    return'<div class="cmx-row" data-i="'+i+'" style="--h:'+(HUE[r.po]||200)+'"><span class="th">'+(photo(x)?'<img src="'+esc(photo(x))+'" alt="" loading="lazy" onerror="this.remove()">':'')+esc(ini(x.n).toUpperCase())+'</span><div><div class="cmx-nm" style="font-size:15px">'+(f?'<a href="'+esc(f)+'">'+esc(x.n)+'</a>':esc(x.n))+(x.ag?'<span class="cmx-badge">RSM</span>':'')+'</div><div class="cmx-s">'+(rk?'<b>'+esc(rk)+'</b> · ':'')+esc(mins(x))+'</div></div><div>'+(x.p==null?'<span class="cmx-badge" style="background:#FCD116;color:#14171C">'+esc(t('ind'))+'</span>':'<b class="p">'+x.p+' %</b>')+'</div></div>'}
  function drawPl(){
    var e=PL[st.pl];if(!e)return'';var f=fiche(e);
    var h='<div class="cmx-hero" style="--h:200"><span class="cmx-av" style="--h:200">'+(photo(e)?'<img src="'+esc(photo(e))+'" alt="" onerror="this.remove()">':'')+esc(ini(e.n).toUpperCase())+'</span><div><h2>'+(f?'<a style="color:#fff" href="'+esc(f)+'">'+esc(e.n)+'</a>':esc(e.n))+(e.ag?' <span class="cmx-badge">RSM</span>':'')+'</h2><p class="s">'+esc(mins(e))+'</p><div class="cmx-act">'+liens(e)+'</div></div><span></span></div><h3 class="cmx-h">'+esc(t('refs_for'))+'</h3><div class="cmx-pod">';
    e.r.forEach(function(a,i){var ref=R.filter(function(r){return r.n===a[0]})[0]||{po:a[2],g:[]};
      h+='<article class="cmx-c" data-ref="'+esc(a[0])+'"><div class="cmx-ph" style="--h:'+(HUE[a[2]]||200)+'"><span class="i">'+esc(ini(a[0]).toUpperCase())+'</span><span class="cmx-rk">'+esc(t('rank',{n:i+1}))+'</span>'+gauge(a[1],t)+'</div><div class="cmx-body"><div class="cmx-nm">'+esc(a[0])+'</div><div class="cmx-s">'+esc(t('p_'+a[2]))+(ref.g&&ref.g[0]?' · '+ref.g[0]+' cm / '+ref.g[1]+' kg':'')+'</div></div></article>'});
    return h+'</div>'}
  if(!document.getElementById('cmxPrintCss')){var st_=document.createElement('style');st_.id='cmxPrintCss';
    st_.textContent='.cmx-print{display:none}@media print{.cmx-print{display:block;margin:0 0 8px;font-size:12px;color:#333;border-bottom:1px solid #999;padding-bottom:4px}.nav,.subnav,.cmx-bar,.cmx-act,.wa,.totop,footer,.cmpbar{display:none!important}body{background:#fff!important}.cmx-pod>*,.cmx-row{break-inside:avoid}@page{size:A4;margin:12mm}}';
    document.head.appendChild(st_)}
  function bind(){
    var pr_=document.getElementById('cmxPr');if(pr_)pr_.addEventListener('click',function(){window.print()});
    var po=el.querySelector('#cmxPo');if(po)po.onchange=function(){st.po=po.value;st.sel=0;draw()};
    var m=el.querySelector('#cmxM');m.value=st.mode;m.onchange=function(){st.mode=m.value;st.sel=0;draw()};
    var r=el.querySelector('#cmxR');if(r)r.onchange=function(){st.ref=r.value;st.sel=0;draw()};
    var p=el.querySelector('#cmxP');if(p)p.onchange=function(){st.pl=+p.value;draw()};
    var a=el.querySelector('#cmxA');if(a)a.onchange=function(){st.rsm=a.checked;st.sel=0;draw()};
    
    Array.prototype.forEach.call(el.querySelectorAll('[data-i]'),function(c){c.addEventListener('click',function(ev){if(ev.target.closest('a'))return;st.sel=+c.dataset.i;draw()})});
    Array.prototype.forEach.call(el.querySelectorAll('[data-ref]'),function(c){c.addEventListener('click',function(){st.mode='ref';st.ref=c.dataset.ref;st.sel=0;draw()})});
    var cp=el.querySelector('#cmxCp');if(cp)cp.onclick=function(){var rr=R.filter(function(x){return x.n===st.ref})[0],l=sorted(rr.pr),tx=message(rr,l);
      var ok=function(){cp.textContent=t('copied')};if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(tx).then(ok,function(){});else{var ta=document.createElement('textarea');ta.value=tx;document.body.appendChild(ta);ta.select();try{document.execCommand('copy');ok()}catch(e){}document.body.removeChild(ta)}}}
  draw();return{refresh:draw}}
window.RSMComme={mount:mount};
})();
