/* Price calculator: four steps, then an estimate. Options and prices: CALC in data.js.
   The choice travels to the contact form in the address, as a list of option ids. */
var Estimate = (function () {
  "use strict";
  var SIZES = ["one", "five", "ten"];

  function euro(n) { return "\u20ac" + String(n).replace(/\B(?=(\d{3})+$)/g, ","); }

  /* ids -> what it adds up to. Returns null when a required choice is missing. */
  function from(ids) {
    var size = SIZES.filter(function (s) { return ids.indexOf(s) > -1; })[0], open = !size;
    var total = 0, lines = [], quoted = [], complete = true;
    CALC.forEach(function (step) {
      step.groups.forEach(function (g) {
        var on = g.options.filter(function (o) { return ids.indexOf(o.id) > -1; });
        if (!g.many && on.length !== 1) complete = false;
        on.forEach(function (o) {
          if (o.quote) { quoted.push(o.name); lines.push({ group: g, option: o, value: "Quoted separately" }); return; }
          var add = Array.isArray(o.price) ? o.price[Math.max(0, SIZES.indexOf(size))] : o.price;
          total += add;
          lines.push({ group: g, option: o, value: add ? (g.id === "size" ? euro(add) : "+ " + euro(add)) : "Included" });
        });
      });
    });
    if (!complete) return null;
    /* Without a page count there is no base price, so no sum either. */
    if (open) lines.forEach(function (l) { l.value = l.option.quote ? l.value : ""; });
    return {
      lines: lines, quoted: quoted, price: open ? "" : euro(total),
      /* The studio reads English, the visitor reads the page language. */
      summary: lines.map(function (l) { return l.option.say || l.option.name; }).join(", "),
      shown: lines.map(function (l) { return t(l.option.say || l.option.name); }).join(", ")
    };
  }
  return { from: from };
})();

(function () {
  "use strict";
  var box = document.querySelector("[data-calc]");
  if (!box) return;
  var last = CALC.length, step = 0, reached = 0;

  function make(tag, cls, text) {
    var el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text) el.textContent = text;
    return el;
  }

  var nav = make("ol", "calc-nav"), form = make("form", "calc-form");
  form.noValidate = true;
  var tabs = CALC.map(function (s) { return s.title; }).concat("Price").map(function (title, i) {
    var li = make("li"), b = make("button", "", t(title));
    b.type = "button";
    b.addEventListener("click", function () { show(i); });
    li.appendChild(b); nav.appendChild(li);
    return b;
  });

  var steps = CALC.map(function (s) {
    var wrap = make("div", "calc-step");
    s.groups.forEach(function (g) {
      var set = make("fieldset"), err = make("p", "calc-err");
      var legend = make("legend", "", t(g.label));
      legend.tabIndex = -1;
      set.appendChild(legend);
      err.id = "calc-" + g.id + "-err"; err.setAttribute("role", "alert");
      if (g.hint) set.appendChild(make("p", "soft", t(g.hint)));
      var list = make("div", "calc-options");
      g.options.forEach(function (o) {
        var label = make("label"), input = make("input"), text = make("span");
        input.type = g.many ? "checkbox" : "radio";
        input.name = "calc-" + g.id; input.value = o.id;
        input.setAttribute("aria-describedby", err.id);
        input.addEventListener("change", function () { err.textContent = ""; });
        text.appendChild(make("b", "", t(o.name)));
        if (o.text) text.appendChild(make("small", "", t(o.text)));
        if (o.quote && g.many) text.appendChild(make("small", "", t("Quoted separately.")));
        label.appendChild(input); label.appendChild(text); list.appendChild(label);
      });
      set.appendChild(list); set.appendChild(err); wrap.appendChild(set);
    });
    form.appendChild(wrap);
    return wrap;
  });
  var result = make("div", "calc-step calc-result");
  form.appendChild(result); steps.push(result);

  var bar = make("div", "btns"), back = make("button", "btn", t("Back")), next = make("button", "btn btn-primary", t("Continue"));
  back.type = "button";
  bar.appendChild(back); bar.appendChild(next); form.appendChild(bar);
  box.appendChild(nav); box.appendChild(form);

  function ids() {
    return Array.prototype.map.call(form.querySelectorAll("input:checked"), function (i) { return i.value; });
  }
  /* First group in a step that still needs an answer. */
  function missing(i) {
    var picked = ids();
    return CALC[i].groups.filter(function (g) {
      return !g.many && !g.options.some(function (o) { return picked.indexOf(o.id) > -1; });
    });
  }

  function draw() {
    var picked = ids(), e = Estimate.from(picked);
    result.textContent = "";
    if (!e) return;
    var h = make("h3", "", t(e.price ? "Your website starts from" : "This one needs a quote"));
    h.tabIndex = -1;
    result.appendChild(h);
    if (e.price) result.appendChild(make("p", "calc-total", t(e.price)));
    var note = t(e.price ? "This is an estimate. You get a final quote once the scope is agreed." : "Send us your choices and we will work out the price with you.");
    if (e.price && e.quoted.length) note = t("Not in this sum, quoted separately:") + " " + e.quoted.map(t).join(", ") + ". " + note;
    result.appendChild(make("p", "", note));
    var list = make("ul", "calc-lines");
    e.lines.forEach(function (l) {
      var li = make("li"), name = make("span");
      if (!l.group.many) name.appendChild(make("small", "", t(l.group.label)));
      name.appendChild(document.createTextNode(t(l.option.name)));
      li.appendChild(name); li.appendChild(make("span", "", t(l.value))); list.appendChild(li);
    });
    result.appendChild(list);
    var go = make("a", "btn btn-primary", t("Continue to the form"));
    go.href = "contact.html?service=Web%20Development&estimate=" + picked.join(".");
    var again = make("button", "btn", t("Start over"));
    again.type = "button";
    again.addEventListener("click", function () { form.reset(); reached = 0; show(0); });
    var row = make("div", "btns");
    row.appendChild(go); row.appendChild(again); result.appendChild(row);
  }

  function show(i, quiet) {
    /* Never skip past a question without an answer. */
    for (var s = 0; s < i; s++) {
      var gaps = missing(s);
      if (gaps.length) {
        if (s !== step) paint(s);
        gaps.forEach(function (g) { document.getElementById("calc-" + g.id + "-err").textContent = t("Choose one option to continue."); });
        form.querySelector("[name='calc-" + gaps[0].id + "']").focus();
        return;
      }
    }
    if (i === last) draw();
    paint(i);
    if (quiet) return;
    var top = box.getBoundingClientRect().top;
    if (top < 0 || top > innerHeight * .6) box.scrollIntoView({ block: "start" });
    steps[i].querySelector("legend, h3").focus({ preventScroll: true });
  }
  function paint(i) {
    step = i; reached = Math.max(reached, i);
    steps.forEach(function (el, n) { el.hidden = n !== i; });
    tabs.forEach(function (b, n) {
      b.disabled = n > reached;
      if (n === i) b.setAttribute("aria-current", "step"); else b.removeAttribute("aria-current");
    });
    back.hidden = i === 0;
    next.hidden = i === last;
    next.textContent = t(i === last - 1 ? "See the price" : "Continue");
  }

  back.addEventListener("click", function () { show(step - 1); });
  form.addEventListener("submit", function (e) { e.preventDefault(); if (step < last) show(step + 1); });
  form.reset();
  show(0, true);
  document.getElementById("calculator").hidden = false;
  document.querySelector(".calc-link").hidden = false;
})();
