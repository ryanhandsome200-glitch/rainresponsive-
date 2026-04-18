(function () {
  "use strict";

  document.querySelectorAll('.has-mega > a[href="#"]').forEach(function (pillarsLink) {
    pillarsLink.addEventListener("click", function (e) {
      e.preventDefault();
    });
  });

  var nav = document.querySelector(".primary-nav");
  var toggle = document.querySelector(".nav-toggle");

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        if (window.matchMedia("(max-width: 960px)").matches) {
          nav.classList.remove("is-open");
          toggle.setAttribute("aria-expanded", "false");
        }
      });
    });
  }

  function animateValue(el, end, duration) {
    var start = 0;
    var startTime = null;
    function step(ts) {
      if (!startTime) startTime = ts;
      var p = Math.min((ts - startTime) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      var current = Math.floor(eased * (end - start) + start);
      el.textContent = formatNum(current, end);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function formatNum(n, ref) {
    if (ref >= 1000000) {
      return (n / 1000000).toFixed(n >= 10000000 ? 0 : 1).replace(/\.0$/, "") + "M+";
    }
    if (ref >= 1000) {
      return (n / 1000).toFixed(n >= 10000 ? 0 : 1).replace(/\.0$/, "") + "K+";
    }
    return String(n) + (ref >= 100 ? "+" : "");
  }

  var counters = document.querySelectorAll("[data-counter]");
  if (counters.length && "IntersectionObserver" in window) {
    var obs = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          var end = parseInt(el.getAttribute("data-counter"), 10);
          if (isNaN(end)) return;
          obs.unobserve(el);
          animateValue(el, end, 1400);
        });
      },
      { threshold: 0.3 }
    );
    counters.forEach(function (c) {
      obs.observe(c);
    });
  }

  document.querySelectorAll(".accordion").forEach(function (acc) {
    var btn = acc.querySelector(".accordion-trigger");
    var panel = acc.querySelector(".accordion-panel");
    if (!btn || !panel) return;
    btn.addEventListener("click", function () {
      var open = acc.classList.toggle("is-open");
      panel.classList.toggle("is-open", open);
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  });

  var cookie = document.querySelector(".cookie-banner");
  var accept = document.querySelector("[data-cookie-accept]");
  if (cookie && accept) {
    try {
      if (!localStorage.getItem("rain_cookie_consent")) {
        cookie.classList.add("is-visible");
      }
    } catch (e) {
      cookie.classList.add("is-visible");
    }
    accept.addEventListener("click", function () {
      try {
        localStorage.setItem("rain_cookie_consent", "1");
      } catch (e) {}
      cookie.classList.remove("is-visible");
    });
  }

  document.querySelectorAll('form[data-static="1"]').forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      alert(
        "This is a static preview. Connect forms to Fluent Forms / backend per RAIN Phase 1 deployment."
      );
    });
  });

  document.querySelectorAll("form[data-multi-step]").forEach(function (form) {
    var steps = form.querySelectorAll(".form-step");
    var bar = form.querySelector(".progress-bar");
    var btnNext = form.querySelector('[data-step-next]');
    var btnBack = form.querySelector('[data-step-back]');
    var idx = 0;

    function showStep(i) {
      steps.forEach(function (s, j) {
        s.hidden = j !== i;
      });
      if (bar) bar.style.width = steps.length <= 1 ? "100%" : i === 0 ? "50%" : "100%";
      if (btnBack) btnBack.hidden = i === 0;
      if (btnNext) {
        btnNext.textContent = i === steps.length - 1 ? "Submit application" : "Continue";
        btnNext.type = i === steps.length - 1 ? "submit" : "button";
      }
      idx = i;
    }

    if (btnNext) {
      btnNext.addEventListener("click", function () {
        if (btnNext.type === "submit") return;
        if (idx < steps.length - 1) showStep(idx + 1);
      });
    }
    if (btnBack) {
      btnBack.addEventListener("click", function () {
        if (idx > 0) showStep(idx - 1);
      });
    }
    showStep(0);
  });
})();
