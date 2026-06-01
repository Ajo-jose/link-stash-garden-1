// primitives.jsx — Crowd R&D Labs shared React primitives
const T = {
  ink: "#212434", inkDeep: "#090A11", blue: "#0044D8", orange: "#FE5C0E",
  amber: "#FFBA00", white: "#FFFFFF", paper: "#F1F2F9", muted: "#9A9BAC",
};

function Arrow({ color = "#fff", size = 15 }) {
  const d = [[1.102,1.102],[1.102,14.327],[7.714,1.102],[7.714,7.714],[7.714,14.327],[14.327,7.714]];
  return (
    <svg width={size} height={size} viewBox="0 0 15.429 15.429" fill={color} style={{ flex: "none" }}>
      {d.map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r="1.102" />)}
    </svg>
  );
}

function Burst({ color = T.blue, size = 46, style, className }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 273 273" fill={color} style={style}>
      <path d="M 273 129.964 L 169.349 129.964 L 265.114 90.299 L 260.108 78.225 L 164.351 117.89 L 237.64 44.601 L 228.399 35.36 L 155.11 108.649 L 194.775 12.892 L 182.701 7.886 L 143.036 103.651 L 143.036 0 L 129.964 0 L 129.964 103.643 L 90.299 7.886 L 78.225 12.892 L 117.89 108.649 L 44.601 35.36 L 35.36 44.601 L 108.649 117.89 L 12.892 78.225 L 7.886 90.299 L 103.643 129.964 L 0 129.964 L 0 143.036 L 103.651 143.036 L 7.886 182.701 L 12.892 194.775 L 108.649 155.11 L 35.36 228.399 L 44.601 237.64 L 117.89 164.351 L 78.225 260.108 L 90.299 265.114 L 129.964 169.357 L 129.964 273 L 143.036 273 L 143.036 169.349 L 182.701 265.114 L 194.775 260.108 L 155.11 164.351 L 228.399 237.64 L 237.64 228.399 L 164.351 155.11 L 260.108 194.775 L 265.114 182.701 L 169.349 143.036 L 273 143.036 L 273 129.964 Z" />
    </svg>
  );
}

