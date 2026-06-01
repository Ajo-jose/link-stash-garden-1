// Outro.jsx — newsletter bar + mega CTA + footer + Start-a-project overlay
function NewsletterBar() {
  const [email, setEmail] = React.useState("");
  const [done, setDone] = React.useState(false);
  return (
    <Section label="Newsletter" style={{ padding: "0 clamp(20px,6vw,96px)" }}>
      <div data-reveal style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 24, flexWrap: "wrap",
        padding: "30px 34px", borderRadius: 20, background: T.blue }}>
        <div style={{ fontSize: "clamp(20px,2.4vw,30px)", color: "#fff", lineHeight: 1.15, fontWeight: 400 }}>
          Get personalised insights every month, for free! <span style={{ opacity: .85 }}>👉</span>
        </div>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com"
            style={{ fontFamily: "Aeonik", fontSize: 15, padding: "14px 18px", borderRadius: 999, border: "none", outline: "none", width: 220, maxWidth: "50vw" }} />
          <CTAButton variant="white" magnetic={0.3} onClick={() => setDone(true)} cursorLabel="Join">{done ? "Subscribed ✓" : "Subscribe Now"}</CTAButton>
        </div>
      </div>
    </Section>
  );
}

function MegaCTA({ onStart }) {
  return (
    <Section label="Contact CTA" style={{ padding: "clamp(100px,18vh,220px) clamp(20px,6vw,96px)", textAlign: "center", position: "relative", overflow: "hidden" }}>
      <div aria-hidden="true" style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", pointerEvents: "none", opacity: .8 }}>
        <div data-parallax="34"><OrbitSystem size={620} core={92} /></div>
      </div>
      <div style={{ position: "relative" }}>
        <div data-reveal="fade" style={{ display: "flex", justifyContent: "center", marginBottom: 26 }}><Eyebrow color={T.amber}>Need our help?</Eyebrow></div>
        <Kinetic tag="h2" text="Got an idea? Let’s talk." style={{ fontWeight: 400, fontSize: "clamp(44px,9vw,140px)", lineHeight: 0.94, letterSpacing: "-0.03em", margin: 0 }} />
        <div data-reveal style={{ "--d": ".2s", marginTop: 44, display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
          <CTAButton variant="blue" magnetic={0.5} onClick={onStart} cursorLabel="Let's chat">Start a project</CTAButton>
          <CTAButton variant="ghost" magnetic={0.4} onClick={() => window.open("https://thisiscrowd.com/rd-labs/", "_blank")}>Visit R&amp;D Labs</CTAButton>
        </div>
      </div>
    </Section>
  );
}

function Footer() {
  const cols = [
    { h: "Labs", items: ["Consistica", "SightGeo", "Muse"] },
    { h: "Agency", items: ["Work", "Services", "Our Agency", "Careers"] },
    { h: "More", items: ["News & Insights", "Resources", "Sustainability", "Contact"] },
  ];
  const social = ["Instagram", "LinkedIn", "X", "Youtube", "WeChat"];
  return (
    <footer style={{ background: T.inkDeep, borderTop: "1px solid rgba(255,255,255,.08)", padding: "clamp(60px,9vh,100px) clamp(20px,6vw,96px) 40px" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", gap: 50, flexWrap: "wrap" }}>
          <div style={{ maxWidth: 360 }}>
            <Logo height={30} />
            <h3 style={{ fontWeight: 400, fontSize: 26, lineHeight: 1.2, margin: "22px 0 0", color: "#fff" }}>Getting your message across, loud and clear.</h3>
            <img src="assets/teamo-mascot.png" alt="Teamo mascot" style={{ width: 96, marginTop: 24 }} />
          </div>
          <div style={{ display: "flex", gap: "clamp(36px,6vw,90px)", flexWrap: "wrap" }}>
            {cols.map((c) => (
              <div key={c.h}>
                <div style={{ fontSize: 12, letterSpacing: ".16em", textTransform: "uppercase", color: "rgba(255,255,255,.4)", marginBottom: 16 }}>{c.h}</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  {c.items.map((it) => (
                    <a key={it} href="#" onClick={(e) => e.preventDefault()} data-cursor-label="" style={{ fontSize: 15.5, color: "rgba(255,255,255,.75)", textDecoration: "none" }}
                      onMouseEnter={(e) => e.currentTarget.style.color = "#fff"} onMouseLeave={(e) => e.currentTarget.style.color = "rgba(255,255,255,.75)"}>{it}</a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div style={{ display: "flex", gap: 20, marginTop: 56, flexWrap: "wrap" }}>
          {social.map((s) => (
            <a key={s} href="#" onClick={(e) => e.preventDefault()} data-cursor-label="" style={{ fontSize: 14, color: "rgba(255,255,255,.6)", textDecoration: "none" }}
              onMouseEnter={(e) => e.currentTarget.style.color = T.amber} onMouseLeave={(e) => e.currentTarget.style.color = "rgba(255,255,255,.6)"}>{s}</a>
          ))}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", gap: 16, flexWrap: "wrap", marginTop: 40, paddingTop: 24,
          borderTop: "1px solid rgba(255,255,255,.08)", fontSize: 13, color: "rgba(255,255,255,.4)" }}>
          <span>© 2026 The Crowd Group Limited · Company No. 11084700</span>
          <span style={{ display: "flex", gap: 22, flexWrap: "wrap" }}>
            <a href="#" onClick={(e)=>e.preventDefault()} style={{ color: "inherit", textDecoration: "none" }}>Privacy Policy</a>
            <a href="#" onClick={(e)=>e.preventDefault()} style={{ color: "inherit", textDecoration: "none" }}>Terms</a>
            <a href="#" onClick={(e)=>e.preventDefault()} style={{ color: "inherit", textDecoration: "none" }}>Modern Slavery Statement</a>
          </span>
        </div>
      </div>
    </footer>
  );
}

function StartOverlay({ open, onClose }) {
  const [sent, setSent] = React.useState(false);
  React.useEffect(() => { if (open) setSent(false); }, [open]);
  React.useEffect(() => {
    const k = (e) => e.key === "Escape" && onClose();
    if (open) window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open, onClose]);
  if (!open) return null;
  const field = { fontFamily: "Aeonik", fontSize: 16, padding: "14px 18px", borderRadius: 14, border: `1.5px solid ${"rgba(33,36,52,.16)"}`, outline: "none", width: "100%", boxSizing: "border-box", color: T.ink, resize: "none", marginBottom: 12 };
  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, zIndex: 9500, background: "rgba(9,10,17,.66)", backdropFilter: "blur(6px)",
      display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
      <div onClick={(e) => e.stopPropagation()} style={{ width: 560, maxWidth: "100%", background: "#fff", borderRadius: 24, padding: 44, boxSizing: "border-box",
        boxShadow: "0 50px 100px -30px rgba(9,10,17,.7)", position: "relative" }}>
        <button onClick={onClose} data-cursor-label="" style={{ position: "absolute", top: 20, right: 22, border: "none", background: "none", fontSize: 26, cursor: "pointer", color: T.muted }}>×</button>
        {!sent ? (
          <>
            <Eyebrow color={T.ink}>Start a project</Eyebrow>
            <h2 style={{ fontSize: 38, lineHeight: 1.05, color: T.ink, margin: "16px 0 24px", fontWeight: 400 }}>Got an idea?<br />Let’s talk.</h2>
            <input placeholder="Your name" style={field} />
            <input placeholder="Work email" style={field} />
            <textarea placeholder="Tell us about the project" rows={3} style={field} />
            <CTAButton variant="blue" magnetic={0.3} onClick={() => setSent(true)}>Send it over</CTAButton>
          </>
        ) : (
          <div style={{ padding: "26px 0", textAlign: "center" }}>
            <Burst color={T.blue} size={56} />
            <h2 style={{ fontSize: 34, color: T.ink, margin: "18px 0 8px", fontWeight: 400 }}>We got you! 👉</h2>
            <p style={{ color: T.muted, fontSize: 16, margin: 0 }}>A human from Crowd will be in touch shortly.</p>
          </div>
        )}
      </div>
    </div>
  );
}
Object.assign(window, { NewsletterBar, MegaCTA, Footer, StartOverlay });
