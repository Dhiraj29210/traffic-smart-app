import { useEffect, useRef } from "react";

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Exo+2:wght@300;400;600;700;800;900&family=Fira+Code:wght@400;500&display=swap');
*{box-sizing:border-box;margin:0;padding:0;}
body{background:#04080f;}
:root{
  --bg:#04080f;
  --surface:rgba(255,255,255,0.04);
  --border:rgba(255,255,255,0.08);
  --cyan:#00d4ff;
  --green:#00ff88;
  --amber:#ffb700;
  --purple:#9d4edd;
  --text:#e8f4fd;
  --muted:rgba(232,244,253,0.45);
  --font:'Exo 2',sans-serif;
  --mono:'Fira Code',monospace;
}

/* ── SECTION SHELL ── */
.how-section{
  min-height:100vh;
  background:var(--bg);
  font-family:var(--font);
  color:var(--text);
  display:flex;
  align-items:center;
  justify-content:center;
  padding:96px 40px;
  position:relative;
  overflow:hidden;
}

/* background grid */
.how-section::before{
  content:'';
  position:absolute;inset:0;
  background-image:
    linear-gradient(rgba(0,212,255,0.03) 1px,transparent 1px),
    linear-gradient(90deg,rgba(0,212,255,0.03) 1px,transparent 1px);
  background-size:60px 60px;
  mask-image:radial-gradient(ellipse 90% 90% at 50% 50%,black 30%,transparent 100%);
  pointer-events:none;
}

/* ambient orbs */
.orb{position:absolute;border-radius:50%;pointer-events:none;}
.orb-tl{
  width:480px;height:480px;top:-160px;left:-160px;
  background:radial-gradient(circle,rgba(0,212,255,0.09) 0%,transparent 70%);
}
.orb-br{
  width:380px;height:380px;bottom:-120px;right:-100px;
  background:radial-gradient(circle,rgba(157,78,221,0.11) 0%,transparent 70%);
}

.how-inner{position:relative;z-index:1;max-width:1080px;width:100%;}

/* ── HEADER ── */
.how-header{text-align:center;margin-bottom:72px;}
.section-label{
  display:inline-flex;align-items:center;gap:8px;
  font-size:11px;font-weight:700;letter-spacing:.2em;color:var(--cyan);
  margin-bottom:14px;
}
.label-line{width:28px;height:1.5px;background:var(--cyan);opacity:.5;}
.section-title{
  font-size:clamp(28px,4.5vw,46px);
  font-weight:900;letter-spacing:-.035em;line-height:1.08;
  margin-bottom:14px;
}
.section-title .accent{
  background:linear-gradient(90deg,var(--cyan),var(--green));
  -webkit-background-clip:text;-webkit-text-fill-color:transparent;
}
.section-sub{
  color:var(--muted);font-size:16px;line-height:1.65;
  max-width:480px;margin:0 auto;
}

/* ── STEPS TRACK ── */
.steps-track{
  display:grid;
  grid-template-columns:repeat(4,1fr);
  gap:0;
  position:relative;
}
@media(max-width:860px){
  .steps-track{grid-template-columns:1fr 1fr;gap:32px 20px;}
  .connector-wrap{display:none;}
}
@media(max-width:500px){
  .steps-track{grid-template-columns:1fr;}
}

/* connector line between step circles */
.connector-wrap{
  position:absolute;
  top:44px; /* vertically centred on the 88px circle */
  left:calc(12.5% + 44px);
  right:calc(12.5% + 44px);
  height:2px;
  pointer-events:none;
}
.connector-line{
  width:100%;height:100%;
  background:linear-gradient(90deg,var(--cyan),var(--purple));
  opacity:.2;
  border-radius:2px;
}
/* animated travelling dot */
.connector-dot{
  position:absolute;
  top:50%;transform:translateY(-50%);
  width:8px;height:8px;border-radius:50%;
  background:var(--cyan);
  box-shadow:0 0 12px var(--cyan);
  animation:travel 3.6s linear infinite;
}
@keyframes travel{
  0%  {left:0%;opacity:0;}
  5%  {opacity:1;}
  95% {opacity:1;}
  100%{left:100%;opacity:0;}
}

/* ── SINGLE STEP ── */
.step{
  display:flex;flex-direction:column;align-items:center;
  text-align:center;padding:0 16px;
  position:relative;z-index:1;
}

/* numbered circle */
.step-circle-wrap{
  position:relative;
  width:88px;height:88px;
  margin-bottom:24px;
}
/* subtle glow ring that grows on hover */
.step-glow{
  position:absolute;inset:-8px;
  border-radius:50%;
  opacity:0;
  transition:opacity .35s;
}
.step:hover .step-glow{opacity:1;}

.step-circle{
  width:88px;height:88px;
  border-radius:50%;
  display:flex;flex-direction:column;
  align-items:center;justify-content:center;
  gap:2px;
  background:linear-gradient(145deg,rgba(0,212,255,0.1),rgba(157,78,221,0.1));
  border:1.5px solid rgba(0,212,255,0.25);
  transition:border-color .3s,transform .3s,box-shadow .3s;
  cursor:default;
  position:relative;z-index:1;
}
.step:hover .step-circle{
  border-color:var(--step-color,var(--cyan));
  transform:translateY(-4px) scale(1.04);
  box-shadow:0 8px 32px rgba(0,0,0,.5), 0 0 0 1px var(--step-color,var(--cyan));
}

.step-num{
  font-size:10px;font-weight:700;
  letter-spacing:.14em;
  color:var(--step-color,var(--cyan));
  opacity:.6;
}
.step-icon{font-size:26px;line-height:1;}

/* content */
.step-title{
  font-size:16px;font-weight:800;
  letter-spacing:-.01em;margin-bottom:10px;
  transition:color .3s;
}
.step:hover .step-title{color:var(--step-color,var(--cyan));}

.step-desc{
  color:var(--muted);font-size:13.5px;line-height:1.6;
}

/* tag chip */
.step-tag{
  display:inline-block;margin-top:14px;
  font-size:10px;font-weight:700;letter-spacing:.12em;
  padding:3px 11px;border-radius:99px;
  border:1px solid var(--step-color,var(--cyan));
  color:var(--step-color,var(--cyan));
  background:rgba(0,212,255,0.06);
  opacity:.7;
  transition:opacity .3s;
}
.step:hover .step-tag{opacity:1;}

/* ── BOTTOM STATS BAR ── */
.stats-bar{
  display:flex;align-items:stretch;gap:0;
  margin-top:72px;
  border:1.5px solid var(--border);
  border-radius:20px;
  overflow:hidden;
  background:var(--surface);
}
@media(max-width:700px){
  .stats-bar{flex-direction:column;}
  .stat-item:not(:last-child){border-right:none;border-bottom:1px solid var(--border);}
}
.stat-item{
  flex:1;padding:28px 24px;text-align:center;
  transition:background .3s;
  position:relative;
}
.stat-item:not(:last-child){border-right:1px solid var(--border);}
.stat-item:hover{background:rgba(0,212,255,0.04);}
.stat-num{
  font-size:30px;font-weight:900;letter-spacing:-.03em;
  margin-bottom:4px;
}
.stat-label{font-size:12px;color:var(--muted);letter-spacing:.08em;}

/* ── REVEAL ANIMATION ── */
.reveal{
  opacity:0;transform:translateY(28px);
  transition:opacity .7s ease,transform .7s ease;
}
.reveal.visible{opacity:1;transform:none;}
`;

const STEPS = [
  {
    num: "01",
    icon: "📍",
    title: "Enter Your Trip",
    desc: "Drop your origin and destination — type it, paste a link, or use voice. Works with landmarks, pin codes, and popular hotspots.",
    tag: "INPUT",
    color: "#00d4ff",
    glow: "rgba(0,212,255,0.15)",
  },
  {
    num: "02",
    icon: "🤖",
    title: "AI Analyses",
    desc: "Our neural engine scans 140+ live data streams — satellites, IoT sensors, FASTag gates, and weather feeds — instantly.",
    tag: "PROCESSING",
    color: "#00ff88",
    glow: "rgba(0,255,136,0.15)",
  },
  {
    num: "03",
    icon: "🗺️",
    title: "Routes Generated",
    desc: "Fastest, cheapest, and AI-optimal options surface in under 2 seconds, each with ETA, cost, and congestion score.",
    tag: "RESULTS",
    color: "#ffb700",
    glow: "rgba(255,183,0,0.15)",
  },
  {
    num: "04",
    icon: "🚗",
    title: "Navigate & Save",
    desc: "Turn-by-turn guidance adapts live. Incidents, re-routes, and toll alerts fire automatically — you just drive.",
    tag: "LIVE NAV",
    color: "#9d4edd",
    glow: "rgba(157,78,221,0.15)",
  },
];

const STATS = [
  { num: "<2s",   label: "ROUTE GENERATION TIME", color: "#00d4ff" },
  { num: "140+",  label: "LIVE DATA STREAMS",      color: "#00ff88" },
  { num: "38%",   label: "AVG TIME SAVED",          color: "#ffb700" },
  { num: "200+",  label: "CITIES COVERED",          color: "#9d4edd" },
];

export default function HowItWorks() {
  const revealRefs = useRef([]);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("visible");
        }),
      { threshold: 0.12 }
    );
    revealRefs.current.forEach((r) => r && obs.observe(r));
    return () => obs.disconnect();
  }, []);

  const addReveal = (el) => {
    if (el && !revealRefs.current.includes(el)) revealRefs.current.push(el);
  };

  return (
    <>
      <style>{CSS}</style>

      <section className="how-section" id="how-it-works">
        {/* ambient */}
        <div className="orb orb-tl" />
        <div className="orb orb-br" />

        <div className="how-inner">

          {/* ── HEADER ── */}
          <div ref={addReveal} className="how-header reveal">
            <div className="section-label">
              <span className="label-line" />
              HOW IT WORKS
              <span className="label-line" />
            </div>
            <h2 className="section-title">
              From Zero to{" "}
              <span className="accent">Optimal Route</span>
              <br />in Seconds
            </h2>
            <p className="section-sub">
              Four steps. One AI brain. Your fastest commute, every single time.
            </p>
          </div>

          {/* ── STEPS ── */}
          <div
            ref={addReveal}
            className="steps-track reveal"
            style={{ transitionDelay: "0.1s" }}
          >
            {/* connector between circles */}
            <div className="connector-wrap">
              <div className="connector-line" />
              <div className="connector-dot" />
            </div>

            {STEPS.map((s, i) => (
              <div
                key={s.num}
                ref={addReveal}
                className="step reveal"
                style={{
                  "--step-color": s.color,
                  transitionDelay: `${0.15 + i * 0.1}s`,
                }}
              >
                <div className="step-circle-wrap">
                  <div
                    className="step-glow"
                    style={{
                      background: `radial-gradient(circle, ${s.glow} 0%, transparent 70%)`,
                    }}
                  />
                  <div className="step-circle">
                    <span className="step-num">{s.num}</span>
                    <span className="step-icon">{s.icon}</span>
                  </div>
                </div>

                <div className="step-title">{s.title}</div>
                <div className="step-desc">{s.desc}</div>
                <div className="step-tag">{s.tag}</div>
              </div>
            ))}
          </div>

          {/* ── STATS BAR ── */}
          <div
            ref={addReveal}
            className="stats-bar reveal"
            style={{ transitionDelay: "0.55s" }}
          >
            {STATS.map((s) => (
              <div key={s.label} className="stat-item">
                <div className="stat-num" style={{ color: s.color }}>
                  {s.num}
                </div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>

        </div>
      </section>
    </>
  );
}


// export default HowItWorks;