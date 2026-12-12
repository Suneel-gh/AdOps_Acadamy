/* Ask your trainer: text or voice questions, answered by voice or text.
   Online mode: the learner's own Anthropic API key (stored only on this device) writes a fresh answer grounded in the lessons.
   Offline mode (no key): builds an answer from the Academy's own lessons and glossary. */
(function () {
  var MODULES = window.MODULES || [], EXTRA = window.EXTRA_GLOSSARY || [];
  var KEY = "adtech_ask_key", MODEL = "adtech_ask_model", GKEY = "adtech_ask_gkey", PROV = "adtech_ask_prov";
  function provider() { var p = ls(PROV); if (p === "gemini" && ls(GKEY)) return "gemini"; if (p === "anthropic" && ls(KEY)) return "anthropic"; return ls(GKEY) ? "gemini" : (ls(KEY) ? "anthropic" : null); }
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} return null; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  /* ---------- knowledge index ---------- */
  var LESS = null, GLOS = null;
  function build() {
    if (LESS) return;
    LESS = []; GLOS = [];
    MODULES.forEach(function (m) {
      (m.lessons || []).forEach(function (l) {
        if (l.lab) return;
        var d = (window.DEEP || {})[l.id] || {};
        var secs = (l.sections || []).map(function (s) { return { h: s.h, t: s.p || (s.list || []).join(" ") }; });
        (d.more || []).forEach(function (s) { secs.push({ h: s.h, t: s.p || (s.list || []).join(" ") }); });
        var jar = l.jargon || [];
        LESS.push({ l: l, d: d, secs: secs, jar: jar, title: (l.title || "").toLowerCase(),
          heads: secs.map(function (s) { return s.h || ""; }).join(" ").toLowerCase(),
          body: ((l.intro || "") + " " + (l.takeaways || []).join(" ") + " " + secs.map(function (s) { return s.t; }).join(" ") + " " + (d.faq || []).map(function (f) { return f.q + " " + f.a; }).join(" ") + " " + (l.analogy || "")).toLowerCase() });
        jar.forEach(function (j) { GLOS.push({ t: j.t, d: j.d, id: l.id }); });
      });
    });
    EXTRA.forEach(function (g) { GLOS.push({ t: g.t, d: g.d, id: g.l || null }); });
  }
  var STOP = {}; ("a an and are as at be but by can could do does for from has have how i if in into is it its me my of on or our please so that the their them then there these this to us was we what when where which who why will with would you your about more brief explain tell give describe understand know should use using used need want like also really just some any much many").split(" ").forEach(function (w) { STOP[w] = 1; });
  function tokens(q) { return (q.toLowerCase().match(/[a-z0-9₹][a-z0-9.\-]*/g) || []).map(function (w) { return w.replace(/[.\-]+$/, ""); }).filter(function (w) { return w.length > 1 && !STOP[w]; }); }
  function count(hay, w) { var n = 0, i = 0; while ((i = hay.indexOf(w, i)) > -1 && n < 6) { n++; i += w.length; } return n; }
  function rank(q) {
    build();
    var concept = /\bwhat (is|are)\b|\bbrief\b|overview|introduc|\bexplain\b|\bwhy (should|do|use|is)\b|\bmeaning\b/i.test(q), tk = tokens(q), why = /\bwhy\b|benefit|advantage|purpose|matter/i.test(q);
    var out = LESS.map(function (e) {
      var s = 0;
      tk.forEach(function (w) {
        if (e.title.indexOf(w) > -1) s += 8;
        e.jar.forEach(function (j) { if (j.t.toLowerCase() === w) s += 7; else if (j.t.toLowerCase().indexOf(w) > -1) s += 3; });
        if (e.heads.indexOf(w) > -1) s += 3;
        s += Math.min(5, count(e.body, w));
      });
      if (concept && s > 0 && /set ?up|operations|practice|buying in|configuration|troubleshoot|math|audiences/.test(e.title)) s -= 6;
      return { e: e, s: s };
    }).filter(function (x) { return x.s > 0; }).sort(function (a, b) { return b.s - a.s; });
    return { tk: tk, why: why, hits: out };
  }
  function glossHits(q, tk) {
    build(); var ql = q.toLowerCase(), seen = {}, o = [];
    GLOS.forEach(function (g) {
      var t = g.t.toLowerCase(), key = t.replace(/\s*\(.*\)/, "");
      if (seen[key]) return;
      var hit = tk.indexOf(key) > -1 || (key.length > 3 && ql.indexOf(key) > -1);
      if (hit) { seen[key] = 1; o.push(g); }
    });
    return o.slice(0, 2);
  }
  function bestSection(e, tk, why) {
    var best = null, bs = -1;
    e.secs.forEach(function (s) {
      var hay = ((s.h || "") + " " + s.t).toLowerCase(), sc = 0;
      tk.forEach(function (w) { sc += count(hay, w) + ((s.h || "").toLowerCase().indexOf(w) > -1 ? 3 : 0); });
      if (why && /why|matter|benefit|because|reason/.test(hay)) sc += 2;
      if (sc > bs) { bs = sc; best = s; }
    });
    return bs > 0 ? best : null;
  }
  function trim(s, n) { s = String(s || ""); return s.length > n ? s.slice(0, n).replace(/\s+\S*$/, "") + "…" : s; }

  function focused(top, tk) {
    var out = [], seen = {};
    top.slice(0, 4).forEach(function (x, ri) {
      var e = x.e, src = [{ t: e.l.intro, b: 4 }].concat((e.l.takeaways || []).map(function (k) { return { t: k, b: 4 }; })).concat(e.jar.map(function (j) { return { t: j.t + ': ' + j.d, b: 4 }; })).concat(e.secs.filter(function (s) { return !/misconception|myth/i.test(s.h || ''); })).concat((e.d.faq || []).map(function (f) { return { t: f.a, b: 2 }; }));
      src.forEach(function (s) {
        (s.t || "").split(/(?<=[.!?])\s+/).forEach(function (sn) {
          var l = sn.toLowerCase(), sc = 0;
          tk.forEach(function (w) { if (l.indexOf(w) > -1) sc++; });
          if (sc > 0 && sn.length > 30 && !seen[sn]) { seen[sn] = 1; out.push({ s: sn, sc: sc * 10 + (s.b || 0) - ri * 2 - (/^Examples?\b/.test(sn) ? 12 : 0) + (/because|so that|lets|helps|decides|allows/.test(l) ? 2 : 0), id: e.l.id }); }
        });
      });
    });
    return out.sort(function (a, b) { return b.sc - a.sc; }).slice(0, 4);
  }
  /* offline answer assembled from the Academy's own content */
  function offline(q) {
    var r = rank(q), g = glossHits(q, r.tk), top = r.hits.slice(0, 3), md = "";
    if (!g.length && !top.length) return { md: "I could not find that in the Academy's lessons. Try a shorter question using a key term such as DSP, floor price or viewability, or add an API key in ⚙️ so I can write a fresh answer to any question.", src: [], off: true };
    g.forEach(function (x) { md += "**" + x.t + "**: " + x.d + "\n\n"; });
    var sn = top.length ? focused(top, r.tk) : [];
    if (sn.length) {
      md += "**What the lessons say**\n" + sn.map(function (x) { return "- " + trim(x.s, 260); }).join("\n") + "\n\n";
      var f0 = top.filter(function (x) { return x.e.l.id === sn[0].id; })[0];
      if (f0 && f0.e.l.analogy) md += "**Think of it like this**\n" + trim(f0.e.l.analogy, 300);
      var ids = {}, src2 = [];
      sn.forEach(function (x) { if (!ids[x.id]) { ids[x.id] = 1; var e2 = top.filter(function (y) { return y.e.l.id === x.id; })[0]; if (e2) src2.push({ id: x.id, title: e2.e.l.title }); } });
      top.forEach(function (x) { if (!ids[x.e.l.id] && src2.length < 3) { ids[x.e.l.id] = 1; src2.push({ id: x.e.l.id, title: x.e.l.title }); } });
      return { md: md.trim(), src: src2, off: true };
    }
    if (top.length) {
      var e = top[0].e, l = e.l;
      md += trim(l.intro, 420) + "\n\n";
      if (l.takeaways && l.takeaways.length) md += "**The short version**\n" + l.takeaways.slice(0, 4).map(function (t) { return "- " + t; }).join("\n") + "\n\n";
      var sec = bestSection(e, r.tk, r.why);
      if (sec) md += "**" + sec.h + "**\n" + trim(sec.t, 520) + "\n\n";
      if (l.analogy) md += "**Think of it like this**\n" + trim(l.analogy, 330) + "\n\n";
      if (l.example) md += "**Example**\n" + trim(l.example, 380);
    }
    var src = top.map(function (x) { return { id: x.e.l.id, title: x.e.l.title }; });
    if (!top.length && g[0] && g[0].id) { var f = LESS.filter(function (x) { return x.l.id === g[0].id; })[0]; if (f) src.push({ id: f.l.id, title: f.l.title }); }
    return { md: md.trim(), src: src, off: true };
  }

  /* ---------- online answer (user's own API key) ---------- */
  var hist = [];
  function ctxFor(q, curLesson) {
    var r = rank(q), parts = [], used = {};
    function add(e, tag) { if (used[e.l.id]) return; used[e.l.id] = 1; parts.push(tag + e.l.title + ": " + trim(e.l.intro, 330) + " Key points: " + trim((e.l.takeaways || []).join(" "), 420)); }
    if (curLesson) { var c = LESS.filter(function (x) { return x.l.id === curLesson; })[0]; if (c) add(c, "[Lesson the learner is reading] "); }
    r.hits.slice(0, 3).forEach(function (x) { add(x.e, "[Related lesson] "); });
    glossHits(q, r.tk).forEach(function (g) { parts.push("[Glossary] " + g.t + ": " + g.d); });
    return { text: parts.join("\n"), src: r.hits.slice(0, 3).map(function (x) { return { id: x.e.l.id, title: x.e.l.title }; }) };
  }
  var SYS = "You are the trainer inside AdTech Academy, a learning app for someone training to become a digital ad operations professional (an 8 month plan from beginner to professional, India based, so use rupees when a money example fits). Answer like a senior technical trainer: plain English, define jargon the first time, use one analogy when it helps, give a small worked example with numbers when it fits, and say why it matters on the job. Keep answers to about 250 words unless the learner asks for more depth, because they may be read aloud: no tables, no headings, no emoji, short paragraphs, '- ' bullets allowed, **bold** for a few key terms only. Prefer the CONTEXT below, which comes from the app's lessons; where you go beyond it, say so briefly. Where details differ by platform or change over time (fees, limits, policy dates), say so plainly and point to the platform's official documentation instead of guessing. If a question is unrelated to advertising, marketing, analytics or this learning journey, steer back politely. Never invent statistics or sources.";
  function gemini(q, curLesson) {
    var c = ctxFor(q, curLesson);
    var contents = hist.slice(-8).map(function (m) { return { role: m.role === "assistant" ? "model" : "user", parts: [{ text: m.content }] }; }).concat([{ role: "user", parts: [{ text: q }] }]);
    return fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent", {
      method: "POST",
      headers: { "content-type": "application/json", "x-goog-api-key": ls(GKEY) },
      body: JSON.stringify({ systemInstruction: { parts: [{ text: SYS + "\n\nCONTEXT:\n" + c.text }] }, contents: contents, generationConfig: { maxOutputTokens: 2048, temperature: 0.5 } })
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) {
        if (!r.ok) {
          var m = (j && j.error && j.error.message) || ("HTTP " + r.status);
          if (r.status === 400 && /api key/i.test(m)) m = "Your Gemini key was rejected. Open ⚙️ and check it.";
          else if (r.status === 403) m = "This Gemini key is not allowed to be used from this site. Check its restrictions in Google AI Studio.";
          else if (r.status === 429) m = "Gemini rate limit reached. Wait a moment and try again.";
          throw new Error(m);
        }
        var cand = (j.candidates || [])[0], t = ((cand && cand.content && cand.content.parts) || []).map(function (p) { return p.text || ""; }).join("").trim();
        if (!t) throw new Error((j.promptFeedback && j.promptFeedback.blockReason) ? "The question was blocked by Gemini's safety filter." : "Empty answer. Please try again.");
        hist.push({ role: "user", content: q }, { role: "assistant", content: t });
        return { md: t, src: c.src, off: false };
      });
    });
  }
  function online(q, key, curLesson) {
    var c = ctxFor(q, curLesson), model = ls(MODEL) || "claude-sonnet-5-5";
    var msgs = hist.slice(-8).concat([{ role: "user", content: q }]);
    return fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "content-type": "application/json", "x-api-key": key, "anthropic-version": "2023-06-01", "anthropic-dangerous-direct-browser-access": "true" },
      body: JSON.stringify({ model: model, max_tokens: 900, system: SYS + "\n\nCONTEXT:\n" + c.text, messages: msgs })
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) {
        if (!r.ok) {
          var m = (j && j.error && j.error.message) || ("HTTP " + r.status);
          if (r.status === 401) m = "Your API key was rejected. Open ⚙️ and check it.";
          else if (r.status === 429) m = "Rate limit reached. Wait a moment and try again.";
          else if (r.status === 400 && /credit|balance/i.test(m)) m = "Your Anthropic account has no credit left. Add credit in the Anthropic Console.";
          throw new Error(m);
        }
        var t = (j.content || []).map(function (b) { return b.text || ""; }).join("").trim();
        if (!t) throw new Error("Empty answer. Please try again.");
        hist.push({ role: "user", content: q }, { role: "assistant", content: t });
        return { md: t, src: c.src, off: false };
      });
    });
  }

  /* ---------- text helpers ---------- */
  function mdHtml(md) {
    var lines = esc(md).split("\n"), h = "", inList = false;
    function inl(s) { return s.replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>"); }
    lines.forEach(function (ln) {
      var m = /^\s*(?:[-•*]|\d+\.)\s+(.*)$/.exec(ln);
      if (m) { if (!inList) { h += "<ul>"; inList = true; } h += "<li>" + inl(m[1]) + "</li>"; return; }
      if (inList) { h += "</ul>"; inList = false; }
      if (ln.trim()) h += "<p>" + inl(ln) + "</p>";
    });
    return h + (inList ? "</ul>" : "");
  }
  function speakable(md) {
    return md.replace(/\*\*/g, "").replace(/^\s*[-•*]\s+/gm, "").replace(/₹\s?/g, "rupees ").replace(/ × /g, " times ").replace(/ ÷ /g, " divided by ").replace(/ − /g, " minus ").replace(/%/g, " percent").replace(/\s+/g, " ").trim();
  }

  /* ---------- voice out ---------- */
  var ss = window.speechSynthesis, speaking = null;
  function voice() {
    var vs = (ss && ss.getVoices()) || [];
    return vs.filter(function (v) { return /en[-_]IN/i.test(v.lang); })[0] || vs.filter(function (v) { return /^en[-_]GB/i.test(v.lang); })[0] || vs.filter(function (v) { return /^en/i.test(v.lang); })[0] || null;
  }
  function stopSpeak() { try { if (ss) ss.cancel(); } catch (e) {} if (speaking) { speaking.classList.remove("on"); speaking.textContent = "🔊 Listen"; speaking = null; } }
  function speak(text, btn) {
    if (!ss || typeof SpeechSynthesisUtterance === "undefined") return;
    var was = speaking === btn; stopSpeak(); if (was) return;
    var chunks = text.match(/[^.!?]+[.!?]*\s*/g) || [text], q = [], cur = "";
    chunks.forEach(function (c) { if ((cur + c).length > 180) { if (cur) q.push(cur); cur = c; } else cur += c; }); if (cur) q.push(cur);
    speaking = btn; if (btn) { btn.classList.add("on"); btn.textContent = "⏹ Stop"; }
    var v = voice(), i = 0;
    (function next() {
      if (speaking !== btn || i >= q.length) { if (speaking === btn) stopSpeak(); return; }
      var u = new SpeechSynthesisUtterance(q[i++]); if (v) { u.voice = v; u.lang = v.lang; } u.rate = 1;
      u.onend = next; u.onerror = function () { if (speaking === btn) stopSpeak(); };
      ss.speak(u);
    })();
  }

  /* ---------- UI ---------- */
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  var fab, sheet, log, inp, micBtn, sendBtn, badge, setPane, chipsEl, busy = false, rec = null, listening = false;
  function curLesson() { try { var c = window.AcademyCur && window.AcademyCur(); return c && c.view === "lesson" ? c.arg : null; } catch (e) { return null; } }
  function chipsList() {
    var id = curLesson();
    if (id) return ["Explain this lesson in simple words", "Why does this matter in a real job?", "Give me another example", "What might an interviewer ask on this?"];
    return ["Brief me on DSP and why we use it", "What does an ad ops analyst do day to day?", "SSP vs ad exchange: what is the difference?", "How is a CPM calculated?"];
  }
  function mk() {
    fab = document.createElement("button"); fab.id = "askFab"; fab.setAttribute("aria-label", "Ask your trainer"); fab.innerHTML = "<span>💬</span> Ask";
    sheet = document.createElement("div"); sheet.id = "askSheet"; sheet.hidden = true;
    sheet.innerHTML = '<div class="ak-head"><b>🎓 Ask your trainer</b><span id="akBadge" class="ak-badge"></span><span class="spacer"></span><button class="icon-btn" id="akSet" aria-label="Settings">⚙️</button><button class="icon-btn" id="akClose" aria-label="Close">✕</button></div>' +
      '<div id="akSettings" class="ak-set" hidden></div><div id="akLog" class="ak-log"></div><div id="akChips" class="ak-chips"></div>' +
      '<div class="ak-in"><button id="akMic" class="icon-btn" aria-label="Ask by voice">🎙️</button><input id="akInp" type="text" placeholder="Ask anything about ad ops…" autocomplete="off" enterkeyhint="send"><button id="akSend" class="icon-btn ak-send" aria-label="Send">➤</button></div>';
    document.body.appendChild(fab); document.body.appendChild(sheet);
    log = sheet.querySelector("#akLog"); inp = sheet.querySelector("#akInp"); micBtn = sheet.querySelector("#akMic"); sendBtn = sheet.querySelector("#akSend");
    badge = sheet.querySelector("#akBadge"); setPane = sheet.querySelector("#akSettings"); chipsEl = sheet.querySelector("#akChips");
    fab.onclick = open; sheet.querySelector("#akClose").onclick = close; sheet.querySelector("#akSet").onclick = function () { setPane.hidden = !setPane.hidden; if (!setPane.hidden) drawSettings(); };
    sendBtn.onclick = function () { ask(inp.value, false); };
    inp.onkeydown = function (e) { if (e.key === "Enter") { e.preventDefault(); ask(inp.value, false); } };
    if (!SR) { micBtn.disabled = true; micBtn.title = "Voice input is not supported in this browser. Try Chrome."; micBtn.style.opacity = ".4"; }
    micBtn.onclick = toggleMic;
    refreshBadge();
  }
  function refreshBadge() { var k = provider(); badge.textContent = k ? "● AI answers" : "○ From lessons"; badge.className = "ak-badge " + (k ? "ok" : ""); }
  function open() {
    sheet.hidden = false; fab.hidden = true; document.body.classList.add("ak-open");
    if (!log.children.length) bot("Ask me anything about ad ops: type it, or tap 🎙️ and speak. I can answer in text or read it out loud.", [], true);
    drawChips(); setTimeout(function () { try { inp.focus(); } catch (e) {} }, 60);
  }
  function close() { stopSpeak(); stopMic(); sheet.hidden = true; fab.hidden = false; document.body.classList.remove("ak-open"); }
  function drawChips() {
    chipsEl.innerHTML = chipsList().map(function (c) { return '<button class="ak-chip">' + esc(c) + "</button>"; }).join("");
    chipsEl.querySelectorAll(".ak-chip").forEach(function (b) { b.onclick = function () { ask(b.textContent, false); }; });
  }
  function scroll() { log.scrollTop = log.scrollHeight; }
  function you(t) { var d = document.createElement("div"); d.className = "ak-msg me"; d.textContent = t; log.appendChild(d); scroll(); }
  function bot(md, src, plain, offlineFlag) {
    var d = document.createElement("div"); d.className = "ak-msg bot";
    d.innerHTML = mdHtml(md);
    if (!plain) {
      var bar = document.createElement("div"); bar.className = "ak-bar";
      if (ss && typeof SpeechSynthesisUtterance !== "undefined") { var lb = document.createElement("button"); lb.className = "ak-btn"; lb.textContent = "🔊 Listen"; lb.onclick = function () { speak(speakable(md), lb); }; bar.appendChild(lb); d._listen = lb; }
      (src || []).forEach(function (s) { var b = document.createElement("button"); b.className = "ak-btn"; b.textContent = "📖 " + s.title; b.onclick = function () { close(); if (window.AcademyGo) window.AcademyGo("lesson", s.id); }; bar.appendChild(b); });
      d.appendChild(bar);
      if (offlineFlag) { var n = document.createElement("small"); n.className = "mut"; n.textContent = "Built from the Academy's lessons. Add an API key in ⚙️ for answers written fresh to your exact question."; d.appendChild(n); }
    }
    log.appendChild(d); scroll(); return d;
  }
  function ask(q, voiced) {
    q = (q || "").trim(); if (!q || busy) return;
    stopSpeak(); stopMic(); inp.value = ""; you(q); busy = true; sendBtn.disabled = true;
    var th = document.createElement("div"); th.className = "ak-msg bot ak-think"; th.innerHTML = "<i></i><i></i><i></i>"; log.appendChild(th); scroll();
    var key = provider(), lid = curLesson(), p;
    build();
    p = key ? (key === "gemini" ? gemini(q, lid) : online(q, ls(KEY), lid)).catch(function (e) { var o = offline(q); o.err = (e && e.message) || "Network error"; return o; }) : Promise.resolve(offline(q));
    p.then(function (a) {
      th.remove();
      if (a.err) bot("I could not reach the AI service: " + a.err + "\n\nHere is what the Academy's lessons say instead.", [], true);
      var d = bot(a.md, a.src, false, a.off && !a.err && !key);
      if (voiced && d._listen) d._listen.click();
    }).then(function () { busy = false; sendBtn.disabled = false; });
  }
  function stopMic() { listening = false; micBtn && micBtn.classList.remove("rec"); try { if (rec) rec.abort(); } catch (e) {} rec = null; }
  function toggleMic() {
    if (!SR) return;
    if (listening) { try { rec.stop(); } catch (e) {} return; }
    stopSpeak();
    rec = new SR(); rec.lang = "en-IN"; rec.interimResults = true; rec.continuous = false; rec.maxAlternatives = 1;
    var finalT = "";
    rec.onstart = function () { listening = true; micBtn.classList.add("rec"); inp.placeholder = "Listening… speak now"; };
    rec.onresult = function (e) {
      var t = "";
      for (var i = e.resultIndex; i < e.results.length; i++) { t += e.results[i][0].transcript; if (e.results[i].isFinal) finalT = (finalT + " " + e.results[i][0].transcript).trim(); }
      inp.value = finalT || t;
    };
    rec.onerror = function (e) {
      var m = { "not-allowed": "Microphone permission was denied. Allow it in your browser settings.", "service-not-allowed": "Microphone permission was denied.", "no-speech": "I did not hear anything. Tap 🎙️ and try again.", "network": "Voice input needs an internet connection.", "audio-capture": "No microphone found." }[e.error];
      if (m && e.error !== "aborted") bot(m, [], true);
    };
    rec.onend = function () { var spoken = (finalT || inp.value || "").trim(); listening = false; micBtn.classList.remove("rec"); inp.placeholder = "Ask anything about ad ops…"; rec = null; if (finalT && spoken) ask(spoken, true); };
    try { rec.start(); } catch (e) { stopMic(); }
  }
  function drawSettings() {
    var pv = provider() || "gemini", m = ls(MODEL) || "claude-sonnet-5-5";
    setPane.innerHTML = '<p><b>Fresh AI answers (optional)</b></p><p class="mut" style="font-size:.85rem">Without a key, answers are assembled from the Academy\'s lessons. With your own key, each question gets a newly written answer. The key stays on this device and is sent only to the provider you choose. Restrict the key to this website and set a spend limit where the provider allows it.</p>' +
      '<select id="akProv"><option value="gemini">Google Gemini</option><option value="anthropic">Anthropic Claude</option></select>' +
      '<input id="akKey" type="password" placeholder="" autocomplete="off"><select id="akModel"><option value="claude-sonnet-5-5">Sonnet 5.5 (best answers)</option><option value="claude-haiku-5-5">Haiku 5.5 (faster, cheaper)</option></select>' +
      '<div class="ak-row"><button class="btn" id="akSave">Save</button><button class="btn alt" id="akDel">Remove key</button></div><p class="mut" style="font-size:.8rem">Voice input uses your browser\'s speech recognition (best in Chrome, needs internet). Reading answers aloud works offline.</p>';
    var P = setPane.querySelector("#akProv"), K = setPane.querySelector("#akKey"), MS = setPane.querySelector("#akModel");
    function sync() { var g = P.value === "gemini"; K.value = ls(g ? GKEY : KEY) || ""; K.placeholder = g ? "Gemini API key" : "sk-ant-…"; MS.style.display = g ? "none" : ""; }
    P.value = pv; MS.value = m; sync(); P.onchange = sync;
    setPane.querySelector("#akSave").onclick = function () { var v = K.value.trim(), g = P.value === "gemini"; ls(g ? GKEY : KEY, v || null); ls(PROV, P.value); ls(MODEL, MS.value); refreshBadge(); setPane.hidden = true; bot(v ? "Saved. Your next question will get a freshly written answer." : "No key set, so answers come from the lessons.", [], true); };
    setPane.querySelector("#akDel").onclick = function () { ls(P.value === "gemini" ? GKEY : KEY, null); refreshBadge(); drawSettings(); };
  }

  function init() { mk(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
  window.AcademyAsk = { rank: rank, offline: offline, ask: function (q) { open(); ask(q, false); }, _hist: hist };
})();