// Official Crowd wordmark — "CR✷WD" with the orange globe mark replacing the O.
function Logo({ height = 30, color = "#fff" }) {
  return (
    <svg height={height} width={height * (199 / 60)} viewBox="0 0 199 60" fill="none"
      xmlns="http://www.w3.org/2000/svg" style={{ display: "block", flex: "none" }} aria-label="Crowd">
      <path fill={color} d="M14.7039 17.309C17.2755 17.2674 19.7642 18.2648 21.6099 20.0726L21.6929 20.1349L24.9282 16.8934L24.8452 16.8103C23.5387 15.5635 22.0455 14.5662 20.3864 13.8597C18.5821 13.0909 16.6533 12.6961 14.7039 12.7168C10.6391 12.7168 7.13419 14.1714 4.31369 17.0388C1.4932 19.9063 0 23.3972 0 27.4075C0 31.4178 1.45172 34.9502 4.31369 37.7761C7.17566 40.6436 10.6805 42.0981 14.7039 42.0981C16.6533 42.1189 18.5821 41.7241 20.3864 40.9553C22.0455 40.2488 23.5387 39.2514 24.8452 38.0047L24.9282 37.9423L21.6929 34.7424L21.6099 34.8047C17.5451 38.6488 11.1368 38.441 7.32084 34.3684C5.55803 32.4775 4.56256 30.0048 4.5833 27.4283C4.60404 21.818 9.12512 17.309 14.7039 17.309Z" />
      <path fill={color} d="M52.4907 31.4385C57.4473 29.3814 59.7908 23.6672 57.7169 18.7219C56.2237 15.1063 52.698 12.7583 48.7991 12.7375H34.1367V42.1188H38.6578V32.2073H47.3681L53.1128 42.1188H58.339L52.2833 31.5216L52.4907 31.4385ZM53.9216 22.4413C53.9424 23.8127 53.4032 25.1425 52.4077 26.0983C51.4537 27.0749 50.1472 27.636 48.7991 27.6152L38.6578 27.5736V17.3089H48.7991C51.6196 17.3297 53.9009 19.6153 53.9216 22.4413Z" />
      <path fill={color} d="M163.754 12.7375L154.919 31.6671L146.229 13.0077L137.561 31.6671L128.705 12.7791L128.684 12.7375H123.977L137.561 41.8487L146.229 23.1685L154.919 41.8487L168.399 12.883L168.462 12.7375H163.754Z" />
      <path fill={color} d="M194.592 17.039C191.75 14.1716 188.287 12.717 184.243 12.717H174.537V42.0983H184.243C188.287 42.0983 191.771 40.6438 194.592 37.7763C197.454 34.9504 198.905 31.4595 198.905 27.4077C198.905 23.3558 197.454 19.9065 194.592 17.039ZM194.322 27.4285C194.322 32.9972 189.822 37.527 184.264 37.5477H179.058V17.3092H184.222C189.78 17.3507 194.281 21.8389 194.322 27.4285Z" />
      <path fill="#FE5C0E" d="M110.102 25.1217C109.583 25.0178 108.712 24.8724 108.09 24.7061C108.007 21.7555 107.737 18.8257 107.281 15.8959L104.834 16.2491C98.0108 22.7945 87.0607 22.9192 78.6407 23.501C78.5577 23.8542 78.4748 24.249 78.4126 24.6438C77.6037 24.8724 76.5461 25.0594 76.1313 25.1217C75.9032 26.6593 75.9032 28.2385 76.1313 29.7762C76.8364 29.9008 77.7074 30.0671 78.4126 30.2749C78.4748 30.6489 78.5577 31.0437 78.6407 31.3969C79.6776 31.48 80.7353 31.5631 81.8345 31.6463C81.4612 32.519 81.1086 33.454 80.6938 34.6176C80.0509 36.4046 79.5739 38.9396 79.408 39.8955C79.3251 40.3318 79.5739 40.7682 79.9887 40.9136C81.5027 41.3084 83.0581 41.6201 84.6135 41.8487C85.0698 41.9318 85.526 41.6617 85.6297 41.2045C85.7127 40.8721 85.5882 40.5396 85.3394 40.311C83.9913 39.1474 84.572 35.2826 86.0238 31.9787C92.8054 32.6021 99.8773 33.9319 104.813 38.6695L107.24 39.0435C107.717 36.1345 107.986 33.2047 108.069 30.2541C108.691 30.0878 109.708 29.9008 110.06 29.8385C110.309 28.2593 110.309 26.6801 110.102 25.1217ZM116.344 27.5736C116.303 40.3526 105.975 50.742 93.2202 50.7004C90.9181 50.6797 88.6161 50.3264 86.4178 49.6823L78.4748 52.7991L78.931 45.7759C73.3523 41.3292 70.0755 34.5969 70.0548 27.4489C70.0963 14.67 80.5072 4.3221 93.2824 4.36366C106.058 4.40522 116.386 14.8154 116.344 27.5736ZM120.699 27.5944C120.699 12.4258 108.443 0.0416626 93.2824 0.000104989C78.1222 -0.0414527 65.7411 12.2596 65.6996 27.4282C65.6581 35.1371 68.8727 42.5136 74.5137 47.7291L73.8915 59.1366L86.397 54.2121L86.6874 54.2744C88.8235 54.7939 91.0011 55.0432 93.1994 55.064C108.214 55.0848 120.699 42.846 120.699 27.5944Z" />
    </svg>
  );
}

function Eyebrow({ children, color = T.amber, style }) {
  return (
    <span style={{ fontFamily: "Aeonik", fontSize: 14, lineHeight: 1, letterSpacing: "0.18em",
      textTransform: "uppercase", color, display: "inline-flex", alignItems: "center", gap: 10, ...style }}>
      <span style={{ width: 22, height: 1, background: "currentColor", opacity: .6 }} />{children}
    </span>
  );
}

