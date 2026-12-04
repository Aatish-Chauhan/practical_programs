(function () {
  "use strict";
  var root = document.documentElement, stage = document.getElementById("stage"), timer;
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Content: edit once, every layout updates ---------- */
  var D = {
    name: "Aatish", role: "Java backend and web developer", school: "BCA student, MDU Rohtak. Graduating 2027.",
    status: "Open to internships and junior developer roles", email: "singhaatish077@gmail.com",
    headline: "I build backend systems with Java and Spring Boot, and the interfaces on top of them.",
    about: ["Most of my work is backend: REST APIs in Spring Boot, organised in controller, service and repository layers, with the data in MySQL.",
            "On the frontend I build responsive interfaces with React, JavaScript, HTML and CSS. I'm aiming for a junior full-stack role."],
    projects: [
      { n: "Employee Management System", d: "A backend application for managing employee records through RESTful APIs, with full create, read, update and delete operations stored in MySQL.", t: ["Java", "Spring Boot", "MySQL"] },
      { n: "Task Manager API", d: "A REST API for creating, viewing, updating and deleting tasks, with GET, POST, PUT and DELETE endpoints and an H2 database for development.", t: ["Java", "Spring Boot", "H2"] },
      { n: "Spotify Clone", d: "A responsive, Spotify-inspired music player interface with navigation, search and playback controls, published with GitHub Pages.", t: ["HTML", "CSS", "JavaScript"] }
    ],
    skills: [["Interface", ["React", "Next.js", "JavaScript", "HTML5", "CSS3"]], ["Service", ["Java", "Spring Boot", "REST APIs"]], ["Data", ["MySQL", "SQL", "H2"]], ["Workflow", ["Git", "GitHub", "GitHub Pages"]]],
    edu: ["Bachelor of Computer Applications", "Maharshi Dayanand University, Rohtak", "Expected 2027"],
    gh: "https://github.com/Aatish-Singh", li: "https://www.linkedin.com/in/aatish-chauhan"
  };
  var chips = function (a) { return "<ul class=chips>" + a.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>"; };
  var paras = function (a) { return a.map(function (p) { return "<p>" + p + "</p>"; }).join(""); };
  var links = '<a href="' + D.gh + '" target="_blank" rel="noopener">GitHub</a><a href="' + D.li + '" target="_blank" rel="noopener">LinkedIn</a>';
  var esc = function (t) { return t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); };

  /* ---------- Layout 1: Bento grid ---------- */
  var bento = { html: function () {
    var col = ["#FFE3A3", "#BFE7FF", "#D9CCFF"];
    return '<div class=bento>' +
      '<section class="b b-intro"><p class=st><i></i>' + D.status + '</p><h1>' + D.headline + '</h1></section>' +
      '<div class="b b-me" aria-hidden=true><span>A</span></div>' +
      '<div class="b b-stat"><h2>' + D.name + '</h2><p>' + D.role + '</p><p class=mut>' + D.school + '</p></div>' +
      '<section class="b b-about"><h2>About</h2>' + paras(D.about) + '</section>' +
      D.projects.map(function (p, i) { return '<article class="b b-p" style="--c:' + col[i] + '"><h3>' + p.n + '</h3><p>' + p.d + '</p>' + chips(p.t) + '</article>'; }).join("") +
      '<section class="b b-skills"><h2>Skills</h2>' + D.skills.map(function (s) { return '<h3>' + s[0] + '</h3>' + chips(s[1]); }).join("") + '</section>' +
      '<section class="b b-edu"><h2>Education</h2><p><b>' + D.edu[0] + '</b></p><p>' + D.edu[1] + '</p><p class=mut>' + D.edu[2] + '</p></section>' +
      '<section class="b b-mail"><h2>Say hello</h2><a class=mail href="mailto:' + D.email + '">' + D.email + '</a><button class=btn type=button data-copy>Copy email</button></section>' +
      '<div class="b b-links">' + links + '</div></div>';
  } };

  /* ---------- Layout 2: Code editor ---------- */
  var ide = { html: function () {
    var F = ide.files();
    return '<div class=ide><div class=ide-top><span>aatish-portfolio</span></div>' +
      '<nav class=ide-side aria-label=Explorer><p>Explorer</p>' + Object.keys(F).map(function (n) { return '<button type=button data-f="' + n + '">' + n + '</button>'; }).join("") + '</nav>' +
      '<div class=ide-main><div class=tabs role=tablist>' + Object.keys(F).map(function (n) { return '<button type=button role=tab data-f="' + n + '">' + n + '</button>'; }).join("") + '</div><div class=pane id=pane></div></div>' +
      '<footer class=ide-st><span>' + D.status + '</span><span>UTF-8</span></footer></div>';
  },
  files: function () {
    var j = function (o) { return JSON.stringify(o, null, 2).split("\n"); };
    return {
      "about.md": ["# " + D.name, D.role, "", "## About"].concat(D.about, ["", "## Education"], D.edu),
      "projects.json": j(D.projects.map(function (p) { return { name: p.n, about: p.d, stack: p.t }; })),
      "skills.json": j(D.skills.reduce(function (o, s) { o[s[0].toLowerCase()] = s[1]; return o; }, {})),
      "contact.json": j({ email: D.email, github: D.gh, linkedin: D.li, status: D.status })
    };
  },
  init: function (s) {
    var F = ide.files(), pane = s.querySelector("#pane");
    function hl(l, md) {
      if (md) return /^#/.test(l) ? "<i class=h>" + esc(l) + "</i>" : esc(l);
      return esc(l).replace(/("[^"]*")(\s*:)?/g, function (m, str, c) {
        if (c) return "<i class=k>" + str + "</i>" + c;
        var v = str.slice(1, -1), href = /^https?:/.test(v) ? v : /^[^\s@"]+@[^\s@"]+$/.test(v) ? "mailto:" + v : "";
        return "<i class=s>" + (href ? '"<a href="' + href + '" target=_blank rel=noopener>' + v + '</a>"' : str) + "</i>";
      });
    }
    function open(n) {
      pane.innerHTML = F[n].map(function (l) { return "<div class=ln>" + (hl(l, /\.md$/.test(n)) || "&nbsp;") + "</div>"; }).join("");
      pane.scrollTop = 0;
      s.querySelectorAll("[data-f]").forEach(function (b) {
        var on = b.getAttribute("data-f") === n;
        b.classList.toggle("on", on); if (b.getAttribute("role")) b.setAttribute("aria-selected", String(on));
      });
    }
    s.addEventListener("click", function (e) { var b = e.target.closest("[data-f]"); if (b) open(b.getAttribute("data-f")); });
    open("about.md");
  } };

  /* ---------- Layout 3: Big type index ---------- */
  var type = { html: function () {
    var sk = D.skills.reduce(function (a, s) { return a.concat(s[1]); }, []), run = sk.map(function (x) { return "<span>" + x + "</span>"; }).join("");
    return '<div class=ty><nav class=ty-nav><span>' + D.role + '</span><span>' + D.status + '</span></nav>' +
      '<h1>' + D.name + '</h1><p class=ty-lead>' + D.headline + '</p>' +
      '<section aria-label=Projects>' + D.projects.map(function (p) { return '<article class=ty-row tabindex=0><h2>' + p.n + '</h2><span>' + p.t.join(", ") + '</span><p>' + p.d + '</p></article>'; }).join("") + '</section>' +
      '<p class=ty-big>' + D.about[0] + ' ' + D.about[1] + '</p>' +
      '<p class=sr>Skills: ' + sk.join(", ") + '.</p><div class=mq aria-hidden=true><div>' + run + run + '</div></div>' +
      '<p class=ty-edu>' + D.edu[0] + ', ' + D.edu[1] + '. ' + D.edu[2] + '.</p>' +
      '<footer><a class=ty-mail href="mailto:' + D.email + '">Let\'s talk.<br>' + D.email + '</a><p class=ty-links>' + links + '<button class=btn type=button data-copy>Copy email</button></p></footer></div>';
  } };

  /* ---------- Layout 4: Desktop with windows ---------- */
  var desktop = { html: function () {
    var ic = { about: ["A", "#FF6B8B"], projects: ["P", "#5B8CFF"], skills: ["S", "#2FBF8F"], contact: ["C", "#F5A524"] };
    return '<div class=os><div class=menubar><b>' + D.name + '</b><span>' + D.status + '</span><time id=clock></time></div><div id=wins></div>' +
      '<nav class=dock aria-label=Apps>' + Object.keys(ic).map(function (k) { return '<button type=button data-app=' + k + ' style="background:' + ic[k][1] + '" aria-label="Open ' + k + '">' + ic[k][0] + '</button>'; }).join("") + '</nav></div>';
  },
  init: function (s) {
    var W = {
      about: ["About", function () { return paras(D.about) + "<p><b>" + D.edu[0] + "</b><br>" + D.edu[1] + ". " + D.edu[2] + ".</p>"; }],
      projects: ["Projects", function () { return D.projects.map(function (p) { return "<h3>" + p.n + "</h3><p>" + p.d + "</p>" + chips(p.t); }).join(""); }],
      skills: ["Skills", function () { return D.skills.map(function (k) { return "<h3>" + k[0] + "</h3>" + chips(k[1]); }).join(""); }],
      contact: ["Contact", function () { return "<p>Email me with the role and what you'd like to know.</p><p><a href=\"mailto:" + D.email + "\">" + D.email + "</a></p><p class=lk>" + links + '<button class=btn type=button data-copy>Copy email</button></p>'; }]
    }, wins = s.querySelector("#wins"), z = 10, n = 0, clock = s.querySelector("#clock");
    function tick() { clock.textContent = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }); }
    tick(); timer = setInterval(tick, 30000);
    function open(id) {
      var w = wins.querySelector('[data-w="' + id + '"]');
      if (!w) {
        w = document.createElement("section"); w.className = "win"; w.setAttribute("data-w", id); w.setAttribute("aria-label", W[id][0]);
        w.style.left = Math.min(40 + n * 40, innerWidth * .2) + "px"; w.style.top = (50 + n * 34) + "px"; n++;
        w.innerHTML = '<header class=win-t><button type=button class=x aria-label="Close ' + W[id][0] + '"></button><span>' + W[id][0] + '</span></header><div class=win-b>' + W[id][1]() + '</div>';
        wins.appendChild(w);
        s.querySelector('[data-app="' + id + '"]').classList.add("open");
        w.querySelector(".x").addEventListener("click", function () { w.remove(); s.querySelector('[data-app="' + id + '"]').classList.remove("open"); });
        var t = w.querySelector(".win-t"), ox, oy;
        t.addEventListener("pointerdown", function (e) {
          if (e.target.closest("button")) return;
          ox = e.clientX - w.offsetLeft; oy = e.clientY - w.offsetTop; t.setPointerCapture(e.pointerId);
        });
        t.addEventListener("pointermove", function (e) {
          if (!t.hasPointerCapture(e.pointerId)) return;
          w.style.left = Math.max(0, e.clientX - ox) + "px"; w.style.top = Math.max(28, e.clientY - oy) + "px";
        });
      }
      w.style.zIndex = ++z;
    }
    s.querySelectorAll("[data-app]").forEach(function (b) { b.addEventListener("click", function () { open(b.getAttribute("data-app")); }); });
    wins.addEventListener("pointerdown", function (e) { var w = e.target.closest(".win"); if (w) w.style.zIndex = ++z; });
    open("about"); open("projects");
  } };

  /* ---------- Layout 5: Chat ---------- */
  var chat = { html: function () {
    return '<div class=chat><header class=ch-head><span class=av aria-hidden=true>A</span><div><b>' + D.name + '</b><small><i></i>' + D.status + '</small></div></header>' +
      '<div class=ch-log id=log role=log aria-live=polite></div><ul class=ch-sug id=sug></ul>' +
      '<form class=ch-form id=form><label class=sr for=q>Ask a question</label><input id=q placeholder="Ask me anything about my work" autocomplete=off><button class=btn>Send</button></form></div>';
  },
  init: function (s) {
    var T = {
      work: ["Show me your projects", /project|build|made|work|portfolio/, function () { return D.projects.map(function (p) { return "<div class=mc><b>" + p.n + "</b><span>" + p.d + "</span>" + chips(p.t) + "</div>"; }).join(""); }],
      stack: ["What's your stack?", /skill|stack|tech|java|react|spring|sql|tool/, function () { return D.skills.map(function (k) { return "<div class=mc><b>" + k[0] + "</b>" + chips(k[1]) + "</div>"; }).join(""); }],
      school: ["Where do you study?", /educat|study|college|degree|bca|school|univers/, function () { return "<p>" + D.edu[0] + " at " + D.edu[1] + ". " + D.edu[2] + ".</p>"; }],
      hire: ["Are you open to work?", /hire|contact|email|job|intern|reach|availab|open|role/, function () { return "<p>Yes. " + D.status + ".</p><p><a href=\"mailto:" + D.email + "\">" + D.email + "</a></p><p class=lk>" + links + '<button class=btn type=button data-copy>Copy email</button></p>'; }],
      about: ["Who are you?", /who|about|yourself|hello|hi\b|hey/, function () { return "<p>I'm " + D.name + ", a " + D.role.toLowerCase() + ". " + D.about[0] + "</p>"; }]
    }, log = s.querySelector("#log"), sug = s.querySelector("#sug"), q = s.querySelector("#q");
    function add(cls, html) { var m = document.createElement("div"); m.className = "m " + cls; m.innerHTML = html; log.appendChild(m); log.scrollTop = log.scrollHeight; return m; }
    function ask(text, key) {
      if (!key) key = Object.keys(T).filter(function (k) { return T[k][1].test(text.toLowerCase()); })[0];
      add("me", esc(text));
      var d = add("bot", "<span class=dots><i></i><i></i><i></i></span>");
      setTimeout(function () {
        d.innerHTML = key ? T[key][2]() : "<p>I can answer questions about my projects, skills, education, and how to reach me. Try one of the suggestions.</p>";
        log.scrollTop = log.scrollHeight;
      }, reduce ? 0 : 700);
    }
    Object.keys(T).forEach(function (k) {
      var li = document.createElement("li"), b = document.createElement("button");
      b.type = "button"; b.textContent = T[k][0]; b.addEventListener("click", function () { ask(T[k][0], k); });
      li.appendChild(b); sug.appendChild(li);
    });
    s.querySelector("#form").addEventListener("submit", function (e) { e.preventDefault(); if (q.value.trim()) { ask(q.value.trim()); q.value = ""; } });
    add("bot", "<p>Hi, I'm " + D.name + ". " + D.headline + "</p><p>What would you like to know?</p>");
  } };

  /* ---------- Layout switcher ---------- */
  var LAY = [
    ["bento", "Bento grid", "Tiles of different sizes", bento, ["#F2F2F5", "#4F46E5"]],
    ["ide", "Code editor", "Files, tabs and line numbers", ide, ["#1e1e1e", "#4FC1FF"]],
    ["type", "Big type", "Giant name and project index", type, ["#fff", "#0a0a0a"]],
    ["desktop", "Desktop", "Draggable windows and a dock", desktop, ["#7a3fb0", "#ff7a59"]],
    ["chat", "Chat", "Ask questions, get answers", chat, ["#2563EB", "#F1F1F4"]]
  ];
  var btn = document.getElementById("dsw-btn"), menu = document.getElementById("dsw-menu"), items = [];

  function render(id) {
    clearInterval(timer);
    var L = LAY.filter(function (l) { return l[0] === id; })[0][3];
    stage.innerHTML = L.html(); if (L.init) L.init(stage); scrollTo(0, 0);
  }
  function apply(id, instant) {
    var go = function () {
      root.setAttribute("data-design", id); render(id);
      items.forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-d") === id)); });
    };
    try { localStorage.setItem("design", id); } catch (e) {}
    if (document.startViewTransition && !reduce && !instant) document.startViewTransition(go); else go();
  }
  LAY.forEach(function (l, i) {
    var li = document.createElement("li"), b = document.createElement("button");
    b.type = "button"; b.setAttribute("data-d", l[0]);
    b.innerHTML = "<i></i><span><b></b><small></small></span><kbd>" + (i + 1) + "</kbd>";
    b.querySelector("i").style.background = "linear-gradient(135deg," + l[4][0] + " 50%," + l[4][1] + " 50%)";
    b.querySelector("b").textContent = l[1]; b.querySelector("small").textContent = l[2];
    b.addEventListener("click", function () { apply(l[0]); });
    li.appendChild(b); menu.appendChild(li); items.push(b);
  });
  function toggle(o) {
    menu.hidden = !o; btn.setAttribute("aria-expanded", String(o));
    if (o) { var c = menu.querySelector('[aria-pressed="true"]'); if (c) c.focus(); }
  }
  btn.addEventListener("click", function () { toggle(menu.hidden); });
  document.addEventListener("click", function (e) {
    if (!menu.hidden && !e.target.closest(".dsw")) toggle(false);
    var b = e.target.closest("[data-copy]"); if (!b) return;
    var t = b.textContent, ok = function (m) { b.textContent = m; setTimeout(function () { b.textContent = t; }, 1800); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(D.email).then(function () { ok("Copied"); }, function () { ok("Copy failed"); });
    else ok("Copy not supported");
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !menu.hidden) { toggle(false); btn.focus(); return; }
    if (!menu.hidden && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
      e.preventDefault(); var i = items.indexOf(document.activeElement);
      items[(i + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length].focus(); return;
    }
    var n = parseInt(e.key, 10);
    if (n >= 1 && n <= LAY.length && !e.ctrlKey && !e.metaKey && !e.altKey && !/INPUT|TEXTAREA/.test(e.target.tagName)) apply(LAY[n - 1][0]);
  });
  apply(root.getAttribute("data-design"), true);
})();
