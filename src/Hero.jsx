// Hero.jsx — sticky nav + cinematic deep-space hero (orbital + kinetic assemble)
function Nav({ onStart }) {
  const [scrolled, setScrolled] = React.useState(false);
  React.useEffect(() => {
    const f = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", f, { passive: true }); f();
    return () => window.removeEventListener("scroll", f);
  }, []);
  const links = ["The Labs", "Consistica", "SightGeo", "Muse"];
  return (
    <header style={{
      position: "fixed", top: 0, left: 0, width: "100%", zIndex: 200,
      height: 78, display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "0 clamp(20px,6vw,96px)", boxSizing: "border-box",
      background: scrolled ? "rgba(5,6,12,0.66)" : "transparent",
      backdropFilter: scrolled ? "blur(16px)" : "none", WebkitBackdropFilter: scrolled ? "blur(16px)" : "none",
      borderBottom: scrolled ? "1px solid rgba(127,160,255,.12)" : "1px solid transparent",
      transition: "background .4s, border-color .4s",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <Logo height={28} />
        <span style={{ display: "inline-flex", alignItems: "center", gap: 7, padding: "5px 11px", borderRadius: 999,
          border: "1px solid rgba(127,160,255,.24)", fontSize: 12, letterSpacing: ".12em", color: "#fff" }}>
          <span style={{ width: 6, height: 6, borderRadius: 9, background: T.amber, boxShadow: "0 0 10px #FFBA00" }} />R&amp;D LABS
        </span>
      </div>
      <nav style={{ display: "flex", alignItems: "center", gap: 30 }}>
        <div className="nav-links" style={{ display: "flex", gap: 28 }}>
          {links.map((l) => (
            <a key={l} href={`#${l.toLowerCase().replace(/[^a-z]/g, "")}`} data-cursor-label="" style={{
              fontFamily: "Aeonik", fontSize: 15, color: "rgba(255,255,255,.78)", textDecoration: "none" }}
              onMouseEnter={(e) => e.currentTarget.style.color = "#fff"}
              onMouseLeave={(e) => e.currentTarget.style.color = "rgba(255,255,255,.78)"}>{l}</a>
          ))}
        </div>
        <CTAButton variant="orange" magnetic={0.5} onClick={onStart} cursorLabel="Let's talk">Start a project</CTAButton>
      </nav>
    </header>
  );
}

function Hero({ onStart }) {
  return (
    <section data-screen-label="Hero" style={{ position: "relative", minHeight: "100svh", overflow: "hidden",
      display: "flex", flexDirection: "column", justifyContent: "center" }}>

      {/* perspective floor grid */}
      <div style={{ position: "absolute", inset: 0, overflow: "hidden", zIndex: 0, pointerEvents: "none" }}>
        <div data-depth="0.06" style={{ position: "absolute", inset: 0 }}>
          <div className="grid-plane" style={{ top: "auto", bottom: "-30%", height: "70%",
            transform: "perspective(600px) rotateX(70deg)", transformOrigin: "50% 100%" }} />
        </div>
      </div>

      {/* orbital system behind headline */}
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center",
        zIndex: 0, pointerEvents: "none", marginTop: "-4vh" }}>
        <div data-depth="0.12" style={{ opacity: 0.92, maxWidth: "94vw" }}>
          <OrbitSystem size={Math.min(780, typeof window !== "undefined" ? window.innerWidth * 0.84 : 780)} core={132} />
        </div>
      </div>

      {/* content */}
      <div style={{ position: "relative", zIndex: 3, padding: "120px clamp(20px,6vw,96px) 0", maxWidth: 1320, margin: "0 auto", width: "100%" }}>
        <div data-reveal="fade"><Eyebrow color={T.amber}>R&amp;D Labs — Backed by Innovate UK</Eyebrow></div>
        <h1 style={{ margin: "26px 0 0", fontWeight: 400, fontSize: "clamp(42px, 7.4vw, 112px)", lineHeight: 0.96, letterSpacing: "-0.025em", maxWidth: 1180 }}>
          <Kinetic tag="span" className="kin-fast" delay={0} text="In a world of generic AI," style={{ display: "block", color: "#fff" }} />
          <Kinetic tag="span" className="kin-fast" delay={0.4} text="we engineer your" style={{ display: "block", color: "#fff" }} />
          <Kinetic tag="span" className="kin-fast hero-grad-amber" delay={0.8} text="competitive advantage." style={{ display: "block" }} />
        </h1>
        <p data-reveal style={{ "--d": "0.25s", maxWidth: 640, marginTop: 30, fontSize: "clamp(16px,1.5vw,20px)",
          lineHeight: 1.55, color: "rgba(255,255,255,.74)" }}>
          Beyond off-the-shelf models — bespoke intelligence trained on your own data and aligned to your goals,
          turning marketing investment into measurable, sustainable growth.
        </p>
        <div data-reveal style={{ "--d": "0.36s", display: "flex", gap: 16, marginTop: 42, flexWrap: "wrap" }}>
          <CTAButton variant="blue" magnetic={0.4} onClick={() => document.getElementById("thelabs")?.scrollIntoView({ behavior: "smooth" })} cursorLabel="Explore">Explore the Labs</CTAButton>
          <CTAButton variant="ghost" magnetic={0.4} onClick={onStart}>Start a project</CTAButton>
        </div>
      </div>

      {/* bottom marquee */}
      <div style={{ position: "relative", zIndex: 3, marginTop: "clamp(40px,8vh,120px)", borderTop: "1px solid rgba(127,160,255,.1)",
        borderBottom: "1px solid rgba(127,160,255,.1)", padding: "16px 0", overflow: "hidden", maskImage: "linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent)" }}>
        <div className="fx-marquee">
          {[0, 1].map((k) => (
            <div key={k} style={{ display: "flex", gap: 0, paddingRight: 0 }}>
              {["Bespoke Intelligence", "Cultural Resonance", "Enterprise-Secure", "Data-Driven", "Sustainable Growth", "Innovate UK"].map((w, i) => (
                <span key={i} style={{ display: "inline-flex", alignItems: "center", gap: 28, padding: "0 28px",
                  fontSize: 15, letterSpacing: ".14em", textTransform: "uppercase", color: "rgba(255,255,255,.55)", whiteSpace: "nowrap" }}>
                  {w}<Burst color={T.orange} size={10} />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}
Object.assign(window, { Nav, Hero });
