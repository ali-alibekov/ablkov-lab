/* Block text reveal for [data-reveal] headings (text only), adapted from the
   OriginKit component of the same name to plain JavaScript. Without JavaScript
   the heading is shown as it is; with reduced motion it only fades. */
(function () {
  "use strict";

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  var each = function (s, fn) { Array.prototype.forEach.call(document.querySelectorAll(s), fn); };

  /* Block text reveal --------------------------------------------------- */
  var SPAN = 900, STAGGER = 70, COVER = 0.42, EASE = "cubic-bezier(.23,1,.32,1)";

  function play(el) {
    if (el._reveal) el._reveal();
    el.classList.remove("is-waiting");
    if (!el.animate) return;
    if (reduced.matches) { el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: "ease" }); return; }

    var text = el.textContent, words = [], lines = [], width = window.innerWidth, timer;
    el.textContent = "";
    text.trim().split(/\s+/).forEach(function (w, i) {
      if (i) el.appendChild(document.createTextNode(" "));
      var s = document.createElement("span");
      s.className = "rv-word"; s.textContent = w;
      el.appendChild(s); words.push(s);
    });
    words.forEach(function (s) {
      var line = lines[lines.length - 1], top = s.offsetTop;
      if (!line || Math.abs(line.top - top) > 2) lines.push(line = { top: top, left: s.offsetLeft, h: s.offsetHeight, words: [] });
      line.right = s.offsetLeft + s.offsetWidth;
      line.words.push(s);
    });
    lines.forEach(function (line, i) {
      var bar = document.createElement("span"), delay = i * STAGGER;
      bar.className = "rv-bar"; bar.setAttribute("aria-hidden", "true");
      bar.style.cssText = "left:" + (line.left - 2) + "px;top:" + line.top + "px;width:" + (line.right - line.left + 4) + "px;height:" + line.h + "px";
      el.appendChild(bar);
      bar.animate([
        { transform: "scaleX(0)", transformOrigin: "0 50%", easing: EASE, offset: 0 },
        { transform: "scaleX(1)", transformOrigin: "0 50%", easing: "step-end", offset: COVER },
        { transform: "scaleX(1)", transformOrigin: "100% 50%", easing: EASE, offset: COVER },
        { transform: "scaleX(0)", transformOrigin: "100% 50%", offset: 1 }
      ], { duration: SPAN, delay: delay });
      line.words.forEach(function (s) {
        s.animate([{ opacity: 0 }, { opacity: 0 }], { duration: SPAN * COVER, delay: delay, fill: "backwards" });
      });
    });

    /* Put the plain text back, so later resizes wrap normally. */
    function done() {
      clearTimeout(timer);
      window.removeEventListener("resize", onResize);
      el.textContent = text; el._reveal = null;
    }
    function onResize() { if (window.innerWidth !== width) done(); }
    window.addEventListener("resize", onResize);
    timer = setTimeout(done, SPAN + STAGGER * lines.length);
    el._reveal = done;
  }

  function initReveal() {
    if (!("IntersectionObserver" in window)) return;
    /* Starts as soon as a heading enters the screen, so the last one on a page is never stuck hidden. */
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { io.unobserve(e.target); play(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    /* On a slow connection the heading may already have been read: do not hide it again. */
    var paint = performance.getEntriesByName("first-contentful-paint")[0];
    var late = paint && performance.now() - paint.startTime > 250;
    each("[data-reveal]", function (el) {
      if (late && el.getBoundingClientRect().top < window.innerHeight) return;
      el.classList.add("is-waiting"); io.observe(el);
    });
  }

  initReveal();

  window.Effects = { replay: function () { each("[data-reveal]", play); } };
})();
