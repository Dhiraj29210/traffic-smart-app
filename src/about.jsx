import { useEffect, useRef, useState } from "react";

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
  --red:#ff4757;
  --purple:#9d4edd;
  --text:#e8f4fd;
  --muted:rgba(232,244,253,0.45);
  --font:'Exo 2',sans-serif;
  --mono:'Fira Code',monospace;
}

/* ── SHELL ── */
.about-page{
  background:var(--bg);
  font-family:var(--font);
  color:var(--text);
  position:relative;overflow:hidden;
}

/* grid bg */
.about-page::before{
  content:'';position:fixed;inset:0;
  background-image:
    linear-gradient(rgba(0,212,255,0.025) 1px,transparent 1px),
    linear-gradient(90deg,rgba(0,212,255,0.025) 1px,transparent 1px);
  background-size:60px 60px;
  mask-image:radial-gradient(ellipse 90% 90% at 50% 50%,black 20%,transparent 100%);
  pointer-events:none;z-index:0;
}

.orb{position:fixed;border-radius:50%;pointer-events:none;z-index:0;}
.orb1{width:600px;height:600px;top:-200px;left:-200px;
  background:radial-gradient(circle,rgba(0,212,255,0.07) 0%,transparent 70%);}
.orb2{width:500px;height:500px;bottom:-180px;right:-160px;
  background:radial-gradient(circle,rgba(157,78,221,0.09) 0%,transparent 70%);}
.orb3{width:340px;height:340px;top:40%;left:50%;transform:translate(-50%,-50%);
  background:radial-gradient(circle,rgba(0,255,136,0.04) 0%,transparent 70%);}

.inner{position:relative;z-index:1;max-width:1080px;margin:0 auto;padding:0 40px;}

/* ── SECTION LABEL ── */
.section-label{
  display:inline-flex;align-items:center;gap:8px;
  font-size:11px;font-weight:700;letter-spacing:.2em;color:var(--cyan);
  margin-bottom:14px;
}
.label-line{width:28px;height:1.5px;background:var(--cyan);opacity:.5;}
.section-title{
  font-size:clamp(26px,4vw,44px);font-weight:900;
  letter-spacing:-.035em;line-height:1.08;margin-bottom:14px;
}
.accent{
  background:linear-gradient(90deg,var(--cyan),var(--purple));
  -webkit-background-clip:text;-webkit-text-fill-color:transparent;
}
.section-sub{color:var(--muted);font-size:16px;line-height:1.7;max-width:560px;}

/* ── REVEAL ── */
.reveal{opacity:0;transform:translateY(32px);transition:opacity .75s ease,transform .75s ease;}
.reveal.visible{opacity:1;transform:none;}

/* ════════════════════════════════════════
   1. HERO
════════════════════════════════════════ */
.about-hero{
  min-height:88vh;display:flex;align-items:center;
  padding:120px 40px 80px;text-align:center;justify-content:center;
  position:relative;
}
.hero-badge{
  display:inline-flex;align-items:center;gap:8px;
  background:rgba(0,212,255,0.08);border:1px solid rgba(0,212,255,0.25);
  border-radius:99px;padding:6px 18px;margin-bottom:24px;
  font-size:12px;font-weight:700;letter-spacing:.12em;color:var(--cyan);
}
.badge-dot{width:6px;height:6px;border-radius:50%;background:var(--cyan);
  box-shadow:0 0 8px var(--cyan);animation:blink 2s infinite;}
@keyframes blink{0%,100%{opacity:1;}50%{opacity:.3;}}

