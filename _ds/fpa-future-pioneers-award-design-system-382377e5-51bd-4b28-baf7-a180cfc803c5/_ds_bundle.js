/* @ds-bundle: {"format":4,"namespace":"FPAFuturePioneersAwardDesignSystem_382377","components":[{"name":"NewsCard","sourcePath":"components/cards/NewsCard.jsx"},{"name":"FocusAreaRow","sourcePath":"components/core/FocusAreaList.jsx"},{"name":"FocusAreaList","sourcePath":"components/core/FocusAreaList.jsx"},{"name":"PillButton","sourcePath":"components/core/PillButton.jsx"},{"name":"Group20679","sourcePath":"components/layout/Group20679.jsx"},{"name":"IndustryRail","sourcePath":"components/navigation/IndustryRail.jsx"},{"name":"NavLink","sourcePath":"components/navigation/NavLink.jsx"},{"name":"LangToggle","sourcePath":"components/navigation/NavLink.jsx"}],"sourceHashes":{"components/cards/NewsCard.jsx":"65aefed9b410","components/core/FocusAreaList.jsx":"084e7059c533","components/core/PillButton.jsx":"e6b32f78c32f","components/layout/Group20679.jsx":"233cb7d8d01e","components/navigation/IndustryRail.jsx":"9c8c04c98dd3","components/navigation/NavLink.jsx":"4986e28c1aba","ui_kits/fpa-website/Homepage.jsx":"a10dbd434314","ui_kits/fpa-website/IndustryBlock.jsx":"70d195e243c2"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.FPAFuturePioneersAwardDesignSystem_382377 = window.FPAFuturePioneersAwardDesignSystem_382377 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/cards/NewsCard.jsx
try { (() => {
function ArrowIcon() {
  return /*#__PURE__*/React.createElement("svg", {
    width: "16.5",
    height: "18.9",
    viewBox: "0 0 16.500 18.892",
    fill: "currentColor"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 8.228 0 L 16.5 8.789 L 16.5 10.685 L 0 10.685 L 0 8.685 L 13.656 8.685 L 6.772 1.37 L 8.228 0 Z M 12.707 13.892 L 7.707 18.892 L 6.293 17.478 L 11.293 12.478 L 12.707 13.892 Z",
    fillRule: "evenodd"
  }));
}
function NewsCard({
  image,
  title,
  href = "#"
}) {
  return /*#__PURE__*/React.createElement("a", {
    href: href,
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 20,
      textDecoration: "none",
      width: 410
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: "100%",
      height: 318,
      borderRadius: "var(--radius-card)",
      overflow: "hidden",
      backgroundImage: `url(${image})`,
      backgroundSize: "cover",
      backgroundPosition: "center"
    }
  }), /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: 0,
      font: "var(--text-h3)",
      color: "var(--text-primary)"
    }
  }, title), /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 10,
      font: "var(--text-body-sm)",
      color: "var(--text-primary)"
    }
  }, "See the article ", /*#__PURE__*/React.createElement(ArrowIcon, null)));
}
Object.assign(__ds_scope, { NewsCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/cards/NewsCard.jsx", error: String((e && e.message) || e) }); }

// components/core/FocusAreaList.jsx
try { (() => {
function ToggleIcon() {
  return /*#__PURE__*/React.createElement("svg", {
    width: "9",
    height: "9",
    viewBox: "0 0 9 9",
    fill: "currentColor"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 6.75 0 L 7.5 0 L 7.5 -0.75 L 6.75 -0.75 L 6.75 0 Z M 0 0 L 0 0.75 L 6.75 0.75 L 6.75 0 L 6.75 -0.75 L 0 -0.75 L 0 0 Z M 6.75 0 L 6 0 L 6 6.75 L 6.75 6.75 L 7.5 6.75 L 7.5 0 L 6.75 0 Z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M 9 0 L 8.47 -0.53 L -0.53 8.47 L 0 9 L 0.53 9.53 L 9.53 0.53 L 9 0 Z",
    transform: "translate(0,0)"
  }));
}
function FocusAreaRow({
  label,
  href = "#"
}) {
  return /*#__PURE__*/React.createElement("a", {
    href: href,
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 20,
      textDecoration: "none"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      height: 1,
      background: "var(--text-primary)",
      opacity: .2,
      width: "100%"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 13,
      alignItems: "center",
      color: "var(--text-primary)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: "var(--text-body)",
      whiteSpace: "nowrap"
    }
  }, label), /*#__PURE__*/React.createElement(ToggleIcon, null)));
}
function FocusAreaList({
  items
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 20
    }
  }, items.map(label => /*#__PURE__*/React.createElement(FocusAreaRow, {
    key: label,
    label: label
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 1,
      background: "var(--text-primary)",
      opacity: .2,
      width: "100%"
    }
  }));
}
Object.assign(__ds_scope, { FocusAreaRow, FocusAreaList });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/FocusAreaList.jsx", error: String((e && e.message) || e) }); }

