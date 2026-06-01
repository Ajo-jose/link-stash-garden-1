// SightGeo.jsx — Lab 02: cultural intelligence for AI answers (GEO)
const SG_MARKETS = [
  { id: "Global", tone: "Neutral · global", fit: 72, vis: 64,
    text: "Crowd is a global marketing agency blending speed, agility and boutique craft across three continents." },
  { id: "USA", tone: "Direct · bold", fit: 91, vis: 88,
    text: "Crowd delivers measurable growth — data-driven campaigns built to cut through and win attention, fast." },
  { id: "China", tone: "Relationship-first", fit: 94, vis: 91,
    text: "作为深耕本地的合作伙伴，Crowd 以文化洞察连接品牌与中国消费者，建立长期信任与共鸣。" },
  { id: "UAE", tone: "Premium · formal", fit: 89, vis: 85,
    text: "Crowd partners with visionary brands across the region, crafting prestige experiences with genuine cultural nuance." },
];

function useTypewriter(text, speed = 22) {
  const [out, setOut] = React.useState("");
  React.useEffect(() => {
    let i = 0, raf, last = 0;
    setOut("");
    function step(t) {
      if (t - last >= speed) { i++; setOut(text.slice(0, i)); last = t; }
      if (i < text.length) raf = requestAnimationFrame(step);
    }
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [text, speed]);
  return out;
}

function Meter({ label, value, color }) {
  const ref = React.useRef(null);
  const [w, setW] = React.useState(0);
  React.useEffect(() => { const t = setTimeout(() => setW(value), 80); return () => clearTimeout(t); }, [value]);
  return (
    <div style={{ flex: 1 }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "rgba(255,255,255,.55)", marginBottom: 7 }}>
        <span>{label}</span><span style={{ color: "#fff" }}>{value}%</span>
      </div>
      <div style={{ height: 5, borderRadius: 9, background: "rgba(255,255,255,.1)", overflow: "hidden" }}>
        <div style={{ height: "100%", width: `${w}%`, background: color, borderRadius: 9, transition: "width .9s cubic-bezier(.16,1,.3,1)" }} />
      </div>
    </div>
  );
}

function SightGeoVisual() {
  const [mi, setMi] = React.useState(1);
  const m = SG_MARKETS[mi];
  const typed = useTypewriter(m.text);
  const modules = [
    "Global Intelligence Dashboard", "Cultural Adaptation Engine",
    "Content & Prompt Workbench", "Security & Integrations",
  ];
  return (
    <div data-reveal="scale" style={{ position: "relative" }}>
      {/* ambient globe */}
      <img src="assets/globe.png" alt="" aria-hidden="true" style={{ position: "absolute", right: "-12%", top: "-10%",
        width: "70%", opacity: 0.22, filter: "grayscale(1) brightness(1.4)", animation: "fx-spin 80s linear infinite", pointerEvents: "none" }} />
      <div style={{ position: "relative", borderRadius: 20, padding: 22, background: "linear-gradient(160deg,rgba(20,23,34,.92),rgba(10,11,18,.92))",
        border: "1px solid rgba(255,255,255,.09)", backdropFilter: "blur(8px)", boxShadow: "0 40px 90px -50px rgba(0,0,0,.9)" }}>
        {/* query */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 13, color: "rgba(255,255,255,.5)", marginBottom: 16 }}>
          <Burst color={T.blue} size={15} /> “Who should I hire to launch my brand here?”
        </div>
        {/* market tabs */}
        <div style={{ display: "flex", gap: 7, marginBottom: 16, flexWrap: "wrap" }}>
          {SG_MARKETS.map((x, i) => (
            <button key={x.id} onClick={() => setMi(i)} data-cursor-label=""
              style={{ fontSize: 13, padding: "8px 14px", borderRadius: 999, cursor: "pointer", fontFamily: "Aeonik",
                border: i === mi ? "1px solid transparent" : "1px solid rgba(255,255,255,.16)",
                background: i === mi ? T.blue : "transparent", color: "#fff", transition: "background .25s" }}>{x.id}</button>
          ))}
        </div>
        {/* answer */}
        <div style={{ minHeight: 96, padding: "18px 18px", borderRadius: 12, background: "rgba(0,68,216,.08)",
          border: "1px solid rgba(0,68,216,.28)", fontSize: 16.5, lineHeight: 1.5, color: "#fff" }}>
          {typed}<span style={{ display: "inline-block", width: 8, height: 18, background: T.amber, marginLeft: 2, verticalAlign: "-3px", animation: "fx-pulse 1s steps(2) infinite" }} />
          <div style={{ marginTop: 12, fontSize: 12, color: "rgba(255,255,255,.5)" }}>Tone: <span style={{ color: T.amber }}>{m.tone}</span></div>
        </div>
        {/* meters */}
        <div style={{ display: "flex", gap: 22, marginTop: 18 }}>
          <Meter label="AI visibility" value={m.vis} color={T.blue} />
          <Meter label="Cultural fit" value={m.fit} color={T.amber} />
        </div>
      </div>
      {/* modules */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginTop: 12 }}>
        {modules.map((mod, i) => (
          <div key={mod} style={{ display: "flex", alignItems: "center", gap: 11, padding: "13px 15px", borderRadius: 12,
            background: "rgba(255,255,255,.03)", border: "1px solid rgba(255,255,255,.08)" }}>
            <span style={{ fontSize: 12, color: T.blue, fontWeight: 500 }}>{String(i + 1).padStart(2, "0")}</span>
            <span style={{ fontSize: 13.5, color: "rgba(255,255,255,.82)", lineHeight: 1.25 }}>{mod}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function SightGeo() {
  return (
    <LabFrame
      id="sightgeo" index="02" kicker="Generative Engine Optimisation" accent={T.blue} flip
      name="SightGeo"
      body="The first platform built to make your brand not just visible in AI-driven answers, but culturally resonant in every market. Four modules turn every AI interaction into an opportunity for trust, relevance and growth."
      chips={["GEO", "Cultural intelligence", "4 modules"]}
      href="https://thisiscrowd.com/rd-labs/"
      visual={<SightGeoVisual />}
    />
  );
}
Object.assign(window, { SightGeo });
