/* Home page: service panels, short price list and the page-building scene. */
(function () {
  "use strict";
  var panels = Array.prototype.slice.call(document.querySelectorAll(".panel"));
  function open(panel) { panels.forEach(function (p) { p.classList.toggle("is-open", p === panel); }); }
  panels.forEach(function (p) {
    p.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") open(p); });
    p.addEventListener("focus", function () { open(p); });
  });

  function list(name, packages) {
    var ul = document.querySelector("[data-costs='" + name + "']");
    if (!ul) return;
    packages.forEach(function (p) {
      var li = document.createElement("li"), a = document.createElement("a");
      a.href = "pricing.html#" + encodeURIComponent(p.id);
      [p.name, p.price].forEach(function (text) {
        var span = document.createElement("span");
        span.textContent = t(text);
        a.append(span, " ");
      });
      li.append(a);
      ul.append(li);
    });
  }
  list("web", WEB_PACKAGES);
  list("video", VIDEO_PACKAGES);

  /* A page being built: scroll position drives the drawing. */
  var build = document.querySelector("[data-build]");
  if (!build || matchMedia("(prefers-reduced-motion:reduce)").matches) return;
  var stage = build.querySelector(".build-stage");
  var steps = Array.prototype.slice.call(build.querySelectorAll("li")), queued = false;
  /* Phones pin the drawing and one step of text together. Held sideways there is no room for both: all is shown at once. */
  var narrow = matchMedia("(max-width:760px)"), low = matchMedia("(max-width:760px) and (max-height:479px)");
  var parts = Array.prototype.map.call(build.querySelectorAll("[data-t]"), function (el) {
    var t = el.dataset.t.split(",");
    return { el: el, from: +t[0], span: t[1] - t[0], last: -1 };
  });
  function progress() {
    if (narrow.matches) {
      var copy = steps[0].parentNode, box = build.getBoundingClientRect(), top = parseFloat(getComputedStyle(stage).top);
      var pinned = stage.offsetHeight + copy.offsetHeight, track = parseFloat(getComputedStyle(build, "::after").height) - pinned;
      return 0.4 + 2.5 * (1 - (box.bottom - top - pinned) / track);
    }
    /* Wider screens: the lit step is the one at this line. */
    var line = innerHeight * 0.62;
    return steps.reduce(function (sum, li) {
      var r = li.getBoundingClientRect();
      return sum + Math.max(0, Math.min(1, (line - r.top) / r.height));
    }, 0);
  }
  function draw() {
    queued = false;
    build.classList.toggle("is-live", !low.matches);
    /* The frame never arrives empty: the page blocks are already there. */
    var at = low.matches ? 3 : Math.max(0.3, progress());
    parts.forEach(function (p) {
      var t = Math.max(0, Math.min(1, (at - p.from) / p.span));
      if (t !== p.last) p.el.style.setProperty("--t", p.last = t);
    });
    var on = Math.min(steps.length - 1, Math.floor(at));
    steps.forEach(function (li, i) { li.classList.toggle("is-on", i === on); });
  }
  function queue() { if (!queued) { queued = true; requestAnimationFrame(draw); } }
  addEventListener("scroll", queue, { passive: true });
  addEventListener("resize", queue);
  draw();
})();