.hero-title{
  font-size:clamp(38px,7vw,82px);font-weight:900;
  line-height:1.0;letter-spacing:-.04em;margin-bottom:22px;
}
.hero-title .line2{
  background:linear-gradient(90deg,var(--cyan),var(--green));
  -webkit-background-clip:text;-webkit-text-fill-color:transparent;
}
.hero-para{
  max-width:620px;margin:0 auto 40px;
  color:var(--muted);font-size:17px;line-height:1.7;
}
.hero-chips{display:flex;gap:12px;justify-content:center;flex-wrap:wrap;}
.chip{
  display:inline-flex;align-items:center;gap:7px;
  background:var(--surface);border:1.5px solid var(--border);
  border-radius:99px;padding:8px 18px;
  font-size:13px;font-weight:700;color:var(--muted);
  transition:border-color .3s,color .3s;
}
.chip:hover{border-color:var(--cyan);color:var(--text);}
.chip-dot{width:7px;height:7px;border-radius:50%;}

/* ════════════════════════════════════════
   2. MISSION
════════════════════════════════════════ */
.mission-section{padding:100px 40px;}
.mission-grid{
  display:grid;grid-template-columns:1fr 1fr;
  gap:60px;align-items:center;margin-top:52px;
}
@media(max-width:760px){.mission-grid{grid-template-columns:1fr;gap:36px;}}

.mission-text p{
  color:var(--muted);font-size:15.5px;line-height:1.75;margin-bottom:18px;
}
.mission-text p strong{color:var(--text);}
.mission-text p:last-child{margin-bottom:0;}

/* stat cards stacked right */
.mission-stats{display:flex;flex-direction:column;gap:16px;}
.mstat{
  display:flex;align-items:center;gap:18px;
  padding:22px 24px;
  background:var(--surface);border:1.5px solid var(--border);
  border-radius:18px;transition:border-color .3s,transform .3s;
}
.mstat:hover{border-color:var(--cyan);transform:translateX(6px);}
.mstat-icon{
  width:50px;height:50px;border-radius:14px;flex-shrink:0;
  display:flex;align-items:center;justify-content:center;font-size:24px;
}
.mstat-num{font-size:28px;font-weight:900;letter-spacing:-.03em;}
.mstat-label{font-size:12px;color:var(--muted);letter-spacing:.08em;margin-top:2px;}

/* ════════════════════════════════════════
   3. STORY TIMELINE
════════════════════════════════════════ */
.story-section{
  padding:100px 40px;
  background:rgba(0,212,255,0.02);
  border-top:1px solid var(--border);
  border-bottom:1px solid var(--border);
}
.timeline{position:relative;margin-top:56px;padding-left:32px;}
.timeline::before{
  content:'';position:absolute;left:0;top:8px;bottom:8px;width:2px;
  background:linear-gradient(to bottom,var(--cyan),var(--purple));
  border-radius:2px;opacity:.3;
}
.tl-item{
  position:relative;padding:0 0 44px 36px;
}
.tl-item:last-child{padding-bottom:0;}
.tl-dot{
  position:absolute;left:-7px;top:6px;
  width:16px;height:16px;border-radius:50%;
  border:2.5px solid var(--tl-color,var(--cyan));
  background:var(--bg);
  box-shadow:0 0 10px var(--tl-color,var(--cyan));
  transition:transform .3s;
}
.tl-item:hover .tl-dot{transform:scale(1.4);}
.tl-year{
  font-size:11px;font-weight:700;letter-spacing:.16em;
  color:var(--tl-color,var(--cyan));margin-bottom:6px;
}
.tl-title{font-size:18px;font-weight:800;letter-spacing:-.01em;margin-bottom:8px;}
.tl-desc{color:var(--muted);font-size:14px;line-height:1.65;max-width:600px;}

/* ════════════════════════════════════════
   4. VALUES
════════════════════════════════════════ */
.values-section{padding:100px 40px;}
.values-grid{
  display:grid;grid-template-columns:repeat(3,1fr);
  gap:20px;margin-top:52px;
}
@media(max-width:860px){.values-grid{grid-template-columns:1fr 1fr;}}
@media(max-width:520px){.values-grid{grid-template-columns:1fr;}}

