/* 22/12/2026 — sélecteur de langue avec globe + drapeaux, commun aux 3 sites (RSM Agency, RSM Scouting, Hamidou Diallo Scouting).
   Améliore sans les casser les sélecteurs existants :
   - <select> dont les options sont des codes de langue -> menu déroulant avec globe, drapeau et nom de la langue dans sa langue
     (le <select> d'origine reste dans la page, caché, et reçoit la valeur + l'événement change : la logique du site ne change pas) ;
   - groupes de boutons ou liens « FR EN PT… » -> drapeau devant chaque code et globe devant le groupe.
   Drapeaux : flag-icons (licence MIT), copiés à côté du script dans drapeaux/. */
(function () {
  var L = {fr:["fr","Français"],en:["gb","English"],pt:["pt","Português"],de:["de","Deutsch"],es:["es","Español"],it:["it","Italiano"],ru:["ru","Русский"],
    ar:["sa","العربية"],zh:["cn","中文"],ja:["jp","日本語"],ko:["kr","한국어"],hr:["hr","Hrvatski"],ms:["my","Bahasa Melayu"],ta:["lk","தமிழ்"],el:["gr","Ελληνικά"],
    tr:["tr","Türkçe"],sk:["sk","Slovenčina"],sv:["se","Svenska"],da:["dk","Dansk"],nl:["nl","Nederlands"],no:["no","Norsk"],nb:["no","Norsk"],sr:["rs","Srpski"],
    bg:["bg","Български"],pl:["pl","Polski"],uk:["ua","Українська"],ro:["ro","Română"],cs:["cz","Čeština"],hu:["hu","Magyar"],fi:["fi","Suomi"],id:["id","Bahasa Indonesia"],
    vi:["vn","Tiếng Việt"],th:["th","ไทย"],fa:["ir","فارسی"],he:["il","עברית"],bn:["bd","বাংলা"],ur:["pk","اردو"],hi:["in","हिन्दी"],am:["et","አማርኛ"],ha:["ng","Hausa"],
    yo:["ng","Yorùbá"],wo:["sn","Wolof"],sw:["tz","Kiswahili"],mos:["bf","Mooré"],"pt-br":["br","Português (Brasil)"]};
  var me = document.currentScript, BASE = me ? new URL("drapeaux/", me.src).href : "drapeaux/";
  var GLOBE = '<svg class="lgx-g" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="9.2"/><path d="M2.8 12h18.4M12 2.8c2.6 2.7 3.9 5.8 3.9 9.2s-1.3 6.5-3.9 9.2M12 2.8C9.4 5.5 8.1 8.6 8.1 12s1.3 6.5 3.9 9.2"/></svg>';
  function code(v) { v = (v || "").toLowerCase().trim(); return L[v] ? v : (L[v.slice(0, 2)] ? v.slice(0, 2) : null); }
  function flag(c) { return '<img class="lgx-f" src="' + BASE + L[c][0] + '.svg" alt="" width="20" height="15" loading="lazy" decoding="async">'; }
  var css = ".lgx{position:relative;display:inline-block;vertical-align:middle;font:inherit}.lgx-cache{position:absolute!important;opacity:0!important;pointer-events:none!important;width:1px!important;height:1px!important;overflow:hidden!important}" +
    ".lgx-b{display:inline-flex;align-items:center;gap:7px;min-height:38px;padding:6px 12px;border-radius:999px;border:1px solid currentColor;border-color:color-mix(in srgb,currentColor 35%,transparent);background:transparent;color:inherit;font-family:inherit;font-weight:600;font-size:13.5px;line-height:1;letter-spacing:0;text-transform:none;cursor:pointer;white-space:nowrap;box-shadow:none}.lgx .lgx-b>*{display:inline-block}" +
    ".lgx-b:hover,.lgx-b[aria-expanded=true]{border-color:currentColor}.lgx-b:focus-visible,.lgx-m button:focus-visible{outline:3px solid #f2c14e;outline-offset:2px}.lgx-car{font-size:10px;opacity:.7}" +
    ".lgx-f{width:20px;height:15px;border-radius:3px;object-fit:cover;box-shadow:0 0 0 1px rgba(0,0,0,.18);flex:none;display:inline-block;vertical-align:middle}" +
    ".lgx-m{position:fixed;z-index:2147483000;min-width:230px;max-height:min(70vh,420px);overflow:auto;margin:0;padding:6px;list-style:none;background:#fff;color:#14171c;border-radius:14px;box-shadow:0 14px 40px rgba(0,0,0,.28);border:1px solid rgba(0,0,0,.08)}" +
    ".lgx-m[hidden]{display:none}.lgx-m button{display:flex;align-items:center;gap:10px;width:100%;min-height:40px;padding:6px 10px;border:0;border-radius:9px;background:none;color:inherit;font:500 14.5px/1.2 system-ui,sans-serif;cursor:pointer;text-align:start}" +
    ".lgx-m button:hover{background:#f1f3f7}.lgx-m button[aria-selected=true]{background:#fff4d1;font-weight:700}.lgx-m small{margin-inline-start:auto;opacity:.55;font-size:12px}" +
    ".lgx-grp-g{display:inline-flex;align-items:center;margin-inline-end:6px;opacity:.85;vertical-align:middle}.lgx-in{display:inline-flex;align-items:center;gap:6px}";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  function ameliorerSelect(sel) {
    if (sel.dataset.lgx) return; sel.dataset.lgx = "1";
    var box = document.createElement("div"); box.className = "lgx";
    var b = document.createElement("button"); b.type = "button"; b.className = "lgx-b"; b.setAttribute("aria-haspopup", "listbox"); b.setAttribute("aria-expanded", "false");
    b.setAttribute("aria-label", sel.getAttribute("aria-label") || "Language");
    var m = document.createElement("ul"); m.className = "lgx-m rm-lum"; m.setAttribute("role", "listbox"); m.hidden = true;
    var cs = getComputedStyle(sel), bgv = cs.backgroundColor, transp = /rgba\(.*,\s*0\)$|transparent/.test(bgv);
    var fond = transp ? null : bgv, enc = sel.parentNode, coul = cs.color;
    if (transp) { var e = enc; while (e && /rgba\(.*,\s*0\)$|transparent/.test(getComputedStyle(e).backgroundColor)) e = e.parentElement; fond = null; if (e) { var rgb = getComputedStyle(e).backgroundColor.match(/\d+/g); if (rgb) coul = (0.299 * rgb[0] + 0.587 * rgb[1] + 0.114 * rgb[2]) < 140 ? "#f4f2ec" : "#14171c"; } }
    b.style.cssText = "color:" + coul + "!important;" + (fond ? "background:" + fond + "!important;" : "") + "font-family:" + cs.fontFamily + ";";
    box.appendChild(b); document.body.appendChild(m); sel.parentNode.insertBefore(box, sel.nextSibling); sel.classList.add("lgx-cache"); sel.tabIndex = -1;
    function rendre() {
      var v = code(sel.value) || "en";
      b.innerHTML = GLOBE + (L[v] ? flag(v) : "") + "<span>" + (sel.options[sel.selectedIndex] ? sel.options[sel.selectedIndex].text : v.toUpperCase()) + '</span><span class="lgx-car">▾</span>';
      m.innerHTML = Array.prototype.map.call(sel.options, function (o) {
        var c = code(o.value); if (!c) return "";
        return '<li role="none" class="rm-lum"><button type="button" class="rm-lum" role="option" data-v="' + o.value + '" aria-selected="' + (o.value === sel.value) + '" lang="' + c + '">' + flag(c) + "<span>" + L[c][1] + "</span><small>" + c.toUpperCase() + "</small></button></li>";
      }).join("");
      b.dataset.v = sel.value;
    }
    function placer() {
      var r = b.getBoundingClientRect(), w = Math.max(230, m.offsetWidth), vw = document.documentElement.clientWidth, vh = window.innerHeight;
      var x = Math.min(Math.max(8, r.right - w), vw - w - 8), haut = r.bottom + 6, place = vh - haut - 8;
      if (place < 220 && r.top > place) { m.style.top = ""; m.style.bottom = (vh - r.top + 6) + "px"; m.style.maxHeight = Math.min(420, r.top - 14) + "px"; }
      else { m.style.bottom = ""; m.style.top = haut + "px"; m.style.maxHeight = Math.min(420, place) + "px"; }
      m.style.left = x + "px";
    }
    window.addEventListener("resize", function () { if (!m.hidden) placer(); });
    window.addEventListener("scroll", function () { if (!m.hidden) placer(); }, {passive: true});
    function ouvrir(o) { m.hidden = !o; b.setAttribute("aria-expanded", o); if (o) placer(); if (o) { var s = m.querySelector("[aria-selected=true]") || m.querySelector("button"); if (s) s.focus(); } }
    b.addEventListener("click", function (e) { e.stopPropagation(); ouvrir(m.hidden); });
    m.addEventListener("click", function (e) {
      var x = e.target.closest("button[data-v]"); if (!x) return; e.stopPropagation();
      sel.value = x.dataset.v; sel.dispatchEvent(new Event("input", {bubbles: true})); sel.dispatchEvent(new Event("change", {bubbles: true}));
      rendre(); ouvrir(false); b.focus();
    });
    m.addEventListener("keydown", function (e) {
      var bs = Array.prototype.slice.call(m.querySelectorAll("button")), i = bs.indexOf(document.activeElement);
      if (e.key === "ArrowDown") { e.preventDefault(); (bs[i + 1] || bs[0]).focus(); }
      else if (e.key === "ArrowUp") { e.preventDefault(); (bs[i - 1] || bs[bs.length - 1]).focus(); }
      else if (e.key === "Escape") { ouvrir(false); b.focus(); }
    });
    document.addEventListener("click", function (e) { if (!box.contains(e.target) && !m.contains(e.target)) ouvrir(false); });
    new MutationObserver(rendre).observe(sel, {childList: true, subtree: true, attributes: true});
    sel.addEventListener("change", rendre);
    setInterval(function () { if (b.dataset.v !== sel.value) rendre(); }, 800);   // valeur changée par le site sans événement
    rendre();
  }

  function estLangue(el) {
    var t = (el.textContent || "").trim(); if (t.length > 3 || el.querySelector(".lgx-f")) return null;
    if (!/^[A-Za-z]{2}$/.test(t)) return null;                       // groupes : codes exacts à 2 lettres seulement (« DEF » n'est pas l'allemand)
    var c = (el.getAttribute("data-lang") || el.getAttribute("hreflang") || el.getAttribute("lang") || t).toLowerCase();
    return L[c] ? c : (L[t.toLowerCase()] ? t.toLowerCase() : null);
  }
  function ameliorerGroupes() {
    var vus = new Set();
    document.querySelectorAll("button, a").forEach(function (el) {
      var p = el.parentElement; if (!p || vus.has(p) || p.closest(".lgx")) return;
      var membres = Array.prototype.filter.call(p.children, function (x) { return (x.tagName === "BUTTON" || x.tagName === "A") && estLangue(x); });
      if (membres.length < 2) return; vus.add(p);
      membres.forEach(function (x) { var c = estLangue(x); x.title = x.title || L[c][1]; x.innerHTML = '<span class="lgx-in">' + flag(c) + "<span>" + x.innerHTML + "</span></span>"; });
      if (!p.querySelector(".lgx-grp-g")) membres[0].insertAdjacentHTML("beforebegin", '<span class="lgx-grp-g">' + GLOBE + "</span>");
    });
  }

  function tout() {
    document.querySelectorAll("select").forEach(function (s) {
      var os = Array.prototype.filter.call(s.options, function (o) { return o.value; });
      if (os.length >= 2 && os.filter(function (o) { return code(o.value); }).length / os.length >= 0.8 && /lang|langue|language/i.test(s.id + " " + s.className + " " + (s.getAttribute("aria-label") || "") + " " + (s.getAttribute("onchange") || "") + " " + (s.name || ""))) ameliorerSelect(s);
    });
    ameliorerGroupes();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", tout); else tout();
})();