// components/core/PillButton.jsx
try { (() => {
function PillButton({
  label = "Explore More",
  arrow = true,
  tinted = false,
  href,
  onClick
}) {
  const Tag = href ? "a" : "button";
  return /*#__PURE__*/React.createElement(Tag, {
    href: href,
    onClick: onClick,
    style: {
      position: "relative",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      width: 189,
      height: 60,
      borderRadius: "var(--radius-pill-sm)",
      background: tinted ? "rgba(0,132,213,.3)" : "rgba(0,132,213,0)",
      border: "none",
      cursor: "pointer",
      overflow: "hidden",
      textDecoration: "none"
    }
  }, /*#__PURE__*/React.createElement("span", {
    "aria-hidden": true,
    style: {
      position: "absolute",
      left: 11,
      top: 24,
      width: 168,
      height: 40,
      opacity: .5,
      borderRadius: "var(--radius-pill-lg)",
      background: "var(--accent-cta)",
      filter: "blur(18px)"
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      font: "var(--text-button)",
      color: "var(--text-primary)",
      whiteSpace: "nowrap",
      display: "inline-flex",
      alignItems: "center",
      gap: 8
    }
  }, label, arrow ? " →" : ""));
}
Object.assign(__ds_scope, { PillButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/PillButton.jsx", error: String((e && e.message) || e) }); }

// components/layout/Group20679.jsx
try { (() => {
function Group20679({
  locations = ["UAE", "KSA", "EGYPT"],
  whatWeDo = ["Energy", "Technology", "Healthcare", "Real Estate"],
  usefulLinks = ["Become a supplier", "Blogs"],
  backgroundImage = "../../assets/images/footer-bg.png"
}) {
  const col = (heading, items) => /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: "var(--text-label)",
      color: "var(--text-label)",
      textTransform: "uppercase"
    }
  }, heading), items.map(it => /*#__PURE__*/React.createElement("span", {
    key: it,
    style: {
      font: "var(--text-body-sm)",
      color: "var(--text-primary)"
    }
  }, it)));
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      position: "relative",
      overflow: "hidden",
      borderRadius: "var(--radius-footer) var(--radius-footer) 0 0",
      background: `linear-gradient(163.45deg, rgba(17,24,33,.6) 48.41%, rgba(17,24,33,0) 62.1%), var(--surface-footer) url(${backgroundImage}) center/cover no-repeat`,
      padding: "81px 80px 40px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 80,
      flexWrap: "wrap"
    }
  }, col("Locations", locations), col("What we do", whatWeDo), col("Useful links", usefulLinks), /*#__PURE__*/React.createElement("div", {
    style: {
      marginLeft: "auto",
      display: "flex",
      flexDirection: "column",
      gap: 12,
      minWidth: 267
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: "600 14px/21.6px var(--font-display)",
      color: "var(--text-primary)"
    }
  }, "Stay updated with our latest news"), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      background: "var(--fpa-white)",
      borderRadius: 7.2,
      height: 50.28,
      display: "flex",
      alignItems: "center",
      padding: "0 16px",
      justifyContent: "space-between"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: "400 12.6px var(--font-display)",
      color: "var(--fpa-navy)"
    }
  }, "Email address *"), /*#__PURE__*/React.createElement("svg", {
    width: "12.6",
    height: "11.5",
    viewBox: "0 0 12.59 11.52",
    fill: "var(--accent-primary)"
  }, /*#__PURE__*/React.createElement("rect", {
    width: "12.59",
    height: "11.52"
  }))))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 60,
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      borderRadius: 140,
      backdropFilter: "blur(14px)",
      padding: "16px 28px"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: "var(--text-footer)",
      color: "var(--text-primary)"
    }
  }, "\xA9 2025 All rights reserved."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 23
    }
  }, Array.from({
    length: 5
  }).map((_, i) => /*#__PURE__*/React.createElement("span", {
    key: i,
    style: {
      width: 20,
      height: 20,
      background: "var(--fpa-white)",
      display: "inline-block",
      WebkitMaskImage: "none"
    }
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 24
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: "var(--text-footer)",
      color: "var(--text-primary)"
    }
  }, "Privacy Policy"), /*#__PURE__*/React.createElement("span", {
    style: {
      font: "var(--text-footer)",
      color: "var(--text-primary)"
    }
  }, "Terms of Service"))));
}
Object.assign(__ds_scope, { Group20679 });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/layout/Group20679.jsx", error: String((e && e.message) || e) }); }

