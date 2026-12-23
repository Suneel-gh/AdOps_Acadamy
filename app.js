(function () {
  "use strict";
  var TRACKS = window.TRACKS, MODULES = window.MODULES, EXTRA = window.EXTRA_GLOSSARY, CH = window.CHAPTERS, TOPICS = window.TOPICS;
  var app = document.getElementById("app");
  var backBtn = document.getElementById("backBtn");
  var KEY = "adtech_academy_v1";
  var state = load();
  var history_ = [];
  var curTab = "home";

  function load() {
    var base = { done: {}, scores: {}, cards: {}, weeks: {}, start: "", recent: [], ticks: {}, days: {}, brandDone: {}, brandScores: {} };
    try { var s = JSON.parse(localStorage.getItem(KEY)) || {}; for (var k in base) { if (!s[k]) s[k] = base[k]; } return s; }
    catch (e) { return base; }
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }

  var DEEP = window.DEEP || {};
  MODULES.forEach(function (m) { m.lessons.forEach(function (l) { var d = DEEP[l.id]; if (d && !l._deep) { l._deep = 1; l.sections = l.sections.concat(d.more || []); l.walk = d.walk; l.faq = d.faq; l.bridge = d.bridge; l.time += d.addTime || 0; } }); });
  var LESSONS = [];
  MODULES.forEach(function (m, i) { m._n = i + 1; m.lessons.forEach(function (l) { l._m = m; LESSONS.push(l); }); });
  function lessonById(id) { return LESSONS.filter(function (l) { return l.id === id; })[0]; }
  function moduleById(id) { return MODULES.filter(function (m) { return m.id === id; })[0]; }
  function trackBy(id) { return TRACKS.filter(function (t) { return t.id === id; })[0]; }
  function topicsOf(lid) { return TOPICS.filter(function (t) { return t.lessons.indexOf(lid) > -1; }); }
  function modDone(m) { return m.lessons.filter(function (l) { return state.done[l.id]; }).length; }
  function chTitle(m) { return (CH[m.id] && CH[m.id].title) || m.title; }

  function glossary() {
    var map = {};
    LESSONS.forEach(function (l) { l.jargon.forEach(function (j) { map[j.t.toLowerCase()] = { t: j.t, d: j.d, l: l.id }; }); });
    EXTRA.forEach(function (j) { var k = j.t.toLowerCase(); if (!map[k]) map[k] = { t: j.t, d: j.d }; });
    return Object.keys(map).sort().map(function (k) { return map[k]; });
  }
  function trackProgress(tid) {
    var ls = LESSONS.filter(function (l) { return l._m.track === tid; });
    var d = ls.filter(function (l) { return state.done[l.id]; }).length;
    return { done: d, total: ls.length, pct: ls.length ? Math.round(d / ls.length * 100) : 0 };
  }
  function levelDone(tid) { var p = trackProgress(tid); return p.total > 0 && p.done === p.total; }
  function levelUnlocked(tid) { var i = TRACKS.map(function (t) { return t.id; }).indexOf(tid); return i <= 0 || levelDone(TRACKS[i - 1].id); }
  function lockScreen(el, tid) {
    var i = TRACKS.map(function (t) { return t.id; }).indexOf(tid), t = TRACKS[i], pv = TRACKS[i - 1], pp = trackProgress(pv.id);
    var nx = nextLesson();
    el.innerHTML = '<div class="lockscr"><div class="lk">🔒</div><h1>' + esc(t.name) + ' is locked</h1><p class="mut">Finish every lesson and lab in <b>' + esc(pv.name) + '</b> to unlock it. Each level builds on the one before.</p><div class="bar dark"><i style="width:' + pp.pct + '%"></i></div><p class="mut">' + esc(pv.name) + ": " + pp.done + " of " + pp.total + " done</p>" + (nx ? '<button class="btn big" data-l="' + nx.id + '">▶ Continue ' + esc(pv.name) + "</button>" : "") + "</div>";
    wire(el);
  }
  function lockedLesson(l) { return !levelUnlocked(l._m.track); }
  function nextLesson() { return LESSONS.filter(function (l) { return !state.done[l.id]; })[0]; }

  /* ---------- navigation ---------- */
  var TABOF = { home: "home", current: "home", brand: "home", brandModule: "home", brandLesson: "home", brandQuiz: "home", chapter: "home", cquiz: "home", topics: "topics", topic: "topics", practice: "practice", me: "me", plan: "me" };
  var lastView = null;
  function titleFor(view, arg) {
    try {
      if (view === "lesson") { var l = lessonById(arg); return { emoji: l.emoji, title: l.title, kicker: l.lab ? "LAB" : "LESSON" }; }
      if (view === "chapter" || view === "cquiz") { var m = moduleById(arg); return { emoji: m.emoji || "📖", title: chTitle(m), kicker: view === "cquiz" ? "CHAPTER QUIZ" : "CHAPTER" }; }
      if (view === "topic") { var t = TOPICS.filter(function (x) { return x.id === arg; })[0]; return { emoji: t.emoji, title: t.name, kicker: "TOPIC" }; }
    } catch (e) {}
    return { emoji: "✨", title: "", kicker: "" };
  }
  function go(view, arg, push) {
    var cur = push !== false && (view === "chapter" || view === "cquiz" || view === "topic" || (view === "lesson" && lastView !== "lesson"));
    lastView = view;
    if (cur && window.Motion) window.Motion.curtain(titleFor(view, arg), function () { doGo(view, arg, push); });
    else doGo(view, arg, push);
  }
  function doGo(view, arg, push) {
    try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (e) {}
    if (push !== false) history_.push({ view: view, arg: arg });
    backBtn.hidden = history_.length < 2;
    if (view !== "lesson") curTab = TABOF[view] || "home";
    document.querySelectorAll(".tabs button").forEach(function (b) { b.classList.toggle("on", b.dataset.go === curTab); });
    var fn = { home: vEcosystem, current: vCurrentSetup, brand: vBrandHome, brandModule: vBrandModule, brandLesson: vBrandLesson, brandQuiz: vBrandQuiz, chapter: vChapter, cquiz: vCQuiz, lesson: vLesson, topics: vTopics, topic: vTopic, practice: vPractice, me: vMe, plan: vPlan }[view] || vEcosystem;
    app.innerHTML = "";
    var wrap = document.createElement("div"); wrap.className = "fade " + (push === false ? "back" : "fwd"); app.appendChild(wrap);
    fn(wrap, arg);
    try { if (window.Motion) window.Motion.reveal(wrap); } catch (e) {}
    window.scrollTo(0, 0);
  }
  backBtn.onclick = function () { history_.pop(); var p = history_[history_.length - 1]; if (p) go(p.view, p.arg, false); backBtn.hidden = history_.length < 2; };
  document.getElementById("brand").onclick = function () { history_ = []; go("home"); };
  document.querySelectorAll(".tabs button").forEach(function (b) { b.onclick = function () { history_ = []; go(b.dataset.go); }; });
  function wire(el) {
    el.querySelectorAll("[data-l]").forEach(function (b) { b.onclick = function (e) { e.preventDefault(); go("lesson", b.dataset.l); }; });
    el.querySelectorAll("[data-ch]").forEach(function (b) { b.onclick = function () { go("chapter", b.dataset.ch); }; });
    el.querySelectorAll("[data-tp]").forEach(function (b) { b.onclick = function () { go("topic", b.dataset.tp); }; });
    el.querySelectorAll("[data-search]").forEach(function (b) { b.onclick = openSearch; });
    el.querySelectorAll("[data-qa]").forEach(function (b) { b.onclick = function () { history_ = []; if (b.dataset.qa === "terms") go("topics", { sub: "terms" }); else go("practice", { sub: b.dataset.qa }); }; });
  }
  function searchBar(txt) { return '<button class="sbar" data-search="1"><span>🔍</span> ' + (txt || "Search any topic, term or lesson") + "</button>"; }
  function ring(p) { return '<span class="ring" style="--p:' + p + '"><b>' + p + "%</b></span>"; }
  function lessonRow(l, num) {
    return '<button class="lesson-row" data-l="' + l.id + '"><img class="th" loading="lazy" src="images/' + l.img + '" alt=""><span class="meta"><b>' + (num ? '<em class="num">' + num + "</em>" : "") + l.emoji + " " + esc(l.title) + '</b><small class="mut">' + (l.lab ? "🧪 Lab · " : "") + l.time + ' min</small></span><span class="chk ' + (state.done[l.id] ? "done" : "") + '">' + (state.done[l.id] ? "✓" : "") + "</span></button>";
  }

  /* ---------- journey (home) ---------- */
  function dayKey(d) { return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
  function markDay() { state.days = state.days || {}; state.days[dayKey(new Date())] = 1; save(); }
  function streak() {
    var d = new Date(), n = 0, days = state.days || {};
    if (!days[dayKey(d)]) d.setDate(d.getDate() - 1);
    while (days[dayKey(d)]) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }
  function ltile(l, num, nxt) {
    var d = !!state.done[l.id], lk = lockedLesson(l);
    return '<button class="ltile' + (lk ? " lockd" : "") + (d ? " done" : "") + (nxt ? " nxt" : "") + '" data-l="' + l.id + '"><span class="cov"><img loading="lazy" src="images/' + l.img + '" alt=""><i class="no">' + (num || "") + "</i>" + (l.lab ? '<i class="lb">🧪 LAB</i>' : "") + '<i class="ck">' + (lk ? "🔒" : d ? "✓" : "") + "</i>" + (nxt ? '<i class="up">UP NEXT</i>' : "") + '</span><span class="lt2"><b>' + l.emoji + " " + esc(l.title) + "</b><small>" + l.time + " min" + (d ? " · done" : "") + "</small></span></button>";
  }
  function lessonGrid(ls, numbered) {
    var nx = ls.filter(function (l) { return !state.done[l.id]; })[0];
    return '<div class="lgrid">' + ls.map(function (l, k) { return ltile(l, numbered ? k + 1 : 0, nx && nx.id === l.id && ls.length > 1 && numbered); }).join("") + "</div>";
  }
  var homeLevel = null;
  function vCurrentSetup(el) {
    var nx = nextLesson(), started = Object.keys(state.done).length > 0;
    var total = LESSONS.length, done = Object.keys(state.done).length, pct = total ? Math.round(done / total * 100) : 0;
    var labsDone = LESSONS.filter(function (l) { return l.lab && state.done[l.id]; }).length, st = streak();
    var hr = new Date().getHours(), greet = hr < 5 ? "NIGHT OWL MODE" : hr < 12 ? "GOOD MORNING" : hr < 17 ? "GOOD AFTERNOON" : "GOOD EVENING";
    if (!homeLevel) homeLevel = nx ? nx._m.track : "entry";
    var h = '<div class="hero3"><span class="orb o1"></span><span class="orb o2"></span><span class="orb o3"></span>';
    h += '<div class="hrow1"><div><small>' + greet + "</small><h1>" + (started ? "Keep building your ad ops career" : "Continue your AdOps learning path") + '</h1></div><span class="ring big" style="--p:' + pct + '"><b>' + pct + "%</b></span></div>";
    h += '<div class="chips"><span>🔥 ' + st + "-day streak</span><span>📘 " + done + "/" + total + "</span><span>🧪 " + labsDone + " labs</span></div>";
    if (nx) h += '<button class="cont" data-l="' + nx.id + '"><img src="images/' + nx.img + '" alt=""><span><small>' + esc("Chapter " + nx._m._n + " · " + chTitle(nx._m)) + "</small><b>" + nx.emoji + " " + esc(nx.title) + "</b><i>▶ " + (started ? "Continue" : "Start") + " · " + nx.time + " min</i></span></button>";
    else h += "<p>You have finished everything available so far. Revisit any topic in the Topics tab.</p>";
    h += "</div>";
    h += searchBar();
    h += '<h2 class="wh">Current Setup · Choose your level</h2><div class="lvp">' + TRACKS.map(function (t) {
      var tp = trackProgress(t.id), lk = !levelUnlocked(t.id);
      return '<button class="' + (t.id === homeLevel ? "on" : "") + (lk ? " lk" : "") + '" data-lv="' + t.id + '" style="--c:' + t.color + '"><span>' + (lk ? "🔒" : tp.pct === 100 ? "✅" : t.emoji) + "</span><b>" + esc(t.name) + "</b><small>" + (lk ? "locked" : tp.total ? tp.pct + "%" : "soon") + "</small></button>";
    }).join("") + "</div>";
    var t = trackBy(homeLevel), mods = MODULES.filter(function (m) { return m.track === homeLevel; }), curId = nx ? nx._m.id : "";
    var hlk = !levelUnlocked(homeLevel), tix = TRACKS.map(function (x) { return x.id; }).indexOf(homeLevel);
    if (hlk) { var pvt = TRACKS[tix - 1], pvp = trackProgress(pvt.id); h += '<div class="lkban"><b>🔒 Finish ' + esc(pvt.name) + " to unlock " + esc(t.name) + "</b><span class=\"meter\"><i style=\"width:" + pvp.pct + '%"></i></span><small>' + pvp.done + " of " + pvp.total + " done in " + esc(pvt.name) + "</small></div>"; }
    h += '<p class="mut lvb">' + esc(t.blurb) + "</p><div class=\"cgrid\">";
    mods.forEach(function (m) {
      var c = CH[m.id] || {}, md = modDone(m), soon = !m.lessons.length, full = !soon && md === m.lessons.length, cur = m.id === curId, col = PAL[(m._n - 1) % PAL.length];
      var p = soon ? 0 : Math.round(md / m.lessons.length * 100);
      h += '<button class="ctile' + (hlk ? " lockd" : soon ? " soon" : full ? " full" : "") + (cur ? " cur" : "") + '" data-ch="' + m.id + '" style="--c:' + col + '"><span class="wm">' + m.emoji + "</span>";
      h += "<small>" + (cur ? "▶ UP NEXT · " : "") + "CHAPTER " + ("0" + m._n).slice(-2) + "</small><b>" + esc(chTitle(m)) + "</b>";
      if (cur && c.scene) h += "<p>" + esc(c.scene.split(/(?<=[.?!])\s+/).slice(0, 2).join(" ")) + "</p>";
      h += hlk ? '<em>🔒 Locked</em>' : soon ? '<em>🔒 Coming soon</em>' : '<span class="meter"><i style="width:' + p + '%"></i></span><em>' + (full ? "✓ Completed" : md + " / " + m.lessons.length + " lessons") + "</em>";
      h += "</button>";
    });
    h += "</div>";
    var gl = glossary(), dt = gl[Math.floor(Date.now() / 86400000) % gl.length];
    h += '<h2 class="wh">Term of the day</h2><div class="fgroup"><div class="tiles one">' + flipTile(dt.t, dt.d, 3, "tod") + "</div></div>";
    el.innerHTML = h; wire(el); enhance(el);
    el.querySelectorAll("[data-lv]").forEach(function (b) { b.onclick = function () { homeLevel = b.dataset.lv; var y = window.scrollY; vCurrentSetup(el); window.scrollTo(0, y); }; });
  }


  /* ---------- ecosystem hub and brand-side learning ---------- */
  function brandTotals() {
    var all = window.BRAND_CURRICULUM.reduce(function(a,m){return a+m.lessons.length;},0);
    var done = Object.keys(state.brandDone || {}).filter(function(id){return state.brandDone[id];}).length;
    return {done:done,total:all,pct:all?Math.round(done/all*100):0};
  }
  function brandModuleById(id) { return window.BRAND_CURRICULUM.filter(function(m){return m.id===id;})[0]; }
  function brandLessonById(id) {
    for (var i=0;i<window.BRAND_CURRICULUM.length;i++) {
      var found=window.BRAND_CURRICULUM[i].lessons.filter(function(l){return l.id===id;})[0];
      if(found) return {lesson:found,module:window.BRAND_CURRICULUM[i],index:i};
    }
    return null;
  }
  function vEcosystem(el) {
    var p=brandTotals(), currentDone=Object.keys(state.done).filter(function(k){return state.done[k];}).length;
    var h='<div class="eco-hero"><div class="eco-kicker">YOUR DIGITAL MARKETING LEARNING SPACE</div><h1>Understand the whole marketing ecosystem.</h1><p>Build brand-side capability from the fundamentals, then connect it to retail media, publishers and your existing AdOps experience.</p><div class="eco-stats"><span><b>'+p.pct+'%</b><small>Brand path</small></span><span><b>'+p.done+'/'+p.total+'</b><small>Brand lessons</small></span><span><b>'+currentDone+'</b><small>Current Setup lessons</small></span></div></div>';
    h+='<h2 class="wh">Choose your ecosystem</h2><p class="mut eco-intro">Each ecosystem has its own learning path. Your progress stays separate.</p>';
    h+='<button class="eco-card eco-brand" data-eco="brand"><span class="eco-icon">🏷️</span><span class="eco-copy"><small>START HERE · FULL CURRICULUM</small><b>Brand</b><em>Growth marketing, performance marketing, paid media, search, social, analytics and brand strategy.</em><i>'+p.done+' of '+p.total+' lessons · '+p.pct+'% complete</i></span><span class="eco-arrow">→</span></button>';
    h+='<button class="eco-card eco-retail" data-eco="retail"><span class="eco-icon">🛒</span><span class="eco-copy"><small>UPCOMING LEARNING PATH</small><b>Retail</b><em>Retail media networks, commerce media, shopper marketing, onsite/offsite ads and measurement.</em><i>Curriculum planned</i></span><span class="eco-arrow">↗</span></button>';
    h+='<button class="eco-card eco-publisher" data-eco="publisher"><span class="eco-icon">📰</span><span class="eco-copy"><small>UPCOMING LEARNING PATH</small><b>Publisher</b><em>Publisher business models, monetisation, yield, programmatic, ad revenue and commercial strategy.</em><i>Curriculum planned</i></span><span class="eco-arrow">↗</span></button>';
    h+='<button class="eco-card eco-current" data-eco="current"><span class="eco-icon">🧰</span><span class="eco-copy"><small>EXISTING CURRICULUM · PRESERVED</small><b>Current Setup</b><em>Your original AdTech Academy journey: AdOps, trafficking, programmatic buying and selling, measurement and operations.</em><i>'+currentDone+' lessons completed · Existing progress retained</i></span><span class="eco-arrow">→</span></button>';
    h+='<div class="eco-note"><b>Recommended sequence</b><p>Start with Brand fundamentals, learn how brands plan and measure growth, then move into Retail and Publisher to understand the full commercial ecosystem. Use Current Setup whenever you want to connect concepts to your operational experience.</p></div>';
    el.innerHTML=h;
    el.querySelectorAll("[data-eco]").forEach(function(b){b.onclick=function(){var key=b.dataset.eco;if(key==="brand")go("brand");else if(key==="current")go("current");else alert(key==="retail"?"The Retail learning path is planned and will be added after Brand.":"The Publisher learning path is planned and will be added after Brand.");};});
  }
  function vBrandHome(el) {
    var p=brandTotals(), h='<div class="brand-hero"><button class="eco-back" data-home>← All ecosystems</button><small>BRAND-SIDE DIGITAL MARKETING · BEGINNER TO STRATEGIC</small><h1>Learn how brands grow.</h1><p>Start from zero. Understand the business, build marketing fundamentals, learn to acquire and retain customers, then measure performance and make commercial decisions.</p><div class="brand-progress"><b>'+p.pct+'%</b><span><i style="width:'+p.pct+'%"></i></span><small>'+p.done+' of '+p.total+' lessons completed</small></div></div>';
    h+='<div class="brand-bridge"><b>Why this path matters</b><p>You already know how campaigns are delivered and how publisher operations work. This path starts one level earlier: why a brand invests, how it chooses audiences and channels, and how marketing connects to revenue and customer growth.</p></div>';
    h+='<h2>Brand learning path</h2><p class="mut">10 modules · 30 beginner-first lessons · knowledge checks in every lesson.</p><div class="brand-modules">';
    window.BRAND_CURRICULUM.forEach(function(m,i){var d=m.lessons.filter(function(l){return state.brandDone[l.id];}).length, pct=Math.round(d/m.lessons.length*100);h+='<button class="brand-module" data-bm="'+m.id+'" style="--bc:'+m.color+'"><span class="bm-num">'+('0'+(i+1)).slice(-2)+'</span><span class="bm-emoji">'+m.emoji+'</span><span class="bm-copy"><b>'+esc(m.title)+'</b><small>'+esc(m.blurb)+'</small><i>'+d+'/'+m.lessons.length+' lessons · '+pct+'%</i><span class="meter"><i style="width:'+pct+'%"></i></span></span><span class="chev">›</span></button>';});
    h+='</div><div class="brand-capstone"><small>FINAL OUTCOME</small><b>Brand-side marketing strategy capstone</b><p>Build a launch plan, media budget, campaign measurement framework and executive recommendation for a fictional brand.</p></div>';
    el.innerHTML=h;el.querySelector("[data-home]").onclick=function(){go("home");};el.querySelectorAll("[data-bm]").forEach(function(b){b.onclick=function(){go("brandModule",b.dataset.bm);};});
  }
  function vBrandModule(el,id) {
    var m=brandModuleById(id);if(!m)return vBrandHome(el);
    var d=m.lessons.filter(function(l){return state.brandDone[l.id];}).length;
    var h='<button class="crumb" data-brandhome>← Brand learning path</button><div class="brand-module-hero" style="--bc:'+m.color+'"><small>BRAND MODULE</small><h1>'+m.emoji+' '+esc(m.title)+'</h1><p>'+esc(m.blurb)+'</p><div class="meter"><i style="width:'+Math.round(d/m.lessons.length*100)+'%"></i></div><small>'+d+' of '+m.lessons.length+' lessons completed</small></div><div class="brand-outcome"><b>What you will be able to do</b><p>'+esc(m.outcome)+'</p></div><h2>Lessons</h2>';
    m.lessons.forEach(function(l,i){h+='<button class="brand-lesson-row" data-bl="'+l.id+'"><span class="bln">'+(state.brandDone[l.id]?'✓':i+1)+'</span><span><b>'+l.emoji+' '+esc(l.title)+'</b><small>'+l.time+' min · '+(state.brandDone[l.id]?'Completed':'Lesson + knowledge check')+'</small></span><span class="chev">›</span></button>';});
    h+='<button class="btn big" data-bquiz="'+m.id+'">🧩 Take module knowledge check</button>';
    el.innerHTML=h;el.querySelector("[data-brandhome]").onclick=function(){go("brand");};el.querySelectorAll("[data-bl]").forEach(function(b){b.onclick=function(){go("brandLesson",b.dataset.bl);};});el.querySelector("[data-bquiz]").onclick=function(){go("brandQuiz",m.id);};
  }
  function vBrandLesson(el,id) {
    var ref=brandLessonById(id);if(!ref)return vBrandHome(el);
    var l=ref.lesson,m=ref.module,i=m.lessons.indexOf(l),answered={};
    var h='<button class="crumb" data-bmback="'+m.id+'">← '+esc(m.title)+'</button><div class="brand-lesson-head"><small>BRAND · MODULE '+(window.BRAND_CURRICULUM.indexOf(m)+1)+' · LESSON '+(i+1)+' OF '+m.lessons.length+'</small><h1>'+l.emoji+' '+esc(l.title)+'</h1><p>'+esc(l.intro)+'</p><span class="badge">'+l.time+' min · Beginner</span></div>';
    h+='<div class="brand-section"><h3>1. Understand the concept</h3><p>'+esc(l.meaning)+'</p></div><div class="brand-section"><h3>2. How it works in practice</h3><p>'+esc(l.process)+'</p></div><div class="brand-example"><small>REAL-WORLD BRAND EXAMPLE</small><p>'+esc(l.example)+'</p></div><div class="brand-bridge"><b>Connect it to your AdOps experience</b><p>'+esc(l.bridge)+'</p></div>';
    if(l.deep){h+='<div class="brand-deep-intro"><small>DEEPER LEARNING · '+l.time+' MINUTES</small><h2>Go beyond the basics</h2><p>Explore the business reasoning, professional frameworks, decision points and practical application behind this topic.</p></div>';
      [{title:'Why this matters to the business',key:'why',n:'03'},{title:'Framework and working method',key:'framework',n:'04'},{title:'Decisions a brand marketer makes',key:'decisions',n:'05'},{title:'Common mistakes and risks',key:'pitfalls',n:'06'}].forEach(function(x){h+='<div class="brand-section brand-deep"><small>SECTION '+x.n+'</small><h3>'+x.title+'</h3><p>'+esc(l.deep[x.key])+'</p></div>';});
      h+='<div class="brand-example brand-case"><small>CASE STUDY</small><h3>Apply the idea to a business situation</h3><p>'+esc(l.deep.case)+'</p></div><div class="brand-section brand-deep"><small>MEASUREMENT LENS</small><h3>Metrics and how to interpret them</h3><p>'+esc(l.deep.metrics)+'</p></div><div class="brand-section brand-deep"><small>TRY IT YOURSELF</small><h3>Practical exercise</h3><p>'+esc(l.deep.exercise)+'</p></div><h2>Further concepts to know</h2><div class="brand-terms">'+l.deep.terms.map(function(t){return '<div><b>'+esc(t[0])+'</b><p>'+esc(t[1])+'</p></div>';}).join('')+'</div>';
    }
    h+='<h2>Key terms from this lesson</h2><div class="brand-terms">'+l.terms.map(function(t){return '<div><b>'+esc(t[0])+'</b><p>'+esc(t[1])+'</p></div>';}).join('')+'</div>';
    h+='<h2>Knowledge check</h2><p class="mut">Answer each question to test your understanding. Explanations appear after you choose.</p><div class="brand-checks">'+l.checks.map(function(q,qi){return '<div class="brand-question" data-q="'+qi+'"><b>'+(qi+1)+'. '+esc(q[0])+'</b>'+q[1].map(function(o,oi){return '<button class="brand-option" data-q="'+qi+'" data-o="'+oi+'">'+esc(o)+'</button>';}).join('')+'<p class="brand-feedback" id="bf'+qi+'" hidden></p></div>';}).join('')+'</div><button class="btn big" id="brandComplete" '+(state.brandDone[l.id]?'':'disabled')+'>'+(state.brandDone[l.id]?'✓ Lesson completed · Continue':'Complete all knowledge checks to finish lesson')+'</button>';
    el.innerHTML=h;
    el.querySelector("[data-bmback]").onclick=function(){go("brandModule",m.id);};
    var count=0;
    el.querySelectorAll(".brand-option").forEach(function(b){b.onclick=function(){var qi=+b.dataset.q,oi=+b.dataset.o;if(answered[qi]!==undefined)return;answered[qi]=oi;var q=l.checks[qi],ok=oi===q[2],opts=el.querySelectorAll('.brand-option[data-q="'+qi+'"]');opts.forEach(function(o){o.disabled=true;if(+o.dataset.o===q[2])o.classList.add("correct");else if(o===b&&!ok)o.classList.add("incorrect");});var fb=el.querySelector("#bf"+qi);fb.hidden=false;fb.textContent=(ok?"Correct. ":"Not quite. ")+q[3];if(ok)count++;if(Object.keys(answered).length===l.checks.length){var btn=el.querySelector("#brandComplete");btn.disabled=false;btn.textContent="Complete lesson · "+count+"/"+l.checks.length+" correct";}};});
    el.querySelector("#brandComplete").onclick=function(){state.brandDone[l.id]=1;save();var next=m.lessons[i+1];if(next)go("brandLesson",next.id);else go("brandModule",m.id);};
  }
  function vBrandQuiz(el,id) {
    var m=brandModuleById(id);if(!m)return vBrandHome(el);
    var qs=m.lessons.map(function(l){return l.checks[0];}),answers={},h='<button class="crumb" data-bmback="'+m.id+'">← '+esc(m.title)+'</button><h1>🧩 Module knowledge check</h1><p class="mut">One question from each lesson. Review the explanations and use the result to identify what to revisit.</p>';
    qs.forEach(function(q,qi){h+='<div class="brand-question"><b>'+(qi+1)+'. '+esc(q[0])+'</b>'+q[1].map(function(o,oi){return '<button class="brand-option" data-q="'+qi+'" data-o="'+oi+'">'+esc(o)+'</button>';}).join('')+'<p class="brand-feedback" id="bqf'+qi+'" hidden></p></div>';});
    h+='<div class="brand-quiz-result" id="brandQuizResult" hidden></div>';
    el.innerHTML=h;el.querySelector("[data-bmback]").onclick=function(){go("brandModule",m.id);};
    el.querySelectorAll(".brand-option").forEach(function(b){b.onclick=function(){var qi=+b.dataset.q,oi=+b.dataset.o;if(answers[qi]!==undefined)return;answers[qi]=oi;var q=qs[qi],ok=oi===q[2];el.querySelectorAll('.brand-option[data-q="'+qi+'"]').forEach(function(o){o.disabled=true;if(+o.dataset.o===q[2])o.classList.add("correct");else if(o===b&&!ok)o.classList.add("incorrect");});var fb=el.querySelector("#bqf"+qi);fb.hidden=false;fb.textContent=(ok?"Correct. ":"Review this one. ")+q[3];if(Object.keys(answers).length===qs.length){var score=qs.filter(function(x,j){return answers[j]===x[2];}).length;state.brandScores[id]=Math.max(state.brandScores[id]||0,score);save();var r=el.querySelector("#brandQuizResult");r.hidden=false;r.innerHTML='<b>Your score: '+score+'/'+qs.length+'</b><p>'+(score===qs.length?'Strong recall.': 'Revisit the lesson explanations for the questions you missed.')+'</p><button class="btn alt" id="quizReturn">Back to module</button>';r.querySelector("#quizReturn").onclick=function(){go("brandModule",id);};}};});
  }

  /* ---------- chapter ---------- */
  function vChapter(el, id) {
    var m = moduleById(id), c = CH[id] || {}, t = trackBy(m.track), md = modDone(m), i = MODULES.indexOf(m), col = PAL[(m._n - 1) % PAL.length];
    if (!levelUnlocked(m.track)) return lockScreen(el, m.track);
    var h = '<div class="chhero" style="--c:' + col + '"><span class="wm">' + m.emoji + '</span><span class="badge" style="background:rgba(255,255,255,.2)">' + t.emoji + " " + esc(t.name) + " · Chapter " + m._n + "</span><h1>" + esc(chTitle(m)) + "</h1>";
    if (m.lessons.length) h += '<span class="meter"><i style="width:' + Math.round(md / m.lessons.length * 100) + '%"></i></span><em>' + md + " of " + m.lessons.length + " done</em>";
    h += "</div>";
    if (c.scene) h += '<div class="scene"><small>THE STORY</small><p>' + esc(c.scene) + "</p></div>";
    h += '<div class="sec"><h3>In this chapter</h3><ul>' + (c.learn || m.coming || []).map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></div>";
    if (m.lessons.length) {
      h += "<h2>Your lessons</h2>" + lessonGrid(m.lessons, true);
      var qn = m.lessons.reduce(function (a, l) { return a + (l.check ? l.check.length : 0); }, 0);
      if (qn) {
        var allDone = md === m.lessons.length, sc = state.scores["q:" + m.id];
        h += '<button class="qcard' + (allDone ? " ready" : "") + '" id="cq"><span class="qe">🧩</span><span class="meta"><b>Chapter quiz</b><small>' + (sc ? "Best score " + sc + ". Tap to retry." : allDone ? "You finished the chapter. Test what you remember." : "Best taken after the lessons above. 10 questions.") + '</small></span><span class="chev">›</span></button>';
      }
    } else {
      h += '<div class="card soon"><span class="badge">Coming soon</span><p class="mut">This chapter is being written. The outline above shows what it will cover.</p></div>';
    }
    var prev = MODULES[i - 1], next = MODULES[i + 1];
    h += '<div class="pn">' + (prev ? '<button class="btn alt" data-ch="' + prev.id + '">← ' + esc(chTitle(prev)) + "</button>" : "") + (next ? '<button class="btn alt" data-ch="' + next.id + '">' + esc(chTitle(next)) + " →</button>" : "") + "</div>";
    el.innerHTML = h; wire(el);
    var cq = el.querySelector("#cq"); if (cq) cq.onclick = function () { go("cquiz", m.id); };
  }

  /* ---------- topics (recall library) ---------- */
  var topicsSub = "topics";
  function vTopics(el, arg) {
    if (arg && arg.sub) topicsSub = arg.sub;
    var h = '<div class="seg"><button data-s="topics" class="' + (topicsSub === "topics" ? "on" : "") + '">📚 Topics</button><button data-s="terms" class="' + (topicsSub === "terms" ? "on" : "") + '">📖 Terms A–Z</button></div>';
    if (topicsSub === "terms") { el.innerHTML = h + '<div id="tm"></div>'; vTerms(el.querySelector("#tm")); }
    else {
      h += "<h1>Find anything fast</h1><p class='mut'>Pick a topic for a cheat sheet and every lesson on it, or search.</p>" + searchBar();
      var rec = (state.recent || []).map(lessonById).filter(Boolean);
      if (rec.length) h += "<h2>🕘 Recently opened</h2><div class='hrow'>" + rec.slice(0, 6).map(function (l) { return ltile(l, 0, false); }).join("") + "</div>";
      h += "<h2>Browse by topic</h2><div class='tgrid'>" + TOPICS.map(function (t) {
        return '<button class="tcard" data-tp="' + t.id + '" style="--c:' + t.color + '"><span class="te">' + t.emoji + "</span><b>" + esc(t.name) + "</b><small>" + t.lessons.length + " lessons and labs</small></button>";
      }).join("") + "</div>";
      el.innerHTML = h;
    }
    el.querySelectorAll(".seg [data-s]").forEach(function (b) { b.onclick = function () { topicsSub = b.dataset.s; go("topics", { sub: topicsSub }, false); }; });
    wire(el);
  }
  function vTerms(el) {
    var g = glossary(), letters = {};
    g.forEach(function (x) { letters[x.t[0].toUpperCase()] = 1; });
    var h = "<h1>Terms A–Z</h1><p class='mut'>" + g.length + " terms.</p><input id='tf' class='filter' type='search' placeholder='Filter terms…' autocomplete='off'><div class='az'>" + Object.keys(letters).sort().map(function (c) { return '<button data-a="' + c + '">' + c + "</button>"; }).join("") + "</div><div id='tl'></div>";
    el.innerHTML = h;
    var tl = el.querySelector("#tl");
    function draw(q) {
      var cur = "", o = "";
      g.forEach(function (x) {
        if (q && (x.t + " " + x.d).toLowerCase().indexOf(q) < 0) return;
        var c = x.t[0].toUpperCase();
        if (!q && c !== cur) { cur = c; o += '<h2 id="g' + c + '">' + c + "</h2>"; }
        o += '<div class="term" style="margin:8px 0"><b>' + esc(x.t) + "</b><br>" + esc(x.d) + (x.l ? '<br><a href="#" data-l="' + x.l + '" style="color:#a5b4fc">Open lesson →</a>' : "") + "</div>";
      });
      tl.innerHTML = o || "<p class='mut'>No matching terms.</p>"; wire(tl);
    }
    draw("");
    el.querySelector("#tf").oninput = function () { draw(this.value.trim().toLowerCase()); };
    el.querySelectorAll("[data-a]").forEach(function (b) { b.onclick = function () { el.querySelector("#tf").value = ""; draw(""); var t = el.querySelector("#g" + b.dataset.a); if (t) t.scrollIntoView({ behavior: "smooth", block: "start" }); }; });
  }
  function vTopic(el, id) {
    var t = TOPICS.filter(function (x) { return x.id === id; })[0];
    var ls = t.lessons.map(lessonById).filter(Boolean);
    var h = '<span class="badge" style="background:' + t.color + ';color:#0f172a">Topic</span><h1>' + t.emoji + " " + esc(t.name) + "</h1><p class='intro'>" + esc(t.blurb) + "</p>";
    h += '<button class="btn big" data-quiz="' + t.id + '">🧩 Test me on this topic</button>';
    h += "<h2>📖 Lessons and labs</h2>";
    TRACKS.forEach(function (tr) {
      var g = ls.filter(function (l) { return l._m.track === tr.id; });
      if (!g.length) return;
      h += '<div class="lvl" style="--c:' + tr.color + '">' + tr.emoji + " " + esc(tr.name) + "</div>" + lessonGrid(g, false);
    });
    var recap = ls.filter(function (l) { return !l.lab && l.takeaways; });
    if (recap.length) h += "<h2>⚡ Quick recap</h2>" + recap.map(function (l) { return '<details class="card rec"><summary><b>' + l.emoji + " " + esc(l.title) + "</b></summary><ul>" + l.takeaways.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + '</ul><button class="btn alt" data-l="' + l.id + '">Open lesson →</button></details>'; }).join("");
    var seen = {}, terms = [];
    ls.forEach(function (l) { (l.jargon || []).forEach(function (j) { if (!seen[j.t.toLowerCase()]) { seen[j.t.toLowerCase()] = 1; terms.push(j); } }); });
    if (terms.length) h += "<h2>🔑 Key terms (" + terms.length + ")</h2><details class='card'><summary>Show all terms for this topic</summary>" + terms.map(function (j) { return '<div class="term" style="margin:8px 0"><b>' + esc(j.t) + "</b><br>" + esc(j.d) + "</div>"; }).join("") + "</details>";
    el.innerHTML = h; wire(el);
    var q = el.querySelector("[data-quiz]"); if (q) q.onclick = function () { go("practice", { sub: "quiz", topic: t.id }); };
  }

  /* ---------- lesson ---------- */

  /* ---------- interactive content shapes ---------- */
  var PAL = ["#6366f1", "#14b8a6", "#f59e0b", "#ec4899", "#22c55e", "#38bdf8", "#a78bfa", "#fb923c"];
  function labelOf(x) { var m = x.match(/^([^:]{2,42}):\s+([\s\S]+)$/); return m ? { t: m[1], d: m[2] } : null; }
  function flipTile(front, back, i, cls) {
    return '<button type="button" class="flip ' + (cls || "") + '" style="--c:' + PAL[i % PAL.length] + '" aria-pressed="false"><span class="ff"><small>' + (cls === "myth" ? "MYTH" : cls === "pf" ? "PROBLEM" : cls === "tod" ? "TERM OF THE DAY" : i + 1) + "</small><b>" + esc(front) + "</b><i>tap to flip ↻</i></span><span class=\"fb\"><small>" + (cls === "myth" ? "REALITY" : cls === "pf" ? "FIX" : "") + "</small>" + esc(back) + "</span></button>";
  }
  function flipGroup(tiles, cls) {
    return '<div class="fgroup"><div class="grpbar"><small>Tap a tile to flip it</small><button type="button" data-flipall>Flip all</button></div><div class="tiles ' + (cls || "") + '">' + tiles + "</div></div>";
  }
  function swipeGroup(cards) {
    return '<div class="swipe">' + cards.map(function (c, i) {
      return '<div class="sc" style="--c:' + PAL[i % PAL.length] + '"><small>' + (i + 1) + " / " + cards.length + "</small>" + (c.t ? "<b>" + esc(c.t) + "</b>" : "") + "<p>" + esc(c.d) + "</p></div>";
    }).join("") + '</div><div class="dots">' + cards.map(function (c, i) { return '<i data-i="' + i + '"' + (i ? "" : ' class="on"') + "></i>"; }).join("") + "</div>";
  }
  function pickStyle(s, ctx) {
    if (s.style) return s.style;
    var L = s.list;
    if (!L) return (ctx.p++ % 2) ? "notebook" : "plain";
    if (/misconception|myth/i.test(s.h) && L.every(function (x) { return /^.+?[.?!]\s+.+/.test(x); })) return "myth";
    if (L.every(function (x) { return /^Problem:\s*.+\.\s*Fix:\s*.+/.test(x); })) return "pf";
    if (L.every(function (x) { return / = /.test(x); })) return "formula";
    var lab = L.filter(labelOf).length;
    if (lab >= 3 && lab / L.length >= 0.7) { var o = L.length > 8 ? ["accordion"] : ["tiles", "swipe", "accordion"]; return o[ctx.n++ % o.length]; }
    var u = ["notebook", "swipe", "check"]; return u[ctx.u++ % u.length];
  }
  function sectionHTML(l, s, i, ctx) {
    var st = pickStyle(s, ctx), L = s.list, h = "", head = '<h3>' + esc(s.h) + "</h3>";
    if (st === "notebook") {
      h = '<div class="sec nb" id="j-s' + i + '"><span class="tape">' + esc(s.h) + "</span>" + (s.p ? "<p>" + esc(s.p) + "</p>" : "") + (L ? "<ul>" + L.map(function (x) { var a = labelOf(x); return "<li>" + (a ? "<mark>" + esc(a.t) + ":</mark> " + esc(a.d) : esc(x)) + "</li>"; }).join("") + "</ul>" : "") + '<span class="pin">📌</span></div>';
      return h;
    }
    h = '<div class="sec" id="j-s' + i + '">' + head + (s.p ? "<p>" + esc(s.p) + "</p>" : "");
    if (L) {
      if (st === "tiles") h += flipGroup(L.map(function (x, k) { var a = labelOf(x) || { t: "Point " + (k + 1), d: x }; return flipTile(a.t, a.d, k); }).join(""));
      else if (st === "myth") h += flipGroup(L.map(function (x, k) { var m = x.match(/^(.+?[.?!])\s+([\s\S]+)$/); return flipTile(m[1], m[2], k, "myth"); }).join(""), "one");
      else if (st === "pf") h += flipGroup(L.map(function (x, k) { var m = x.match(/^Problem:\s*(.+?)\.\s*Fix:\s*(.+)$/); return flipTile(m[1], m[2], k, "pf"); }).join(""), "one");
      else if (st === "swipe") h += swipeGroup(L.map(function (x) { var a = labelOf(x); return a ? { t: a.t, d: a.d } : { d: x }; }));
      else if (st === "accordion") h += L.map(function (x, k) { var a = labelOf(x) || { t: "Point " + (k + 1), d: x }; return '<details class="card rec"><summary><b>' + esc(a.t) + "</b></summary><p>" + esc(a.d) + "</p></details>"; }).join("");
      else if (st === "formula") h += '<div class="fms">' + L.map(function (x) { var k = x.indexOf(" = "); return '<div class="fm"><code>' + esc(x.slice(0, k)) + "</code><span>= " + esc(x.slice(k + 3)) + "</span></div>"; }).join("") + "</div>";
      else if (st === "check") h += '<ul class="ticks">' + L.map(function (x, k) { var key = l.id + ":" + i + ":" + k; return '<li><button type="button" class="tk' + (state.ticks[key] ? " on" : "") + '" data-k="' + key + '"><span class="bx">' + (state.ticks[key] ? "✓" : "") + "</span><span>" + esc(x) + "</span></button></li>"; }).join("") + "</ul>";
      else h += "<ul>" + L.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>";
    }
    return h + "</div>";
  }
  function enhance(el) {
    el.addEventListener("click", function (e) {
      var f = e.target.closest(".flip"); if (f) { f.classList.toggle("on"); f.setAttribute("aria-pressed", f.classList.contains("on")); return; }
      var fa = e.target.closest("[data-flipall]");
      if (fa) { var g = fa.closest(".fgroup"), tl = g.querySelectorAll(".flip"), anyOff = Array.prototype.some.call(tl, function (t) { return !t.classList.contains("on"); }); tl.forEach(function (t) { t.classList.toggle("on", anyOff); }); fa.textContent = anyOff ? "Flip back" : "Flip all"; return; }
      var tk = e.target.closest(".tk"); if (tk) { var k = tk.dataset.k; state.ticks[k] = !state.ticks[k]; save(); tk.classList.toggle("on", !!state.ticks[k]); tk.querySelector(".bx").textContent = state.ticks[k] ? "✓" : ""; return; }
      var dt = e.target.closest(".dots i"); if (dt) { var sw = dt.parentNode.previousElementSibling; sw.scrollTo({ left: sw.children[+dt.dataset.i].offsetLeft - sw.offsetLeft, behavior: "smooth" }); }
    });
    el.querySelectorAll(".swipe").forEach(function (sw) {
      var dots = sw.nextElementSibling.children;
      sw.addEventListener("scroll", function () {
        var w = sw.children[0].offsetWidth + 12, i = Math.min(dots.length - 1, Math.round(sw.scrollLeft / w));
        for (var k = 0; k < dots.length; k++) dots[k].classList.toggle("on", k === i);
      }, { passive: true });
    });
    el.querySelectorAll(".stepper").forEach(function (st) {
      var items = Array.prototype.map.call(st.querySelectorAll("ol li"), function (li) { return li.textContent; }), i = 0;
      var n = st.querySelector(".sn"), p = st.querySelector(".stext"), c = st.querySelector(".scount"), b = st.querySelector(".sprog i"), pv = st.querySelector("[data-prev]"), nx = st.querySelector("[data-next]");
      function paint() { n.textContent = i + 1; p.textContent = items[i]; c.textContent = (i + 1) + " / " + items.length; b.style.width = ((i + 1) / items.length * 100) + "%"; pv.disabled = i === 0; nx.textContent = i === items.length - 1 ? "Done ✓" : "Next step →"; }
      pv.onclick = function () { if (i > 0) { i--; paint(); } };
      nx.onclick = function () { if (i < items.length - 1) { i++; paint(); } };
      st.querySelector("[data-all]").onclick = function () { var o = st.querySelector("ol"); o.hidden = !o.hidden; this.textContent = o.hidden ? "Show all steps" : "Hide list"; };
      paint();
    });
  }
  function matchGame(box, terms) {
    var pool = terms.slice().sort(function () { return Math.random() - 0.5; }).slice(0, 5), defs = pool.slice().sort(function () { return Math.random() - 0.5; }), sel = null, got = 0;
    box.innerHTML = '<p class="mut">Tap a term, then tap its meaning.</p><div class="mg"><div>' + pool.map(function (t, i) { return '<button type="button" class="mt" data-i="' + i + '">' + esc(t.t) + "</button>"; }).join("") + "</div><div>" + defs.map(function (t) { return '<button type="button" class="md" data-t="' + esc(t.t) + '">' + esc(t.d) + "</button>"; }).join("") + '</div></div><p class="mres"></p>';
    box.onclick = function (e) {
      var a = e.target.closest(".mt"), d = e.target.closest(".md");
      if (a && !a.classList.contains("ok")) { box.querySelectorAll(".mt").forEach(function (x) { x.classList.remove("sel"); }); a.classList.add("sel"); sel = a; }
      else if (d && sel && !d.classList.contains("ok")) {
        if (pool[+sel.dataset.i].t === d.dataset.t) { sel.classList.remove("sel"); sel.classList.add("ok"); d.classList.add("ok"); sel = null; got++; if (got === pool.length) box.querySelector(".mres").textContent = "🎉 All matched! Tap Play again for a new round."; }
        else { d.classList.add("no"); setTimeout(function () { d.classList.remove("no"); }, 450); }
      }
    };
  }

  // Trainer voice: reads the lesson aloud with the browser's built-in speech (no audio files, works offline on most phones)
  function listenBar(el, l) {
    var box = el.querySelector("#lsn"); if (!box) return;
    var ss = window.speechSynthesis;
    if (!ss || typeof SpeechSynthesisUtterance === "undefined") { box.remove(); return; }
    var segs = [];
    function add(label, id, text) { if (text) segs.push({ label: label, id: id, text: text.replace(/\s+/g, " ").replace(/₹/g, "rupees ").replace(/ × /g, " times ").replace(/ ÷ /g, " divided by ").replace(/ = /g, " equals ").replace(/%/g, " percent").replace(/\bCPM\b/g, "C P M").replace(/\bCTR\b/g, "C T R").replace(/\bCPC\b/g, "C P C").replace(/\bCPA\b/g, "C P A").replace(/\bROAS\b/g, "ro-as") }); }
    add("Welcome", "j-take", "Welcome. Today's lesson is " + l.title + ". " + l.intro);
    if (l.bridge && l.bridge.prev) add("Where we are", "j-take", l.bridge.prev);
    if (l.takeaways) add("The 30 second version", "j-take", "First, the thirty second version. " + l.takeaways.join(" "));
    if (l.analogy) add("Think of it like this", "j-fig", "Here is a way to picture it. " + l.analogy);
    l.sections.forEach(function (s, i) {
      var body = s.p ? s.p : (s.list || []).map(function (x, k) { return (k + 1) + ". " + x; }).join(" ");
      add(s.h, "j-s" + i, "Next: " + s.h + ". " + body);
    });
    if (l.tip) add("Pro tip", "j-ex", "A tip from experience. " + l.tip);
    if (l.mistake) add("Common mistake", "j-ex", "Watch out for this common mistake. " + l.mistake);
    add("Real example", "j-ex", "Here is a real example. " + l.example);
    if (l.walk) add(l.walk.h, "j-walk", "Now let's work through it. " + l.walk.h + ". " + l.walk.intro + " " + l.walk.steps.map(function (s, k) { return "Step " + (k + 1) + ". " + s; }).join(" "));
    if (l.bridge && l.bridge.next) add("What is next", "j-ex", "To wrap up. " + l.bridge.next);
    var i = 0, playing = false, rate = 1, voice = null;
    function pick() {
      var vs = ss.getVoices() || [];
      voice = vs.filter(function (v) { return /en[-_]IN/i.test(v.lang); })[0] || vs.filter(function (v) { return /^en[-_]GB/i.test(v.lang); })[0] || vs.filter(function (v) { return /^en/i.test(v.lang); })[0] || null;
    }
    pick(); if (ss.onvoiceschanged !== undefined) ss.onvoiceschanged = pick;
    box.innerHTML = '<div class="lrow"><button type="button" class="lplay" aria-label="Play or pause">▶</button><div class="linfo"><b>🎧 Listen to your trainer</b><small class="lnow">Tap play. About ' + Math.max(2, Math.round(segs.join ? segs.reduce(function (n, s) { return n + s.text.split(" ").length; }, 0) / 150 : 5)) + ' min</small></div><button type="button" class="lrate">1×</button><button type="button" class="lstop" aria-label="Stop">⏹</button></div><div class="lbar"><i></i></div>';
    var pb = box.querySelector(".lplay"), now = box.querySelector(".lnow"), bar = box.querySelector(".lbar i"), rb = box.querySelector(".lrate");
    function speak() {
      if (i >= segs.length) { playing = false; pb.textContent = "▶"; now.textContent = "Finished. Replay any time."; i = 0; bar.style.width = "100%"; return; }
      var s = segs[i], u = new SpeechSynthesisUtterance(s.text);
      u.rate = rate; u.lang = voice ? voice.lang : "en-IN"; if (voice) u.voice = voice;
      now.textContent = "Now: " + s.label; bar.style.width = Math.round(i / segs.length * 100) + "%";
      var tg = el.querySelector("#" + s.id); if (tg) tg.scrollIntoView({ behavior: "smooth", block: "start" });
      u.onend = function () { if (playing) { i++; speak(); } };
      u.onerror = function (e) { if (e && (e.error === "interrupted" || e.error === "canceled")) return; playing = false; pb.textContent = "▶"; };
      ss.speak(u);
    }
    pb.onclick = function () {
      if (playing) { playing = false; ss.cancel(); pb.textContent = "▶"; now.textContent = "Paused at: " + segs[i].label; return; }
      playing = true; pb.textContent = "⏸"; ss.cancel(); speak();
    };
    rb.onclick = function () { rate = rate === 1 ? 1.2 : rate === 1.2 ? 0.85 : 1; rb.textContent = rate + "×"; if (playing) { ss.cancel(); setTimeout(speak, 60); } };
    box.querySelector(".lstop").onclick = function () { playing = false; ss.cancel(); i = 0; pb.textContent = "▶"; bar.style.width = "0"; now.textContent = "Stopped. Tap play to start again."; };
  }
  function vLesson(el, id) {
    var l = lessonById(id);
    state.recent = [l.id].concat((state.recent || []).filter(function (x) { return x !== l.id; })).slice(0, 8); save();
    if (lockedLesson(l)) return lockScreen(el, l._m.track);
    markDay();
    if (l.lab) return vLab(el, l);
    var m = l._m, k = m.lessons.indexOf(l);
    var jumps = [["⚡ Recap", "j-take"], ["🖼 Diagram", "j-fig"]];
    l.sections.forEach(function (s, i) { jumps.push([s.h, "j-s" + i]); });
    if (l.walk) jumps.push(["🧭 Walkthrough", "j-walk"]);
    if (window.EXPLAINERS && window.EXPLAINERS[l.id]) jumps.splice(2, 0, ["🎬 Animation", "j-anim"]);
    jumps.push(["🔑 Terms", "j-terms"], ["💡 Example", "j-ex"]);
    if (l.faq) jumps.push(["❓ FAQ", "j-faq"]);
    var h = '<button class="crumb" data-ch="' + m.id + '">Chapter ' + m._n + " · " + esc(chTitle(m)) + " · Lesson " + (k + 1) + " of " + m.lessons.length + "</button><h1>" + l.emoji + " " + esc(l.title) + "</h1>";
    h += '<p class="intro">' + esc(l.intro) + "</p>";
    if (l.bridge && l.bridge.prev) h += '<div class="bridge"><small>◀ BEFORE THIS</small><p>' + esc(l.bridge.prev) + "</p></div>";
    h += '<div class="jump">' + jumps.map(function (j) { return '<button data-j="' + j[1] + '">' + esc(j[0]) + "</button>"; }).join("") + "</div>";
    h += '<div class="listen" id="lsn"></div>';
    if (l.takeaways) h += '<div class="take" id="j-take"><b>⚡ In 30 seconds</b><small class="mut"> swipe the cards →</small></div>' + swipeGroup(l.takeaways.map(function (x) { return { d: x }; }));
    h += '<figure class="fig" id="j-fig"><img class="lesson-img" src="images/' + l.img + '" alt="' + esc(l.title) + ' diagram"><figcaption>Tap the diagram to zoom</figcaption></figure>';
    if (l.analogy) h += '<div class="analogy"><b>🧠 Think of it like this</b><p>' + esc(l.analogy) + "</p></div>";
    if (window.EXPLAINERS && window.EXPLAINERS[l.id]) h += '<h2 id="j-anim">🎬 Watch it happen</h2><div class="xplain" id="xpl"></div>';
    var ctx = { n: 0, u: 0, p: 0 };
    l.sections.forEach(function (s, i) { h += sectionHTML(l, s, i, ctx); });
    if (l.tip) h += '<div class="tipbox"><b>💡 Pro tip</b><p>' + esc(l.tip) + "</p></div>";
    if (l.mistake) h += '<div class="mistakebox"><b>⚠️ Common mistake</b><p>' + esc(l.mistake) + "</p></div>";
    h += "<h2 id='j-terms'>🔑 Key terms</h2>" + flipGroup(l.jargon.map(function (j, k) { return flipTile(j.t, j.d, k); }).join(""));
    if (l.jargon.length >= 4) h += '<button type="button" class="btn alt" id="mgBtn">🎮 Play: match the terms</button><div id="mgBox" class="mgbox" hidden></div>';
    h += '<h2 id="j-ex">💡 Real example</h2><div class="example"><p>' + esc(l.example) + "</p></div>";
    if (l.walk) h += '<h2 id="j-walk">🧭 ' + esc(l.walk.h) + '</h2><div class="walk stepper"><p class="mut">' + esc(l.walk.intro) + '</p><div class="stp"><div class="sn"></div><p class="stext"></p></div><div class="sprog"><i></i></div><div class="sbtns"><button type="button" data-prev>← Back</button><span class="scount"></span><button type="button" data-next class="pri">Next step →</button></div><button type="button" class="lnk" data-all>Show all steps</button><ol hidden>' + l.walk.steps.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ol></div>";
    if (l.faq) h += '<h2 id="j-faq">❓ Questions people ask</h2>' + l.faq.map(function (f) { return '<details class="card rec"><summary><b>' + esc(f.q) + "</b></summary><p>" + esc(f.a) + "</p></details>"; }).join("");
    if (l.bridge && l.bridge.next) h += '<div class="bridge nx"><small>NEXT ▶</small><p>' + esc(l.bridge.next) + "</p></div>";
    h += '<button class="btn big" id="doneBtn"></button>' + lessonFoot(l);
    el.innerHTML = h; wire(el); enhance(el); listenBar(el, l);
    var xh = el.querySelector("#xpl"); if (xh && window.Motion) window.Motion.explainer(xh, window.EXPLAINERS[l.id]);
    var mgb = el.querySelector("#mgBtn"); if (mgb) mgb.onclick = function () { var bx = el.querySelector("#mgBox"); bx.hidden = false; mgb.textContent = "🎮 Play again"; matchGame(bx, l.jargon); };
    el.querySelectorAll("[data-j]").forEach(function (b) { b.onclick = function () { var t = el.querySelector("#" + b.dataset.j); if (t) t.scrollIntoView({ behavior: "smooth", block: "start" }); }; });
    var fig = el.querySelector(".lesson-img");
    if (fig) fig.onclick = function () { var lb = document.getElementById("lightbox"); lb.querySelector("img").src = fig.src; lb.hidden = false; };
    var db = el.querySelector("#doneBtn");
    function paint() { db.textContent = state.done[l.id] ? "✓ Done (tap to undo)" : "✔ Mark as done"; db.className = "btn big" + (state.done[l.id] ? " alt" : ""); }
    paint();
    db.onclick = function () { state.done[l.id] = !state.done[l.id]; save(); paint(); if (state.done[l.id] && window.Motion) { var r = db.getBoundingClientRect(); window.Motion.confetti(r.left + r.width / 2, r.top); } };
    var nb = el.querySelector("#nextL"); if (nb) nb.addEventListener("click", function () { state.done[l.id] = true; save(); });
  }
  // Footer shared by lessons and labs: previous/next inside the chapter, back to chapter, related topics
  function lessonFoot(l) {
    var m = l._m, k = m.lessons.indexOf(l), p = m.lessons[k - 1], n = m.lessons[k + 1];
    var nextCh = MODULES[MODULES.indexOf(m) + 1];
    var h = '<div class="pn">' + (p ? '<button class="btn alt" data-l="' + p.id + '">← ' + esc(p.title) + "</button>" : "");
    if (n) h += '<button class="btn" data-l="' + n.id + '" id="nextL">Next: ' + esc(n.title) + " →</button>";
    else if (nextCh) h += '<button class="btn" data-ch="' + nextCh.id + '" id="nextL">Next chapter: ' + esc(chTitle(nextCh)) + " →</button>";
    h += '</div><button class="btn alt big" data-ch="' + m.id + '" id="homeL">Back to chapter</button>';
    var ts = topicsOf(l.id);
    if (ts.length) h += '<div class="rel"><small class="mut">Also found in topics</small><div>' + ts.map(function (t) { return '<button class="chip" data-tp="' + t.id + '">' + t.emoji + " " + esc(t.name) + "</button>"; }).join("") + "</div></div>";
    return h;
  }

  /* ---------- quiz (mixed or by topic) ---------- */
  function vCQuiz(el, id) { vQuiz(el, null, id); }
  function vQuiz(el, topicId, modId) {
    var pool = [], tp = topicId && TOPICS.filter(function (x) { return x.id === topicId; })[0], cm = modId && moduleById(modId);
    var src = (cm ? cm.lessons : tp ? tp.lessons.map(lessonById).filter(Boolean) : LESSONS).filter(function (l) { return !lockedLesson(l); });
    src.forEach(function (l) { l.check.forEach(function (q) { pool.push(q); }); });
    pool.sort(function () { return Math.random() - 0.5; });
    var qs = pool.slice(0, 10), i = 0, score = 0, title = cm ? "🧩 Chapter quiz: " + chTitle(cm) : tp ? tp.emoji + " " + tp.name : "🧩 Mixed quiz";
    function show() {
      if (i >= qs.length) {
        if (cm) { var key = "q:" + cm.id, old = parseInt(state.scores[key] || "-1", 10); if (score > old) { state.scores[key] = score + "/" + qs.length; save(); } }
        el.innerHTML = '<div class="hero"><h1>Score: ' + score + "/" + qs.length + '</h1><p>' + (score >= qs.length * 0.8 ? "Excellent." : score >= qs.length * 0.5 ? "Solid. Review the weak spots." : "Revisit the lessons and retry.") + '</p></div><button class="btn big" id="again">Try another set</button>' + (tp ? '<button class="btn alt big" data-tp="' + tp.id + '">Back to topic</button>' : "") + (cm ? '<button class="btn alt big" data-ch="' + cm.id + '">Back to chapter</button>' : "");
        if (score >= qs.length * 0.8 && window.Motion) setTimeout(function () { window.Motion.confetti(); }, 250);
        el.querySelector("#again").onclick = function () { if (cm) go("cquiz", cm.id, false); else go("practice", { sub: "quiz", topic: topicId }, false); };
        wire(el); return;
      }
      var q = qs[i];
      el.innerHTML = "<h1>" + esc(title) + "</h1><p class='mut'>Question " + (i + 1) + " of " + qs.length + "</p><div class='bar dark'><i style='width:" + (i / qs.length * 100) + "%'></i></div>";
      var d = document.createElement("div"); d.className = "q"; d.innerHTML = "<b>" + esc(q.q) + "</b>";
      q.o.forEach(function (o, oi) {
        var b = document.createElement("button"); b.className = "opt"; b.textContent = o;
        b.onclick = function () {
          d.querySelectorAll(".opt").forEach(function (x, xi) { x.disabled = true; if (xi === q.a) x.classList.add("ok"); });
          if (oi !== q.a) b.classList.add("bad"); else score++;
          var w = document.createElement("div"); w.className = "why"; w.textContent = q.why; d.appendChild(w);
          var n = document.createElement("button"); n.className = "btn"; n.textContent = i + 1 < qs.length ? "Next →" : "See score"; n.onclick = function () { i++; show(); }; d.appendChild(n);
        };
        d.appendChild(b);
      });
      el.appendChild(d);
    }
    show();
  }

  /* ---------- tools: metrics calculator ---------- */
  function vTools(el) {
    var f = [["spend", "Spend"], ["imp", "Impressions"], ["clicks", "Clicks"], ["conv", "Conversions"], ["rev", "Revenue"]];
    var h = "<h1>🧮 Metrics calculator</h1><p class='mut'>Enter your numbers. Results update instantly. Use any currency.</p><div class='calc'>";
    f.forEach(function (x) { h += '<label>' + x[1] + '<input inputmode="decimal" type="number" min="0" id="c_' + x[0] + '" placeholder="0"></label>'; });
    h += "</div><div id='calcOut' class='stat2'></div><div class='card'><b>Formulas</b><ul class='mut'><li>CPM = spend / impressions x 1000</li><li>CTR = clicks / impressions</li><li>CPC = spend / clicks</li><li>CVR = conversions / clicks</li><li>CPA = spend / conversions</li><li>ROAS = revenue / spend</li><li>ROI = (revenue - spend) / spend</li></ul></div>";
    el.innerHTML = h;
    function n(id) { return parseFloat(el.querySelector("#c_" + id).value) || 0; }
    function fmt(v, d, s) { return isFinite(v) && v > 0 ? v.toFixed(d) + (s || "") : "—"; }
    function calc() {
      var sp = n("spend"), im = n("imp"), cl = n("clicks"), cv = n("conv"), rv = n("rev");
      var out = [["CPM", im ? fmt(sp / im * 1000, 2) : "—"], ["CTR", im ? fmt(cl / im * 100, 2, "%") : "—"], ["CPC", cl ? fmt(sp / cl, 2) : "—"], ["CVR", cl ? fmt(cv / cl * 100, 2, "%") : "—"], ["CPA", cv ? fmt(sp / cv, 2) : "—"], ["ROAS", sp ? fmt(rv / sp, 2, "x") : "—"], ["ROI", sp && rv ? ((rv - sp) / sp * 100).toFixed(0) + "%" : "—"]];
      el.querySelector("#calcOut").innerHTML = out.map(function (o) { return "<div><small>" + o[0] + "</small><b>" + o[1] + "</b></div>"; }).join("");
    }
    el.querySelectorAll("input").forEach(function (i) { i.oninput = calc; });
    calc();
  }

  /* ---------- labs ---------- */
  function vLab(el, l) {
    var h = '<span class="badge">🧪 Lab · ' + l.time + " min</span><h1>" + l.emoji + " " + esc(l.title) + "</h1><p class='intro'>" + esc(l.intro) + "</p>";
    h += '<div class="scn"><b>📋 Scenario</b>' + l.scenario.map(function (x) { return "<p>" + esc(x) + "</p>"; }).join("") + "</div>";
    if (l.code) h += '<pre class="code">' + esc(l.code.join("\\n")) + "</pre>";
    if (l.table) {
      h += '<div class="tblw"><table><thead><tr>' + l.table.head.map(function (c) { return "<th>" + esc(c) + "</th>"; }).join("") + "</tr></thead><tbody>" + l.table.rows.map(function (r) { return "<tr>" + r.map(function (c) { return "<td>" + esc(c) + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table></div>";
    }
    h += "<h2>Your tasks</h2><div id='steps'></div><div id='doneArea'></div>" + lessonFoot(l);
    el.innerHTML = h; wire(el);
    var stepsEl = el.querySelector("#steps"), area = el.querySelector("#doneArea");
    var graded = l.steps.filter(function (s) { return s.type !== "open"; }).length;
    var right = 0, finished = 0;
    if (state.done[l.id]) area.innerHTML = '<div class="card"><b>✓ Completed</b> <span class="mut">(last score ' + (state.scores[l.id] || "-") + ")</span></div>";
    function stepDone() {
      finished++;
      if (finished < l.steps.length) return;
      state.done[l.id] = true; state.scores[l.id] = right + "/" + graded; save();
      var n = LESSONS[LESSONS.indexOf(l) + 1];
      area.innerHTML = '<div class="card"><b>🎉 Lab complete: ' + right + "/" + graded + " graded tasks correct</b></div>";
    }
    function why(d, ok, text, cls) {
      var w = document.createElement("div"); w.className = "why " + (cls || (ok ? "okw" : "badw")); w.textContent = text; d.appendChild(w);
    }
    l.steps.forEach(function (s, si) {
      var d = document.createElement("div"); d.className = "q";
      d.innerHTML = "<b>" + (si + 1) + ". " + esc(s.q) + "</b>";
      if (s.type === "mcq") {
        s.o.forEach(function (o, oi) {
          var b = document.createElement("button"); b.className = "opt"; b.textContent = o;
          b.onclick = function () {
            d.querySelectorAll(".opt").forEach(function (x, xi) { x.disabled = true; if (xi === s.a) x.classList.add("ok"); });
            var ok = oi === s.a; if (!ok) b.classList.add("bad"); else right++;
            why(d, ok, (ok ? "Correct. " : "Not quite. ") + s.why); stepDone();
          };
          d.appendChild(b);
        });
      } else if (s.type === "num") {
        var row = document.createElement("div"); row.className = "numrow";
        var inp = document.createElement("input"); inp.type = "text"; inp.setAttribute("inputmode", "decimal"); inp.placeholder = "Your answer";
        var btn = document.createElement("button"); btn.className = "btn"; btn.textContent = "Check";
        btn.onclick = function () {
          var v = parseFloat(inp.value.replace(/[^0-9.\-]/g, ""));
          if (isNaN(v)) { inp.focus(); return; }
          inp.disabled = true; btn.disabled = true;
          var ok = Math.abs(v - s.a) <= (s.tol || 0); if (ok) right++;
          why(d, ok, (ok ? "Correct. " : "Not quite. ") + s.why); stepDone();
        };
        row.appendChild(inp); row.appendChild(btn); d.appendChild(row);
      } else {
        var ta = document.createElement("textarea"); ta.rows = 4; ta.placeholder = "Write your answer here (not graded)…";
        var rb = document.createElement("button"); rb.className = "btn"; rb.textContent = "Show model answer";
        rb.onclick = function () { ta.disabled = true; rb.disabled = true; why(d, true, "Model answer (compare with yours):\\n" + s.model, "model"); stepDone(); };
        d.appendChild(ta); d.appendChild(rb);
      }
      stepsEl.appendChild(d);
    });
  }

  /* ---------- 32-week plan ---------- */
  function weekBy(n) { return window.WEEKS.filter(function (w) { return w.n === +n; })[0]; }
  function curWeek() {
    if (!state.start) return 0;
    var t0 = new Date(state.start + "T00:00:00").getTime();
    if (isNaN(t0)) return 0;
    return Math.max(1, Math.min(32, Math.floor((Date.now() - t0) / 604800000) + 1));
  }
  function vPlan(el, arg) {
    if (arg && arg.week) return vWeek(el, arg.week);
    var cw = curWeek();
    var h = "<h1>📅 Weekly planner</h1><p class='mut'>Optional. Set a start date and the app suggests what to study each week, at your own pace.</p>";
    h += '<div class="card"><label class="mut" for="planStart">Start date</label><input type="date" id="planStart" class="dateinp" value="' + esc(state.start || "") + '">' + (cw ? '<button class="btn big" id="cwBtn" style="margin-top:10px">▶ Week ' + cw + ": " + esc(weekBy(cw).title) + "</button>" : "") + "</div>";
    h += "<h2>⏱ A typical 8-hour day</h2>" + window.DAY_PLAN.map(function (x) { return '<div class="term" style="margin:8px 0"><b>' + esc(x.t) + " · " + esc(x.n) + "</b><br>" + esc(x.d) + "</div>"; }).join("");
    h += '<div class="card"><b>Weekly rhythm</b><ul>' + window.WEEK_RULES.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></div>";
    h += '<details class="card"><summary><b>📚 Free resources to use alongside this app</b></summary><ul>' + window.RESOURCES.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></details>";
    TRACKS.forEach(function (t) {
      h += '<div class="mhead" style="--c:' + t.color + '"><span class="mem">' + t.emoji + "</span><div><b>" + esc(t.name) + "</b><small>" + esc(t.span || "") + "</small></div></div>";
      window.WEEKS.filter(function (w) { return w.track === t.id; }).forEach(function (w) {
        var ls = (w.lessons || []).map(lessonById).filter(Boolean), dn = ls.filter(function (l) { return state.done[l.id]; }).length;
        h += '<button class="lesson-row wk' + (w.n === cw ? " now" : "") + '" data-w="' + w.n + '"><span class="wn">' + w.n + '</span><span class="meta"><b>' + esc(w.title) + '</b><small class="mut">' + (ls.length ? dn + "/" + ls.length + " lessons and labs in app" : "Syllabus and practice") + '</small></span><span class="chk ' + (state.weeks[w.n] ? "done" : "") + '">' + (state.weeks[w.n] ? "✓" : "") + "</span></button>";
      });
    });
    el.innerHTML = h;
    el.querySelector("#planStart").onchange = function () { state.start = this.value; save(); go("plan", null, false); };
    var cb = el.querySelector("#cwBtn"); if (cb) cb.onclick = function () { go("plan", { week: cw }); };
    el.querySelectorAll("[data-w]").forEach(function (b) { b.onclick = function () { go("plan", { week: +b.dataset.w }); }; });
  }
  function vWeek(el, n) {
    var w = weekBy(n), t = trackBy(w.track), cw = curWeek();
    var ls = (w.lessons || []).map(lessonById).filter(Boolean);
    var h = '<span class="badge">' + t.emoji + " " + esc(t.name) + (w.n === cw ? " · you are here" : "") + "</span><h1>Week " + w.n + ": " + esc(w.title) + "</h1>";
    h += "<h2>📖 In this app</h2>" + (ls.length ? ls.map(lessonRow).join("") : '<div class="card soon"><span class="badge">Later round</span><p class="mut">In-app lessons for this week are not written yet. Use the focus list below with the free resources in the plan, and do the practice tasks.</p></div>');
    h += '<div class="sec"><h3>🎯 Focus</h3><ul>' + w.focus.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></div>";
    h += '<div class="sec"><h3>🛠 Practice</h3><ul>' + w.practice.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></div>";
    h += '<div class="example"><h3>📦 Deliverable</h3><p>' + esc(w.deliver) + "</p></div>";
    h += '<button class="btn big" id="wkDone">' + (state.weeks[w.n] ? "✓ Week completed (tap to undo)" : "Mark week complete") + "</button>";
    if (w.n > 1) h += '<button class="btn alt" id="prevW">← Week ' + (w.n - 1) + "</button>";
    if (w.n < 32) h += '<button class="btn alt" id="nextW">Week ' + (w.n + 1) + " →</button>";
    el.innerHTML = h;
    el.querySelectorAll("[data-l]").forEach(function (b) { b.onclick = function () { go("lesson", b.dataset.l); }; });
    el.querySelector("#wkDone").onclick = function () { state.weeks[w.n] = !state.weeks[w.n]; save(); go("plan", { week: w.n }, false); };
    var pw = el.querySelector("#prevW"); if (pw) pw.onclick = function () { go("plan", { week: w.n - 1 }); };
    var nw = el.querySelector("#nextW"); if (nw) nw.onclick = function () { go("plan", { week: w.n + 1 }); };
  }


  /* ---------- practice hub ---------- */
  var practiceSub = "cards";
  function vPractice(el, arg) {
    var topic = null;
    if (arg && arg.sub) { practiceSub = arg.sub; topic = arg.topic || null; }
    var subs = [["cards", "🃏 Flashcards"], ["quiz", "🧩 Quiz"], ["labs", "🧪 Labs"], ["tools", "🧮 Calculator"]];
    el.innerHTML = '<div class="pills" style="padding-top:0">' + subs.map(function (s) { return '<button class="pill ' + (s[0] === practiceSub ? "on" : "") + '" data-s="' + s[0] + '">' + s[1] + "</button>"; }).join("") + '</div><div id="rv"></div>';
    var box = el.querySelector("#rv");
    if (practiceSub === "quiz") {
      if (topic) vQuiz(box, topic);
      else {
        box.innerHTML = "<h1>🧩 Quiz</h1><p class='mut'>Ten questions. Choose what to be tested on.</p><button class='btn big' data-t=''>🎲 Mixed: everything</button><div class='tgrid'>" + TOPICS.map(function (t) { return '<button class="tcard" data-t="' + t.id + '" style="--c:' + t.color + '"><span class="te">' + t.emoji + "</span><b>" + esc(t.name) + "</b></button>"; }).join("") + "</div>";
        box.querySelectorAll("[data-t]").forEach(function (b) { b.onclick = function () { vQuiz(box, b.dataset.t || null); }; });
      }
    } else if (practiceSub === "labs") {
      var h = "<h1>🧪 Labs</h1><p class='mut'>Hands-on exercises with real-looking numbers. Work them out, then check.</p>";
      MODULES.forEach(function (m) {
        var labs = m.lessons.filter(function (l) { return l.lab; });
        if (!labs.length) return;
        h += '<div class="lvl" style="--c:' + trackBy(m.track).color + '">' + m.emoji + " " + esc(chTitle(m)) + "</div>" + lessonGrid(labs, false);
      });
      box.innerHTML = h; wire(box);
    } else ({ cards: vFlash, tools: vTools }[practiceSub])(box);
    el.querySelectorAll(".pills [data-s]").forEach(function (b) { b.onclick = function () { practiceSub = b.dataset.s; vPractice(el, { sub: practiceSub }); }; });
  }

  /* ---------- me ---------- */
  function vMe(el) {
    var done = Object.keys(state.done).length;
    var labsDone = LESSONS.filter(function (l) { return l.lab && state.done[l.id]; }).length, labsAll = LESSONS.filter(function (l) { return l.lab; }).length;
    var mastered = Object.keys(state.cards).filter(function (k) { return state.cards[k] >= 4; }).length;
    var h = "<h1>👤 You</h1><div class='stat'><div><b>" + done + "/" + LESSONS.length + "</b>lessons + labs</div><div><b>" + labsDone + "/" + labsAll + "</b>labs</div><div><b>" + mastered + "</b>terms mastered</div></div>";
    TRACKS.forEach(function (t) {
      var p = trackProgress(t.id);
      h += '<div class="card"><b>' + (levelUnlocked(t.id) ? t.emoji : "🔒") + " " + t.name + "</b><div class='bar dark'><i style='width:" + p.pct + "%'></i></div><small class='mut'>" + (p.total ? p.done + "/" + p.total + " lessons" : "Chapters coming soon") + "</small></div>";
    });
    h += '<div class="card"><b>🏷️ Brand-side learning</b><p class="mut">' + Object.keys(state.brandDone || {}).length + " / " + window.BRAND_CURRICULUM.reduce(function(a,m){return a+m.lessons.length;},0) + ' lessons completed</p><button class="btn alt" id="goBrand">Open Brand learning →</button></div>';
    h += '<button class="lesson-row" id="goPlan"><span class="wn" style="background:#334155">📅</span><span class="meta"><b>Weekly planner</b><small class="mut">Optional: a suggested week-by-week order</small></span><span class="chev">›</span></button>';
    h += '<button class="btn alt big" id="reset" style="margin-top:18px">Reset progress</button>';
    el.innerHTML = h;
    el.querySelector("#goPlan").onclick = function () { go("plan"); };
    el.querySelector("#goBrand").onclick = function () { go("brand"); };
    el.querySelector("#reset").onclick = function () { if (confirm("Reset all progress?")) { state = { done: {}, scores: {}, cards: {}, weeks: {}, start: state.start || "", recent: [], ticks: {}, days: {}, brandDone: {}, brandScores: {} }; save(); go("me", null, false); } };
  }

  /* ---------- search ---------- */
  var sp = document.getElementById("searchPanel"), si = document.getElementById("searchInput"), sr = document.getElementById("searchResults");
  function openSearch() { sp.hidden = false; si.value = ""; sr.innerHTML = "<p class='mut'>Try: floor price, VAST, attribution, ads.txt…</p>"; si.focus(); }
  document.getElementById("searchBtn").onclick = openSearch;
  document.getElementById("searchClose").onclick = function () { sp.hidden = true; };
  si.oninput = function () {
    var q = si.value.trim().toLowerCase();
    if (q.length < 2) { sr.innerHTML = ""; return; }
    var tp = "", ls = "", ts = "", n = 0, lt = [], lb = [];
    TOPICS.forEach(function (t) { if ((t.name + " " + t.blurb).toLowerCase().indexOf(q) > -1) { n++; tp += '<button class="hit" data-tp="' + t.id + '"><b>' + t.emoji + " " + esc(t.name) + "</b><br><small class='mut'>Topic · " + esc(t.blurb) + "</small></button>"; } });
    LESSONS.forEach(function (l) {
      var blob = (l.title + " " + l.intro + " " + (l.takeaways || []).join(" ") + " " + (l.faq || []).map(function (f) { return f.q; }).join(" ") + " " + l.sections.map(function (s) { return s.h + " " + (s.p || "") + " " + (s.list || []).join(" "); }).join(" ")).toLowerCase();
      if (blob.indexOf(q) > -1) (l.title.toLowerCase().indexOf(q) > -1 ? lt : lb).push(l);
    });
    lt.concat(lb).forEach(function (l) { n++; ls += '<button class="hit" data-l="' + l.id + '"><b>' + l.emoji + " " + esc(l.title) + "</b><br><small class='mut'>" + (l.lab ? "Lab" : "Lesson") + " · " + esc(chTitle(l._m)) + "</small></button>"; });
    glossary().forEach(function (g) {
      if ((g.t + " " + g.d).toLowerCase().indexOf(q) > -1) { n++; ts += '<button class="hit" ' + (g.l ? 'data-l="' + g.l + '"' : 'data-g="1"') + "><b>" + esc(g.t) + "</b><br><small class='mut'>" + esc(g.d) + "</small></button>"; }
    });
    var h = (tp ? "<h3 class='sh'>Topics</h3>" + tp : "") + (ls ? "<h3 class='sh'>Lessons</h3>" + ls : "") + (ts ? "<h3 class='sh'>Terms</h3>" + ts : "");
    sr.innerHTML = n ? h : "<p class='mut'>No matches.</p>";
    sr.querySelectorAll("[data-l]").forEach(function (b) { b.onclick = function () { sp.hidden = true; go("lesson", b.dataset.l); }; });
    sr.querySelectorAll("[data-tp]").forEach(function (b) { b.onclick = function () { sp.hidden = true; go("topic", b.dataset.tp); }; });
    sr.querySelectorAll("[data-g]").forEach(function (b) { b.onclick = function () { sp.hidden = true; history_ = []; go("topics", { sub: "terms" }); }; });
  };

  function vFlash(el) {
    var g = glossary(), cards = state.cards;
    var queue = g.map(function (x) { return { c: x, r: Math.random() }; }).sort(function (a, b) { return ((cards[a.c.t] || 0) - (cards[b.c.t] || 0)) || (a.r - b.r); }).slice(0, 15).map(function (x) { return x.c; });
    var requeued = {}, i = 0, gotIt = 0, total = queue.length;
    function show() {
      if (i >= queue.length) {
        var m = Object.keys(cards).filter(function (k) { return cards[k] >= 4; }).length;
        el.innerHTML = '<div class="hero"><h1>Session done</h1><p>' + gotIt + " of " + total + " cards known first time. Mastered overall: " + m + " of " + g.length + ' terms.</p></div><button class="btn big" id="again">Another 15 cards</button>';
        el.querySelector("#again").onclick = function () { vFlash(el); };
        return;
      }
      var c = queue[i], flipped = false;
      el.innerHTML = "<p class='mut'>Card " + (i + 1) + " of " + queue.length + ". Tap the card to flip.</p><div class='bar dark'><i style='width:" + (i / queue.length * 100) + "%'></i></div><button class='fc' id='fc'><small>TERM</small><b>" + esc(c.t) + "</b></button><div id='fcBtns'></div>";
      var card = el.querySelector("#fc"), btns = el.querySelector("#fcBtns");
      card.onclick = function () {
        if (flipped) return; flipped = true; card.classList.add("flip");
        card.innerHTML = "<small>DEFINITION</small><span>" + esc(c.d) + "</span>";
        btns.innerHTML = '<button class="btn alt" id="again1">↻ Again</button><button class="btn" id="got">✓ Got it</button>';
        btns.querySelector("#again1").onclick = function () { cards[c.t] = 1; if (!requeued[c.t]) { requeued[c.t] = 1; queue.push(c); } save(); i++; show(); };
        btns.querySelector("#got").onclick = function () { var first = !requeued[c.t]; if (first) gotIt++; cards[c.t] = Math.min(5, (cards[c.t] || 0) + 1); save(); i++; show(); };
      };
    }
    show();
  }

  document.getElementById("lightbox").onclick = function () { this.hidden = true; };
  window.AcademyGo = go; window.AcademyCur = function () { return history_[history_.length - 1]; };
  go("home");

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () { navigator.serviceWorker.register("sw.js").catch(function () {}); });
  }
})();