.value-card{
  padding:28px 24px;
  background:var(--surface);border:1.5px solid var(--border);
  border-radius:20px;position:relative;overflow:hidden;
  transition:transform .3s,border-color .3s,box-shadow .3s;
}
.value-card::before{
  content:'';position:absolute;top:0;left:0;right:0;height:2px;
  background:var(--vc-color,var(--cyan));
  transform:scaleX(0);transform-origin:left;
  transition:transform .4s cubic-bezier(.4,0,.2,1);
}
.value-card:hover{
  transform:translateY(-5px);
  border-color:var(--vc-color,var(--cyan));
  box-shadow:0 12px 40px rgba(0,0,0,.4);
}
.value-card:hover::before{transform:scaleX(1);}
.value-emoji{font-size:30px;margin-bottom:14px;}
.value-title{font-size:16px;font-weight:800;margin-bottom:8px;transition:color .3s;}
.value-card:hover .value-title{color:var(--vc-color,var(--cyan));}
.value-desc{color:var(--muted);font-size:13.5px;line-height:1.65;}

/* ════════════════════════════════════════
   5. TEAM
════════════════════════════════════════ */
.team-section{
  padding:100px 40px;
  background:rgba(157,78,221,0.03);
  border-top:1px solid var(--border);
  border-bottom:1px solid var(--border);
}
.team-grid{
  display:grid;grid-template-columns:repeat(4,1fr);
  gap:20px;margin-top:52px;
}
@media(max-width:860px){.team-grid{grid-template-columns:1fr 1fr;}}
@media(max-width:480px){.team-grid{grid-template-columns:1fr;max-width:300px;margin-left:auto;margin-right:auto;}}

.team-card{
  background:var(--surface);border:1.5px solid var(--border);
  border-radius:20px;padding:28px 20px 24px;
  text-align:center;
  transition:transform .3s,border-color .3s,box-shadow .3s;
  position:relative;overflow:hidden;
}
.team-card:hover{
  transform:translateY(-6px);
  border-color:rgba(0,212,255,0.3);
  box-shadow:0 16px 48px rgba(0,0,0,.5);
}
.team-avatar{
  width:72px;height:72px;border-radius:50%;
  margin:0 auto 16px;
  display:flex;align-items:center;justify-content:center;
  font-size:32px;
  border:2px solid var(--border);
  transition:border-color .3s,box-shadow .3s;
}
.team-card:hover .team-avatar{
  border-color:var(--cyan);
  box-shadow:0 0 20px rgba(0,212,255,0.25);
}
.team-name{font-size:15px;font-weight:800;margin-bottom:4px;}
.team-role{font-size:12px;color:var(--cyan);font-weight:700;letter-spacing:.08em;margin-bottom:10px;}
.team-bio{font-size:12.5px;color:var(--muted);line-height:1.6;margin-bottom:16px;}
.team-socials{display:flex;gap:8px;justify-content:center;}
.social-btn{
  width:30px;height:30px;border-radius:8px;
  background:rgba(255,255,255,0.05);border:1px solid var(--border);
  display:flex;align-items:center;justify-content:center;
  font-size:13px;cursor:pointer;transition:all .2s;
}
.social-btn:hover{background:rgba(0,212,255,0.1);border-color:var(--cyan);}

/* ════════════════════════════════════════
   6. INVESTORS / BACKERS
════════════════════════════════════════ */
.backers-section{padding:80px 40px;}
.backers-grid{
  display:flex;flex-wrap:wrap;gap:16px;
  justify-content:center;margin-top:44px;
}
.backer-chip{
  display:flex;align-items:center;gap:10px;
  padding:14px 24px;
  background:var(--surface);border:1.5px solid var(--border);
  border-radius:14px;font-size:14px;font-weight:700;
  transition:border-color .3s,transform .3s;cursor:default;
}
.backer-chip:hover{border-color:rgba(0,212,255,0.3);transform:translateY(-3px);}
.backer-icon{font-size:22px;}