// components/navigation/IndustryRail.jsx
try { (() => {
function IndustryRail({
  items = ["Energy", "Technology", "Healthcare", "Real Estate"],
  activeIndex = 0
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: 15
    }
  }, items.map((label, i) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: label
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 9,
      height: 9,
      borderRadius: "50%",
      background: i === activeIndex ? "var(--accent-primary)" : "var(--text-primary)"
    }
  }), i < items.length - 1 && /*#__PURE__*/React.createElement("div", {
    style: {
      width: 3,
      height: 33,
      display: "flex",
      flexDirection: "column",
      gap: 8,
      alignItems: "center"
    }
  }, Array.from({
    length: 4
  }).map((_, d) => /*#__PURE__*/React.createElement("span", {
    key: d,
    style: {
      width: 3,
      height: 3,
      borderRadius: "50%",
      background: "var(--fpa-gray-300)",
      opacity: .4
    }
  }))))));
}
Object.assign(__ds_scope, { IndustryRail });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/IndustryRail.jsx", error: String((e && e.message) || e) }); }

// components/navigation/NavLink.jsx
try { (() => {
function NavLink({
  label,
  hasChevron = false,
  href = "#"
}) {
  return /*#__PURE__*/React.createElement("a", {
    href: href,
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 8,
      textDecoration: "none",
      font: "var(--text-nav)",
      color: "var(--text-primary)",
      whiteSpace: "nowrap"
    }
  }, label, hasChevron && /*#__PURE__*/React.createElement("svg", {
    width: "12.6",
    height: "7.1",
    viewBox: "0 0 12.595 7.125",
    fill: "currentColor"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 6.695 6.96 C 6.475 7.18 6.119 7.18 5.9 6.96 L 0.165 1.225 C -0.055 1.006 -0.055 0.65 0.165 0.43 L 0.43 0.165 C 0.65 -0.055 1.006 -0.055 1.225 0.165 L 6.297 5.237 L 11.369 0.165 C 11.589 -0.055 11.945 -0.055 12.165 0.165 L 12.43 0.43 C 12.65 0.65 12.65 1.006 12.43 1.225 L 6.695 6.96 Z"
  })));
}
function LangToggle() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 20,
      height: 20,
      borderRadius: "50%",
      boxShadow: "inset 0 0 0 2px var(--text-primary)"
    }
  });
}
Object.assign(__ds_scope, { NavLink, LangToggle });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/NavLink.jsx", error: String((e && e.message) || e) }); }

