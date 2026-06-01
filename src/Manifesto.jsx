// Manifesto.jsx — "more than efficiency" statement + animated telemetry band
function Manifesto() {
  const stats = [
    { n: 13, suffix: "", label: "Years of global\nbrand expertise", accent: "#7fa0ff" },
    { n: 3, suffix: "", label: "Flagship AI\nplatforms shipped", accent: T.amber },
    { n: 17, suffix: "+", label: "Languages of\ncultural intelligence", accent: T.orange },
    { n: 100, suffix: "%", label: "Bespoke — trained\non your own data", accent: T.blue },
  ];
  return (
    <Section id="thelabs" label="Manifesto" style={{ padding: "clamp(90px,16vh,200px) clamp(20px,6vw,96px)", position: "relative" }}>
      {/* ambient glow */}
      <div aria-hidden="true" data-parallax="40" style={{ position: "absolute", top: "8%", right: "-6%", width: 520, height: 520, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(0,68,216,.22), transparent 68%)", pointerEvents: "none", filter: "blur(6px)" }} />

      <div data-reveal="fade"><Eyebrow>The result is more than efficiency</Eyebrow></div>
      <div style={{ position: "relative", marginTop: 30, fontWeight: 400, fontSize: "clamp(30px,5vw,72px)", lineHeight: 1.04, letterSpacing: "-0.02em", maxWidth: 1120 }}>
        <Kinetic tag="div" delay={0} text="A sustainable, data-driven advantage that helps you" style={{ display: "block", color: "#fff" }} />
        <Kinetic tag="div" className="hero-grad-amber" delay={0.45} text="cut through the noise" style={{ display: "block" }} />
        <Kinetic tag="div" delay={0.8} text="and leave a lasting impression in an ever-changing world." style={{ display: "block", color: "rgba(255,255,255,.5)" }} />
      </div>

      <div data-reveal data-tilt-area style={{ "--d": ".1s", marginTop: "clamp(56px,8vh,100px)", display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: 14 }}>
        {stats.map((s, i) => (
          <div key={i} data-tilt="6" data-tilt-glare style={{ position: "relative", overflow: "hidden", borderRadius: 18,
            background: "linear-gradient(160deg, rgba(20,24,38,.85), rgba(8,10,18,.85))",
            border: "1px solid rgba(127,160,255,.12)", padding: "34px 28px", display: "flex", flexDirection: "column", gap: 14,
            boxShadow: "0 24px 60px -40px rgba(0,0,0,.9)" }}>
            <span style={{ position: "absolute", top: 0, left: 0, width: "100%", height: 2, background: s.accent, opacity: .8 }} />
            <span style={{ fontSize: 12, letterSpacing: ".16em", textTransform: "uppercase", color: s.accent }}>{String(i + 1).padStart(2, "0")}</span>
            <span style={{ fontSize: "clamp(44px,5vw,68px)", fontWeight: 400, letterSpacing: "-0.03em", lineHeight: 1,
              background: "linear-gradient(120deg,#fff,#9fb4ff)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              <span data-count={s.n} data-suffix={s.suffix}>0{s.suffix}</span>
            </span>
            <span style={{ fontSize: 14.5, lineHeight: 1.45, color: "rgba(255,255,255,.6)", whiteSpace: "pre-line" }}>{s.label}</span>
          </div>
        ))}
      </div>
    </Section>
  );
}
Object.assign(window, { Manifesto });
