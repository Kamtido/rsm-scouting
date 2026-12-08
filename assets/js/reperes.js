(function(){
  if (window.__rmRep) return; window.__rmRep = 1;
  var b0 = document.getElementById('reperesBox'); if (!b0) return; var cle = b0.getAttribute('data-k');
  var T = {
    fr: {vis:'Quand le voir jouer ?', sub:'Recevoir tous ses matchs dans mon agenda :', dl:'Fichier .ics', t:'Repères', tabs:['Pourquoi lui ?','Avec / sans lui','Régularité','Prochains matchs'], reg:'Titulaire régulier', up:'Minutes en hausse',
         f1:'Impliqué dans {v} but(s) par 90 min ({g} but(s), {a} passe(s) décisive(s)) : {r}.', r1:'meilleur ratio de son club', rn:'{n}e de son club',
         f2:'A joué {p} % des minutes possibles de son équipe cette saison.', f3p:'Avec lui sur le terrain, l’équipe prend {d} point(s) de plus par match que sans lui.', f3m:'Son équipe prend {d} point(s) de moins par match quand il joue : échantillon court, à suivre.',
         f3a:'Son équipe prend {v} point(s) par match quand il joue au moins 45 min.', as1:'Il joue (≥ 45 min)', as2:'Il ne joue pas', pm:'points / match', bp:'buts pour / match', bc:'buts contre / match', nm:'{n} matchs',
         as0:'Pas encore assez de matchs sans lui pour comparer (il les a presque tous joués).', rg1:'Titularisations', rg2:'Minutes jouées', rg3:'sur {n} matchs', td:'Minutes par match : {a} sur les 3 journées d’avant, {b} sur les 3 dernières.',
         pr0:'Calendrier à venir non encore publié.', ics:'Ajouter à mon agenda', dom:'à domicile', ext:'à l’extérieur', f4:'Ses buts et passes décisives ont valu {p} point(s) à son équipe cette saison ({n} action(s) décisive(s)).', f5:'Son équipe n’a pas perdu lors de ses {n} derniers matchs joués (au moins 45 min).', f6:'A ouvert le score {o} fois sur ses {g} but(s).', f7:'Entré en cours de match {n} fois ({m} min en moyenne)', f7b:' : {g} but(s) et {a} passe(s) décisive(s) dans ces matchs', f8:'Quand son équipe était menée, il a participé à {n} égalisation(s) ou prise(s) d’avance (but ou passe décisive).', src:'Mis à jour après chaque journée.'},
    en: {vis:'When to see him play', sub:'Get all his matches in my calendar:', dl:'.ics file', t:'Key facts', tabs:['Why him?','With / without him','Consistency','Next matches'], reg:'Regular starter', up:'Minutes rising',
         f1:'Involved in {v} goal(s) per 90 min ({g} goal(s), {a} assist(s)): {r}.', r1:'best ratio in his club', rn:'#{n} in his club',
         f2:'Played {p}% of his team’s possible minutes this season.', f3p:'With him on the pitch, the team takes {d} more point(s) per match than without him.', f3m:'His team takes {d} fewer point(s) per match when he plays: small sample, to watch.',
         f3a:'His team takes {v} point(s) per match when he plays at least 45 min.', as1:'He plays (≥ 45 min)', as2:'He does not play', pm:'points / match', bp:'goals for / match', bc:'goals against / match', nm:'{n} matches',
         as0:'Not enough matches without him yet to compare (he has played almost all of them).', rg1:'Starts', rg2:'Minutes played', rg3:'out of {n} matches', td:'Minutes per match: {a} over the 3 previous matchdays, {b} over the last 3.',
         pr0:'Upcoming fixtures not published yet.', ics:'Add to my calendar', dom:'home', ext:'away', f4:'His goals and assists have earned his team {p} point(s) this season ({n} decisive action(s)).', f5:'His team is unbeaten in his last {n} matches played (at least 45 min).', f6:'Opened the scoring {o} time(s) out of his {g} goal(s).', f7:'Came on as a substitute {n} times ({m} min on average)', f7b:': {g} goal(s) and {a} assist(s) in those matches', f8:'When his team was behind, he was involved in {n} equaliser(s) or go-ahead goal(s) (goal or assist).', src:'Updated after every matchday.'},
    es: {vis:'¿Cuándo verlo jugar?', sub:'Recibir todos sus partidos en mi agenda:', dl:'Archivo .ics', t:'Claves', tabs:['¿Por qué él?','Con / sin él','Regularidad','Próximos partidos'], reg:'Titular habitual', up:'Minutos en alza',
         f1:'Participa en {v} gol(es) por 90 min ({g} gol(es), {a} asistencia(s)): {r}.', r1:'mejor ratio de su club', rn:'{n}.º de su club',
         f2:'Jugó el {p} % de los minutos posibles de su equipo esta temporada.', f3p:'Con él en el campo, el equipo suma {d} punto(s) más por partido que sin él.', f3m:'Su equipo suma {d} punto(s) menos por partido cuando juega: muestra corta.',
         f3a:'Su equipo suma {v} punto(s) por partido cuando juega al menos 45 min.', as1:'Juega (≥ 45 min)', as2:'No juega', pm:'puntos / partido', bp:'goles a favor / partido', bc:'goles en contra / partido', nm:'{n} partidos',
         as0:'Aún no hay suficientes partidos sin él para comparar.', rg1:'Titularidades', rg2:'Minutos jugados', rg3:'de {n} partidos', td:'Minutos por partido: {a} en las 3 jornadas anteriores, {b} en las 3 últimas.',
         pr0:'Calendario aún no publicado.', ics:'Añadir a mi agenda', dom:'en casa', ext:'fuera', f4:'Sus goles y asistencias han valido {p} punto(s) a su equipo esta temporada ({n} acción(es) decisiva(s)).', f5:'Su equipo no ha perdido en sus últimos {n} partidos jugados (al menos 45 min).', f6:'Abrió el marcador {o} vez/veces en sus {g} gol(es).', f7:'Entró desde el banquillo {n} veces ({m} min de media)', f7b:': {g} gol(es) y {a} asistencia(s) en esos partidos', f8:'Con su equipo por detrás, participó en {n} empate(s) o gol(es) para ponerse por delante (gol o asistencia).', src:'Actualizado tras cada jornada.'},
    de: {vis:'Wann ihn spielen sehen?', sub:'Alle seine Spiele in meinem Kalender:', dl:'.ics-Datei', t:'Eckdaten', tabs:['Warum er?','Mit / ohne ihn','Konstanz','Nächste Spiele'], reg:'Stammspieler', up:'Mehr Einsatzminuten',
         f1:'An {v} Tor(en) pro 90 Min. beteiligt ({g} Tor(e), {a} Vorlage(n)): {r}.', r1:'bester Wert seines Vereins', rn:'Platz {n} im Verein',
         f2:'Spielte {p} % der möglichen Minuten seines Teams in dieser Saison.', f3p:'Mit ihm holt das Team {d} Punkt(e) mehr pro Spiel als ohne ihn.', f3m:'Mit ihm holt das Team {d} Punkt(e) weniger pro Spiel: kleine Stichprobe.',
         f3a:'Das Team holt {v} Punkt(e) pro Spiel, wenn er mindestens 45 Min. spielt.', as1:'Er spielt (≥ 45 Min.)', as2:'Er spielt nicht', pm:'Punkte / Spiel', bp:'Tore / Spiel', bc:'Gegentore / Spiel', nm:'{n} Spiele',
         as0:'Noch zu wenige Spiele ohne ihn für einen Vergleich.', rg1:'Startelf-Einsätze', rg2:'Gespielte Minuten', rg3:'von {n} Spielen', td:'Minuten pro Spiel: {a} in den 3 Spieltagen davor, {b} in den letzten 3.',
         pr0:'Spielplan noch nicht veröffentlicht.', ics:'Zum Kalender hinzufügen', dom:'Heimspiel', ext:'Auswärtsspiel', f4:'Seine Tore und Vorlagen haben seinem Team in dieser Saison {p} Punkt(e) eingebracht ({n} entscheidende Aktion(en)).', f5:'Sein Team ist in seinen letzten {n} Spielen (mindestens 45 Min.) ungeschlagen.', f6:'Hat bei {o} seiner {g} Tore das 1:0 erzielt.', f7:'{n}-mal eingewechselt (im Schnitt {m} Min.)', f7b:': {g} Tor(e) und {a} Vorlage(n) in diesen Spielen', f8:'Bei Rückstand seines Teams war er an {n} Ausgleich(en) oder Führungstreffer(n) beteiligt (Tor oder Vorlage).', src:'Nach jedem Spieltag aktualisiert.'},
    it: {vis:'Quando vederlo giocare', sub:'Tutte le sue partite nel mio calendario:', dl:'File .ics', t:'Punti chiave', tabs:['Perché lui?','Con / senza di lui','Continuità','Prossime partite'], reg:'Titolare fisso', up:'Minuti in crescita',
         f1:'Coinvolto in {v} gol ogni 90 min ({g} gol, {a} assist): {r}.', r1:'miglior rapporto del suo club', rn:'{n}° del suo club',
         f2:'Ha giocato il {p} % dei minuti possibili della sua squadra in questa stagione.', f3p:'Con lui in campo la squadra fa {d} punti in più a partita rispetto a senza di lui.', f3m:'Con lui la squadra fa {d} punti in meno a partita: campione ridotto.',
         f3a:'La squadra fa {v} punti a partita quando gioca almeno 45 min.', as1:'Gioca (≥ 45 min)', as2:'Non gioca', pm:'punti / partita', bp:'gol fatti / partita', bc:'gol subiti / partita', nm:'{n} partite',
         as0:'Non ci sono ancora abbastanza partite senza di lui per confrontare.', rg1:'Presenze da titolare', rg2:'Minuti giocati', rg3:'su {n} partite', td:'Minuti a partita: {a} nelle 3 giornate precedenti, {b} nelle ultime 3.',
         pr0:'Calendario non ancora pubblicato.', ics:'Aggiungi al calendario', dom:'in casa', ext:'in trasferta', f4:'I suoi gol e assist hanno portato {p} punti alla squadra in questa stagione ({n} azioni decisive).', f5:'La sua squadra non perde da {n} partite giocate da lui (almeno 45 min).', f6:'Ha aperto le marcature {o} volte sui suoi {g} gol.', f7:'Entrato dalla panchina {n} volte ({m} min in media)', f7b:': {g} gol e {a} assist in quelle partite', f8:'Con la squadra in svantaggio, ha partecipato a {n} gol del pareggio o del sorpasso (gol o assist).', src:'Aggiornato dopo ogni giornata.'},
    ru: {vis:'Когда увидеть его в игре', sub:'Все его матчи в моём календаре:', dl:'Файл .ics', t:'Главное', tabs:['Почему он?','С ним / без него','Стабильность','Ближайшие матчи'], reg:'Постоянный игрок основы', up:'Больше игрового времени',
         f1:'Участвует в {v} гол(ах) за 90 мин ({g} гол(ов), {a} голев. передач(и)): {r}.', r1:'лучший показатель в клубе', rn:'{n}-й в клубе',
         f2:'Сыграл {p} % возможных минут своей команды в этом сезоне.', f3p:'С ним на поле команда набирает на {d} очк. за матч больше, чем без него.', f3m:'Когда он играет, команда набирает на {d} очк. за матч меньше: выборка мала.',
         f3a:'Команда набирает {v} очк. за матч, когда он играет не менее 45 мин.', as1:'Играет (≥ 45 мин)', as2:'Не играет', pm:'очков / матч', bp:'забито / матч', bc:'пропущено / матч', nm:'матчей: {n}',
         as0:'Пока слишком мало матчей без него для сравнения (он сыграл почти все).', rg1:'В стартовом составе', rg2:'Сыграно минут', rg3:'из {n} матчей', td:'Минут за матч: {a} в 3 предыдущих турах, {b} в 3 последних.',
         pr0:'Календарь ещё не опубликован.', ics:'Добавить в календарь', dom:'дома', ext:'в гостях', f4:'Его голы и голевые передачи принесли команде {p} очк. в этом сезоне (решающих действий: {n}).', f5:'Команда не проигрывает в его последних {n} сыгранных матчах (не менее 45 мин).', f6:'Открывал счёт {o} раз(а) из {g} своих голов.', f7:'Выходил на замену {n} раз(а) (в среднем {m} мин)', f7b:': {g} гол(ов) и {a} передач(и) в этих матчах', f8:'Когда команда проигрывала, он участвовал в голах, сравнявших счёт или выведших вперёд: {n} (гол или передача).', src:'Обновляется после каждого тура.'},
    pt: {vis:'Quando vê-lo jogar', sub:'Receber todos os jogos dele no meu calendário:', dl:'Ficheiro .ics', t:'Pontos-chave', tabs:['Porquê ele?','Com / sem ele','Regularidade','Próximos jogos'], reg:'Titular habitual', up:'Minutos a subir',
         f1:'Envolvido em {v} golo(s) por 90 min ({g} golo(s), {a} assistência(s)): {r}.', r1:'melhor rácio do seu clube', rn:'{n}.º do seu clube',
         f2:'Jogou {p} % dos minutos possíveis da sua equipa esta época.', f3p:'Com ele em campo, a equipa soma mais {d} ponto(s) por jogo do que sem ele.', f3m:'A equipa soma menos {d} ponto(s) por jogo quando ele joga: amostra curta.',
         f3a:'A equipa soma {v} ponto(s) por jogo quando ele joga pelo menos 45 min.', as1:'Joga (≥ 45 min)', as2:'Não joga', pm:'pontos / jogo', bp:'golos marcados / jogo', bc:'golos sofridos / jogo', nm:'{n} jogos',
         as0:'Ainda não há jogos suficientes sem ele para comparar.', rg1:'Titularidades', rg2:'Minutos jogados', rg3:'em {n} jogos', td:'Minutos por jogo: {a} nas 3 jornadas anteriores, {b} nas 3 últimas.',
         pr0:'Calendário ainda não publicado.', ics:'Adicionar ao calendário', dom:'em casa', ext:'fora', f4:'Os seus golos e assistências valeram {p} ponto(s) à equipa esta época ({n} ação/ações decisiva(s)).', f5:'A equipa não perde há {n} jogos disputados por ele (pelo menos 45 min).', f6:'Inaugurou o marcador {o} vez(es) nos seus {g} golo(s).', f7:'Entrou como suplente {n} vezes ({m} min em média)', f7b:': {g} golo(s) e {a} assistência(s) nesses jogos', f8:'Com a equipa em desvantagem, participou em {n} golo(s) do empate ou da reviravolta (golo ou assistência).', src:'Atualizado após cada jornada.'},
    pl: {vis:'Kiedy zobaczyć go w grze', sub:'Wszystkie jego mecze w moim kalendarzu:', dl:'Plik .ics', t:'Najważniejsze', tabs:['Dlaczego on?','Z nim / bez niego','Regularność','Najbliższe mecze'], reg:'Regularnie w składzie', up:'Więcej minut',
         f1:'Udział w {v} golu/golach na 90 min ({g} gol(e), {a} asysta/y): {r}.', r1:'najlepszy wskaźnik w klubie', rn:'{n}. w klubie',
         f2:'Rozegrał {p} % możliwych minut swojej drużyny w tym sezonie.', f3p:'Z nim na boisku drużyna zdobywa o {d} pkt na mecz więcej niż bez niego.', f3m:'Gdy gra, drużyna zdobywa o {d} pkt na mecz mniej: mała próba.',
         f3a:'Drużyna zdobywa {v} pkt na mecz, gdy gra co najmniej 45 min.', as1:'Gra (≥ 45 min)', as2:'Nie gra', pm:'pkt / mecz', bp:'gole zdobyte / mecz', bc:'gole stracone / mecz', nm:'meczów: {n}',
         as0:'Za mało meczów bez niego, by porównać.', rg1:'W pierwszym składzie', rg2:'Rozegrane minuty', rg3:'z {n} meczów', td:'Minuty na mecz: {a} w 3 wcześniejszych kolejkach, {b} w 3 ostatnich.',
         pr0:'Terminarz nie został jeszcze opublikowany.', ics:'Dodaj do kalendarza', dom:'u siebie', ext:'na wyjeździe', f4:'Jego gole i asysty dały drużynie {p} pkt w tym sezonie (decydujące akcje: {n}).', f5:'Drużyna nie przegrała w jego ostatnich {n} meczach (co najmniej 45 min).', f6:'Otwierał wynik {o} raz(y) na {g} swoich goli.', f7:'Wchodził z ławki {n} razy (średnio {m} min)', f7b:': {g} gol(e) i {a} asysta/y w tych meczach', f8:'Gdy drużyna przegrywała, brał udział w golach wyrównujących lub dających prowadzenie: {n} (gol lub asysta).', src:'Aktualizowane po każdej kolejce.'},
    ar: {vis:'متى أشاهده يلعب؟', sub:'كل مبارياته في تقويمي:', dl:'ملف ‎.ics', t:'أبرز المعطيات', tabs:['لماذا هو؟','معه / بدونه','الانتظام','المباريات القادمة'], reg:'أساسي بانتظام', up:'دقائق في ازدياد',
         f1:'ساهم في {v} هدف لكل 90 دقيقة ({g} هدف، {a} تمريرة حاسمة): {r}.', r1:'أفضل معدل في ناديه', rn:'المركز {n} في ناديه',
         f2:'لعب {p} % من الدقائق الممكنة لفريقه هذا الموسم.', f3p:'بوجوده في الملعب يحصد الفريق {d} نقطة إضافية في المباراة مقارنة بغيابه.', f3m:'يحصد الفريق {d} نقطة أقل في المباراة عندما يلعب: عيّنة صغيرة.',
         f3a:'يحصد الفريق {v} نقطة في المباراة عندما يلعب 45 دقيقة على الأقل.', as1:'يلعب (≥ 45 د)', as2:'لا يلعب', pm:'نقاط / مباراة', bp:'أهداف مسجلة / مباراة', bc:'أهداف مستقبلة / مباراة', nm:'{n} مباريات',
         as0:'لا توجد بعد مباريات كافية بدونه للمقارنة.', rg1:'مرات أساسي', rg2:'الدقائق الملعوبة', rg3:'من أصل {n} مباريات', td:'الدقائق في المباراة: {a} في الجولات الثلاث السابقة، {b} في الثلاث الأخيرة.',
         pr0:'لم يُنشر جدول المباريات بعد.', ics:'أضف إلى التقويم', dom:'على أرضه', ext:'خارج أرضه', f4:'أهدافه وتمريراته الحاسمة منحت فريقه {p} نقطة هذا الموسم ({n} لقطات حاسمة).', f5:'لم يخسر فريقه في آخر {n} مباريات لعبها (45 دقيقة على الأقل).', f6:'افتتح التسجيل {o} مرات من أصل {g} أهداف.', f7:'دخل بديلاً {n} مرات ({m} دقيقة في المتوسط)', f7b:': {g} هدف و{a} تمريرة حاسمة في تلك المباريات', f8:'عندما كان فريقه متأخراً، ساهم في {n} أهداف تعادل أو تقدّم (هدف أو تمريرة حاسمة).', src:'يُحدَّث بعد كل جولة.'}
  };
  function lang(){ var l = (document.documentElement.getAttribute('lang') || 'fr').slice(0, 2); try { var s = document.getElementById('lang'); if (s && s.value) l = s.value; } catch(e) {} return T[l] ? l : 'en'; }
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
  function f(s, o){ return s.replace(/\{(\w+)\}/g, function(_, k){ return o[k] !== undefined ? o[k] : ''; }); }
  function nb(x){ var l = lang(); return (Math.round(x * 100) / 100).toLocaleString(l === 'en' ? 'en' : l); }
  var D = null, onglet = 0;
  function futurs(){ var auj = new Date().toISOString().slice(0, 10); return (D.prochains || []).filter(function(p){ return p.date >= auj; }).slice(0, 3); }
  function ics(p, nom){
    var d = p.date.replace(/-/g, ''); var txt = 'BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//RSM Agency//FR\r\nBEGIN:VEVENT\r\nUID:' + d + '-' + cle + '@rsmagency.fr\r\nDTSTART;VALUE=DATE:' + d
      + '\r\nSUMMARY:' + nom + ' – ' + (p.dom ? '' : '@ ') + p.adv + '\r\nEND:VEVENT\r\nEND:VCALENDAR\r\n';
    return 'data:text/calendar;charset=utf-8,' + encodeURIComponent(txt);
  }
  function abo(t){                                                            // Labo 148 : calendrier abonnable du joueur (refait à chaque publication)
    var u = 'rsmagency.fr/assets/agenda/joueurs/' + cle + '.ics', b = function(h, l, x){ return '<a class="rp-ics" href="' + h + '"' + (x || '') + '>' + esc(l) + '</a>'; };
    return '<p class="rp-abo"><b>' + esc(t.sub) + '</b> ' + b('webcal://' + u, 'iPhone · Outlook') + b('https://calendar.google.com/calendar/r?cid=' + encodeURIComponent('webcal://' + u), 'Google', ' target="_blank" rel="noopener"')
      + b('https://rsmagency.fr/assets/agenda/joueurs/' + cle + '.ics', t.dl, ' download="' + cle + '-rsm.ics"') + '</p>';
  }
  function corps(t){
    var F = D.faits || {};
    if (onglet === 0){
      var L = [];                                                             // au plus 4 faits, par priorité (Labo 131 points en or, 104 série, 132 ouverture du score)
      if (F.or) L.push(f(t.f4, {p: F.or, n: F.or_n}));
      if (F.g90 !== undefined && (F.g + F.a) > 0) L.push(f(t.f1, {v: nb(F.g90), g: F.g, a: F.a, r: F.rang === 1 ? t.r1 : f(t.rn, {n: F.rang})}));
      if (F.serie) L.push(f(t.f5, {n: F.serie}));
      var lr = F.rem ? f(t.f8, {n: F.rem}) : '', lo = F.ouv ? f(t.f6, {o: F.ouv, g: F.g}) : '';   // Labo 139 : remontada ; le plus fort des deux d'abord
      (F.rem > (F.ouv || 0) ? [lr, lo] : [lo, lr]).forEach(function(x){ if (x) L.push(x); });
      if (F.ent) L.push(f(t.f7, {n: F.ent, m: F.ent_min}) + ((F.ent_g || F.ent_a) ? f(t.f7b, {g: F.ent_g, a: F.ent_a}) : '') + '.');   // Labo 101 / 120 : profil joker
      L.push(f(t.f2, {p: F.part}));
      if (F.delta_ppm !== undefined && Math.abs(F.delta_ppm) >= 0.2) L.push(f(F.delta_ppm > 0 ? t.f3p : t.f3m, {d: nb(Math.abs(F.delta_ppm))}));
      else if (D.avec) L.push(f(t.f3a, {v: nb(D.avec.ppm)}));
      L = L.slice(0, 4);
      return '<ol class="rp-l">' + L.map(function(x){ return '<li>' + esc(x) + '</li>'; }).join('') + '</ol>';
    }
    if (onglet === 1){
      if (!D.sans) return '<p class="rp-p">' + esc(t.as0) + (D.avec ? ' ' + esc(f(t.f3a, {v: nb(D.avec.ppm)})) : '') + '</p>';
      function col(x, lab, c){ return '<div class="rp-k ' + c + '"><b>' + esc(lab) + '</b><span>' + esc(f(t.nm, {n: x.n})) + '</span><div class="rp-v">' + nb(x.ppm) + '<small>' + esc(t.pm) + '</small></div><div class="rp-s">' + nb(x.gf) + ' ' + esc(t.bp) + '<br>' + nb(x.ga) + ' ' + esc(t.bc) + '</div></div>'; }
      return '<div class="rp-2">' + col(D.avec, t.as1, 'rp-on') + col(D.sans, t.as2, 'rp-off') + '</div>';
    }
    if (onglet === 2){
      var R = D.reg, h = '<div class="rp-2"><div class="rp-k"><b>' + esc(t.rg1) + '</b><div class="rp-v">' + R.tit + '<small>' + esc(f(t.rg3, {n: R.nm})) + '</small></div></div>'
        + '<div class="rp-k"><b>' + esc(t.rg2) + '</b><div class="rp-v">' + Math.round(100 * R.min / R.minmax) + ' %<small>' + R.min + ' / ' + R.minmax + ' min</small></div></div></div>';
      if (D.tend) h += '<p class="rp-p">' + esc(f(t.td, {a: D.tend.avant, b: D.tend.apres})) + '</p>';
      return h;
    }
    var P = futurs(); if (!P.length) return '<p class="rp-p">' + esc(t.pr0) + '</p>';
    var nom = (document.querySelector('h1') || {}).textContent || cle;
    return '<ul class="rp-m">' + P.map(function(p){
      var dt = new Date(p.date + 'T12:00:00'); var jour = dt.toLocaleDateString(lang() === 'en' ? 'en-GB' : lang(), {weekday: 'short', day: 'numeric', month: 'short'});
      return '<li><span class="rp-d">' + esc(jour) + '</span><span class="rp-a">' + esc(p.adv) + ' <em>' + esc(p.dom ? t.dom : t.ext) + '</em></span><a class="rp-ics" download="match-' + p.date + '.ics" href="' + ics(p, nom.trim()) + '">' + esc(t.ics) + '</a></li>';
    }).join('') + '</ul>' + abo(t);
  }
  function draw(){
    var box = document.getElementById('reperesBox'); if (!box || !D) return; var t = T[lang()]; box.setAttribute('dir', lang() === 'ar' ? 'rtl' : 'ltr');
    var bd = (D.reg && D.reg.badge ? '<span class="rp-b">✓ ' + esc(t.reg) + '</span>' : '') + (D.tend && D.tend.hausse ? '<span class="rp-b rp-up">↗ ' + esc(t.up) + '</span>' : '');
    box.innerHTML = '<div class="rp-h"><h2 class="big">' + esc(t.t) + '</h2>' + bd + (futurs().length ? '<a class="rp-vis rm-lum" href="https://rsmagency.fr/visite.html?j=' + encodeURIComponent(cle) + '" target="_blank" rel="noopener">✈️ ' + esc(t.vis) + '</a>' : '')   // Labo 155
      + '</div><div class="rp-tabs" role="tablist">'
      + t.tabs.map(function(x, i){ return '<button type="button" role="tab" aria-selected="' + (i === onglet) + '" data-i="' + i + '">' + esc(x) + '</button>'; }).join('')
      + '</div><div class="rp-c" role="tabpanel">' + corps(t) + '</div><p class="rp-src">' + esc(t.src) + '</p>';
    Array.prototype.forEach.call(box.querySelectorAll('.rp-tabs button'), function(b){ b.addEventListener('click', function(){ onglet = +b.getAttribute('data-i'); draw(); }); });
  }
  function go(){
    var st = document.createElement('style');
    st.textContent = '#reperesBox{font:14px/1.5 inherit;color:inherit}'
      + '.rp-h{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px}.rp-h h2{margin:0}.rp-b{font:600 12px system-ui,sans-serif;color:#1b6b38;background:#e8f5ec;border-radius:999px;padding:3px 10px}.rp-up{color:#8a5a00;background:#fbf1d6}'
      + '.rp-tabs{display:flex;gap:6px;overflow-x:auto;margin:12px 0 10px;padding-bottom:2px;scrollbar-width:none}.rp-tabs button{flex:0 0 auto;border:1px solid var(--line,#ddd);background:transparent;color:inherit;border-radius:999px;padding:7px 14px;font:600 13px system-ui,sans-serif;cursor:pointer}'
      + '.rp-tabs button[aria-selected=true]{background:#C8102E;border-color:#C8102E;color:#fff}.rp-c{background:var(--card2,rgba(127,127,127,.08));border-radius:12px;padding:14px 16px;min-height:96px}'
      + '.rp-l{margin:0;padding-inline-start:20px;display:flex;flex-direction:column;gap:6px}.rp-p{margin:0;opacity:.85}.rp-2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}'
      + '.rp-k{background:var(--card,rgba(127,127,127,.06));border-radius:10px;padding:10px 12px;display:flex;flex-direction:column;gap:2px}.rp-k b{font-size:12px;text-transform:uppercase;letter-spacing:.4px;color:#8a0c20}.rp-k span{font-size:12px;color:#777}'
      + '.rp-v{font:800 26px system-ui,sans-serif;color:inherit}.rp-v small{display:block;font:500 12px system-ui,sans-serif;color:#777}.rp-s{font-size:12.5px;color:#555}.rp-on{border-inline-start:4px solid #1b8a3a}.rp-off{border-inline-start:4px solid #bbb}'
      + '.rp-m{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:8px}.rp-m li{display:flex;flex-wrap:wrap;align-items:center;gap:6px 12px;background:var(--card,rgba(127,127,127,.06));border-radius:10px;padding:8px 12px}'
      + '.rp-d{font-weight:700;min-width:7.5em;text-transform:capitalize}.rp-a{flex:1 1 10em}.rp-a em{font-style:normal;color:#777;font-size:12px}.rp-ics{font:600 12px system-ui,sans-serif;color:#C8102E;text-decoration:none;border:1px solid #C8102E;border-radius:999px;padding:3px 10px}'
      + '.rp-abo{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:12px 0 0;font-size:13.5px}.rp-src{margin:8px 2px 0;font-size:11.5px;color:#888}'
      + '.rp-vis{margin-inline-start:auto;font:700 13px system-ui,sans-serif;color:#14171C;background:#FCD116;border-radius:999px;padding:7px 14px;text-decoration:none;box-shadow:0 2px 8px rgba(252,209,22,.45)}.rp-vis:hover{background:#ffe04d}@media(max-width:520px){.rp-v{font-size:22px}}';
    document.head.appendChild(st);
    Promise.resolve(window.REPERES || {}).then(function(d){ D = d[cle]; if (D) draw(); else { var s = document.getElementById('rp'); if (s) s.remove(); } }).catch(function(){});
    var sel = document.getElementById('lang'); if (sel) sel.addEventListener('change', function(){ setTimeout(draw, 60); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