/* ════════════════════════════════════════
   7. CAREERS CTA
════════════════════════════════════════ */
.careers-section{padding:80px 40px 100px;}
.careers-banner{
  background:linear-gradient(135deg,rgba(0,212,255,0.08),rgba(157,78,221,0.1));
  border:1.5px solid rgba(0,212,255,0.18);
  border-radius:28px;padding:60px 40px;
  text-align:center;position:relative;overflow:hidden;
}
.careers-banner::before{
  content:'';position:absolute;top:-80px;right:-80px;
  width:280px;height:280px;border-radius:50%;
  background:radial-gradient(circle,rgba(0,212,255,0.1),transparent 70%);
  pointer-events:none;
}
.careers-banner::after{
  content:'';position:absolute;bottom:-60px;left:-60px;
  width:220px;height:220px;border-radius:50%;
  background:radial-gradient(circle,rgba(157,78,221,0.1),transparent 70%);
  pointer-events:none;
}
.careers-title{
  font-size:clamp(22px,3.5vw,38px);font-weight:900;
  letter-spacing:-.03em;margin-bottom:12px;
  position:relative;z-index:1;
}
.careers-sub{
  color:var(--muted);font-size:15px;margin-bottom:32px;
  max-width:480px;margin-left:auto;margin-right:auto;
  position:relative;z-index:1;
}
.open-roles{
  display:flex;flex-wrap:wrap;gap:10px;
  justify-content:center;margin-bottom:32px;
  position:relative;z-index:1;
}
.role-tag{
  padding:7px 16px;border-radius:99px;
  background:rgba(255,255,255,0.05);
  border:1px solid var(--border);
  font-size:12px;font-weight:700;letter-spacing:.08em;color:var(--muted);
  transition:all .2s;cursor:default;
}
.role-tag:hover{border-color:var(--cyan);color:var(--cyan);}
.careers-btns{display:flex;gap:14px;justify-content:center;flex-wrap:wrap;position:relative;z-index:1;}
.btn-lg{
  background:linear-gradient(135deg,var(--cyan),var(--purple));
  border:none;border-radius:12px;color:#04080f;
  font-family:var(--font);font-size:15px;font-weight:800;
  letter-spacing:.06em;padding:14px 32px;cursor:pointer;
  box-shadow:0 0 32px rgba(0,212,255,0.35);transition:all .25s;
}
.btn-lg:hover{transform:translateY(-2px);box-shadow:0 8px 40px rgba(0,212,255,0.55);}
.btn-outline{
  background:none;border:1.5px solid var(--border);
  border-radius:12px;color:var(--text);
  font-family:var(--font);font-size:15px;font-weight:700;
  letter-spacing:.06em;padding:14px 28px;cursor:pointer;transition:all .25s;
}
.btn-outline:hover{border-color:var(--cyan);color:var(--cyan);}

