/* ==========================================================================
   Al Marjan Island — Pitch Prototype
   Lenis smooth scroll + GSAP/ScrollTrigger reveals, stat counters,
   pinned-video crossfades, resilient video fallbacks.
   ========================================================================== */

(function () {
  "use strict";

  var root = document.documentElement;
  var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var isMobile = window.matchMedia("(max-width: 768px)").matches;
  var EASE = "expo.out"; // the one curve, reused everywhere

  root.classList.remove("no-js");
  if (prefersReducedMotion) root.classList.add("reduced-motion");

  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  /* ----------------------------------------------------------------------
     Video: lazy-load off-screen sources + graceful gradient fallback
     ------------------------------------------------------------------- */

  function wireVideo(video) {
    var showReady = function () { video.classList.add("is-ready"); };
    var showFallback = function () { video.classList.add("is-hidden"); };

    video.addEventListener("loadeddata", showReady);
    video.addEventListener("error", showFallback, true);

    // <source> with no real file also fails silently in some browsers;
    // give it a short grace period, then confirm playable state.
    setTimeout(function () {
      if (video.readyState === 0 && video.networkState === 3) showFallback();
    }, 2500);

    var playAttempt = function () {
      var p = video.play();
      if (p && typeof p.catch === "function") p.catch(function () { /* autoplay blocked — poster/gradient stands in */ });
    };

    if (video.hasAttribute("data-eager")) playAttempt();

    return { activate: function () {
      var source = video.querySelector("source[data-src]");
      if (source) {
        source.src = source.getAttribute("data-src");
        source.removeAttribute("data-src");
        video.preload = "auto";
        video.load();
      }
      playAttempt();
    }};
  }

  var videoControllers = new Map();
  document.querySelectorAll("[data-video]").forEach(function (video) {
    if (!video.hasAttribute("data-src") && video.querySelector("source[src]")) {
      video.setAttribute("data-eager", "");
    }
    videoControllers.set(video, wireVideo(video));
  });

  // load the hero video immediately (it's above the fold); defer the rest
  var heroVideo = document.querySelector("#hero [data-video]");
  if (heroVideo) videoControllers.get(heroVideo).activate();

  var lazyVideoObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      var video = entry.target;
      videoControllers.get(video).activate();
      lazyVideoObserver.unobserve(video);
    });
  }, { rootMargin: "60% 0px" });

  document.querySelectorAll("#beach [data-video], #rak [data-video]").forEach(function (video) {
    lazyVideoObserver.observe(video);
  });

  /* ----------------------------------------------------------------------
     Vimeo background embeds — same lazy-load + fade-in treatment as the
     self-hosted videos above, for sections using a hosted embed instead.
     ------------------------------------------------------------------- */

  var lazyEmbedObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      var wrapper = entry.target;
      var iframe = wrapper.querySelector("iframe[data-embed-src]");
      if (iframe) {
        var showReady = function () { wrapper.classList.add("is-ready"); };
        var showFallback = function () { wrapper.classList.add("is-hidden"); };

        // The iframe's own "load" fires even when the destination fails to
        // resolve (blocked host, deleted video, offline) — it just tells us
        // navigation finished, not that Vimeo actually rendered. Prefer the
        // Player API's real "play" event; fall back to "load" if the API
        // script itself didn't load, and always arm a timeout so a fully
        // broken embed still reveals the gradient instead of a blank box.
        var settled = false;
        var markReady = function () { if (!settled) { settled = true; showReady(); } };
        var markFallback = function () { if (!settled) { settled = true; showFallback(); } };

        if (window.Vimeo && window.Vimeo.Player) {
          var player = new window.Vimeo.Player(iframe);
          player.on("play", markReady);
          player.on("error", markFallback);
        } else {
          iframe.addEventListener("load", markReady);
        }
        iframe.addEventListener("error", markFallback);
        setTimeout(markFallback, 8000);

        iframe.src = iframe.getAttribute("data-embed-src");
        iframe.removeAttribute("data-embed-src");
      }
      lazyEmbedObserver.unobserve(wrapper);
    });
  }, { rootMargin: "60% 0px" });

  document.querySelectorAll("[data-embed]").forEach(function (wrapper) {
    lazyEmbedObserver.observe(wrapper);
  });

  /* ----------------------------------------------------------------------
     Smooth scroll (Lenis) — desktop + motion-ok only
     ------------------------------------------------------------------- */

  var lenis = null;
  if (!prefersReducedMotion && !isMobile && window.Lenis) {
    lenis = new Lenis({
      duration: 1.15,
      easing: function (t) { return 1 - Math.pow(1 - t, 4); }, // matches expo.out shape
      smoothWheel: true,
      touchMultiplier: 1.1
    });
    root.classList.add("has-smooth-scroll");

    lenis.on("scroll", function () {
      if (window.ScrollTrigger) ScrollTrigger.update();
    });

    var raf = function (time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);
  }

  /* ----------------------------------------------------------------------
     GSAP setup
     ------------------------------------------------------------------- */

  if (!window.gsap) return; // graceful no-op if CDN fails; page is still readable

  gsap.registerPlugin(ScrollTrigger);

  if (lenis) {
    gsap.ticker.add(function (time) { lenis.raf(time * 1000); });
    gsap.ticker.lagSmoothing(0);
  }

  ScrollTrigger.defaults({ markers: false });

  /* Smooth in-page nav (works with or without Lenis) */
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (e) {
      var id = link.getAttribute("href");
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      if (lenis) {
        lenis.scrollTo(target, { duration: 1.3 });
      } else {
        target.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
      }
      document.querySelector(".nav-links").classList.remove("is-open");
    });
  });

  var navToggle = document.querySelector("[data-nav-toggle]");
  if (navToggle) {
    navToggle.addEventListener("click", function () {
      document.querySelector(".nav-links").classList.toggle("is-open");
    });
  }

  /* ----------------------------------------------------------------------
     Reading progress rail
     ------------------------------------------------------------------- */

  var progressFill = document.querySelector("[data-progress-fill]");
  if (progressFill) {
    gsap.to(progressFill, {
      width: "100%",
      ease: "none",
      scrollTrigger: { start: "top top", end: "bottom bottom", scrub: 0.3 }
    });
  }

  /* ----------------------------------------------------------------------
     Active nav link tracking
     ------------------------------------------------------------------- */

  document.querySelectorAll("[data-panel][id]").forEach(function (panel) {
    var link = document.querySelector('[data-nav][href="#' + panel.id + '"]');
    if (!link) return;
    ScrollTrigger.create({
      trigger: panel,
      start: "top center",
      end: "bottom center",
      onToggle: function (self) { link.classList.toggle("is-active", self.isActive); }
    });
  });

  /* ----------------------------------------------------------------------
     Line-by-line reveals — one reused ease, staggered, triggered once
     ------------------------------------------------------------------- */

  document.querySelectorAll("[data-panel]").forEach(function (panel) {
    var lines = panel.querySelectorAll("[data-reveal-line]");
    if (!lines.length) return;

    if (prefersReducedMotion) {
      gsap.set(lines, { opacity: 1, y: 0 });
      return;
    }

    gsap.timeline({
      scrollTrigger: {
        trigger: panel,
        start: "top 70%",
        toggleActions: "play none none reverse"
      }
    }).to(lines, {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: EASE,
      stagger: 0.12
    });
  });

  /* ----------------------------------------------------------------------
     Animated stat counters — on viewport entry, once
     ------------------------------------------------------------------- */

  document.querySelectorAll("[data-stat]").forEach(function (stat) {
    var numEl = stat.querySelector("[data-count-num]");
    var target = parseFloat(stat.getAttribute("data-count-to"));
    var decimals = parseInt(stat.getAttribute("data-decimals") || "0", 10);
    var suffix = stat.getAttribute("data-suffix") || "";

    if (prefersReducedMotion) {
      numEl.textContent = target.toFixed(decimals) + suffix;
      return;
    }

    var counter = { val: 0 };
    ScrollTrigger.create({
      trigger: stat,
      start: "top 85%",
      once: true,
      onEnter: function () {
        gsap.to(counter, {
          val: target,
          duration: 1.6,
          ease: EASE,
          onUpdate: function () { numEl.textContent = counter.val.toFixed(decimals) + suffix; }
        });
      }
    });
  });

  /* ----------------------------------------------------------------------
     Media crossfades — soft dissolve at each panel's edges.
     No video is scroll-scrubbed; only opacity of the layer is scrubbed,
     and only on desktop where the pinned-panel effect actually applies.
     ------------------------------------------------------------------- */

  if (!isMobile) {
    var mediaPanels = document.querySelectorAll("[data-panel]");
    mediaPanels.forEach(function (panel, i) {
      var layer = panel.querySelector(".media-layer");
      if (!layer) return;

      var isFirst = i === 0;
      var isLast = i === mediaPanels.length - 1;

      if (!isFirst) {
        gsap.fromTo(layer, { opacity: 0 }, {
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: panel,
            start: "top bottom",
            end: "top 60%",
            scrub: true
          }
        });
      }

      if (!isLast) {
        gsap.to(layer, {
          opacity: 0,
          ease: "none",
          scrollTrigger: {
            trigger: panel,
            start: "bottom 40%",
            end: "bottom top",
            scrub: true
          }
        });
      }
    });
  }

  /* ----------------------------------------------------------------------
     Resize housekeeping
     ------------------------------------------------------------------- */

  window.addEventListener("resize", function () {
    ScrollTrigger.refresh();
  });
})();
