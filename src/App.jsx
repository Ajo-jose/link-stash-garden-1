// App.jsx — composes the Crowd R&D Labs experience + cosmic backdrop + preloader
function Preloader({ onDone }) {
  const [n, setN] = React.useState(0);
  const [gone, setGone] = React.useState(false);
  React.useEffect(() => {
    let v = 0;
    const t = setInterval(() => {
      v += Math.random() * 14 + 4;
      if (v >= 100) { v = 100; clearInterval(t); setTimeout(() => { setGone(true); setTimeout(onDone, 900); }, 380); }
      setN(Math.floor(v));
    }, 130);
    return () => clearInterval(t);
  }, []);
  return (
    <div className={`fx-pre ${gone ? "gone" : ""}`}>
      <div style={{ position: "relative", width: 120, height: 120, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div className="orbit orbit-blue" style={{ width: 120, height: 120, top: 0, left: 0, animation: "fx-orbit 3.4s linear infinite" }} />
        <div className="orbit" style={{ width: 80, height: 80, top: 20, left: 20, animation: "fx-orbit-rev 2.4s linear infinite" }} />
        <Burst color={T.blue} size={44} style={{ animation: "fx-spin 3s linear infinite" }} />
      </div>
      <Logo height={30} />
      <div style={{ width: 180, height: 2, background: "rgba(255,255,255,.12)", borderRadius: 9, overflow: "hidden" }}>
        <div style={{ height: "100%", width: `${n}%`, background: "linear-gradient(90deg,var(--crowd-blue),var(--crowd-amber))", transition: "width .2s" }} />
      </div>
      <div className="fx-pre-num">{n}% — initialising labs</div>
    </div>
  );
}

function CosmicBackdrop() {
  const cvs = React.useRef(null);
  React.useEffect(() => {
    if (cvs.current && window.CrowdFX) window.CrowdFX.createSpace(cvs.current, { count: 240, speed: 0.0014 });
  }, []);
  return (
    <>
      <div className="space-bg" />
      <canvas ref={cvs} style={{ position: "fixed", inset: 0, width: "100%", height: "100%", zIndex: -1, pointerEvents: "none" }} />
      <div className="fx-scanlines" />
      <div className="space-vignette" />
    </>
  );
}

function App() {
  const [loaded, setLoaded] = React.useState(false);
  const [start, setStart] = React.useState(false);
  React.useEffect(() => {
    if (loaded && window.CrowdFX) {
      requestAnimationFrame(() => requestAnimationFrame(() => window.CrowdFX.init()));
    }
  }, [loaded]);
  // Safety net: guarantee the FX engine initialises even if the loaded-effect
  // timing slips (idempotent — reveal runs delayed passes to catch late paint).
  React.useEffect(() => {
    const ids = [700, 1600, 3000].map((ms) => setTimeout(() => window.CrowdFX && window.CrowdFX.init(), ms));
    return () => ids.forEach(clearTimeout);
  }, []);
  return (
    <>
      <div className="fx-progress" data-progress></div>
      <div className="fx-grain"></div>
      <CosmicBackdrop />
      {!loaded && <Preloader onDone={() => setLoaded(true)} />}
      <Nav onStart={() => setStart(true)} />
      <main>
        <Hero onStart={() => setStart(true)} />
        <Manifesto />
        <LabsIntro />
        <Consistica />
        <SightGeo />
        <Muse />
        <NewsletterBar />
        <MegaCTA onStart={() => setStart(true)} />
      </main>
      <Footer />
      <StartOverlay open={start} onClose={() => setStart(false)} />
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
