// Motion layer: curtain transitions, staggered reveals, confetti, step-change polish and the animated explainer engine.
(function () {
  "use strict";
  var prm = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  var M = window.Motion = { prm: prm };

  /* ---------- curtain: closes, swaps the view behind it, then opens ---------- */
  var cur = null, busy = false;
  function mkCurtain() {
    if (cur) return cur;
    cur = document.createElement("div"); cur.id = "curtain"; cur.setAttribute("aria-hidden", "true");
    cur.innerHTML = '<i class="cl"></i><i class="cr"></i><div class="ct"><span class="ce"></span><small class="ck"></small><b class="cb"></b></div>';
    document.body.appendChild(cur); void cur.offsetWidth; return cur;
  }
  M.curtain = function (info, swap) {
    if (prm || busy) { swap(); return; }
    busy = true;
    var c = mkCurtain();
    c.querySelector(".ce").textContent = info.emoji || "";
    c.querySelector(".ck").textContent = info.kicker || "";
    c.querySelector(".cb").textContent = info.title || "";
    c.className = "run close";
    setTimeout(function () {
      try { swap(); } catch (e) { console.error(e); }
      c.className = "run hold";
      setTimeout(function () {
        c.className = "run open";
        setTimeout(function () { c.className = ""; busy = false; }, 560);
      }, 170);
    }, 380);
  };

  /* ---------- staggered reveal as things scroll into view ---------- */
  M.reveal = function (root) {
    var all = [].slice.call(root.querySelectorAll(":scope > *, .ctile, .ltile, .lesson-row"));
    var els = all.filter(function (e, i) {
      return all.indexOf(e) === i && !e.hidden && !e.classList.contains("listen") && !e.querySelector(".ctile,.ltile,.lesson-row");
    });
    els.forEach(function (e) { e.classList.add("rvl"); });
    function show(e, d) { e.style.setProperty("--d", d || 0); e.classList.add("in"); setTimeout(function () { e.classList.remove("rvl", "in"); e.style.removeProperty("--d"); }, 1300); }
    if (prm || !("IntersectionObserver" in window)) { els.forEach(function (e) { show(e, 0); }); return; }
    var io = new IntersectionObserver(function (es) {
      var k = 0;
      es.forEach(function (x) { if (x.isIntersecting) { show(x.target, Math.min(k++, 9)); io.unobserve(x.target); } });
    }, { threshold: 0.06, rootMargin: "0px 0px -4% 0px" });
    els.forEach(function (e) { io.observe(e); });
    setTimeout(function () { els.forEach(function (e) { e.classList.add("in"); }); io.disconnect(); }, 3500); setTimeout(function () { els.forEach(function (e) { e.classList.remove("rvl", "in"); }); }, 5200);
  };

  /* ---------- confetti burst ---------- */
  M.confetti = function (x, y) {
    if (prm) return;
    var cols = ["#ffd24a", "#34d399", "#60a5fa", "#f472b6", "#a78bfa", "#fb923c"];
    var box = document.createElement("div"); box.className = "cfx";
    box.style.left = (x == null ? window.innerWidth / 2 : x) + "px"; box.style.top = (y == null ? window.innerHeight / 2 : y) + "px";
    for (var i = 0; i < 30; i++) {
      var p = document.createElement("i"), a = Math.random() * Math.PI * 2, d = 70 + Math.random() * 120;
      p.style.setProperty("--dx", Math.cos(a) * d + "px"); p.style.setProperty("--dy", Math.sin(a) * d - 60 + "px");
      p.style.setProperty("--r", Math.round(Math.random() * 720 - 360) + "deg");
      p.style.background = cols[i % cols.length]; p.style.animationDelay = Math.random() * 60 + "ms";
      box.appendChild(p);
    }
    document.body.appendChild(box); setTimeout(function () { box.remove(); }, 1400);
  };

  /* ---------- re-trigger a small animation whenever stepper text changes ---------- */
  if (!prm && window.MutationObserver) {
    var app = document.getElementById("app");
    if (app) new MutationObserver(function (ms) {
      ms.forEach(function (m) {
        var t = m.target.nodeType === 3 ? m.target.parentNode : m.target;
        if (t && t.classList && (t.classList.contains("stext") || t.classList.contains("sn"))) {
          t.classList.remove("swapin"); void t.offsetWidth; t.classList.add("swapin");
        }
      });
    }).observe(app, { subtree: true, childList: true, characterData: true });
  }

  /* ---------- animated explainer engine ---------- */
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function arr(x) { return x == null ? [] : Array.isArray(x) ? x : [x]; }

  function build(box, d) {
    var nodes = {}; d.nodes.forEach(function (n) { nodes[n.id] = n; });
    var seen = {}, lines = "";
    d.steps.forEach(function (s) {
      arr(s.from).forEach(function (f) { arr(s.to).forEach(function (t) {
        var k = f < t ? f + ">" + t : t + ">" + f;
        if (f === t || seen[k] || !nodes[f] || !nodes[t]) return; seen[k] = 1;
        lines += '<line x1="' + nodes[f].x + '" y1="' + nodes[f].y + '" x2="' + nodes[t].x + '" y2="' + nodes[t].y + '"/>';
      }); });
    });
    box.innerHTML = '<div class="xph"><b>' + esc(d.title) + "</b>" + (d.sub ? "<small>" + esc(d.sub) + "</small>" : "") + "</div>" +
      '<div class="xst" style="height:' + (d.h || 230) + 'px"><svg class="xln" viewBox="0 0 100 100" preserveAspectRatio="none">' + lines + "</svg>" +
      d.nodes.map(function (n) { return '<div class="xnd" data-id="' + n.id + '" style="left:' + n.x + "%;top:" + n.y + '%"><em class="xtg"></em><span class="xe">' + n.e + "</span><b>" + esc(n.n) + "</b></div>"; }).join("") + "</div>" +
      '<div class="xcap"><span class="xn"></span><p></p></div><div class="xbar"><i></i></div>' +
      '<div class="xc"><button type="button" data-a="back" aria-label="Previous step">←</button><button type="button" data-a="play" class="pri">▶ Play</button><button type="button" data-a="next" aria-label="Next step">→</button><button type="button" data-a="re" aria-label="Restart">↺</button></div>';
  }

  function explainer(box, d) {
    build(box, d);
    var stage = box.querySelector(".xst"), capP = box.querySelector(".xcap p"), capN = box.querySelector(".xn"), bar = box.querySelector(".xbar i"), pbtn = box.querySelector('[data-a="play"]');
    var N = d.steps.length, i = -1, playing = false, timer = null, settle = null, started = false;
    function node(id) { return stage.querySelector('.xnd[data-id="' + id + '"]'); }
    function applyState(k) {
      var marks = {}, tags = {};
      for (var j = 0; j <= k; j++) {
        var s = d.steps[j]; if (!s) continue;
        var mk = s.marks || {}, tg = s.tags || {};
        Object.keys(mk).forEach(function (id) { marks[id] = mk[id]; });
        Object.keys(tg).forEach(function (id) { tags[id] = tg[id]; });
        if (j === k) arr(s.to).forEach(function (id) { if (!marks[id]) marks[id] = "on"; });
      }
      stage.querySelectorAll(".xnd").forEach(function (n) {
        var id = n.dataset.id; n.classList.remove("on", "win", "lose");
        if (marks[id]) n.classList.add(marks[id]);
        var tg = n.querySelector(".xtg"), txt = tags[id] || "";
        if (tg.textContent !== txt) { tg.textContent = txt; tg.classList.toggle("sh", !!txt); }
      });
    }
    function fly(s) {
      var fr = arr(s.from), to = arr(s.to), first = true;
      fr.forEach(function (f) { to.forEach(function (t) {
        var a = node(f), b = node(t); if (!a || !b) return;
        var p = document.createElement("div"); p.className = "pk";
        p.innerHTML = first && s.label ? "<b>" + esc(s.label) + "</b>" : ""; first = false;
        p.style.left = a.style.left; p.style.top = a.style.top; stage.appendChild(p);
        void p.offsetWidth; p.classList.add("go"); p.style.left = b.style.left; p.style.top = b.style.top;
        setTimeout(function () { p.classList.add("fin"); }, 900); setTimeout(function () { p.remove(); }, 1300);
      }); });
    }
    function show(k, animate) {
      clearTimeout(settle); stage.querySelectorAll(".pk").forEach(function (p) { p.remove(); });
      if (k < 0) { i = -1; applyState(-1); capN.textContent = "Ready"; capP.textContent = d.start || "Press play and watch it happen."; bar.style.width = "0"; return; }
      applyState(k - 1);
      i = k; var s = d.steps[k];
      capN.textContent = "Step " + (k + 1) + " of " + N; capP.textContent = s.cap;
      capP.classList.remove("swapin"); void capP.offsetWidth; capP.classList.add("swapin");
      bar.style.width = Math.round((k + 1) / N * 100) + "%";
      if (animate && !prm) { fly(s); settle = setTimeout(function () { applyState(k); }, 880); } else applyState(k);
    }
    function stopPlay() { playing = false; clearTimeout(timer); pbtn.textContent = i >= N - 1 ? "↺ Replay" : "▶ Play"; }
    function tick() {
      if (!playing) return;
      if (!document.body.contains(box)) { playing = false; return; }
      if (i >= N - 1) { stopPlay(); return; }
      show(i + 1, true);
      if (i >= N - 1) { timer = setTimeout(stopPlay, 2600); } else timer = setTimeout(tick, 3100);
    }
    function play() { if (i >= N - 1) show(-1); playing = true; pbtn.textContent = "⏸ Pause"; clearTimeout(timer); tick(); }
    box.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-a]"); if (!b) return;
      var a = b.dataset.a;
      if (a === "play") { if (playing) stopPlay(); else play(); return; }
      stopPlay();
      if (a === "next") show(Math.min(N - 1, i + 1), true);
      if (a === "back") show(Math.max(-1, i - 1), false);
      if (a === "re") show(-1);
      pbtn.textContent = i >= N - 1 ? "↺ Replay" : "▶ Play";
    });
    show(-1);
    if (!prm && "IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (es) {
        if (es[0].isIntersecting && !started) { started = true; io.disconnect(); setTimeout(play, 500); }
      }, { threshold: 0.6 });
      io.observe(box);
    }
  }

  M.explainer = function (host, defs) {
    arr(defs).forEach(function (d) {
      var box = document.createElement("div"); box.className = "xp"; host.appendChild(box); explainer(box, d);
    });
  };
})();