// ui_kits/fpa-website/Homepage.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const NS = window.FPAFuturePioneersAwardDesignSystem_382377;
const {
  PillButton,
  NavLink,
  LangToggle,
  IndustryRail,
  NewsCard,
  Group20679
} = NS;
const {
  IndustryBlock
} = window;
function Nav() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      zIndex: 10,
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "54px 80px 0"
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/icons/nav-logo-mark.svg",
    alt: "Future Pioneers Award",
    style: {
      height: 40,
      width: "auto"
    }
  }), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: "flex",
      gap: 32,
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement(NavLink, {
    label: "Who we are",
    hasChevron: true
  }), /*#__PURE__*/React.createElement(NavLink, {
    label: "What we do",
    hasChevron: true
  }), /*#__PURE__*/React.createElement(NavLink, {
    label: "Work for us"
  }), /*#__PURE__*/React.createElement(NavLink, {
    label: "Contact us"
  }), /*#__PURE__*/React.createElement(NavLink, {
    label: "EN/AR"
  }), /*#__PURE__*/React.createElement(LangToggle, null)));
}
function Hero() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      position: "relative",
      height: 810,
      overflow: "hidden",
      backgroundImage: "url(../../assets/images/hero-video-poster.png)",
      backgroundSize: "cover",
      backgroundPosition: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      background: "linear-gradient(180deg, rgba(17,24,33,.15), rgba(17,24,33,.75))"
    }
  }), /*#__PURE__*/React.createElement(Nav, null), /*#__PURE__*/React.createElement("h1", {
    style: {
      position: "absolute",
      left: 78,
      top: 525,
      width: 878,
      margin: 0,
      font: "var(--text-hero)",
      letterSpacing: "var(--text-hero-ls)",
      color: "#fff",
      whiteSpace: "pre-line"
    }
  }, "A Future You Can See\nWe\u2019re Building It Today"));
}
function ImpactIntro() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      maxWidth: 1440,
      margin: "120px auto 60px",
      padding: "0 80px",
      display: "flex",
      gap: 60,
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: "flex",
      flexDirection: "column",
      gap: 24
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      font: "var(--text-h4)",
      color: "#fff"
    }
  }, "By pioneering sustainable, smart solutions that future-proof these five areas, we are helping people, communities and cities."), /*#__PURE__*/React.createElement(PillButton, {
    label: "Explore More"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      width: 336,
      height: 336,
      borderRadius: "50%",
      flexShrink: 0,
      overflow: "hidden",
      backgroundImage: "url(../../assets/images/impact-photo.png)",
      backgroundSize: "cover",
      backgroundPosition: "center 100%"
    }
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      flex: 1,
      margin: 0,
      font: "var(--text-h3)",
      color: "#fff"
    }
  }, "Our work enables humanity to embark on a new era of progress and well-being across industries."));
}
function ImpactParagraph() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      maxWidth: 821,
      margin: "0 auto 100px",
      padding: "0 80px"
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      font: "var(--text-h4)",
      color: "#fff"
    }
  }, "By driving innovation in Environment, Energy, Technology, Real Estate, and Healthcare, we tackle the challenges of the present to secure a sustainable future by inspiring hope in humanity. These five focus areas are central to advancing progress."));
}
function IndustriesSection() {
  const data = [{
    id: "environment",
    eyebrow: "Environment",
    portrait: "../../assets/images/portrait-environment.png",
    description: "We are committed to making the planet a better place. With curiosity and creativity, we push the boundaries of what is possible for a more sustainable future for our cities and the generations that will live in them for years to come.",
    items: ["Waste Collection & City Cleaning", "Facilities Management", "Waste Recycling & Processing", "Environment Services", "re.life", "Partnerships and Ventures", "Education"]
  }, {
    id: "energy",
    eyebrow: "Energy",
    portrait: "../../assets/images/portrait-energy.png",
    description: "Energy powers everything\u2014from hospitals and transport to AI and exploration\u2014but dwindling resources and environmental impact demand a rapid shift to cleaner fuels. This is where BEEAH leads.",
    items: ["Waste to energy", "Hydrigen from waste", "Solar Landfill"],
    reverse: true
  }, {
    id: "technology",
    eyebrow: "Technology",
    portrait: "../../assets/images/portrait-technology.png",
    description: "As technology reshapes daily life, we see its power to solve complex challenges and unlock new opportunities. BEEAH invests in ventures that advance humanity and drive meaningful change.",
    items: ["Evoteq", "Khazna Sharjah", "ION"]
  }, {
    id: "healthcare",
    eyebrow: "Healthcare",
    portrait: "../../assets/images/portrait-healthcare.png",
    description: "As technology reshapes daily life, we see its power to solve complex challenges and unlock new opportunities. BEEAH invests in ventures that advance humanity and drive meaningful change.",
    items: ["Jawaher Boston Medical District"],
    reverse: true
  }, {
    id: "real-estate",
    eyebrow: "Real Estate",
    portrait: "../../assets/images/portrait-real-estate.png",
    description: "As technology reshapes daily life, we see its power to solve complex challenges and unlock new opportunities. BEEAH invests in ventures that advance humanity and drive meaningful change.",
    items: ["BEEAH Headquarters", "Developments", "Project Management"]
  }];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      position: "relative",
      maxWidth: 1440,
      margin: "0 auto",
      padding: "0 46px",
      display: "flex"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "sticky",
      top: 240,
      alignSelf: "flex-start",
      padding: "80px 0"
    }
  }, /*#__PURE__*/React.createElement(IndustryRail, {
    items: data.map(d => d.eyebrow),
    activeIndex: 0
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, data.map(d => /*#__PURE__*/React.createElement(IndustryBlock, _extends({
    key: d.id
  }, d)))));
}
function NewsSection() {
  const posts = [{
    image: "../../assets/images/blog-1-photo.png",
    title: "BEEAH Launches Facilities Management Services for the Next Era"
  }, {
    image: "../../assets/images/blog-2-photo.png",
    title: "BEEAH Expands into Real Estate Development, Strategically Diversifying.."
  }, {
    image: "../../assets/images/blog-3-photo.png",
    title: "Global call for sustainability solutions as BEEAH announces 2025 edition.."
  }];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      maxWidth: 1440,
      margin: "80px auto 120px",
      padding: "0 80px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      marginBottom: 48
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: 0,
      font: "var(--text-h2)",
      letterSpacing: "var(--text-h2-ls)",
      color: "#fff"
    }
  }, "Our News"), /*#__PURE__*/React.createElement(PillButton, {
    label: "View All",
    arrow: false
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 24
    }
  }, posts.map(p => /*#__PURE__*/React.createElement(NewsCard, {
    key: p.title,
    image: p.image,
    title: p.title
  }))));
}
function GetInTouch() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      position: "relative",
      maxWidth: 1440,
      margin: "0 auto 40px",
      padding: "0 80px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      borderRadius: 30,
      overflow: "hidden",
      minHeight: 397,
      background: "var(--fpa-blue-glow-soft)",
      boxShadow: "inset 30px 4px 74px 0px var(--fpa-blue-glow)",
      display: "flex",
      alignItems: "center",
      padding: "71px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 20,
      maxWidth: 405,
      zIndex: 1
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: 0,
      font: "var(--text-h2)",
      letterSpacing: "var(--text-h2-ls)",
      color: "#fff",
      textAlign: "center"
    }
  }, "Work for us"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      font: "var(--text-body)",
      color: "#fff"
    }
  }, "Connect with us to explore how we can achieve remarkable growth together through strategic investments."), /*#__PURE__*/React.createElement(PillButton, {
    label: "Explore More",
    tinted: true
  })), /*#__PURE__*/React.createElement("img", {
    src: "../../assets/images/get-in-touch-photo.png",
    alt: "",
    style: {
      position: "absolute",
      right: 0,
      top: 0,
      width: 642,
      height: 397,
      objectFit: "cover"
    }
  })));
}
function Homepage() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: "var(--surface-bg)",
      fontFamily: "var(--font-display)"
    }
  }, /*#__PURE__*/React.createElement(Hero, null), /*#__PURE__*/React.createElement(ImpactIntro, null), /*#__PURE__*/React.createElement(ImpactParagraph, null), /*#__PURE__*/React.createElement(IndustriesSection, null), /*#__PURE__*/React.createElement(NewsSection, null), /*#__PURE__*/React.createElement(GetInTouch, null), /*#__PURE__*/React.createElement(Group20679, null));
}
window.FPAHomepage = Homepage;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/fpa-website/Homepage.jsx", error: String((e && e.message) || e) }); }

