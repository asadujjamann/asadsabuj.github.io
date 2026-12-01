/* Very Izzi design preview - small vanilla helpers, no libraries. */
(function () {
  "use strict";

  /* ---- demo notice ---- */
  var bar = document.querySelector("[data-demo-bar]");
  if (bar) {
    try { if (sessionStorage.getItem("vi-demo-hidden") === "1") bar.hidden = true; } catch (e) {}
    var close = bar.querySelector("button");
    if (close) {
      close.addEventListener("click", function () {
        bar.hidden = true;
        try { sessionStorage.setItem("vi-demo-hidden", "1"); } catch (e) {}
      });
    }
  }

  /* ---- mobile nav ---- */
  var toggle = document.querySelector("[data-nav-toggle]");
  var nav = document.querySelector("[data-nav]");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  /* ---- sticky header shadow ---- */
  var header = document.querySelector(".site-header");
  if (header) {
    var onScroll = function () {
      header.classList.toggle("is-stuck", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---- reading progress (post pages) ---- */
  var progress = document.querySelector("[data-progress]");
  var article = document.querySelector("[data-article]");
  if (progress && article) {
    var tick = function () {
      var top = article.offsetTop;
      var height = article.offsetHeight - window.innerHeight;
      var pct = height > 0 ? ((window.scrollY - top) / height) * 100 : 0;
      progress.style.width = Math.min(100, Math.max(0, pct)) + "%";
    };
    tick();
    window.addEventListener("scroll", tick, { passive: true });
    window.addEventListener("resize", tick);
  }

  /* ---- highlight the current section in the jump box ---- */
  var links = Array.prototype.slice.call(document.querySelectorAll("[data-jump] a"));
  if (links.length && "IntersectionObserver" in window) {
    var targets = links
      .map(function (a) { return document.querySelector(a.getAttribute("href")); })
      .filter(Boolean);

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (a) {
          a.classList.toggle("is-active", a.getAttribute("href") === "#" + entry.target.id);
        });
      });
    }, { rootMargin: "-90px 0px -65% 0px", threshold: 0 });

    targets.forEach(function (t) { observer.observe(t); });
  }

  /* ---- signup form is a demo only ---- */
  Array.prototype.forEach.call(document.querySelectorAll("[data-demo-form]"), function (form) {
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var note = form.parentNode.querySelector("[data-form-note]");
      if (note) note.textContent = "This is a design preview, so nothing was sent. On the real site this adds the reader to your list.";
      form.reset();
    });
  });
})();

/* ---- archive theme filter ---- */
(function () {
  "use strict";
  var bar = document.querySelector("[data-filterbar]");
  var grid = document.querySelector("[data-filter-grid]");
  if (!bar || !grid) return;
  var empty = document.querySelector("[data-empty]");
  var cards = Array.prototype.slice.call(grid.querySelectorAll("[data-tags]"));

  bar.addEventListener("click", function (ev) {
    var btn = ev.target.closest("[data-filter]");
    if (!btn) return;
    var want = btn.getAttribute("data-filter");

    Array.prototype.forEach.call(bar.querySelectorAll("[data-filter]"), function (b) {
      b.classList.toggle("is-on", b === btn);
      b.setAttribute("aria-pressed", b === btn ? "true" : "false");
    });

    var shown = 0;
    cards.forEach(function (c) {
      var ok = want === "all" || (" " + c.getAttribute("data-tags") + " ").indexOf(" " + want + " ") > -1;
      c.hidden = !ok;
      if (ok) shown++;
    });
    if (empty) empty.hidden = shown !== 0;
  });
})();
