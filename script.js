(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var root = document.documentElement;

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Links ----------
     Every outside link is blank for now (it goes nowhere).
     When you are ready, paste the real addresses below and the
     links switch on by themselves. Leave "" to keep one blank. */
  var LINKS = {
    "github": "https://github.com/Aatish-Singh",
    "linkedin": "https://www.linkedin.com/in/aatish-chauhan",
    "repo-ems": "",
    "repo-task": "",
    "repo-spotify": ""
  };

  document.querySelectorAll("a[data-link]").forEach(function (a) {
    var url = LINKS[a.getAttribute("data-link")];
    if (url) {
      a.setAttribute("href", url);
      a.setAttribute("target", "_blank");
      a.setAttribute("rel", "noopener");
    } else {
      a.setAttribute("href", "#"); a.setAttribute("data-soon", ""); a.setAttribute("aria-disabled", "true"); a.setAttribute("title", "Link coming soon");
      a.addEventListener("click", function (e) { e.preventDefault(); });
    }
  });

  /* ---------- Theme switcher (light, dark, spiral) ---------- */
  var themeButtons = document.querySelectorAll("[data-theme-set]");

  function applyTheme(name) {
    root.setAttribute("data-theme", name);
    themeButtons.forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-theme-set") === name));
    });
  }

  applyTheme(root.getAttribute("data-theme") || "light");

  themeButtons.forEach(function (b) {
    b.addEventListener("click", function () {
      var name = b.getAttribute("data-theme-set");
      applyTheme(name);
      try { localStorage.setItem("theme", name); } catch (e) {}
    });
  });

  /* ---------- API explorer ---------- */
  var body = document.getElementById("api-body");
  var code = document.getElementById("api-code");
  var statusEl = document.getElementById("api-status");
  var srEl = document.getElementById("api-sr");
  var metaEl = document.getElementById("api-meta");
  var current = "aatish";
  var tabs = document.querySelectorAll(".api-tabs button");

  var responses = {
    aatish: {
      text: [
        "{",
        '  "name": "Aatish",',
        '  "role": "BCA student, Java backend and React",',
        '  "stack": ["Java", "Spring Boot", "MySQL", "React"],',
        '  "graduating": 2027,',
        '  "lookingFor": ["internship", "junior developer role"]',
        "}"
      ].join("\n"),
      sr: "Response for /api/aatish: name Aatish, role BCA student, Java backend and React, stack Java, Spring Boot, MySQL and React, graduating 2027, looking for an internship or junior developer role."
    },
    skills: {
      text: [
        "{",
        '  "interface": ["React", "Next.js", "JavaScript", "HTML5", "CSS3"],',
        '  "service": ["Java", "Spring Boot", "REST APIs"],',
        '  "data": ["MySQL", "SQL", "H2"],',
        '  "workflow": ["Git", "GitHub"]',
        "}"
      ].join("\n"),
      sr: "Response for /api/skills: interface skills are React, Next.js, JavaScript, HTML5 and CSS3. Service skills are Java, Spring Boot and REST APIs. Data skills are MySQL, SQL and H2. Workflow skills are Git and GitHub."
    },
    projects: {
      text: [
        "[",
        '  "Employee Management System",',
        '  "Task Manager API",',
        '  "Spotify Clone"',
        "]"
      ].join("\n"),
      sr: "Response for /api/projects: Employee Management System, Task Manager API and Spotify Clone."
    },
    contact: {
      text: [
        "{",
        '  "email": "singhaatish077@gmail.com",',
        '  "github": "github.com/Aatish-Singh",',
        '  "linkedin": "linkedin.com/in/aatish-chauhan"',
        "}"
      ].join("\n"),
      sr: "Response for /api/contact: email singhaatish077@gmail.com, GitHub github.com/Aatish-Singh, LinkedIn linkedin.com/in/aatish-chauhan."
    }
  };

  function escapeHtml(t) {
    return t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  // Small highlighter that also works on half-typed text.
  function highlight(t) {
    return escapeHtml(t)
      .replace(/("[^"\n]*"?)(\s*:)?/g, function (m, str, colon) {
        return colon
          ? '<span class="k">' + str + "</span>" + colon
          : '<span class="s">' + str + "</span>";
      })
      .replace(/(:\s*)(\d+)/g, '$1<span class="n">$2</span>')
      .replace(/([{}\[\]])(?![^<]*>)/g, '<span class="p">$1</span>');
  }

  var token = 0; // lets a new click cancel an unfinished typing run

  function show(key, animate) {
    var data = responses[key];
    if (!data || !code) return;
    var myToken = ++token;
    current = key;

    tabs.forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-ep") === key));
    });

    function finish() {
      code.innerHTML = highlight(data.text);
      if (body) body.classList.remove("typing");
      if (statusEl) statusEl.classList.remove("pending");
      if (srEl) srEl.textContent = data.sr;
      if (metaEl) metaEl.textContent = "sample response, " + (14 + Math.floor(Math.random() * 40)) + " ms";
    }

    if (!animate || reduceMotion) { finish(); return; }

    code.innerHTML = "";
    if (body) body.classList.add("typing");
    if (statusEl) statusEl.classList.add("pending");

    var i = 0;
    var step = 2;
    (function tick() {
      if (myToken !== token) return;
      i = Math.min(i + step, data.text.length);
      code.innerHTML = highlight(data.text.slice(0, i));
      if (i < data.text.length) {
        setTimeout(tick, 18);
      } else {
        finish();
      }
    })();
  }

  tabs.forEach(function (b) {
    b.addEventListener("click", function () { show(b.getAttribute("data-ep"), true); });
  });

  // First load: type out the default response once.
  if (code && !reduceMotion) {
    setTimeout(function () { show("aatish", true); }, 500);
  }

  /* ---------- Highlight the current section in the nav ---------- */
  function atBottom() {
    return window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
  }
  var links = document.querySelectorAll(".side-nav a");
  var map = {};
  links.forEach(function (a) { map[a.getAttribute("href").slice(1)] = a; });

  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting || atBottom()) return;
        links.forEach(function (a) { a.classList.remove("active"); a.removeAttribute("aria-current"); });
        var link = map[entry.target.id];
        if (link) { link.classList.add("active"); link.setAttribute("aria-current", "true"); }
      });
    }, { rootMargin: "-40% 0px -55% 0px" });

    ["top"].concat(Object.keys(map)).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) observer.observe(el);
    });
  }

  // The last section is short, so also mark it when the page reaches the bottom.
  window.addEventListener("scroll", function () {
    if (!atBottom()) return;
    var last = map["contact"];
    if (!last) return;
    links.forEach(function (a) { a.classList.remove("active"); a.removeAttribute("aria-current"); });
    last.classList.add("active"); last.setAttribute("aria-current", "true");
  }, { passive: true });

  /* ---------- Copy email ---------- */
  var copyBtn = document.getElementById("copy-mail");
  var copied = document.getElementById("copied");
  var email = "singhaatish077@gmail.com";

  function showCopied(msg) {
    if (!copied) return;
    copied.textContent = msg;
    setTimeout(function () { copied.textContent = ""; }, 2200);
  }

  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(
          function () { showCopied("Email copied"); },
          function () { showCopied("Copy failed. Select the address and copy it."); }
        );
      } else {
        showCopied("Copy is not supported here. Select the address and copy it.");
      }
    });
  }

  /* ---------- Spotify clone mini player ---------- */
  var playBtn = document.getElementById("play-btn");
  var playIcon = document.getElementById("play-icon");
  var bar = document.getElementById("progress-bar");
  var PLAY = "M8 5v14l11-7z";
  var PAUSE = "M6 5h4v14H6zM14 5h4v14h-4z";

  if (playBtn && playIcon && bar) {
    var playing = false;
    playBtn.addEventListener("click", function () {
      playing = !playing;
      playBtn.setAttribute("aria-pressed", String(playing));
      playBtn.setAttribute("aria-label", playing ? "Pause" : "Play");
      playIcon.setAttribute("d", playing ? PAUSE : PLAY);
      bar.classList.add("running");
      bar.style.animationPlayState = playing ? "running" : "paused";
    });
  }

  /* ---------- Shared helpers ---------- */
  function $(id) { return document.getElementById(id); }
  function setTheme(n) { applyTheme(n); try { localStorage.setItem("theme", n); } catch (e) {} }

  /* ---------- Scroll progress ---------- */
  var sb = $("scrollbar"), ticking = false;
  window.addEventListener("scroll", function () {
    if (ticking || !sb) return;
    ticking = true;
    requestAnimationFrame(function () {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      sb.style.transform = "scaleX(" + (max > 0 ? window.scrollY / max : 0) + ")";
      ticking = false;
    });
  }, { passive: true });

  /* ---------- API explorer: arrow keys, send again, copy JSON ---------- */
  var tabList = Array.prototype.slice.call(tabs);
  tabList.forEach(function (b, i) {
    b.addEventListener("keydown", function (e) {
      var d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (!d) return;
      e.preventDefault();
      var n = tabList[(i + d + tabList.length) % tabList.length];
      n.focus(); show(n.getAttribute("data-ep"), true);
    });
  });
  if ($("api-send")) $("api-send").addEventListener("click", function () { show(current, true); });
  if ($("api-copy")) $("api-copy").addEventListener("click", function () {
    var btn = $("api-copy");
    var done = function (m) { btn.textContent = m; setTimeout(function () { btn.textContent = "Copy JSON"; }, 1600); };
    if (navigator.clipboard) navigator.clipboard.writeText(responses[current].text).then(function () { done("Copied"); }, function () { done("Copy failed"); });
    else done("Not supported");
  });

  /* ---------- Request flow animation ---------- */
  var flowBtn = $("flow-run");
  if (flowBtn) {
    var steps = document.querySelectorAll(".flow li"), busy = false;
    flowBtn.addEventListener("click", function () {
      if (busy) return;
      busy = true;
      steps.forEach(function (li) { li.classList.remove("lit"); });
      steps.forEach(function (li, i) {
        setTimeout(function () {
          li.classList.add("lit");
          if (i === steps.length - 1) { busy = false; flowBtn.textContent = "Send again"; }
        }, reduceMotion ? 0 : i * 450);
      });
    });
  }

  /* ---------- Task Manager API sandbox ---------- */
  var list = $("task-list");
  if (list) {
    var tasks = [{ id: 1, title: "Write the service layer", done: true }, { id: 2, title: "Add validation", done: false }];
    var nextId = 3, logEl = $("task-log");
    var log = function (t) { logEl.textContent = t; };
    var render = function () {
      list.innerHTML = tasks.length ? "" : '<li class="empty">No tasks. Send a POST to add one.</li>';
      tasks.forEach(function (t) {
        var li = document.createElement("li");
        li.innerHTML = '<button type="button" class="verb put" data-act="put" data-id="' + t.id + '" aria-label="Toggle done">PUT</button><span class="t' + (t.done ? " done" : "") + '"></span><button type="button" class="verb del" data-act="del" data-id="' + t.id + '">DELETE</button>';
        li.querySelector(".t").textContent = t.title;
        li.querySelector(".del").setAttribute("aria-label", "Delete " + t.title);
        list.appendChild(li);
      });
    };
    list.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-act]");
      if (!b) return;
      var id = +b.getAttribute("data-id");
      if (b.getAttribute("data-act") === "put") {
        tasks.forEach(function (t) { if (t.id === id) t.done = !t.done; });
        log("PUT /tasks/" + id + " 200 OK");
      } else {
        tasks = tasks.filter(function (t) { return t.id !== id; });
        log("DELETE /tasks/" + id + " 204 No Content");
      }
      render();
    });
    $("task-form").addEventListener("submit", function (e) {
      e.preventDefault();
      var input = $("task-input"), v = input.value.trim();
      if (!v) { log("POST /tasks 400 Bad Request: title is required"); return; }
      tasks.push({ id: nextId, title: v, done: false });
      log("POST /tasks 201 Created (id " + nextId++ + ")");
      input.value = "";
      render();
    });
    render();
  }

  /* ---------- Spotlight on tiles (shows in the spiral theme) ---------- */
  document.querySelectorAll(".hero, .section, .entry").forEach(function (el) {
    el.addEventListener("pointermove", function (e) {
      var r = el.getBoundingClientRect();
      el.style.setProperty("--mx", (e.clientX - r.left) + "px");
      el.style.setProperty("--my", (e.clientY - r.top) + "px");
    });
  });

  /* ---------- Quick find (Ctrl or Cmd + K) ---------- */
  var pal = $("palette"), pin = $("pal-input"), plist = $("pal-list"), shown = [], sel = 0;
  if (pal && pal.showModal) {
    var go = function (id) { return function () { var el = $(id); if (el) el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" }); }; };
    var cmds = [
      ["Go to About", "section", go("about")], ["Go to Projects", "section", go("projects")],
      ["Go to Skills", "section", go("skills")], ["Go to Education", "section", go("education")],
      ["Go to Contact", "section", go("contact")],
      ["Light theme", "theme", function () { setTheme("light"); }],
      ["Dark theme", "theme", function () { setTheme("dark"); }],
      ["Spiral theme", "theme", function () { setTheme("spiral"); }]
    ];
    ["aatish", "skills", "projects", "contact"].forEach(function (k) {
      cmds.push(["GET /api/" + k, "endpoint", function () { go("top")(); setTimeout(function () { show(k, true); }, 350); }]);
    });
    cmds.push(["Copy email", "action", function () { if (copyBtn) copyBtn.click(); }]);
    cmds.push(["Print or save as PDF", "action", function () { window.print(); }]);

    var run = function (c) { pal.close(); c[2](); };
    var draw = function () {
      var q = pin.value.trim().toLowerCase();
      shown = cmds.filter(function (c) { return (c[0] + " " + c[1]).toLowerCase().indexOf(q) !== -1; });
      sel = Math.min(sel, Math.max(shown.length - 1, 0));
      plist.innerHTML = "";
      if (!shown.length) { plist.innerHTML = '<li class="none">No matches</li>'; return; }
      shown.forEach(function (c, i) {
        var li = document.createElement("li");
        li.setAttribute("role", "option");
        li.setAttribute("aria-selected", String(i === sel));
        li.innerHTML = "<b></b><span></span>";
        li.firstChild.textContent = c[0]; li.lastChild.textContent = c[1];
        li.addEventListener("click", function () { run(c); });
        plist.appendChild(li);
      });
    };
    var openPal = function () { pin.value = ""; sel = 0; draw(); pal.showModal(); pin.focus(); };

    pin.addEventListener("input", function () { sel = 0; draw(); });
    pin.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        sel = (sel + (e.key === "ArrowDown" ? 1 : -1) + shown.length) % (shown.length || 1);
        draw();
        var cur = plist.querySelector('[aria-selected="true"]'); if (cur) cur.scrollIntoView({ block: "nearest" });
      } else if (e.key === "Enter" && shown[sel]) { run(shown[sel]); }
    });
    pal.addEventListener("click", function (e) { if (e.target === pal) pal.close(); });
    if ($("open-palette")) $("open-palette").addEventListener("click", openPal);
    document.addEventListener("keydown", function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); if (pal.open) pal.close(); else openPal(); }
    });
  }
})();
