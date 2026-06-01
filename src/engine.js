/* ============================================================
   CrowdFX — cinematic engine for Crowd R&D Labs (deep-space build)
   Vanilla JS. Exposes window.CrowdFX.
   - Magnetic custom cursor
   - Deep-space starfield (depth + parallax + drift)  → createSpace
   - Particle constellation field (legacy)            → createField
   - 3D pointer tilt for cards                         → [data-tilt]
   - Scroll reveal + depth parallax + scrub + counters
   ============================================================ */
(function () {
  const PALETTE = { blue: "#0044D8", orange: "#FE5C0E", amber: "#FFBA00", white: "#FFFFFF", sky: "#7fa0ff" };
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isTouch = window.matchMedia("(pointer: coarse)").matches;

  /* ---------- pointer state (shared) ---------- */
  const pointer = { x: innerWidth / 2, y: innerHeight / 2, nx: 0, ny: 0, down: false, active: false };
  window.addEventListener("pointermove", (e) => {
    pointer.x = e.clientX; pointer.y = e.clientY; pointer.active = true;
    pointer.nx = (e.clientX / innerWidth - 0.5) * 2;   // -1..1
    pointer.ny = (e.clientY / innerHeight - 0.5) * 2;
  }, { passive: true });
  window.addEventListener("pointerdown", () => pointer.down = true);
  window.addEventListener("pointerup", () => pointer.down = false);

  /* shared scroll position */
  let scrollY = window.scrollY || 0;

  /* ============================================================
     CUSTOM CURSOR — dot + lagging ring, magnetic, grows on hover
     ============================================================ */
  function initCursor() {
    if (isTouch) return;
    const ring = document.createElement("div");
    const dot = document.createElement("div");
    ring.className = "fx-cursor-ring"; dot.className = "fx-cursor-dot";
    document.body.appendChild(ring); document.body.appendChild(dot);
    document.documentElement.classList.add("fx-has-cursor");

    let rx = pointer.x, ry = pointer.y, scale = 1, targetScale = 1, label = "";
    const labelEl = document.createElement("span");
    labelEl.className = "fx-cursor-label"; ring.appendChild(labelEl);

    function hoverable(el) { return el.closest('a,button,[data-cursor],[data-magnetic],input,textarea'); }
    document.addEventListener("pointerover", (e) => {
      const h = hoverable(e.target);
      if (h) {
        targetScale = h.getAttribute("data-cursor") === "view" ? 3.2 : 2.1;
        label = h.getAttribute("data-cursor-label") || "";
        labelEl.textContent = label;
        ring.classList.toggle("fx-cursor-filled", !!label);
      } else { targetScale = 1; label = ""; labelEl.textContent = ""; ring.classList.remove("fx-cursor-filled"); }
    });

    function loop() {
      rx += (pointer.x - rx) * 0.18; ry += (pointer.y - ry) * 0.18;
      scale += (targetScale - scale) * 0.15;
      dot.style.transform = `translate(${pointer.x}px, ${pointer.y}px)`;
      ring.style.transform = `translate(${rx}px, ${ry}px) scale(${scale})`;
      requestAnimationFrame(loop);
    }
    loop();
  }

  /* ============================================================
     MAGNETIC elements — pull toward cursor when near
     ============================================================ */
  function initMagnetic() {
    if (isTouch) return;
    const els = [...document.querySelectorAll("[data-magnetic]")];
    els.forEach((el) => {
      const strength = parseFloat(el.getAttribute("data-magnetic")) || 0.35;
      let raf = null, tx = 0, ty = 0, cx = 0, cy = 0;
      function move(e) {
        const r = el.getBoundingClientRect();
        const mx = e.clientX - (r.left + r.width / 2);
        const my = e.clientY - (r.top + r.height / 2);
        tx = mx * strength; ty = my * strength;
        if (!raf) raf = requestAnimationFrame(anim);
      }
      function anim() {
        cx += (tx - cx) * 0.2; cy += (ty - cy) * 0.2;
        el.style.transform = `translate(${cx}px, ${cy}px)`;
        if (Math.abs(tx - cx) > 0.1 || Math.abs(ty - cy) > 0.1) raf = requestAnimationFrame(anim);
        else raf = null;
      }
      function leave() { tx = 0; ty = 0; if (!raf) raf = requestAnimationFrame(anim); }
      const area = el.closest("[data-magnetic-area]") || el;
      area.addEventListener("pointermove", move);
      area.addEventListener("pointerleave", leave);
    });
  }

  /* ============================================================
     3D POINTER TILT — [data-tilt] cards rotate toward cursor
     value = max degrees (default 8). Add [data-tilt-glare] for a sheen.
     ============================================================ */
  function initTilt() {
    if (isTouch || reduce) return;
    [...document.querySelectorAll("[data-tilt]")].forEach((el) => {
      const max = parseFloat(el.getAttribute("data-tilt")) || 8;
      el.style.transformStyle = "preserve-3d";
      el.style.willChange = "transform";
      let raf = null, trx = 0, tryv = 0, crx = 0, cry = 0, lift = 0, tlift = 0;
      let glare = null;
      if (el.hasAttribute("data-tilt-glare")) {
        glare = document.createElement("div");
        glare.className = "fx-glare";
        el.appendChild(glare);
      }
      function move(e) {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        trx = -py * max; tryv = px * max; tlift = 1;
        if (glare) {
          glare.style.opacity = "1";
          glare.style.background = `radial-gradient(circle at ${(px + 0.5) * 100}% ${(py + 0.5) * 100}%, rgba(127,160,255,.28), transparent 55%)`;
        }
        if (!raf) raf = requestAnimationFrame(anim);
      }
      function anim() {
        crx += (trx - crx) * 0.12; cry += (tryv - cry) * 0.12; lift += (tlift - lift) * 0.12;
        el.style.transform = `perspective(1300px) rotateX(${crx.toFixed(2)}deg) rotateY(${cry.toFixed(2)}deg) translateZ(${(lift * 14).toFixed(1)}px)`;
        if (Math.abs(trx - crx) > 0.02 || Math.abs(tryv - cry) > 0.02 || Math.abs(tlift - lift) > 0.01) raf = requestAnimationFrame(anim);
        else raf = null;
      }
      function leave() { trx = 0; tryv = 0; tlift = 0; if (glare) glare.style.opacity = "0"; if (!raf) raf = requestAnimationFrame(anim); }
      const area = el.closest("[data-tilt-area]") || el;
      area.addEventListener("pointermove", move);
      area.addEventListener("pointerleave", leave);
    });
  }

  /* ============================================================
     DEEP-SPACE STARFIELD — depth, drift toward viewer, parallax
     ============================================================ */
  function createSpace(canvas, opts = {}) {
    const ctx = canvas.getContext("2d");
    let W = 0, H = 0, dpr = Math.min(devicePixelRatio || 1, 2);
    const count = opts.count || 220;
    const speed = opts.speed || 0.0016;   // depth advance per frame
    const tints = [PALETTE.white, PALETTE.white, PALETTE.white, PALETTE.white, PALETTE.sky, PALETTE.amber, PALETTE.blue];
    let stars = [], comets = [];

    function spawn() { return { x: (Math.random() - 0.5) * 2, y: (Math.random() - 0.5) * 2, z: Math.random(), r: Math.random() * 1.5 + 0.4, c: tints[(Math.random() * tints.length) | 0], tw: Math.random() * Math.PI * 2 }; }
    function resize() {
      const r = canvas.getBoundingClientRect();
      W = r.width; H = r.height;
      canvas.width = W * dpr; canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!stars.length) stars = new Array(count).fill(0).map(spawn);
    }
    function maybeComet() {
      if (Math.random() < 0.004 && comets.length < 2) {
        const edge = Math.random();
        comets.push({ x: edge * W, y: -20, vx: (Math.random() - 0.3) * 4 + 2, vy: Math.random() * 3 + 3, life: 1 });
      }
    }
    let raf = null;
    function tick() {
      ctx.clearRect(0, 0, W, H);
      const cx = W / 2, cy = H / 2;
      const camX = pointer.active ? pointer.nx * 26 : 0;
      const camY = pointer.active ? pointer.ny * 26 : 0;
      for (const s of stars) {
        s.z -= speed;
        if (s.z <= 0.02) { Object.assign(s, spawn()); s.z = 1; }
        s.tw += 0.03;
        const k = 0.6 / s.z;
        const sx = cx + s.x * cx * k + camX * (1 - s.z);
        const sy = cy + s.y * cy * k + camY * (1 - s.z);
        if (sx < -10 || sx > W + 10 || sy < -10 || sy > H + 10) continue;
        const depth = 1 - s.z;
        const rr = s.r * (0.4 + depth * 2.4);
        const tw = 0.5 + Math.sin(s.tw) * 0.4;
        ctx.globalAlpha = Math.min(1, depth * 1.5) * tw;
        ctx.fillStyle = s.c;
        ctx.beginPath(); ctx.arc(sx, sy, rr, 0, 7); ctx.fill();
        if (rr > 1.8) { ctx.globalAlpha *= 0.25; ctx.beginPath(); ctx.arc(sx, sy, rr * 2.6, 0, 7); ctx.fill(); }
      }
      // comets
      maybeComet();
      for (let i = comets.length - 1; i >= 0; i--) {
        const c = comets[i];
        c.x += c.vx; c.y += c.vy; c.life -= 0.012;
        if (c.life <= 0 || c.y > H + 40) { comets.splice(i, 1); continue; }
        const len = 90;
        const grad = ctx.createLinearGradient(c.x, c.y, c.x - c.vx * len * 0.18, c.y - c.vy * len * 0.18);
        grad.addColorStop(0, `rgba(255,255,255,${0.8 * c.life})`);
        grad.addColorStop(1, "rgba(127,160,255,0)");
        ctx.globalAlpha = 1; ctx.strokeStyle = grad; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(c.x, c.y); ctx.lineTo(c.x - c.vx * 18, c.y - c.vy * 18); ctx.stroke();
      }
      ctx.globalAlpha = 1;
      if (!document.hidden) raf = requestAnimationFrame(tick); else raf = null;
    }
    resize();
    window.addEventListener("resize", () => { dpr = Math.min(devicePixelRatio || 1, 2); resize(); });
    document.addEventListener("visibilitychange", () => { if (!document.hidden && !raf && !reduce) raf = requestAnimationFrame(tick); });
    if (!reduce) raf = requestAnimationFrame(tick); else tick();
    return { resize };
  }

  /* ============================================================
     PARTICLE CONSTELLATION — a "crowd" of drifting nodes (legacy)
     ============================================================ */
  function createField(canvas, opts = {}) {
    const ctx = canvas.getContext("2d");
    let W = 0, H = 0, dpr = Math.min(devicePixelRatio || 1, 2);
    const density = opts.density || 0.00009;
    const maxLink = opts.maxLink || 132;
    const speed = opts.speed || 0.22;
    const repel = opts.repel ?? 120;
    let nodes = [];
    function resize() {
      const r = canvas.getBoundingClientRect();
      W = r.width; H = r.height;
      canvas.width = W * dpr; canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.max(34, Math.min(140, Math.floor(W * H * density)));
      nodes = new Array(count).fill(0).map(() => spawn());
    }
    function spawn() {
      const tints = [PALETTE.white, PALETTE.white, PALETTE.white, PALETTE.blue, PALETTE.amber];
      return { x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - 0.5) * speed, vy: (Math.random() - 0.5) * speed, r: Math.random() * 1.6 + 0.6, c: tints[(Math.random() * tints.length) | 0], tw: Math.random() * Math.PI * 2 };
    }
    let rect = { left: 0, top: 0 };
    function tick() {
      rect = canvas.getBoundingClientRect();
      ctx.clearRect(0, 0, W, H);
      const px = pointer.x - rect.left, py = pointer.y - rect.top;
      const inside = px > -80 && px < W + 80 && py > -80 && py < H + 80 && pointer.active;
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx; n.y += n.vy; n.tw += 0.02;
        if (n.x < 0 || n.x > W) n.vx *= -1;
        if (n.y < 0 || n.y > H) n.vy *= -1;
        if (inside) {
          const dx = n.x - px, dy = n.y - py, d2 = dx * dx + dy * dy;
          if (d2 < repel * repel) { const d = Math.sqrt(d2) || 1, f = (repel - d) / repel * 0.9; n.x += (dx / d) * f * 2.4; n.y += (dy / d) * f * 2.4; }
        }
        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j], dx = n.x - m.x, dy = n.y - m.y, d = Math.hypot(dx, dy);
          if (d < maxLink) { const a = (1 - d / maxLink) * 0.5; ctx.strokeStyle = `rgba(154,170,210,${a * 0.55})`; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(n.x, n.y); ctx.lineTo(m.x, m.y); ctx.stroke(); }
        }
        if (inside) {
          const dx = n.x - px, dy = n.y - py, d = Math.hypot(dx, dy);
          if (d < maxLink * 1.4) { const a = (1 - d / (maxLink * 1.4)); ctx.strokeStyle = `rgba(0,68,216,${a * 0.6})`; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(n.x, n.y); ctx.lineTo(px, py); ctx.stroke(); }
        }
      }
      for (const n of nodes) { const tw = 0.6 + Math.sin(n.tw) * 0.4; ctx.fillStyle = n.c; ctx.globalAlpha = tw; ctx.beginPath(); ctx.arc(n.x, n.y, n.r, 0, 7); ctx.fill(); }
      ctx.globalAlpha = 1;
      if (!document.hidden) raf = requestAnimationFrame(tick); else raf = null;
    }
    let raf = null;
    resize();
    window.addEventListener("resize", () => { dpr = Math.min(devicePixelRatio || 1, 2); resize(); });
    document.addEventListener("visibilitychange", () => { if (!document.hidden && !raf && !reduce) raf = requestAnimationFrame(tick); });
    if (!reduce) raf = requestAnimationFrame(tick); else { tick(); }
    return { resize };
  }

  /* ============================================================
     SCROLL REVEAL + DEPTH PARALLAX + SCRUB + COUNTERS
     ============================================================ */
  function inView(el, ratio) {
    const r = el.getBoundingClientRect();
    if (r.height === 0 && r.width === 0) return false;
    return r.top < innerHeight * ratio && r.bottom > 0;
  }
  function runCounter(el) {
    if (el._counted) return; el._counted = true;
    const to = parseFloat(el.dataset.count), dur = 1400, suffix = el.dataset.suffix || "", start = performance.now();
    function step(t) { const p = Math.min(1, (t - start) / dur), e2 = 1 - Math.pow(1 - p, 3); el.textContent = Math.round(to * e2) + suffix; if (p < 1) requestAnimationFrame(step); }
    requestAnimationFrame(step);
  }
  function initReveal() {
    const reveals = () => [...document.querySelectorAll("[data-reveal], .kin")];
    const counters = () => [...document.querySelectorAll("[data-count]")];
    function pass(ratio) {
      reveals().forEach((el) => { if (!el.classList.contains("fx-in") && inView(el, ratio)) el.classList.add("fx-in"); });
      counters().forEach((el) => { if (inView(el, 0.85)) runCounter(el); });
    }
    pass(0.92);
    let ticking = false;
    function onScroll() { if (ticking) return; ticking = true; requestAnimationFrame(() => { pass(0.92); ticking = false; }); }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    [120, 400, 900, 1600].forEach((ms) => setTimeout(() => pass(0.92), ms));
  }

  /* Depth parallax ([data-parallax] legacy + [data-depth] for layered scenes)
     + scrub ([data-scrub] drives a 0..1 progress var as the element crosses).  */
  function initParallax() {
    if (reduce) return;
    const par = [...document.querySelectorAll("[data-parallax]")];
    const depth = [...document.querySelectorAll("[data-depth]")];
    const scrub = [...document.querySelectorAll("[data-scrub]")];
    function onScroll() {
      const vh = innerHeight;
      par.forEach((el) => {
        const r = el.getBoundingClientRect();
        const off = (r.top + r.height / 2 - vh / 2) / vh;
        const amt = parseFloat(el.dataset.parallax) || 30;
        el.style.transform = `translateY(${(-off * amt).toFixed(2)}px)`;
      });
      depth.forEach((el) => {
        const r = el.getBoundingClientRect();
        const off = (r.top + r.height / 2 - vh / 2) / vh;        // -1..1
        const d = parseFloat(el.dataset.depth) || 0.2;            // 0..1, higher = moves more
        const sc = el.dataset.depthScale ? parseFloat(el.dataset.depthScale) : 0;
        el.style.transform = `translate3d(0, ${(-off * d * vh).toFixed(1)}px, 0) scale(${(1 + off * sc).toFixed(3)})`;
      });
      scrub.forEach((el) => {
        const r = el.getBoundingClientRect();
        const p = Math.max(0, Math.min(1, 1 - (r.top + r.height * 0.2) / (vh)));  // 0 when below, 1 when scrolled up
        el.style.setProperty("--p", p.toFixed(3));
      });
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();
  }

  function initProgress() {
    const bar = document.querySelector("[data-progress]");
    if (!bar) return;
    function onScroll() { const h = document.documentElement; const p = h.scrollTop / (h.scrollHeight - h.clientHeight || 1); bar.style.transform = `scaleX(${p})`; scrollY = h.scrollTop; }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  window.CrowdFX = {
    PALETTE, pointer, reduce, isTouch,
    init() { if (this._inited) return; this._inited = true; initCursor(); initMagnetic(); initTilt(); initReveal(); initParallax(); initProgress();
      // Frozen-timeline fallback: some capture/preview iframes never advance the
      // animation clock, which strands transition-based reveals at opacity 0.
      // If the clock hasn't moved shortly after init, show reveal content statically.
      setTimeout(() => {
        let frozen = false;
        try { frozen = (document.timeline && document.timeline.currentTime === 0); } catch (e) { frozen = true; }
        if (frozen) document.documentElement.classList.add("fx-static");
      }, 1300);
    },
    createField, createSpace,
  };
})();
