// Consistica.jsx — Lab 01: presentation AI that auto-assembles brand-locked decks
function Slide({ kind }) {
  const base = { position: "absolute", inset: 0, borderRadius: 12, overflow: "hidden", fontFamily: "Aeonik" };
  if (kind === 0) return (
    <div style={{ ...base, background: "#212434", padding: "9% 9%" }}>
      <div style={{ fontSize: "3.2cqw", letterSpacing: ".18em", color: T.amber, textTransform: "uppercase" }}>— Brand Strategy</div>
      <div style={{ fontSize: "9cqw", lineHeight: 1.02, color: "#fff", marginTop: "6%", fontWeight: 400 }}>Propelling brands into future.</div>
      <Burst color={T.blue} size={60} style={{ position: "absolute", right: "8%", bottom: "10%", width: "16%", height: "auto" }} />
    </div>
  );
  if (kind === 1) return (
    <div style={{ ...base, background: T.orange, padding: "9%", display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
      <div style={{ fontSize: "22cqw", lineHeight: .85, color: "#fff", fontWeight: 400 }}>13</div>
      <div style={{ fontSize: "4.4cqw", color: "rgba(255,255,255,.9)", marginTop: "4%" }}>years of global brand expertise, encoded.</div>
    </div>
  );
  if (kind === 2) return (
    <div style={{ ...base, background: "#0c0e16", padding: "8%", display: "grid", gridTemplateColumns: "1.1fr 1fr", gap: "6%" }}>
      <div style={{ borderRadius: 8, background: "linear-gradient(140deg,#0044D8,#11131f)" }} />
      <div style={{ display: "flex", flexDirection: "column", gap: "7%", justifyContent: "center" }}>
        {["Audience","Tone of voice","Visual system","Rollout"].map((t,i)=>(
          <div key={i} style={{ display:"flex", alignItems:"center", gap:"6%" }}>
            <span style={{ width:"7%", aspectRatio:"1", borderRadius:99, background: i===0?T.amber:"rgba(255,255,255,.3)" }} />
            <span style={{ fontSize:"4cqw", color: i===0?"#fff":"rgba(255,255,255,.55)" }}>{t}</span>
          </div>
        ))}
      </div>
    </div>
  );
  return (
    <div style={{ ...base, background: T.blue, padding: "9%", display: "flex", alignItems: "center" }}>
      <div style={{ fontSize: "6.4cqw", lineHeight: 1.12, color: "#fff", fontWeight: 400 }}>
        “Every slide, on-brand by default —<br/>at the speed of thought.”
      </div>
    </div>
  );
}

function ConsisticaVisual() {
  const [active, setActive] = React.useState(0);
  const [auto, setAuto] = React.useState(true);
  React.useEffect(() => {
    if (!auto) return;
    const t = setInterval(() => setActive((a) => (a + 1) % 4), 2600);
    return () => clearInterval(t);
  }, [auto]);
  const go = (i) => { setActive(i); setAuto(false); setTimeout(() => setAuto(true), 6000); };
  return (
    <div data-reveal="scale" style={{ position: "relative" }}>
      <div style={{ position: "relative", borderRadius: 20, padding: 18, background: "linear-gradient(160deg,#13151f,#0a0b12)",
        border: "1px solid rgba(255,255,255,.08)", boxShadow: "0 40px 90px -50px rgba(0,0,0,.9)" }}>
        {/* window chrome */}
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14, paddingLeft: 4 }}>
          <span style={{ width: 9, height: 9, borderRadius: 9, background: "#2c3147" }} />
          <span style={{ width: 9, height: 9, borderRadius: 9, background: "#2c3147" }} />
          <span style={{ width: 9, height: 9, borderRadius: 9, background: "#2c3147" }} />
          <span style={{ marginLeft: 10, fontSize: 12.5, color: "rgba(255,255,255,.45)", letterSpacing: ".04em" }}>consistica.ai — generating deck</span>
          <span className="fx-live" style={{ marginLeft: "auto", display: "inline-flex", alignItems: "center", gap: 7, fontSize: 12, color: T.amber }}>
            <span style={{ width: 6, height: 6, borderRadius: 9, background: T.amber, animation: "fx-pulse 1.4s ease-in-out infinite" }} />AI
          </span>
        </div>
        {/* stage */}
        <div style={{ position: "relative", width: "100%", aspectRatio: "16/9", containerType: "inline-size", borderRadius: 12, overflow: "hidden", background: "#000" }}>
          {[0,1,2,3].map((k) => (
            <div key={k} style={{ position: "absolute", inset: 0, transition: "opacity .7s ease, transform .7s cubic-bezier(.16,1,.3,1)",
              opacity: active === k ? 1 : 0, transform: active === k ? "none" : "scale(1.04)", pointerEvents: "none" }}>
              <Slide kind={k} />
            </div>
          ))}
          {/* scan shimmer */}
          <div style={{ position: "absolute", inset: 0, pointerEvents: "none",
            background: "linear-gradient(105deg, transparent 40%, rgba(255,255,255,.07) 50%, transparent 60%)",
            backgroundSize: "260% 100%", animation: "fx-scan 2.6s linear infinite" }} />
        </div>
        {/* filmstrip */}
        <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
          {[0,1,2,3].map((k) => (
            <button key={k} onClick={() => go(k)} data-cursor-label=""
              style={{ flex: 1, aspectRatio: "16/9", borderRadius: 6, overflow: "hidden", position: "relative", padding: 0,
                cursor: "pointer", containerType: "inline-size", border: active === k ? `1.5px solid ${T.amber}` : "1.5px solid rgba(255,255,255,.1)",
                opacity: active === k ? 1 : 0.5, transition: "opacity .3s, border-color .3s" }}>
              <Slide kind={k} />
            </button>
          ))}
        </div>
      </div>
      <div style={{ position: "absolute", right: 18, bottom: -22, transform: "translateY(50%)" }}>
        <button onClick={() => go((active + 1) % 4)} data-magnetic="0.3" data-magnetic-area data-cursor-label="Generate"
          style={{ display: "inline-flex", alignItems: "center", gap: 12, background: T.amber, color: T.ink, border: "none",
            borderRadius: 999, padding: "13px 22px", fontFamily: "Aeonik", fontWeight: 500, fontSize: 14.5, cursor: "pointer",
            boxShadow: "0 12px 30px -10px rgba(255,186,0,.5)" }}>
          ⟳ Regenerate deck
        </button>
      </div>
    </div>
  );
}

function Consistica() {
  return (
    <LabFrame
      id="consistica" index="01" kicker="Presentation AI" accent={T.amber}
      name="Consistica"
      body="The pinnacle of presentation AI — forged by 13 years of global branding and secured for the enterprise. It doesn’t just build decks; it encapsulates a decade of brand expertise, with creative automation fortified by uncompromising data security."
      chips={["Brand-locked", "Creative automation", "Enterprise-secure"]}
      href="https://consistica.ai/"
      visual={<ConsisticaVisual />}
    />
  );
}
Object.assign(window, { Consistica });
