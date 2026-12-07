(function () {
  "use strict";
  var TRACKS = window.TRACKS, MODULES = window.MODULES, EXTRA = window.EXTRA_GLOSSARY;
  var app = document.getElementById("app");
  var backBtn = document.getElementById("backBtn");
  var KEY = "adtech_academy_v1";
  var state = load();
  var history_ = [];
  var curTrack = "entry";

  function load() {
    var base = { done: {}, scores: {}, cards: {}, weeks: {}, start: "" };
    try { var s = JSON.parse(localStorage.getItem(KEY)) || {}; for (var k in base) { if (!s[k]) s[k] = base[k]; } return s; }
    catch (e) { return base; }
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }

  var LESSONS = [];
  MODULES.forEach(function (m) { m.lessons.forEach(function (l) { l._m = m; LESSONS.push(l); }); });
  function lessonById(id) { return LESSONS.filter(function (l) { return l.id === id; })[0]; }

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

  /* ---------- navigation ---------- */
  function go(view, arg, push) {
    if (push !== false) history_.push({ view: view, arg: arg });
    backBtn.hidden = history_.length < 2;
    var tabs = { home: "home", lesson: "home", plan: "plan", review: "review", glossary: "glossary", progress: "progress" };
    document.querySelectorAll(".tabs button").forEach(function (b) { b.classList.toggle("on", b.dataset.go === tabs[view]); });
    var fn = { home: vHome, lesson: vLesson, plan: vPlan, review: vReview, glossary: vGlossary, progress: vProgress }[view] || vHome;
    app.innerHTML = "";
    var wrap = document.createElement("div"); wrap.className = "fade"; app.appendChild(wrap);
    fn(wrap, arg);
    window.scrollTo(0, 0);
  }
  backBtn.onclick = function () { history_.pop(); var p = history_[history_.length - 1]; if (p) go(p.view, p.arg, false); backBtn.hidden = history_.length < 2; };
  document.getElementById("brand").onclick = function () { history_ = []; go("home"); };
  document.querySelectorAll(".tabs button").forEach(function (b) { b.onclick = function () { history_ = []; go(b.dataset.go); }; });

  /* ---------- home ---------- */
  function vHome(el, arg) {
    if (arg && arg.track) curTrack = arg.track;
    var t = TRACKS.filter(function (x) { return x.id === curTrack; })[0];
    var tp = trackProgress(curTrack);
    var next = LESSONS.filter(function (l) { return !state.done[l.id]; })[0];
    var h = '<div class="hero"><h1>Learn the ad ecosystem</h1><p>Ad ops, programmatic, publishers, brands, retailers and digital marketing. From entry level to professional.</p><button class="btn" id="planGo" style="margin-top:8px">📅 32-week plan</button>';
    if (next) h += '<button class="btn alt" data-l="' + next.id + '" style="margin-top:8px">▶ ' + (Object.keys(state.done).length ? "Continue: " : "Start: ") + esc(next.title) + '</button>';
    h += '</div><div class="pills">';
    TRACKS.forEach(function (x) { h += '<button class="pill ' + (x.id === curTrack ? "on" : "") + '" data-t="' + x.id + '">' + x.emoji + " " + x.name + "</button>"; });
    h += "</div>";
    var gl = glossary(), dayN = Math.floor(Date.now() / 86400000), dt = gl[dayN % gl.length];
    h += '<div class="daily"><small>📚 TERM OF THE DAY</small><b>' + esc(dt.t) + "</b><p>" + esc(dt.d) + "</p></div>";
    h += '<div class="card"><b>' + t.emoji + " " + t.name + " track · " + (t.span || "") + "</b><p class='mut'>" + esc(t.blurb) + '</p><div class="bar dark"><i style="width:' + tp.pct + '%"></i></div><small class="mut">' + (tp.total ? tp.done + " of " + tp.total + " lessons done" : "Lessons for this track come in later rounds. The full syllabus is in the Plan tab.") + "</small></div>";
    MODULES.filter(function (m) { return m.track === curTrack; }).forEach(function (m) {
      var md = m.lessons.filter(function (l) { return state.done[l.id]; }).length;
      h += '<div class="mhead" style="--c:' + t.color + '"><span class="mem">' + m.emoji + '</span><div><b>' + esc(m.title) + '</b><small>' + (m.lessons.length ? md + " of " + m.lessons.length + " lessons" : "Coming soon") + '</small></div></div>';
      if (m.lessons.length) {
        m.lessons.forEach(function (l) {
          h += '<button class="lesson-row" data-l="' + l.id + '"><img class="th" loading="lazy" src="images/' + l.img + '" alt=""><span class="meta"><b>' + l.emoji + " " + esc(l.title) + '</b><small class="mut">' + l.time + (l.lab ? ' min lab' : ' min read') + '</small></span><span class="chk ' + (state.done[l.id] ? "done" : "") + '">' + (state.done[l.id] ? "✓" : "") + "</span></button>";
        });
      } else {
        h += '<div class="card soon"><span class="badge">Next round</span><ul>' + (m.coming || []).map(function (c) { return "<li>" + esc(c) + "</li>"; }).join("") + "</ul></div>";
      }
    });
    el.innerHTML = h;
    el.querySelectorAll("[data-l]").forEach(function (b) { b.onclick = function () { go("lesson", b.dataset.l); }; });
    var pgo = el.querySelector("#planGo"); if (pgo) pgo.onclick = function () { history_ = []; go("plan"); };
    el.querySelectorAll("[data-t]").forEach(function (b) { b.onclick = function () { curTrack = b.dataset.t; go("home", { track: curTrack }, false); history_[history_.length - 1] = { view: "home", arg: { track: curTrack } }; }; });
  }

  /* ---------- lesson ---------- */
  function vLesson(el, id) {
    var l = lessonById(id);
    if (l.lab) return vLab(el, l);
    var h = '<span class="badge">' + esc(l._m.title) + " · " + l.time + " min</span><h1>" + l.emoji + " " + esc(l.title) + "</h1>";
    h += '<p class="intro">' + esc(l.intro) + "</p>";
    if (l.takeaways) h += '<div class="take"><b>⚡ In 30 seconds</b><ul>' + l.takeaways.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></div>";
    h += '<figure class="fig"><img class="lesson-img" src="images/' + l.img + '" alt="' + esc(l.title) + ' diagram"><figcaption>Tap the diagram to zoom</figcaption></figure>';
    if (l.analogy) h += '<div class="analogy"><b>🧠 Think of it like this</b><p>' + esc(l.analogy) + "</p></div>";
    l.sections.forEach(function (s) {
      h += '<div class="sec"><h3>' + esc(s.h) + "</h3>";
      if (s.p) h += "<p>" + esc(s.p) + "</p>";
      if (s.list) h += "<ul>" + s.list.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>";
      h += "</div>";
    });
    if (l.tip) h += '<div class="tipbox"><b>💡 Pro tip</b><p>' + esc(l.tip) + "</p></div>";
    if (l.mistake) h += '<div class="mistakebox"><b>⚠️ Common mistake</b><p>' + esc(l.mistake) + "</p></div>";
    h += "<h2>🔑 Key terms</h2><div class='jargon'>" + l.jargon.map(function (j) { return '<div class="term"><b>' + esc(j.t) + "</b><br>" + esc(j.d) + "</div>"; }).join("") + "</div>";
    h += '<h2>💡 Real example</h2><div class="example"><p>' + esc(l.example) + "</p></div>";
    h += "<h2>✅ Check yourself</h2><div id='qs'></div>";
    h += '<div id="doneArea"></div>';
    el.innerHTML = h;
    var fig = el.querySelector(".lesson-img");
    if (fig) fig.onclick = function () {
      var lb = document.getElementById("lightbox");
      lb.querySelector("img").src = fig.src; lb.hidden = false;
    };
    var correct = 0, answered = 0;
    var qs = el.querySelector("#qs");
    l.check.forEach(function (q, qi) {
      var d = document.createElement("div"); d.className = "q";
      d.innerHTML = "<b>" + (qi + 1) + ". " + esc(q.q) + "</b>";
      q.o.forEach(function (o, oi) {
        var b = document.createElement("button"); b.className = "opt"; b.textContent = o;
        b.onclick = function () {
          d.querySelectorAll(".opt").forEach(function (x, xi) { x.disabled = true; if (xi === q.a) x.classList.add("ok"); });
          if (oi !== q.a) b.classList.add("bad"); else correct++;
          var w = document.createElement("div"); w.className = "why"; w.textContent = (oi === q.a ? "Correct. " : "Not quite. ") + q.why; d.appendChild(w);
          answered++;
          if (answered === l.check.length) finish();
        };
        d.appendChild(b);
      });
      qs.appendChild(d);
    });
    function finish() {
      state.done[l.id] = true; state.scores[l.id] = correct + "/" + l.check.length; save();
      var idx = LESSONS.indexOf(l), n = LESSONS[idx + 1];
      var area = el.querySelector("#doneArea");
      area.innerHTML = '<div class="card"><b>🎉 Lesson complete: ' + correct + "/" + l.check.length + "</b></div>" + (n ? '<button class="btn big" id="nextL">Next: ' + esc(n.title) + " →</button>" : "") + '<button class="btn alt big" id="homeL">Back to lessons</button>';
      var nb = area.querySelector("#nextL"); if (nb) nb.onclick = function () { go("lesson", n.id); };
      area.querySelector("#homeL").onclick = function () { history_ = []; go("home"); };
    }
    if (state.done[l.id]) {
      el.querySelector("#doneArea").innerHTML = '<div class="card"><b>✓ Completed</b> <span class="mut">(last score ' + (state.scores[l.id] || "-") + ")</span></div>";
    }
  }

  /* ---------- glossary ---------- */
  function vGlossary(el, letter) {
    var g = glossary(), letters = {};
    g.forEach(function (x) { letters[x.t[0].toUpperCase()] = 1; });
    var h = "<h1>📖 Glossary</h1><p class='mut'>" + g.length + " terms. Tap a letter to jump.</p><div class='az'>" + Object.keys(letters).sort().map(function (c) { return '<button data-a="' + c + '">' + c + "</button>"; }).join("") + "</div>";
    var cur = "";
    g.forEach(function (x) {
      var c = x.t[0].toUpperCase();
      if (c !== cur) { cur = c; h += '<h2 id="g' + c + '">' + c + "</h2>"; }
      h += '<div class="term" style="margin:8px 0"><b>' + esc(x.t) + "</b><br>" + esc(x.d) + (x.l ? '<br><a href="#" data-l="' + x.l + '" style="color:#a5b4fc">Open lesson →</a>' : "") + "</div>";
    });
    el.innerHTML = h;
    el.querySelectorAll("[data-a]").forEach(function (b) { b.onclick = function () { var t = el.querySelector("#g" + b.dataset.a); if (t) t.scrollIntoView({ behavior: "smooth", block: "start" }); }; });
    el.querySelectorAll("a[data-l]").forEach(function (a) { a.onclick = function (e) { e.preventDefault(); go("lesson", a.dataset.l); }; });
  }

  /* ---------- quiz (mixed) ---------- */
  function vQuiz(el) {
    var pool = [];
    LESSONS.forEach(function (l) { l.check.forEach(function (q) { pool.push(q); }); });
    pool.sort(function () { return Math.random() - 0.5; });
    var qs = pool.slice(0, 10), i = 0, score = 0;
    function show() {
      if (i >= qs.length) {
        el.innerHTML = '<div class="hero"><h1>Score: ' + score + "/" + qs.length + '</h1><p>' + (score >= qs.length * 0.8 ? "Excellent." : score >= qs.length * 0.5 ? "Solid. Review the weak spots." : "Revisit the lessons and retry.") + '</p></div><button class="btn big" id="again">Try another set</button>';
        el.querySelector("#again").onclick = function () { go("review", { sub: "quiz" }, false); };
        return;
      }
      var q = qs[i];
      el.innerHTML = "<h1>🧩 Mixed quiz</h1><p class='mut'>Question " + (i + 1) + " of " + qs.length + "</p><div class='bar dark'><i style='width:" + (i / qs.length * 100) + "%'></i></div>";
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
    if (l.code) h += '<pre class="code">' + esc(l.code.join("\n")) + "</pre>";
    if (l.table) {
      h += '<div class="tblw"><table><thead><tr>' + l.table.head.map(function (c) { return "<th>" + esc(c) + "</th>"; }).join("") + "</tr></thead><tbody>" + l.table.rows.map(function (r) { return "<tr>" + r.map(function (c) { return "<td>" + esc(c) + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table></div>";
    }
    h += "<h2>Your tasks</h2><div id='steps'></div><div id='doneArea'></div>";
    el.innerHTML = h;
    var stepsEl = el.querySelector("#steps"), area = el.querySelector("#doneArea");
    var graded = l.steps.filter(function (s) { return s.type !== "open"; }).length;
    var right = 0, finished = 0;
    if (state.done[l.id]) area.innerHTML = '<div class="card"><b>✓ Completed</b> <span class="mut">(last score ' + (state.scores[l.id] || "-") + ")</span></div>";
    function stepDone() {
      finished++;
      if (finished < l.steps.length) return;
      state.done[l.id] = true; state.scores[l.id] = right + "/" + graded; save();
      var n = LESSONS[LESSONS.indexOf(l) + 1];
      area.innerHTML = '<div class="card"><b>🎉 Lab complete: ' + right + "/" + graded + " graded tasks correct</b></div>" + (n ? '<button class="btn big" id="nextL">Next: ' + esc(n.title) + " →</button>" : "") + '<button class="btn alt big" id="homeL">Back to lessons</button>';
      var nb = area.querySelector("#nextL"); if (nb) nb.onclick = function () { go("lesson", n.id); };
      area.querySelector("#homeL").onclick = function () { history_ = []; go("home"); };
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
        rb.onclick = function () { ta.disabled = true; rb.disabled = true; why(d, true, "Model answer (compare with yours):\n" + s.model, "model"); stepDone(); };
        d.appendChild(ta); d.appendChild(rb);
      }
      stepsEl.appendChild(d);
    });
  }

  /* ---------- 32-week plan ---------- */
  function weekBy(n) { return window.WEEKS.filter(function (w) { return w.n === +n; })[0]; }
  function trackBy(id) { return TRACKS.filter(function (t) { return t.id === id; })[0]; }
  function curWeek() {
    if (!state.start) return 0;
    var t0 = new Date(state.start + "T00:00:00").getTime();
    if (isNaN(t0)) return 0;
    return Math.max(1, Math.min(32, Math.floor((Date.now() - t0) / 604800000) + 1));
  }
  function lessonRow(l) {
    return '<button class="lesson-row" data-l="' + l.id + '"><img class="th" loading="lazy" src="images/' + l.img + '" alt=""><span class="meta"><b>' + l.emoji + " " + esc(l.title) + '</b><small class="mut">' + l.time + (l.lab ? " min lab" : " min read") + '</small></span><span class="chk ' + (state.done[l.id] ? "done" : "") + '">' + (state.done[l.id] ? "✓" : "") + "</span></button>";
  }
  function vPlan(el, arg) {
    if (arg && arg.week) return vWeek(el, arg.week);
    var cw = curWeek();
    var h = "<h1>📅 32-week plan</h1><p class='mut'>8 months, 4 tracks, about 8 hours a day. Set your start date and the app shows which week you are in.</p>";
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

  /* ---------- review hub: flashcards, quiz, calculator ---------- */
  var reviewSub = "cards";
  function vReview(el, arg) {
    if (arg && arg.sub) reviewSub = arg.sub;
    var subs = [["cards", "🃏 Flashcards"], ["quiz", "🧩 Quiz"], ["tools", "🧮 Calculator"]];
    el.innerHTML = '<div class="pills" style="padding-top:0">' + subs.map(function (s) { return '<button class="pill ' + (s[0] === reviewSub ? "on" : "") + '" data-s="' + s[0] + '">' + s[1] + "</button>"; }).join("") + '</div><div id="rv"></div>';
    var box = el.querySelector("#rv");
    ({ cards: vFlash, quiz: vQuiz, tools: vTools }[reviewSub])(box);
    el.querySelectorAll("[data-s]").forEach(function (b) { b.onclick = function () { reviewSub = b.dataset.s; vReview(el); }; });
  }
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

  /* ---------- progress ---------- */
  function vProgress(el) {
    var done = Object.keys(state.done).length;
    var labsDone = LESSONS.filter(function (l) { return l.lab && state.done[l.id]; }).length, labsAll = LESSONS.filter(function (l) { return l.lab; }).length;
    var weeksDone = Object.keys(state.weeks).filter(function (k) { return state.weeks[k]; }).length;
    var mastered = Object.keys(state.cards).filter(function (k) { return state.cards[k] >= 4; }).length;
    var h = "<h1>🏅 Your progress</h1><div class='stat'><div><b>" + done + "/" + LESSONS.length + "</b>lessons + labs</div><div><b>" + weeksDone + "/32</b>weeks</div><div><b>" + mastered + "</b>terms mastered</div></div>";
    h += "<p class='mut'>Labs completed: " + labsDone + " of " + labsAll + ". Terms in glossary: " + glossary().length + ".</p>";
    TRACKS.forEach(function (t) {
      var p = trackProgress(t.id);
      h += '<div class="card"><b>' + t.emoji + " " + t.name + "</b><div class='bar dark'><i style='width:" + p.pct + "%'></i></div><small class='mut'>" + (p.total ? p.done + "/" + p.total + " lessons" : "Lessons arriving in next rounds") + "</small></div>";
    });
    h += '<button class="btn alt big" id="reset">Reset progress</button>';
    el.innerHTML = h;
    el.querySelector("#reset").onclick = function () { if (confirm("Reset all progress?")) { state = { done: {}, scores: {}, cards: {}, weeks: {}, start: state.start || "" }; save(); go("progress", null, false); } };
  }

  /* ---------- search ---------- */
  var sp = document.getElementById("searchPanel"), si = document.getElementById("searchInput"), sr = document.getElementById("searchResults");
  document.getElementById("searchBtn").onclick = function () { sp.hidden = false; si.value = ""; sr.innerHTML = ""; si.focus(); };
  document.getElementById("searchClose").onclick = function () { sp.hidden = true; };
  si.oninput = function () {
    var q = si.value.trim().toLowerCase();
    if (q.length < 2) { sr.innerHTML = ""; return; }
    var h = "", n = 0;
    LESSONS.forEach(function (l) {
      var blob = (l.title + " " + l.intro + " " + l.sections.map(function (s) { return s.h + " " + (s.p || "") + " " + (s.list || []).join(" "); }).join(" ")).toLowerCase();
      if (blob.indexOf(q) > -1) { n++; h += '<button class="hit" data-l="' + l.id + '"><b>' + l.emoji + " " + esc(l.title) + "</b><br><small class='mut'>Lesson · " + esc(l._m.title) + "</small></button>"; }
    });
    glossary().forEach(function (g) {
      if ((g.t + " " + g.d).toLowerCase().indexOf(q) > -1) { n++; h += '<button class="hit" ' + (g.l ? 'data-l="' + g.l + '"' : 'data-g="1"') + "><b>" + esc(g.t) + "</b><br><small class='mut'>" + esc(g.d) + "</small></button>"; }
    });
    sr.innerHTML = n ? h : "<p class='mut'>No matches.</p>";
    sr.querySelectorAll("[data-l]").forEach(function (b) { b.onclick = function () { sp.hidden = true; go("lesson", b.dataset.l); }; });
    sr.querySelectorAll("[data-g]").forEach(function (b) { b.onclick = function () { sp.hidden = true; history_ = []; go("glossary"); }; });
  };

  document.getElementById("lightbox").onclick = function () { this.hidden = true; };
  go("home");

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () { navigator.serviceWorker.register("sw.js").catch(function () {}); });
  }
})();
