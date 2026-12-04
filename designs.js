(function () {
  "use strict";
  var root = document.documentElement;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var DESIGNS = [
    { id: "terminal",  name: "Terminal",  note: "Command line, amber on dark", sw: ["#0f1419", "#E6B450"] },
    { id: "editorial", name: "Editorial", note: "Big serif type, ultramarine",  sw: ["#F1F1EC", "#2B3BE0"] },
    { id: "brutal",    name: "Brutalist", note: "Hard borders, loud colour",    sw: ["#FFE14D", "#FF3D81"] },
    { id: "aurora",    name: "Aurora",    note: "Glass cards on soft light",    sw: ["#6D4AFF", "#27D3E6"] },
    { id: "blueprint", name: "Blueprint", note: "Technical drawing on blue",    sw: ["#12307A", "#EAF2FF"] }
  ];

  var btn = document.getElementById("dsw-btn"), menu = document.getElementById("dsw-menu");
  var items = [];

  function apply(id, instant) {
    var go = function () {
      root.setAttribute("data-design", id);
      items.forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.d === id)); });
    };
    try { localStorage.setItem("design", id); } catch (e) {}
    if (document.startViewTransition && !reduce && !instant) document.startViewTransition(go); else go();
  }

  DESIGNS.forEach(function (d, i) {
    var li = document.createElement("li"), b = document.createElement("button");
    b.type = "button"; b.dataset.d = d.id;
    b.innerHTML = '<i></i><span><b></b><small></small></span><kbd>' + (i + 1) + "</kbd>";
    b.querySelector("i").style.background = "linear-gradient(135deg," + d.sw[0] + " 50%," + d.sw[1] + " 50%)";
    b.querySelector("b").textContent = d.name;
    b.querySelector("small").textContent = d.note;
    b.addEventListener("click", function () { apply(d.id); });
    li.appendChild(b); menu.appendChild(li); items.push(b);
  });
  apply(root.getAttribute("data-design"), true);

  function toggle(open) {
    menu.hidden = !open;
    btn.setAttribute("aria-expanded", String(open));
    if (open) { var cur = menu.querySelector('[aria-pressed="true"]'); if (cur) cur.focus(); }
  }
  btn.addEventListener("click", function () { toggle(menu.hidden); });
  document.addEventListener("click", function (e) { if (!menu.hidden && !e.target.closest(".dsw")) toggle(false); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !menu.hidden) { toggle(false); btn.focus(); return; }
    if (!menu.hidden && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
      e.preventDefault();
      var i = items.indexOf(document.activeElement);
      items[(i + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length].focus();
      return;
    }
    var n = parseInt(e.key, 10);
    if (n >= 1 && n <= DESIGNS.length && !e.ctrlKey && !e.metaKey && !e.altKey && !/INPUT|TEXTAREA/.test(e.target.tagName)) apply(DESIGNS[n - 1].id);
  });

  var y = document.getElementById("year"); if (y) y.textContent = new Date().getFullYear();

  var copyBtn = document.getElementById("copy-mail"), msg = document.getElementById("copied");
  function say(t) { msg.textContent = t; setTimeout(function () { msg.textContent = ""; }, 2200); }
  copyBtn.addEventListener("click", function () {
    if (navigator.clipboard && navigator.clipboard.writeText)
      navigator.clipboard.writeText("singhaatish077@gmail.com").then(function () { say("Email copied"); }, function () { say("Copy failed. Select the address and copy it."); });
    else say("Copy is not supported here. Select the address and copy it.");
  });
})();
