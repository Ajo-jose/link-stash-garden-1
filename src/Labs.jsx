// Labs.jsx — section intro + shared Lab layout frame
function LabsIntro() {
  return (
    <Section label="The Labs" style={{ padding: "clamp(60px,10vh,120px) clamp(20px,6vw,96px) 0" }}>
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: 24,
        borderTop: "1px solid rgba(127,160,255,.14)", paddingTop: 34 }}>
        <div data-reveal>
          <Eyebrow color={T.orange}>Inside the Labs</Eyebrow>
          <h2 style={{ margin: "20px 0 0", fontWeight: 400, fontSize: "clamp(30px,4.4vw,58px)", lineHeight: 1.02, letterSpacing: "-0.02em" }}>
            Three platforms.<br />One unfair advantage.
          </h2>
        </div>
        <p data-reveal style={{ "--d": ".12s", maxWidth: 360, color: "rgba(255,255,255,.6)", fontSize: 16, lineHeight: 1.6, margin: 0 }}>
          Each tool is engineered in-house, trained on first-party data, and secured for the enterprise.
        </p>
      </div>
    </Section>
  );
}

// Shared two-column lab frame. flip=true puts visual on the left.
function LabFrame({ id, index, name, kicker, title, body, chips, href, accent, visual, flip }) {
  const copy = (
    <div style={{ flex: "1 1 380px", minWidth: 300, display: "flex", flexDirection: "column", justifyContent: "center", position: "relative" }}>
      {/* huge ghost index numeral */}
      <span className="ghost-index" data-parallax="26" style={{ top: "-0.32em", [flip ? "right" : "left"]: "-0.06em", fontSize: "clamp(150px,20vw,300px)" }}>{index}</span>
      <div data-reveal="fade" style={{ position: "relative", display: "flex", alignItems: "center", gap: 14 }}>
        <span style={{ display: "inline-flex", width: 10, height: 10, borderRadius: 99, background: accent, boxShadow: `0 0 14px ${accent}` }} />
        <span style={{ fontSize: 15, color: accent, fontWeight: 500, letterSpacing: ".04em" }}>{index}</span>
        <span style={{ width: 30, height: 1, background: "rgba(255,255,255,.2)" }} />
        <span style={{ fontSize: 13, letterSpacing: ".22em", textTransform: "uppercase", color: "rgba(255,255,255,.55)" }}>{kicker}</span>
      </div>
      <h3 data-reveal style={{ position: "relative", margin: "20px 0 0", fontWeight: 400, fontSize: "clamp(38px,5vw,76px)", lineHeight: 0.98, letterSpacing: "-0.03em" }}>
        {name}
      </h3>
      <p data-reveal style={{ position: "relative", "--d": ".06s", margin: "20px 0 0", fontSize: "clamp(15px,1.3vw,18px)", lineHeight: 1.6, color: "rgba(255,255,255,.72)", maxWidth: 440 }}>
        {body}
      </p>
      <div data-reveal style={{ position: "relative", "--d": ".12s", display: "flex", flexWrap: "wrap", gap: 9, marginTop: 26 }}>
        {chips.map((c) => (
          <span key={c} className="tag-glow" style={{ fontSize: 13, padding: "8px 14px", borderRadius: 999, border: "1px solid rgba(127,160,255,.18)",
            color: "rgba(255,255,255,.82)", background: "rgba(127,160,255,.05)" }}>{c}</span>
        ))}
      </div>
      <div data-reveal style={{ position: "relative", "--d": ".18s", marginTop: 32 }}>
        <a href={href} target="_blank" rel="noopener" data-magnetic="0.3" data-magnetic-area data-cursor-label="Open"
          style={{ display: "inline-flex", alignItems: "center", gap: 14, textDecoration: "none", color: "#fff",
            fontSize: 16, fontWeight: 500, padding: "12px 4px" }}
          onMouseEnter={(e) => e.currentTarget.querySelector(".ln").style.width = "100%"}
          onMouseLeave={(e) => e.currentTarget.querySelector(".ln").style.width = "0%"}>
          Learn more
          <span style={{ position: "relative", display: "inline-block", width: 46, height: 1, background: "rgba(255,255,255,.3)" }}>
            <span className="ln" style={{ position: "absolute", inset: 0, width: 0, background: accent, transition: "width .4s cubic-bezier(.16,1,.3,1)" }} />
          </span>
        </a>
      </div>
    </div>
  );
  const vis = (
    <div data-tilt-area style={{ flex: "1 1 480px", minWidth: 300, position: "relative" }}>
      {/* local accent glow behind the product */}
      <div aria-hidden="true" style={{ position: "absolute", inset: "-12% -8%", zIndex: 0, pointerEvents: "none",
        background: `radial-gradient(60% 60% at ${flip ? "70%" : "40%"} 45%, ${accent}38, transparent 70%)`, filter: "blur(8px)" }} />
      <div data-tilt="5" data-tilt-glare style={{ position: "relative", zIndex: 1, borderRadius: 22 }}>
        {visual}
      </div>
    </div>
  );
  return (
    <Section id={id} label={name} style={{ padding: "clamp(70px,12vh,150px) clamp(20px,6vw,96px)" }}>
      <div style={{ display: "flex", gap: "clamp(30px,5vw,80px)", alignItems: "stretch", flexWrap: "wrap",
        flexDirection: flip ? "row-reverse" : "row" }}>
        {copy}{vis}
      </div>
    </Section>
  );
}
Object.assign(window, { LabsIntro, LabFrame });