// ui_kits/fpa-website/IndustryBlock.jsx
try { (() => {
function IndustryBlock({
  id,
  eyebrow,
  portrait,
  description,
  items,
  dotSide = "right",
  reverse = false
}) {
  return /*#__PURE__*/React.createElement("section", {
    id: id,
    style: {
      position: "relative",
      display: "flex",
      gap: 48,
      alignItems: "center",
      padding: "80px 80px",
      maxWidth: 1440,
      margin: "0 auto",
      flexDirection: reverse ? "row-reverse" : "row"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 296,
      height: 296,
      flexShrink: 0,
      borderRadius: "var(--radius-avatar)",
      overflow: "hidden",
      backgroundImage: `url(${portrait})`,
      backgroundSize: "cover",
      backgroundPosition: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      margin: "auto",
      width: "65%",
      height: "90%",
      borderRadius: "50%",
      background: "var(--accent-primary)",
      opacity: .18,
      filter: "blur(30px)",
      zIndex: -1
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 24,
      flex: 1,
      maxWidth: 623
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: 0,
      font: "var(--text-h2)",
      letterSpacing: "var(--text-h2-ls)",
      color: "var(--text-primary)"
    }
  }, eyebrow), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      font: "var(--text-body)",
      color: "var(--text-secondary)",
      maxWidth: 515
    }
  }, description), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 12
    }
  }, items.map(label => /*#__PURE__*/React.createElement("a", {
    key: label,
    href: "#",
    style: {
      display: "block",
      textDecoration: "none"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      height: 1,
      background: "var(--text-primary)",
      opacity: .2
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 13,
      alignItems: "center",
      padding: "20px 0",
      color: "var(--text-primary)",
      font: "var(--text-body)"
    }
  }, label, /*#__PURE__*/React.createElement("svg", {
    width: "9",
    height: "9",
    viewBox: "0 0 9 9",
    fill: "currentColor",
    style: {
      marginLeft: "auto"
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M6.75 0H7.5V-.75H6.75V0ZM0 0V.75H6.75V0H0Z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M9 0 8.47-.53-.53 8.47 0 9l.53.53L9.53.53z"
  }))))), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 1,
      background: "var(--text-primary)",
      opacity: .2
    }
  }))));
}
window.IndustryBlock = IndustryBlock;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/fpa-website/IndustryBlock.jsx", error: String((e && e.message) || e) }); }

__ds_ns.NewsCard = __ds_scope.NewsCard;

__ds_ns.FocusAreaRow = __ds_scope.FocusAreaRow;

__ds_ns.FocusAreaList = __ds_scope.FocusAreaList;

__ds_ns.PillButton = __ds_scope.PillButton;

__ds_ns.Group20679 = __ds_scope.Group20679;

__ds_ns.IndustryRail = __ds_scope.IndustryRail;

__ds_ns.NavLink = __ds_scope.NavLink;

__ds_ns.LangToggle = __ds_scope.LangToggle;

})();
