/* ABLKOV LAB - site behaviour. Content comes from data.js. */
(function () {
  "use strict";

  var $ = function (s, root) { return (root || document).querySelector(s); };
  var $$ = function (s, root) { return Array.prototype.slice.call((root || document).querySelectorAll(s)); };

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function tx(value) { return esc(t(value)); }
  function fill(name, html) {
    $$("[data-render='" + name + "']").forEach(function (el) { el.innerHTML = html; });
  }

  /* Navigation ---------------------------------------------------------- */
  function initNav() {
    var toggle = $("[data-nav-toggle]"), menu = $("[data-mobile-menu]");
    if (!toggle || !menu) return;
    function set(open) {
      menu.classList.toggle("open", open);
      document.body.classList.toggle("menu-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.textContent = t(open ? "Close" : "Menu");
    }
    toggle.addEventListener("click", function () { set(!menu.classList.contains("open")); });
    menu.addEventListener("click", function (e) { if (e.target.closest("a")) set(false); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menu.classList.contains("open")) { set(false); toggle.focus(); }
    });
    window.matchMedia("(min-width:1001px)").addEventListener("change", function (m) { if (m.matches) set(false); });
  }

  /* Packages ------------------------------------------------------------ */
  function price(value) {
    return '<p class="price"><small>' + tx("Starting from") + "</small><strong>" + tx(value) + "</strong></p>";
  }
  function features(list) {
    return '<ul class="ticks">' + list.map(function (f) { return "<li>" + tx(f) + "</li>"; }).join("") + "</ul>";
  }
  function cta(service, pkg) {
    return '<a class="btn" href="contact.html?service=' + encodeURIComponent(service) + "&amp;package=" + encodeURIComponent(pkg.id) +
      '" aria-label="' + tx("Start a project") + ": " + tx(pkg.name) + '">' + tx("Start a project") + "</a>";
  }
  /* Services page: one line per package, the details are on the pricing page. */
  function picks(list) {
    return list.map(function (p) {
      return '<li><a href="pricing.html#' + encodeURIComponent(p.id) + '"><b>' + tx(p.name) + "</b><span>" + tx(p.desc) + "</span></a></li>";
    }).join("");
  }
  function cards(service, list) {
    return list.map(function (p) {
      return '<article class="card" id="' + esc(p.id) + '"><h3>' + tx(p.name) + "</h3>" + price(p.price) + '<p class="soft">' + tx(p.desc) + "</p>" +
        features(p.features) + cta(service, p) + "</article>";
    }).join("");
  }
  function lowest(list) {
    return list.reduce(function (a, b) {
      var n = function (p) { return Number(p.price.replace(/[^\d]/g, "")); };
      return n(b) < n(a) ? b : a;
    }).price;
  }

  function renderContent() {
    fill("web-picks", picks(WEB_PACKAGES));
    fill("video-picks", picks(VIDEO_PACKAGES));
    fill("web-lowest", tx(lowest(WEB_PACKAGES)));
    fill("video-lowest", tx(lowest(VIDEO_PACKAGES)));
    fill("web-cards", cards("Web Development", WEB_PACKAGES));
    fill("video-cards", cards("Video Production", VIDEO_PACKAGES));
    fill("web-from", tx("Starting from") + " " + tx(lowest(WEB_PACKAGES)));
    fill("video-from", tx("Starting from") + " " + tx(lowest(VIDEO_PACKAGES)));
    fill("web-note", tx(WEB_FOOTNOTE));
    fill("video-note", tx(VIDEO_FOOTNOTE));
    fill("pricing-note", tx(PRICING_NOTE));
    fill("digital-title", tx(DIGITAL_SOLUTIONS.title));
    fill("digital-desc", tx(DIGITAL_SOLUTIONS.desc));
    fill("digital-price", tx(DIGITAL_SOLUTIONS.price));
    fill("digital-cta", tx(DIGITAL_SOLUTIONS.cta));
    fill("digital-examples", DIGITAL_SOLUTIONS.examples.map(function (e) { return "<li>" + tx(e) + "</li>"; }).join(""));
    fill("extras", EXTRAS.map(function (e) {
      return "<li><span>" + tx(e.name) + "</span><span>" + tx("from") + " " + tx(e.price) + "</span></li>";
    }).join(""));
    fill("process", PROCESS.map(function (s) {
      return '<li class="step"><b aria-hidden="true">' + esc(s.num) + "</b><h3>" + tx(s.title) + "</h3><p>" + tx(s.desc) + "</p></li>";
    }).join(""));
    $$("[data-email]").forEach(function (a) { a.href = "mailto:" + SITE.email; a.textContent = SITE.email; });
    $$("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

    /* Selected work: a list whose rows open a picture. */
    var work = $("[data-work]");
    if (work && PROJECTS.length) {
      var row = function (p, i) {
        return '<span class="work-num" aria-hidden="true"><b>' + ("0" + (i + 1)).slice(-2) + '</b><i></i></span><span class="work-title">' + tx(p.title) + '</span><span class="work-meta">' + tx(p.type) + "</span>" +
          '<img class="work-thumb" src="' + esc(asset(p.image)) + '" width="1440" height="900" loading="lazy" decoding="async" alt="">';
      };
      fill("projects", PROJECTS.map(function (p, i) {
        return "<li>" + (p.link ? '<a class="work-row" href="' + esc(p.link) + '">' + row(p, i) + "</a>"
          : '<button class="work-row" type="button" aria-haspopup="dialog">' + row(p, i) + "</button>") + "</li>";
      }).join(""));
      fill("previews", PROJECTS.map(function (p, i) {
        return '<img class="' + (i ? "" : "is-on") + '" src="' + esc(asset(p.image)) + '" width="1440" height="900" loading="lazy" decoding="async" alt="">';
      }).join(""));
      work.hidden = false;
    }
  }

  /* Contact form -------------------------------------------------------- */
  function initForm() {
    var form = $("#contact-form");
    if (!form) return;
    var status = $(".status", form), chosen = $(".chosen", form), query = new URLSearchParams(location.search);

    function options(id, list) {
      form.elements[id].innerHTML = '<option value="">' + tx("Select an option") + "</option>" + list.map(function (o) {
        return '<option value="' + esc(o) + '">' + tx(o) + "</option>";
      }).join("");
    }
    var submit = $("[type=submit]", form);
    if (FORM_ENDPOINT) {
      submit.textContent = t("Send inquiry");
      $("[data-send-note]", form).innerHTML = tx("Delivered by Un-static, which keeps the inquiry on servers in Germany for 30 days.")
        .replace("Un-static", '<a href="https://un-static.com/" rel="nofollow">Un-static</a>');
    }

    options("service", SERVICE_OPTIONS);
    options("budget", BUDGET_OPTIONS);

    if (SERVICE_OPTIONS.indexOf(query.get("service")) > -1) form.elements.service.value = query.get("service");
    var pkg = WEB_PACKAGES.concat(VIDEO_PACKAGES).filter(function (p) { return p.id === query.get("package"); })[0];
    var sum = !pkg && window.Estimate && query.get("estimate") ? Estimate.from(query.get("estimate").split(".")) : null;
    if (sum) pkg = { name: "Calculator: " + sum.summary, price: sum.price };
    /* An estimate for a large site has no price yet. */
    function label(p) { return p.name + (p.price ? " (from " + p.price + ")" : " (price to be quoted)"); }
    if (pkg) {
      chosen.hidden = false;
      chosen.textContent = sum ? t("Your estimate:") + " " + (sum.price ? t("from") + " " + t(sum.price) : t("to be quoted")) + ". " + sum.shown + "."
        : t("Selected package:") + " " + t(pkg.name) + ", " + t("from") + " " + t(pkg.price);
      /* A different service means the package no longer applies. */
      form.elements.service.addEventListener("change", function () { pkg = null; chosen.hidden = true; });
    }

    function check(field) {
      var value = field.value.trim(), message = "";
      if (field.required && !value) message = field.dataset.empty;
      else if (field.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) message = t("Enter a full email address, like name@company.com.");
      field.closest(".fld").classList.toggle("bad", !!message);
      field.setAttribute("aria-invalid", String(!!message));
      $("#" + field.id + "-err").textContent = message;
      return !message;
    }
    var required = $$("[required]", form);
    required.forEach(function (f) {
      f.addEventListener(f.tagName === "SELECT" ? "change" : "input", function () {
        if (f.closest(".fld").classList.contains("bad")) check(f);
      });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var bad = required.filter(function (f) { return !check(f); });
      if (bad.length) { status.hidden = true; bad[0].focus(); return; }

      var v = function (n) { return form.elements[n].value.trim(); };
      var body = [
        "Name: " + v("name"), "Email: " + v("email"), "Service: " + v("service")
      ].concat(pkg ? ["Package: " + label(pkg)] : [], [
        "Estimated budget: " + v("budget"), "Preferred timeline: " + (v("timeline") || "Not specified"), "", "Project description:", v("description")
      ]).join("\r\n");
      var subject = "Project inquiry: " + v("service");

      function say(html) {
        status.hidden = false;
        status.innerHTML = html;
        var copy = $("[data-copy]", status);
        if (copy) copy.addEventListener("click", function () {
          navigator.clipboard.writeText("To: " + SITE.email + "\r\nSubject: " + subject + "\r\n\r\n" + body).then(
            function () { copy.textContent = t("Copied"); },
            function () { copy.textContent = t("Copy failed"); }
          );
        });
      }
      var mailto = "mailto:" + SITE.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
      var copyButton = '<button type="button" class="btn" data-copy>' + tx("Copy inquiry") + "</button>";

      /* Without a form service nothing is sent from here, so never claim that it was. */
      if (!FORM_ENDPOINT) {
        say("<p><strong>" + tx("Not sent yet.") + "</strong> " + tx("Your email app should open with this inquiry filled in. Press send there to deliver it.") + "</p>" +
          "<p>" + tx("Nothing opened? Copy the inquiry and email it to") + " " + esc(SITE.email) + ".</p>" + copyButton);
        location.href = mailto;
        return;
      }

      if (submit.disabled) return;
      submit.disabled = true;
      submit.textContent = t("Sending");
      status.hidden = true;
      var stop = new AbortController(), timer = setTimeout(function () { stop.abort(); }, 15000);
      fetch(FORM_ENDPOINT + "/ajax", {
        method: "POST", signal: stop.signal,
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: v("name"), email: v("email"), service: v("service"), "package": pkg ? label(pkg) : "",
          budget: v("budget"), timeline: v("timeline") || "Not specified", description: v("description"), website: v("website"),
          language: { nl: "Dutch", fr: "French" }[document.documentElement.lang] || "English"
        })
      }).then(function (r) { return r.json().then(function (d) { if (!r.ok || !d.success) throw new Error("refused"); }); }).then(function () {
        say("<p><strong>" + tx("Sent.") + "</strong> " + tx("Your inquiry is on its way. The reply will come to") + " " + esc(v("email")) + ".</p>");
        form.reset(); pkg = null; chosen.hidden = true;
      }).catch(function () {
        say("<p><strong>" + tx("We could not confirm that this was sent.") + "</strong> " + tx("What you wrote is still in the form. Try again, or email it to") + " " + esc(SITE.email) + ".</p>" +
          '<a class="btn" href="' + esc(mailto) + '">' + tx("Open in email") + "</a>" + copyButton);
      }).then(function () {
        clearTimeout(timer);
        submit.disabled = false;
        submit.textContent = t("Send inquiry");
      });
    });
  }

  /* Changing the language keeps the chosen package or estimate. */
  $$(".langs a").forEach(function (a) { a.addEventListener("click", function () { a.search = location.search; a.hash = location.hash; }); });

  /* The language list closes on a click elsewhere, on Escape and when focus leaves it. */
  $$("[data-langs]").forEach(function (box) {
    document.addEventListener("click", function (e) { if (!box.contains(e.target)) box.open = false; });
    box.addEventListener("focusout", function (e) { if (e.relatedTarget && !box.contains(e.relatedTarget)) box.open = false; });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && box.open) { box.open = false; $("summary", box).focus(); } });
  });

  initNav();
  renderContent();
  initForm();
})();