// Kinetic heading: word-by-word mask + fade reveal. The engine adds `.fx-in` via its
// scroll-based reveal pass (it selects `.kin`), so no observer is needed here.
// `delay` (seconds) offsets the whole line so stacked lines cascade in one-by-one.
function Kinetic({ text, tag = "h2", style, className = "", delay = 0 }) {
  const words = text.split(" ");
  const Tag = tag;
  return (
    <Tag className={`kin ${className}`} style={style}>
      {words.map((w, i) => (
        <React.Fragment key={i}>
          <span className="w"><i style={{ transitionDelay: `${(delay + i * 0.045).toFixed(3)}s` }}
            dangerouslySetInnerHTML={{ __html: w }} /></span>{i < words.length - 1 ? " " : ""}
        </React.Fragment>
      ))}
    </Tag>
  );
}

// Magnetic pill button
function CTAButton({ children, variant = "blue", onClick, magnetic = 0.4, cursorLabel }) {
  const map = {
    blue:   { bg: T.blue,   fg: "#fff",    hov: "#0039B4" },
    white:  { bg: "#fff",   fg: T.blue,    hov: "#EAF0FF" },
    orange: { bg: T.orange, fg: "#fff",    hov: "#E14E08" },
    ghost:  { bg: "transparent", fg: "#fff", hov: "rgba(255,255,255,.08)" },
  };
  const v = map[variant];
  const [hover, setHover] = React.useState(false);
  return (
    <span data-magnetic={magnetic} data-magnetic-area style={{ display: "inline-flex" }}>
      <button onClick={onClick} data-cursor-label={cursorLabel || ""}
        onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
        style={{
          display: "inline-flex", alignItems: "center", gap: 20,
          border: variant === "ghost" ? "1.4px solid rgba(255,255,255,.32)" : (variant === "orange" ? `3px solid ${T.orange}` : "none"),
          fontFamily: "Aeonik", fontWeight: 500, fontSize: 16, borderRadius: 999,
          padding: "16px 20px 16px 26px", whiteSpace: "nowrap",
          background: hover ? v.hov : v.bg, color: v.fg,
          transition: "background .25s ease", pointerEvents: "auto",
        }}>
        {children}
        <span style={{ display: "inline-flex", transform: hover ? "translateX(4px)" : "none", transition: "transform .25s ease" }}>
          <Arrow color={v.fg} />
        </span>
      </button>
    </span>
  );
}

// Orbital system: concentric rotating rings + glowing core. Decorative.
function OrbitSystem({ size = 620, core = 120, style }) {
  const rings = [
    { d: size, dur: 90, cls: "orbit" },
    { d: size * 0.74, dur: 64, cls: "orbit orbit-blue", rev: true },
    { d: size * 0.5, dur: 44, cls: "orbit" },
    { d: size * 0.3, dur: 30, cls: "orbit orbit-blue", rev: true },
  ];
  return (
    <div style={{ position: "relative", width: size, height: size, ...style }}>
      {rings.map((r, i) => (
        <div key={i} className={r.cls} style={{
          width: r.d, height: r.d, top: "50%", left: "50%", marginTop: -r.d / 2, marginLeft: -r.d / 2,
          animation: `${r.rev ? "fx-orbit-rev" : "fx-orbit"} ${r.dur}s linear infinite`,
        }} />
      ))}
      <div className="core-glow" style={{
        position: "absolute", width: core, height: core, top: "50%", left: "50%",
        marginTop: -core / 2, marginLeft: -core / 2, animation: "fx-breathe 6s ease-in-out infinite",
      }} />
    </div>
  );
}

// Section shell with consistent gutters
function Section({ id, children, style, label }) {
  return (
    <section id={id} data-screen-label={label} style={{ position: "relative", padding: "0 clamp(20px, 6vw, 96px)", ...style }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", width: "100%" }}>{children}</div>
    </section>
  );
}

Object.assign(window, { T, Arrow, Burst, Logo, Eyebrow, Kinetic, CTAButton, Section, OrbitSystem });