@keyframes fadeDown{from{opacity:0;transform:translateY(-14px);}to{opacity:1;transform:none;}}
`;

// ── DATA ──────────────────────────────────────────────────────────────────────

const HERO_CHIPS = [
  { dot: "#00d4ff", label: "Founded 2022" },
  { dot: "#00ff88", label: "Bengaluru, India" },
  { dot: "#ffb700", label: "200+ Cities" },
  { dot: "#9d4edd", label: "2.4M Commuters" },
];

const MISSION_STATS = [
  { icon: "🚗", bg: "rgba(0,212,255,0.1)",  num: "2.4M+",  label: "ACTIVE COMMUTERS",    color: "#00d4ff" },
  { icon: "⏱️", bg: "rgba(0,255,136,0.1)",  num: "38%",    label: "AVG TIME SAVED",       color: "#00ff88" },
  { icon: "💰", bg: "rgba(255,183,0,0.1)",  num: "₹820",   label: "MONTHLY SAVINGS/USER", color: "#ffb700" },
  { icon: "🏙️", bg: "rgba(157,78,221,0.1)", num: "200+",   label: "CITIES COVERED",       color: "#9d4edd" },
];

const TIMELINE = [
  {
    year: "JAN 2022",
    color: "#00d4ff",
    title: "The Idea — Born in a Bengaluru Traffic Jam",
    desc: "Co-founders Arjun & Meera, stuck on Silk Board flyover for 90 minutes, sketched the first architecture of TrafficSmart on a phone note. The question: why can't India have AI routing built for Indian roads?",
  },
  {
    year: "AUG 2022",
    color: "#00ff88",
    title: "Seed Round — ₹4.2 Cr Raised",
    desc: "Backed by Blume Ventures and three angel investors from the mobility space. A 6-person team moved into a Koramangala garage and began training the first congestion model on BBMP sensor data.",
  },
  {
    year: "MAR 2023",
    color: "#ffb700",
    title: "TrafficBERT-v1 Launched — Bengaluru Beta",
    desc: "First public beta with 12,000 Bengaluru commuters. Average predicted vs actual ETA error: 4.2 minutes. User NPS: 71. The ticker feed and FASTag integration shipped in this version.",
  },
  {
    year: "NOV 2023",
    color: "#9d4edd",
    title: "Series A — ₹28 Cr, Expansion to 12 Cities",
    desc: "Led by Peak XV Partners. Coverage expanded to Mumbai, Hyderabad, Pune, Chennai, and 8 more metros. Fleet product and API access launched for enterprise customers.",
  },
  {
    year: "JUN 2024",
    color: "#00d4ff",
    title: "TrafficBERT-v3 & Multi-Modal Routing",
    desc: "Third-generation model achieves 94% confidence scores. Metro + bus + auto leg blending goes live. Incident detection via computer vision deployed across 140+ camera feeds.",
  },
  {
    year: "2025–26",
    color: "#00ff88",
    title: "2.4M Commuters — Building Toward 10M",
    desc: "Profitable in 6 cities. Expanding to tier-2 cities (Coimbatore, Jaipur, Kochi). EV route optimisation and highway long-distance AI in active development.",
  },
];

const VALUES = [
  { emoji: "🧠", color: "#00d4ff", title: "Intelligence First",     desc: "Every product decision starts with: does this make our AI smarter? We ship data infrastructure before features." },
  { emoji: "🛣️", color: "#00ff88", title: "Built for Indian Roads",  desc: "We don't port foreign models. Our training data is 100% Indian — lanes, weather, habits, festivals included." },
  { emoji: "⚡", color: "#ffb700", title: "Speed is a Feature",      desc: "Sub-2-second route generation isn't a benchmark — it's a promise. Latency is always on our critical path." },
  { emoji: "🔒", color: "#9d4edd", title: "Privacy by Design",       desc: "All journey data is anonymised on-device. We know traffic patterns, not your patterns. No exceptions." },
  { emoji: "🌱", color: "#00ff88", title: "Sustainability Counts",   desc: "Every fuel-optimised route is a small climate win. We track carbon saved and publish it quarterly." },
  { emoji: "🤝", color: "#ff4757", title: "Radical Transparency",    desc: "Open error rates, open model changelogs, open uptime dashboard. Our commuters deserve full honesty." },
];

const TEAM = [
  { avatar: "👨🏽‍💻", name: "Arjun Mehta",    role: "CEO & CO-FOUNDER",   bio: "Ex-Google Maps India. IIT Bombay CS. Spent 3 years on routing infra for South-East Asia.",         socials: ["🐦","💼","🌐"] },
  { avatar: "👩🏽‍🔬", name: "Meera Nair",     role: "CTO & CO-FOUNDER",   bio: "ML researcher, ex-Microsoft Research Bangalore. Author of 3 papers on urban traffic modelling.",    socials: ["🐦","💼","🔬"] },
  { avatar: "👨🏽‍🎨", name: "Rohan Desai",    role: "VP PRODUCT",         bio: "Ex-Ola Maps. Obsessed with zero-friction UX. Led the multi-modal routing design from scratch.",     socials: ["🐦","💼"] },
  { avatar: "👩🏽‍💼", name: "Priya Sharma",   role: "VP OPERATIONS",      bio: "Supply-chain background, turned traffic. Built the FASTag and city-sensor partnership network.",     socials: ["🐦","💼"] },
];

const BACKERS = [
  { icon: "🚀", name: "Blume Ventures" },
  { icon: "🏔️", name: "Peak XV Partners" },
  { icon: "⚡", name: "Turbostart" },
  { icon: "🌏", name: "India Internet Fund" },
  { icon: "🤝", name: "Nandan Nilekani (Angel)" },
  { icon: "🛣️", name: "NITI Aayog Grant" },
];

const ROLES = ["Senior ML Engineer", "iOS Developer", "Growth Lead", "Data Analyst", "DevOps Engineer", "City Partnerships"];

// ── COMPONENT ─────────────────────────────────────────────────────────────────

export default function AboutPage() {
  const revealRefs = useRef([]);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.08 }
    );
    revealRefs.current.forEach((r) => r && obs.observe(r));
    return () => obs.disconnect();
  }, []);

  const r = (el) => { if (el && !revealRefs.current.includes(el)) revealRefs.current.push(el); };

  return (
    <>
      <style>{CSS}</style>
      <div className="about-page">
        <div className="orb orb1" /><div className="orb orb2" /><div className="orb orb3" />

        {/* ══ 1. HERO ══════════════════════════════════════════ */}
        <section className="about-hero">
          <div style={{ position:"relative", zIndex:1, textAlign:"center" }}>
            <div ref={r} className="reveal" style={{ animation:"fadeDown .6s ease both" }}>
              <div className="hero-badge">
                <div className="badge-dot" />
                OUR STORY · BENGALURU, INDIA
              </div>
            </div>

            <div ref={r} className="reveal" style={{ transitionDelay:".1s" }}>
              <h1 className="hero-title">
                We're on a Mission<br />
                <span className="line2">to Unclog India.</span>
              </h1>
            </div>

            <div ref={r} className="reveal" style={{ transitionDelay:".2s" }}>
              <p className="hero-para">
                TrafficSmart was born in a Bengaluru traffic jam in 2022. Today we're
                the AI routing layer trusted by 2.4 million commuters across 200+ Indian
                cities — saving time, fuel, and sanity, one optimal route at a time.
              </p>
            </div>

            <div ref={r} className="reveal hero-chips" style={{ transitionDelay:".3s" }}>
              {HERO_CHIPS.map((c) => (
                <div className="chip" key={c.label}>
                  <div className="chip-dot" style={{ background: c.dot, boxShadow:`0 0 6px ${c.dot}` }} />
                  {c.label}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ══ 2. MISSION ══════════════════════════════════════ */}
        <section className="mission-section">
          <div className="inner">
            <div ref={r} className="reveal">
              <div className="section-label"><span className="label-line" />OUR MISSION<span className="label-line" /></div>
              <h2 className="section-title">Why We <span className="accent">Exist</span></h2>
            </div>
            <div className="mission-grid">
              <div ref={r} className="mission-text reveal" style={{ transitionDelay:".1s" }}>
                <p>India loses <strong>₹1.47 lakh crore every year</strong> to traffic congestion — in wasted fuel, delayed deliveries, and hours drained from people's lives. In Bengaluru alone, commuters spend an average of <strong>243 hours a year</strong> stuck in traffic. That's 10 full days.</p>
                <p>Existing navigation apps were built for the West and bolted onto Indian roads. They don't understand <strong>FASTag pricing, festival surges, BBMP road works, monsoon flooding, or how Bengalureans actually drive</strong>.</p>
                <p>We do. TrafficSmart is the first navigation intelligence platform designed ground-up for Indian infrastructure, Indian data, and Indian commuters. Our mission is simple: <strong>give every Indian commuter back their time.</strong></p>
              </div>
              <div ref={r} className="mission-stats reveal" style={{ transitionDelay:".2s" }}>
                {MISSION_STATS.map((s) => (
                  <div className="mstat" key={s.label}>
                    <div className="mstat-icon" style={{ background: s.bg }}>{s.icon}</div>
                    <div>
                      <div className="mstat-num" style={{ color: s.color }}>{s.num}</div>
                      <div className="mstat-label">{s.label}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ══ 3. STORY TIMELINE ════════════════════════════════ */}
        <section className="story-section">
          <div className="inner">
            <div ref={r} className="reveal">
              <div className="section-label"><span className="label-line" />OUR JOURNEY<span className="label-line" /></div>
              <h2 className="section-title">From a <span className="accent">Garage</span> to 200 Cities</h2>
            </div>
            <div className="timeline">
              {TIMELINE.map((t, i) => (
                <div ref={r} className="tl-item reveal" key={t.year}
                  style={{ "--tl-color": t.color, transitionDelay:`${i * 0.08}s` }}>
                  <div className="tl-dot" />
                  <div className="tl-year">{t.year}</div>
                  <div className="tl-title">{t.title}</div>
                  <div className="tl-desc">{t.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ══ 4. VALUES ════════════════════════════════════════ */}
        <section className="values-section">
          <div className="inner">
            <div ref={r} className="reveal" style={{ textAlign:"center" }}>
              <div className="section-label"><span className="label-line" />WHAT WE STAND FOR<span className="label-line" /></div>
              <h2 className="section-title">Our <span className="accent">Values</span></h2>
              <p className="section-sub" style={{ margin:"0 auto" }}>The principles that guide every line of code, every product decision, and every partnership.</p>
            </div>
            <div className="values-grid">
              {VALUES.map((v, i) => (
                <div ref={r} className="value-card reveal" key={v.title}
                  style={{ "--vc-color": v.color, transitionDelay:`${i * 0.07}s` }}>
                  <div className="value-emoji">{v.emoji}</div>
                  <div className="value-title">{v.title}</div>
                  <div className="value-desc">{v.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ══ 5. TEAM ══════════════════════════════════════════ */}
        <section className="team-section">
          <div className="inner">
            <div ref={r} className="reveal" style={{ textAlign:"center" }}>
              <div className="section-label"><span className="label-line" />THE PEOPLE<span className="label-line" /></div>
              <h2 className="section-title">Meet the <span className="accent">Team</span></h2>
              <p className="section-sub" style={{ margin:"0 auto" }}>Ex-Google, Microsoft, Ola. Obsessive about roads, data, and the people who travel them.</p>
            </div>
            <div className="team-grid">
              {TEAM.map((m, i) => (
                <div ref={r} className="team-card reveal" key={m.name}
                  style={{ transitionDelay:`${i * 0.08}s` }}>
                  <div className="team-avatar">{m.avatar}</div>
                  <div className="team-name">{m.name}</div>
                  <div className="team-role">{m.role}</div>
                  <div className="team-bio">{m.bio}</div>
                  <div className="team-socials">
                    {m.socials.map((s, si) => (
                      <div className="social-btn" key={si}>{s}</div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ══ 6. BACKERS ══════════════════════════════════════ */}
        <section className="backers-section">
          <div className="inner">
            <div ref={r} className="reveal" style={{ textAlign:"center" }}>
              <div className="section-label"><span className="label-line" />BACKED BY<span className="label-line" /></div>
              <h2 className="section-title">Trusted by <span className="accent">India's Best</span></h2>
            </div>
            <div ref={r} className="backers-grid reveal" style={{ transitionDelay:".1s" }}>
              {BACKERS.map((b) => (
                <div className="backer-chip" key={b.name}>
                  <span className="backer-icon">{b.icon}</span>
                  <span>{b.name}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ══ 7. CAREERS CTA ══════════════════════════════════ */}
        <section className="careers-section">
          <div className="inner">
            <div ref={r} className="careers-banner reveal">
              <div className="careers-title">We're Hiring — <span className="accent">Join the Mission</span></div>
              <p className="careers-sub">
                Help us give India's 500 million commuters their time back.
                Remote-friendly, equity-first, and deeply mission-driven.
              </p>
              <div className="open-roles">
                {ROLES.map((role) => (
                  <div className="role-tag" key={role}>{role}</div>
                ))}
              </div>
              <div className="careers-btns">
                <button className="btn-lg">View Open Roles →</button>
                <button className="btn-outline">Our Engineering Blog</button>
              </div>
            </div>
          </div>
        </section>

      </div>
    </>
  );
}