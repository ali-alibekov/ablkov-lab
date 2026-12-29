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
  build.classList.add("is-live");
  var stage = build.querySelector(".build-stage");
  var steps = Array.prototype.slice.call(build.querySelectorAll("li")), queued = false;
  var parts = Array.prototype.map.call(build.querySelectorAll("[data-t]"), function (el) {
    var t = el.dataset.t.split(",");
    return { el: el, from: +t[0], span: t[1] - t[0], last: -1 };
  });
  function draw() {
    queued = false;
    /* The lit step is the one at this line: on phones, the middle of the room left under the drawing. */
    var line = innerWidth > 760 ? innerHeight * 0.62 : (parseFloat(getComputedStyle(stage).top) + stage.offsetHeight + innerHeight) / 2, at = 0;
    steps.forEach(function (li) {
      var r = li.getBoundingClientRect();
      at += Math.max(0, Math.min(1, (line - r.top) / r.height));
    });
    /* The frame never arrives empty: the page blocks are already there. */
    at = Math.max(0.3, at);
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
