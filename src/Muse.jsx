// Muse.jsx — Lab 03: creativity + sustainability (Spreadshop print-on-demand at SXSW)
const BURST_PATH = new Path2D("M 273 129.964 L 169.349 129.964 L 265.114 90.299 L 260.108 78.225 L 164.351 117.89 L 237.64 44.601 L 228.399 35.36 L 155.11 108.649 L 194.775 12.892 L 182.701 7.886 L 143.036 103.651 L 143.036 0 L 129.964 0 L 129.964 103.643 L 90.299 7.886 L 78.225 12.892 L 117.89 108.649 L 44.601 35.36 L 35.36 44.601 L 108.649 117.89 L 12.892 78.225 L 7.886 90.299 L 103.643 129.964 L 0 129.964 L 0 143.036 L 103.651 143.036 L 7.886 182.701 L 12.892 194.775 L 108.649 155.11 L 35.36 228.399 L 44.601 237.64 L 117.89 164.351 L 78.225 260.108 L 90.299 265.114 L 129.964 169.357 L 129.964 273 L 143.036 273 L 143.036 169.349 L 182.701 265.114 L 194.775 260.108 L 155.11 164.351 L 228.399 237.64 L 237.64 228.399 L 164.351 155.11 L 260.108 194.775 L 265.114 182.701 L 169.349 143.036 L 273 143.036 L 273 129.964 Z");
function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

