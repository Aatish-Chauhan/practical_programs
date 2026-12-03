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
    "github": "",
    "linkedin": "",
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
      a.setAttribute("href", "#");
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

    tabs.forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-ep") === key));
    });

    function finish() {
      code.innerHTML = highlight(data.text);
      if (body) body.classList.remove("typing");
      if (statusEl) statusEl.classList.remove("pending");
      if (srEl) srEl.textContent = data.sr;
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
})();
