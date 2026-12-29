/* Version 2: motion and interaction. Loaded after main.js, theme.js, effects.js.
   With reduced motion only the project previews and the viewer stay active. */
(function () {
  "use strict";
  var all = function (s, root) { return Array.prototype.slice.call((root || document).querySelectorAll(s)); };
  var one = function (s, root) { return (root || document).querySelector(s); };
  var still = matchMedia("(prefers-reduced-motion:reduce)").matches;
  /* iPhones show pressed states only when a touch listener exists. */
  document.addEventListener("touchstart", function () {}, { passive: true });
  var HIT = "cubic-bezier(.8,0,.1,1)", SOFT = "cubic-bezier(.3,0,.2,1)";

  /* Selected work ------------------------------------------------------- */
  var rows = all(".work-row"), pictures = all(".work-preview img");
  /* Masks share a point count, so each one can turn into the final cut picture. */
  var FULL = "polygon(0% 0%, 50% 0%, 100% 0%, 100% 40%, 100% 78%, 78% 100%, 40% 100%, 0% 100%)";
  var MASKS = [
    "polygon(0% 0%, 0% 0%, 0% 0%, 0% 50%, 0% 100%, 0% 100%, 0% 100%, 0% 100%)",
    "polygon(50% 50%, 50% 50%, 50% 50%, 50% 50%, 50% 50%, 50% 50%, 50% 50%, 50% 50%)",
    "polygon(100% 100%, 100% 100%, 100% 100%, 100% 100%, 100% 100%, 100% 100%, 100% 100%, 100% 100%)"
  ];
  var STEPS = [
    "polygon(0% 0%, 66% 0%, 66% 33%, 33% 33%, 33% 66%, 12% 66%, 12% 100%, 0% 100%)",
    "polygon(20% 20%, 50% 0%, 80% 20%, 100% 50%, 80% 80%, 50% 100%, 20% 80%, 0% 50%)",
    "polygon(66% 0%, 66% 0%, 100% 0%, 100% 40%, 100% 78%, 78% 100%, 0% 100%, 0% 66%)"
  ];
  var shown = 0;
  function preview(i) {
    if (i === shown || !pictures[i]) return;
    pictures.forEach(function (p, n) { p.classList.toggle("was-on", n === shown); p.classList.toggle("is-on", n === i); });
    shown = i;
    if (!still) pictures[i].animate([{ clipPath: MASKS[i % 3], easing: HIT }, { clipPath: STEPS[i % 3], offset: 0.45, easing: HIT }, { clipPath: FULL }], { duration: 520 });
  }
  var viewer = one(".viewer");
  rows.forEach(function (row, i) {
    row.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") preview(i); });
    row.addEventListener("focus", function () { preview(i); });
    if (row.tagName !== "BUTTON") return;
    row.addEventListener("click", function () {
      var p = PROJECTS[i];
      one("h3", viewer).textContent = t(p.title);
      one("p", viewer).textContent = t(p.type) + ". " + t(p.text);
      one(".viewer-pages", viewer).replaceChildren.apply(one(".viewer-pages", viewer), p.pages.map(function (s) {
        var img = new Image(s[1], s[2]);
        img.src = asset(s[0]); img.alt = t(s[3]);
        return img;
      }));
      viewer.showModal();
      viewer.scrollTop = 0;
      document.body.classList.add("menu-open");
    });
  });
  if (viewer) {
    viewer.addEventListener("click", function (e) { if (e.target === viewer || e.target.closest("[data-close]")) viewer.close(); });
    viewer.addEventListener("close", function () { document.body.classList.remove("menu-open"); });
  }
  all(".panel").forEach(function (p) { var i = document.createElement("i"); i.className = "arrow"; p.append(i); });

  /* Closing block: a poster of square tiles. Each turns a quarter under the pointer. */
  var SHAPES = {
    quarter: "<path d='M0 0H120A120 120 0 0 1 0 120Z'/>",
    half: "<path d='M0 60A60 60 0 0 1 120 60Z'/>",
    disc: "<circle cx='60' cy='60' r='42'/>",
    rings: "<path class='st' d='M22 0A22 22 0 0 1 0 22M52 0A52 52 0 0 1 0 52M82 0A82 82 0 0 1 0 82M112 0A112 112 0 0 1 0 112'/>",
    bars: "<path d='M0 0H120V15H0ZM0 30H120V45H0ZM0 60H120V75H0ZM0 90H120V105H0Z'/>",
    beam: "<path d='M0 60L60 0H120L0 120Z'/>",
    steps: "<path d='M0 120V90H30V60H60V30H90V0H120V120Z'/>",
    check: "<path d='M0 0H60V60H0ZM60 60H120V120H60Z'/>",
    ells: "<path class='st' d='M7.5 120V7.5H120M38 120V38H120M68 120V68H120M98 120V98H120'/>"
  };
  /* ground, ink, shape, quarter turns. r crimson, g graphite, i ivory. */
  var POSTER = [
    "", "r g steps 0", "g i quarter 1", "r i ells 0", "g r beam 0",
    "r g half 3", "i g rings 2", "r g disc 0", "g i bars 1", "i r quarter 3",
    "", "g r quarter 0", "i g check 0", "g i rings 0", "r g steps 2",
    "r i beam 1", "r g bars 0", "g i half 2", "i r disc 0", "g i ells 2"
  ];
  /* On a phone the poster runs from wall to wall, so its open left column is filled. */
  var CELLS = POSTER.map(function (s, i) { return { s: s, i: i, on: i % 5 ? "" : " wide" }; }).concat(
    { s: "i g rings 0", i: 0, on: " phone" }, { s: "g i half 1", i: 5, on: " phone" }, { s: "i r steps 1", i: 10, on: " phone" }
  ).filter(function (c) { return c.s; });
  /* Every shape reaches 1.5 units over its tile, so no ground shows as a thin line in the joints. */
  all("[data-mosaic]").forEach(function (box) {
    box.innerHTML = "<svg viewBox='0 0 600 480' preserveAspectRatio='xMaxYMid slice' aria-hidden='true'>" + CELLS.map(function (c) {
      var s = c.s, i = c.i;
      return "<rect class='t-" + s.charAt(0) + c.on + "' shape-rendering='crispEdges' x='" + i % 5 * 120 + "' y='" + (i / 5 | 0) * 120 + "' width='120.6' height='120.6'/>";
    }).join("") + CELLS.map(function (c) {
      var t = c.s.split(" "), i = c.i;
      return "<svg class='tile" + c.on + "' data-i='" + i + "' x='" + (i % 5 * 120 - 1.5) + "' y='" + ((i / 5 | 0) * 120 - 1.5) + "' width='123' height='123' viewBox='-1.5 -1.5 123 123'><rect width='120' height='120' fill-opacity='0'/><g class='turn t-" + t[1] + "' data-turn='" + t[3] + "' style='transform:rotate(" + t[3] * 90 + "deg)'>" + "<g transform='translate(-1.5 -1.5) scale(1.025)'>" + SHAPES[t[2]] + "</g></g></svg>";
    }).join("") + "</svg>";
  if (still) return;
    var tiles = all(".tile", box), last = null, waved = 0;
    function turn(tile) {
      var g = one(".turn", tile);
      g.dataset.turn = +g.dataset.turn + 1;
      g.style.transform = "rotate(" + g.dataset.turn * 90 + "deg)";
    }
    /* One turn of every tile, spreading out from the given one. */
    function wave(from) {
      if (performance.now() - waved < 700) return;
      waved = performance.now();
      tiles.forEach(function (t) {
        var i = +t.dataset.i, far = Math.abs(i % 5 - from % 5) + Math.abs((i / 5 | 0) - (from / 5 | 0));
        setTimeout(function () { turn(t); }, far * 70);
      });
    }
    box.addEventListener("pointermove", function (e) {
      if (e.pointerType !== "mouse") return;
      var tile = e.target.closest(".tile");
      if (tile && tile !== last) turn(tile);
      last = tile;
    });
    box.addEventListener("pointerleave", function () { last = null; });
    box.addEventListener("click", function (e) { var t = e.target.closest(".tile"); wave(t ? +t.dataset.i : 5); });
    var cta = one(".btn", box.parentNode);
    if (cta) cta.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") wave(5); });
    /* One wave on arrival, then the poster rests until it is touched. */
    new IntersectionObserver(function (e, io) {
      if (!e[0].isIntersecting) return;
      io.disconnect(); wave(15);
    }, { threshold: 0.35 }).observe(box);
  });
  var paused = false;
  /* The crank: a wheel drives a piston. It makes one half turn when it first appears, then rests. */
  (function (svg) {
    if (!svg) return;
    var phone = matchMedia("(max-width:760px)"), part = {}, REST = 5.4, TIME = 1500;
    all("[data-m]", svg).forEach(function (p) { part[p.dataset.m] = p; });
    function draw(a) {
      var deg = a * 180 / Math.PI, x = 200 + 50 * Math.cos(a), y = 122 + 50 * Math.sin(a), end = x + Math.sqrt(176400 - (y - 100) * (y - 100));
      part.wheel.setAttribute("transform", "translate(200 122) rotate(" + (deg + 45) + ")");
      part.rod.setAttribute("transform", "translate(" + x + " " + y + ") rotate(" + Math.atan2(100 - y, end - x) * 180 / Math.PI + ")");
      part.piston.setAttribute("transform", "translate(" + end + " 0)");
      /* The piston carries a toothed rack; the gear turns by exactly the distance the rack moves. */
      part.gear.setAttribute("transform", "rotate(" + (90 - (end - 840.97) / 66.36 * 180 / Math.PI) + ")");
      /* Three bars of unequal length slide along their own diagonal, each at its own pace. */
      [[part.bar1, 46, 0.5], [part.bar2, -34, 0.8], [part.bar3, 26, 1.1]].forEach(function (b) { var s = b[1] * Math.sin(a * b[2]); b[0].setAttribute("transform", "translate(" + -s + " " + s + ")"); });
      part.disc.setAttribute("transform", "rotate(" + deg * 0.7 + ")");
    }
    function fit() { svg.setAttribute("viewBox", phone.matches ? "70 0 1092 200" : "0 0 1880 200"); }
    fit(); phone.addEventListener("change", fit);
    if (still) return;
    draw(REST - Math.PI);
    new IntersectionObserver(function (e, io) {
      if (!e[e.length - 1].isIntersecting) return;
      io.disconnect();
      if (paused) return draw(REST);
      var start = performance.now();
      requestAnimationFrame(function frame(time) {
        var k = Math.min(1, Math.max(0, (time - start) / TIME)), left = 1 - k;
        draw(REST - Math.PI * left * left * left);
        if (k < 1) requestAnimationFrame(frame);
      });
    }, { threshold: 0.5 }).observe(svg);
  })(one("[data-crank]"));
  if (still) return;

  /* One button stops everything that moves by itself. */
  var pause = one("[data-pause]");
  if (pause) pause.addEventListener("click", function () {
    paused = !paused;
    pause.setAttribute("aria-pressed", String(paused));
    beat(); /* also cancels the move that was already waiting */
  });

  /* Headline under the pointer: every letter is a poster tile. A plate with the same
     letter slams over it, from above and below in turn, and drops back after a moment. */
  function flaps(el) {
    el.setAttribute("aria-label", el.textContent.replace(/\s+/g, " ").trim());
    all("span", el).forEach(function (line) {
      var text = line.textContent, node = line.firstChild, size = parseFloat(getComputedStyle(line).fontSize), range = document.createRange();
      var left = text.split("").map(function (_, i) { range.setStart(node, i); range.setEnd(node, i + 1); return range.getBoundingClientRect().left; });
      line.setAttribute("aria-hidden", "true");
      line.textContent = "";
      text.split("").forEach(function (ch) {
        if (ch === " ") return line.append(" ");
        var l = document.createElement("i");
        l.className = "flap"; l.dataset.ch = ch; l.textContent = ch;
        line.append(l);
      });
      /* Separate boxes lose kerning: put every letter back where it stood. */
      var at = -1;
      text.split("").forEach(function (ch, i) {
        if (ch === " ") return;
        var l = all(".flap", line)[++at], gap = left[i] - l.getBoundingClientRect().left;
        if (Math.abs(gap) > 0.1) l.style.marginLeft = gap / size + "em";
      });
    });
    var letters = all(".flap", el), last = -1;
    function hit(i, hold) {
      var l = letters[i];
      clearTimeout(l._drop);
      l.classList.add("is-hit");
      if (hold) l._drop = setTimeout(function () { l.classList.remove("is-hit"); }, hold);
    }
    function release() { last = -1; }
    el.addEventListener("pointermove", function (e) {
      if (e.pointerType !== "mouse") return;
      var l = e.target.closest(".flap"), i = letters.indexOf(l);
      if (i === last) return;
      if (i < 0) return release();
      /* A fast pointer skips letters: catch up along the same line. */
      if (last > -1 && letters[last].parentNode === l.parentNode) {
        for (var n = last, step = i > last ? 1 : -1; n !== i; n += step) hit(n, 260);
      } else release();
      hit(last = i, 400);
    });
    el.addEventListener("pointerleave", release);
    /* A click or a tap sends one wave through the whole headline. */
    el.addEventListener("click", function () { letters.forEach(function (_, i) { setTimeout(function () { hit(i, 320); }, i * 28); }); });
  }

  /* Arrivals: a short, soft step up. Nothing is ever hidden while it waits, and headings,
     prices and buttons do not take part, so the page can be read at any scroll speed. */
  var eye = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      eye.unobserve(e.target);
      e.target.animate([{ opacity: 0.55, transform: "translateY(14px)" }, { opacity: 1, transform: "none" }], { duration: 260, easing: "ease-out" });
    });
  });
  all(".faq details, .works li, .extras li").forEach(function (el) {
    if (el.getBoundingClientRect().top > innerHeight) eye.observe(el);
  });

  /* Section change */
  all("main > section").forEach(function (section, i, list) {
    if (!i || section.hidden) return;
    var before = section.previousElementSibling;
    while (before && before.hidden) before = before.previousElementSibling;
    var was = before && getComputedStyle(before).backgroundColor;
    if (!was || was === getComputedStyle(section).backgroundColor || section.classList.contains("works-strip") || before.classList.contains("works-strip")) return;
    if (section.getBoundingClientRect().top < innerHeight) return;
    var teeth = document.createElement("span");
    teeth.className = "teeth"; teeth.setAttribute("aria-hidden", "true"); teeth.style.setProperty("--was", was);
    teeth.innerHTML = new Array(9).join("<b></b>");
    section.prepend(teeth);
    new IntersectionObserver(function (e, io) { if (e[0].isIntersecting) { teeth.classList.add("is-up"); io.disconnect(); } }, { rootMargin: "0px 0px -8% 0px" }).observe(section);
  });

  /* Drawings at the top of inner pages slide in along their own angle */
  all(".page-head svg .cr, .page-head svg .iv").forEach(function (p, i) {
    p.animate([{ transform: "translate(-120px,120px)" }, { transform: "none" }], { duration: 600, delay: i * 50, easing: SOFT, fill: "backwards" });
  });

  /* Hero ------------------------------------------------------------------------ */
  var title = one(".hero .block"), art = one(".hero-art"), machine = one("[data-machine]");
  /* The headline is there from the first paint; only its answer to the pointer waits for the font. */
  if (title) (document.fonts && document.fonts.ready || Promise.resolve()).then(function () { flaps(title); });

  var beat = function () {};
  if (machine) {
    var part = function (n) { return all("[data-part='" + n + "']", machine); };
    var pieces = all("[data-mark] path", machine), onScreen = true, timer = 0, turn = 0, count = 0;
    var assemble = function (delay) {
      pieces.forEach(function (p) {
        var o = p.dataset.off.split(",");
        p.animate([{ transform: "translate(" + o[0] * 14 + "px," + o[1] * 14 + "px)" }, { transform: "none" }], { duration: 800, delay: delay, easing: SOFT, fill: "backwards" });
      });
    };
    var spread = function (on) {
      pieces.forEach(function (p) { var o = p.dataset.off.split(","); p.style.transform = on ? "translate(" + o[0] * 4 + "px," + o[1] * 4 + "px)" : ""; });
    };
    var flip = function (el, on, value) { el.style.transform = on ? value : ""; };
    var ell = part("ell")[0], dial = part("dial")[0], disc = part("disc")[0], bars = part("bars")[0];
    /* One part at a time, with a long rest in between. */
    var moves = [
      function () { turn += 45; dial.style.transform = "rotate(" + turn + "deg)"; },
      function (on) { flip(disc, on, "translateY(222px)"); },
      /* The nested lines repeat every 22 units, so one step looks like endless travel. */
      function () { ell.animate([{ transform: "none" }, { transform: "translate(22px,22px)" }], { duration: 1100, easing: SOFT }); },
      function (on) { flip(bars, on, "translateX(60px)"); }
    ];
    beat = function () {
      clearTimeout(timer);
      if (paused || !onScreen || document.hidden) return;
      timer = setTimeout(function () {
        moves[count % moves.length]((count / moves.length | 0) % 2 === 0);
        count++;
        beat();
      }, 3200);
    };
    assemble(0);
    beat();
    new IntersectionObserver(function (e) { onScreen = e[e.length - 1].isIntersecting; beat(); }).observe(art);
    document.addEventListener("visibilitychange", function () { beat(); });
    art.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") spread(true); });
    art.addEventListener("pointerleave", function () { spread(false); });
  }
})();