function MuseVisual() {
  const cvs = React.useRef(null);
  const wrap = React.useRef(null);
  const [seed, setSeed] = React.useState(7);
  const [base, setBase] = React.useState("#0044D8");
  const pal = ["#0044D8", "#FE5C0E", "#FFBA00", "#212434", "#F1F2F9"];
  const garments = ["Tee", "Tote", "Cap"];
  const [g, setG] = React.useState(0);
  const pointer = React.useRef({ x: 0.5, y: 0.5 });

  React.useEffect(() => {
    const c = cvs.current, ctx = c.getContext("2d");
    let dpr = Math.min(devicePixelRatio || 1, 2), W = 0, H = 0, raf, items = [];
    function size() { const r = c.getBoundingClientRect(); W = r.width; H = r.height; c.width = W * dpr; c.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
    function build() {
      const rnd = mulberry32(seed * 99 + 1);
      const cols = ["#fff", "#FFBA00", "#FE5C0E", "#0044D8", "#fff"];
      items = new Array(18).fill(0).map(() => ({
        x: rnd(), y: rnd(), r: 14 + rnd() * 64, rot: rnd() * Math.PI, spin: (rnd() - .5) * 0.4,
        col: cols[(rnd() * cols.length) | 0], type: rnd() > .5 ? "burst" : (rnd() > .5 ? "ring" : "dot"),
      }));
    }
    size(); build();
    let t0 = performance.now();
    function frame(t) {
      if (document.hidden) { raf = null; return; }
      const dt = (t - t0) / 1000; t0 = t;
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = base; ctx.fillRect(0, 0, W, H);
      const px = (pointer.current.x - .5) * 28, py = (pointer.current.y - .5) * 28;
      items.forEach((it) => {
        it.rot += it.spin * dt;
        const x = it.x * W + px * (it.r / 60), y = it.y * H + py * (it.r / 60);
        ctx.save(); ctx.translate(x, y); ctx.rotate(it.rot);
        ctx.globalAlpha = 0.92;
        if (it.type === "burst") { const s = it.r / 273 * 2; ctx.scale(s, s); ctx.translate(-136, -136); ctx.fillStyle = it.col; ctx.fill(BURST_PATH); }
        else if (it.type === "ring") { ctx.strokeStyle = it.col; ctx.lineWidth = it.r * 0.14; ctx.beginPath(); ctx.arc(0, 0, it.r * 0.6, 0, 7); ctx.stroke(); }
        else { ctx.fillStyle = it.col; ctx.beginPath(); ctx.arc(0, 0, it.r * 0.32, 0, 7); ctx.fill(); }
        ctx.restore();
      });
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);
    const onVis = () => { if (!document.hidden && !raf) { t0 = performance.now(); raf = requestAnimationFrame(frame); } };
    document.addEventListener("visibilitychange", onVis);
    const onMove = (e) => { const r = wrap.current.getBoundingClientRect(); pointer.current = { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height }; };
    const w = wrap.current; w.addEventListener("pointermove", onMove);
    window.addEventListener("resize", size);
    return () => { cancelAnimationFrame(raf); w.removeEventListener("pointermove", onMove); window.removeEventListener("resize", size); document.removeEventListener("visibilitychange", onVis); };
  }, [seed, base]);

  return (
    <div data-reveal="scale" ref={wrap} style={{ position: "relative" }}>
      <div style={{ borderRadius: 20, padding: 18, background: "linear-gradient(160deg,#13151f,#0a0b12)",
        border: "1px solid rgba(255,255,255,.08)", boxShadow: "0 40px 90px -50px rgba(0,0,0,.9)" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
          <span style={{ fontSize: 12.5, color: "rgba(255,255,255,.5)", letterSpacing: ".04em" }}>Spreadshop × Crowd — live preview</span>
          <span style={{ display: "inline-flex", gap: 6 }}>
            {garments.map((gn, i) => (
              <button key={gn} onClick={() => setG(i)} data-cursor-label="" style={{ fontSize: 12, padding: "6px 12px", borderRadius: 999,
                cursor: "pointer", fontFamily: "Aeonik", border: i === g ? "1px solid transparent" : "1px solid rgba(255,255,255,.16)",
                background: i === g ? "#fff" : "transparent", color: i === g ? T.ink : "#fff" }}>{gn}</button>
            ))}
          </span>
        </div>
        {/* the print */}
        <div style={{ position: "relative", width: "100%", aspectRatio: "1/1", borderRadius: 14, overflow: "hidden", cursor: "crosshair" }}>
          <canvas ref={cvs} style={{ width: "100%", height: "100%", display: "block" }} />
          <div style={{ position: "absolute", left: 16, bottom: 14, fontSize: 13, color: "rgba(255,255,255,.85)", textShadow: "0 1px 8px rgba(0,0,0,.5)" }}>
            {garments[g]} · made only when ordered
          </div>
        </div>
        {/* controls */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 14, gap: 14, flexWrap: "wrap" }}>
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <span style={{ fontSize: 12, color: "rgba(255,255,255,.5)" }}>Base</span>
            {pal.map((c) => (
              <button key={c} onClick={() => setBase(c)} data-cursor-label="" aria-label={c} style={{ width: 22, height: 22, borderRadius: 99,
                background: c, cursor: "pointer", border: base === c ? "2px solid #fff" : "2px solid rgba(255,255,255,.2)", boxShadow: base === c ? "0 0 0 2px rgba(255,255,255,.25)" : "none" }} />
            ))}
          </div>
          <button onClick={() => setSeed((s) => s + 1)} data-magnetic="0.3" data-magnetic-area data-cursor-label="Remix"
            style={{ display: "inline-flex", alignItems: "center", gap: 10, background: T.orange, color: "#fff", border: "none",
              borderRadius: 999, padding: "11px 20px", fontFamily: "Aeonik", fontWeight: 500, fontSize: 14, cursor: "pointer" }}>
            ✦ Remix design
          </button>
        </div>
      </div>
      <img src="assets/teamo-mascot.png" alt="" aria-hidden="true" data-parallax="40"
        style={{ position: "absolute", right: -26, bottom: -34, width: 124, filter: "drop-shadow(0 18px 30px rgba(0,0,0,.5))", pointerEvents: "none" }} />
    </div>
  );
}

function Muse() {
  return (
    <LabFrame
      id="muse" index="03" kicker="Creative R&D · Sustainability" accent={T.orange}
      name="Muse"
      body="An experiential engine that lets anyone visualise an idea and make it real — built for Spreadshop’s print-on-demand showcase at SXSW. Creativity without waste: every design is produced only when it’s ordered."
      chips={["Generative design", "Print-on-demand", "Zero overproduction"]}
      href="https://thisiscrowd.com/rd-labs/"
      visual={<MuseVisual />}
    />
  );
}
Object.assign(window, { Muse });
