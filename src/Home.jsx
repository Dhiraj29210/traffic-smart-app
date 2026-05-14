import { useState, useEffect, useRef } from "react";

/* ─────────────────────────────────────────
   GLOBAL STYLES
───────────────────────────────────────── */
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Exo+2:wght@300;400;600;700;800;900&family=Fira+Code:wght@400;500&display=swap');
*{box-sizing:border-box;margin:0;padding:0;}
html{scroll-behavior:smooth;}
body{background:#04080f;overflow-x:hidden;}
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
.root{min-height:100vh;background:var(--bg);font-family:var(--font);color:var(--text);}

/* NAV */
.nav{
  position:fixed;top:0;left:0;right:0;z-index:100;
  display:flex;align-items:center;justify-content:space-between;
  padding:16px 40px;
  background:rgba(4,8,15,0.8);
  backdrop-filter:blur(20px);
  border-bottom:1px solid var(--border);
}
.nav-logo{display:flex;align-items:center;gap:10px;}
.nav-logo-icon{
  width:36px;height:36px;border-radius:9px;
  background:linear-gradient(135deg,var(--cyan),var(--purple));
  display:flex;align-items:center;justify-content:center;
  font-size:18px;
}
.nav-logo-text{font-size:18px;font-weight:900;letter-spacing:-0.02em;}
.nav-logo-text span{color:var(--cyan);}
.nav-links{display:flex;align-items:center;gap:28px;}
.nav-link{
  color:var(--muted);font-size:14px;font-weight:600;letter-spacing:0.04em;
  cursor:pointer;transition:color .2s;text-decoration:none;
  background:none;border:none;
}
.nav-link:hover{color:var(--text);}
.nav-actions{display:flex;align-items:center;gap:12px;}
.btn-ghost{
  background:none;border:1.5px solid var(--border);border-radius:9px;
  color:var(--text);font-family:var(--font);font-size:13px;font-weight:700;
  letter-spacing:0.06em;padding:9px 20px;cursor:pointer;transition:all .2s;
}
.btn-ghost:hover{border-color:var(--cyan);color:var(--cyan);}
.btn-primary{
  background:linear-gradient(135deg,var(--cyan),var(--purple));
  border:none;border-radius:9px;color:#04080f;
  font-family:var(--font);font-size:13px;font-weight:800;
  letter-spacing:0.06em;padding:9px 22px;cursor:pointer;
  transition:all .2s;box-shadow:0 0 20px rgba(0,212,255,0.3);
}
.btn-primary:hover{transform:translateY(-1px);box-shadow:0 4px 28px rgba(0,212,255,0.5);}

/* MODAL */
.modal-overlay{
  position:fixed;inset:0;z-index:200;
  background:rgba(4,8,15,0.85);backdrop-filter:blur(12px);
  display:flex;align-items:center;justify-content:center;
  animation:fadeIn .2s ease;
}
.modal{
  background:linear-gradient(145deg,#0b1220,#0d1628);
  border:1.5px solid var(--border);border-radius:24px;
  padding:36px 32px;width:100%;max-width:420px;position:relative;
  animation:slideUp .3s cubic-bezier(.4,0,.2,1);
}
.modal-close{
  position:absolute;top:16px;right:16px;
  background:none;border:none;color:var(--muted);
  font-size:20px;cursor:pointer;line-height:1;
  transition:color .2s;
}
.modal-close:hover{color:var(--text);}
.modal-tabs{display:flex;gap:4px;margin-bottom:28px;background:rgba(255,255,255,0.04);border-radius:10px;padding:4px;}
.modal-tab{
  flex:1;padding:9px;border:none;border-radius:8px;
  font-family:var(--font);font-size:13px;font-weight:700;
  letter-spacing:0.06em;cursor:pointer;transition:all .2s;
  background:none;color:var(--muted);
}
.modal-tab.active{background:var(--cyan);color:#04080f;}
.field{margin-bottom:16px;}
.field label{display:block;font-size:11px;font-weight:700;letter-spacing:0.12em;color:var(--muted);margin-bottom:6px;}
.field input{
  width:100%;background:rgba(255,255,255,0.05);
  border:1.5px solid var(--border);border-radius:10px;
  color:var(--text);font-family:var(--font);font-size:14px;
  padding:12px 14px;transition:border-color .2s;
}
.field input:focus{outline:none;border-color:var(--cyan);}
.field input::placeholder{color:rgba(255,255,255,0.2);}
.btn-full{
  width:100%;background:linear-gradient(135deg,var(--cyan),var(--purple));
  border:none;border-radius:10px;color:#04080f;
  font-family:var(--font);font-size:14px;font-weight:800;
  letter-spacing:0.08em;padding:13px;cursor:pointer;
  transition:all .2s;box-shadow:0 0 24px rgba(0,212,255,0.25);
  margin-top:4px;
}
.btn-full:hover{transform:translateY(-1px);box-shadow:0 4px 32px rgba(0,212,255,0.45);}
.divider{display:flex;align-items:center;gap:12px;margin:18px 0;}
.divider-line{flex:1;height:1px;background:var(--border);}
.divider span{color:var(--muted);font-size:12px;}
.social-row{display:grid;grid-template-columns:1fr 1fr;gap:10px;}
.btn-social{
  background:rgba(255,255,255,0.04);border:1.5px solid var(--border);
  border-radius:10px;color:var(--text);font-family:var(--font);
  font-size:13px;font-weight:600;padding:11px;cursor:pointer;
  transition:all .2s;display:flex;align-items:center;justify-content:center;gap:8px;
}
.btn-social:hover{border-color:rgba(255,255,255,0.2);background:rgba(255,255,255,0.07);}

/* HERO */
.hero{
  min-height:100vh;display:flex;align-items:center;justify-content:center;
  position:relative;overflow:hidden;padding:120px 40px 80px;
  text-align:center;
}
.hero-grid{
  position:absolute;inset:0;
  background-image:linear-gradient(rgba(0,212,255,0.04) 1px,transparent 1px),
    linear-gradient(90deg,rgba(0,212,255,0.04) 1px,transparent 1px);
  background-size:60px 60px;
  mask-image:radial-gradient(ellipse 80% 80% at 50% 50%,black 40%,transparent 100%);
}
.hero-orb1{
  position:absolute;top:-100px;left:-100px;
  width:500px;height:500px;border-radius:50%;
  background:radial-gradient(circle,rgba(0,212,255,0.12) 0%,transparent 70%);
  pointer-events:none;
}
.hero-orb2{
  position:absolute;bottom:-80px;right:-80px;
  width:400px;height:400px;border-radius:50%;
  background:radial-gradient(circle,rgba(157,78,221,0.14) 0%,transparent 70%);
  pointer-events:none;
}
.hero-badge{
  display:inline-flex;align-items:center;gap:8px;
  background:rgba(0,212,255,0.08);border:1px solid rgba(0,212,255,0.25);
  border-radius:99px;padding:6px 16px;margin-bottom:24px;
  font-size:12px;font-weight:700;letter-spacing:0.12em;color:var(--cyan);
  animation:fadeDown .6s ease both;
}
.hero-badge-dot{width:6px;height:6px;border-radius:50%;background:var(--cyan);box-shadow:0 0 8px var(--cyan);animation:blink 2s infinite;}
@keyframes blink{0%,100%{opacity:1;}50%{opacity:.3;}}
.hero-title{
  font-size:clamp(36px,7vw,80px);font-weight:900;
  line-height:1.0;letter-spacing:-0.04em;
  animation:fadeDown .6s .1s ease both;
}
.hero-title .line2{
  background:linear-gradient(90deg,var(--cyan),var(--green));
  -webkit-background-clip:text;-webkit-text-fill-color:transparent;
}
.hero-sub{
  max-width:580px;margin:20px auto 0;
  color:var(--muted);font-size:17px;line-height:1.65;
  animation:fadeDown .6s .2s ease both;
}
.hero-cta{
  display:flex;align-items:center;justify-content:center;gap:14px;
  margin-top:36px;flex-wrap:wrap;
  animation:fadeDown .6s .3s ease both;
}
.btn-lg{
  background:linear-gradient(135deg,var(--cyan),var(--purple));
  border:none;border-radius:12px;color:#04080f;
  font-family:var(--font);font-size:15px;font-weight:800;
  letter-spacing:0.06em;padding:14px 32px;cursor:pointer;
  transition:all .25s;box-shadow:0 0 32px rgba(0,212,255,0.35);
}
.btn-lg:hover{transform:translateY(-2px);box-shadow:0 8px 40px rgba(0,212,255,0.55);}
.btn-lg-outline{
  background:none;border:1.5px solid var(--border);border-radius:12px;
  color:var(--text);font-family:var(--font);font-size:15px;font-weight:700;
  letter-spacing:0.06em;padding:14px 30px;cursor:pointer;transition:all .25s;
}
.btn-lg-outline:hover{border-color:var(--cyan);color:var(--cyan);}
.hero-stats{
  display:flex;gap:40px;justify-content:center;margin-top:56px;flex-wrap:wrap;
  animation:fadeDown .6s .45s ease both;
}
.hero-stat-num{font-size:32px;font-weight:900;letter-spacing:-0.03em;}
.hero-stat-num.cyan{color:var(--cyan);}
.hero-stat-num.green{color:var(--green);}
.hero-stat-num.amber{color:var(--amber);}
.hero-stat-label{font-size:12px;color:var(--muted);letter-spacing:0.08em;margin-top:2px;}

/* TICKER */
.ticker{
  background:rgba(0,212,255,0.06);border-top:1px solid rgba(0,212,255,0.12);
  border-bottom:1px solid rgba(0,212,255,0.12);
  padding:12px 0;overflow:hidden;
}
.ticker-track{
  display:inline-flex;gap:0;white-space:nowrap;
  animation:tickerScroll 28s linear infinite;
}
@keyframes tickerScroll{0%{transform:translateX(0);}100%{transform:translateX(-50%);}}
.ticker-item{
  display:inline-flex;align-items:center;gap:8px;
  padding:0 32px;font-size:13px;font-family:var(--mono);color:var(--cyan);
}
.ticker-sep{color:rgba(0,212,255,0.3);}

/* SECTIONS */
.section{padding:96px 40px;}
.section-label{
  display:inline-block;font-size:11px;font-weight:700;
  letter-spacing:0.2em;color:var(--cyan);margin-bottom:12px;
}
.section-title{font-size:clamp(28px,4vw,44px);font-weight:900;letter-spacing:-0.03em;line-height:1.1;}
.section-sub{color:var(--muted);font-size:16px;line-height:1.6;max-width:520px;margin-top:12px;}
.max-w{max-width:1080px;margin:0 auto;}

/* FEATURES */
.features-grid{
  display:grid;grid-template-columns:repeat(3,1fr);gap:20px;
  margin-top:52px;
}
@media(max-width:900px){.features-grid{grid-template-columns:1fr 1fr;}}
@media(max-width:580px){.features-grid{grid-template-columns:1fr;}}
.feat-card{
  background:var(--surface);border:1.5px solid var(--border);border-radius:20px;
  padding:28px 24px;transition:all .3s;cursor:default;position:relative;overflow:hidden;
}
.feat-card:hover{transform:translateY(-4px);border-color:var(--card-color,var(--cyan));box-shadow:0 12px 40px rgba(0,0,0,0.4),0 0 0 1px var(--card-color,var(--cyan)) inset;}
.feat-card::before{
  content:'';position:absolute;top:0;left:0;right:0;height:2px;
  background:var(--card-color,var(--cyan));opacity:0;transition:opacity .3s;
}
.feat-card:hover::before{opacity:1;}
.feat-icon{font-size:28px;margin-bottom:16px;}
.feat-title{font-size:17px;font-weight:800;letter-spacing:-0.01em;margin-bottom:8px;}
.feat-desc{color:var(--muted);font-size:14px;line-height:1.6;}
.feat-tag{
  display:inline-block;margin-top:14px;font-size:11px;font-weight:700;
  letter-spacing:0.1em;padding:3px 10px;border-radius:99px;
  background:rgba(0,212,255,0.08);color:var(--card-color,var(--cyan));
  border:1px solid var(--card-color,var(--cyan));opacity:.7;
}

/* HOW IT WORKS */
.how-grid{
  display:grid;grid-template-columns:repeat(4,1fr);gap:0;
  margin-top:56px;position:relative;
}
@media(max-width:800px){.how-grid{grid-template-columns:1fr 1fr;gap:20px;}}
.how-connector{
  position:absolute;top:36px;left:12.5%;right:12.5%;height:1px;
  background:linear-gradient(90deg,var(--cyan),var(--purple));opacity:.25;
}
.how-step{text-align:center;padding:0 12px;}
.how-num{
  width:64px;height:64px;border-radius:50%;
  background:linear-gradient(135deg,rgba(0,212,255,0.15),rgba(157,78,221,0.15));
  border:1.5px solid rgba(0,212,255,0.3);
  display:flex;align-items:center;justify-content:center;
  font-size:22px;margin:0 auto 16px;
  position:relative;z-index:1;
}
.how-step-title{font-size:15px;font-weight:800;margin-bottom:8px;}
.how-step-desc{color:var(--muted);font-size:13px;line-height:1.55;}

/* AI PANEL */
.ai-panel{
  display:grid;grid-template-columns:1fr 1fr;gap:40px;
  align-items:center;margin-top:56px;
}
@media(max-width:700px){.ai-panel{grid-template-columns:1fr;}}
.ai-visual{
  background:linear-gradient(145deg,#081422,#0a1828);
  border:1.5px solid var(--border);border-radius:20px;padding:28px;
  font-family:var(--mono);font-size:13px;position:relative;overflow:hidden;
}
.ai-visual-title{
  display:flex;align-items:center;gap:8px;margin-bottom:20px;
  font-size:11px;font-weight:500;color:var(--muted);letter-spacing:0.1em;
}
.ai-dot{width:8px;height:8px;border-radius:50%;}
.ai-line{margin-bottom:10px;line-height:1.5;}
.ai-key{color:var(--cyan);}
.ai-val{color:var(--green);}
.ai-num{color:var(--amber);}
.ai-comment{color:rgba(255,255,255,0.25);}
.ai-cursor{display:inline-block;width:2px;height:14px;background:var(--cyan);animation:blink 1s step-end infinite;vertical-align:middle;}
.ai-features-list{display:grid;gap:14px;}
.ai-feat-item{
  display:flex;align-items:flex-start;gap:14px;
  padding:16px;background:var(--surface);border:1px solid var(--border);
  border-radius:12px;transition:border-color .2s;
}
.ai-feat-item:hover{border-color:rgba(0,212,255,0.25);}
.ai-feat-icon{
  width:36px;height:36px;border-radius:9px;flex-shrink:0;
  display:flex;align-items:center;justify-content:center;font-size:18px;
}
.ai-feat-text-title{font-size:14px;font-weight:700;margin-bottom:3px;}
.ai-feat-text-desc{font-size:13px;color:var(--muted);}

/* SUBSCRIPTION */
.plans-grid{
  display:grid;grid-template-columns:repeat(3,1fr);gap:20px;
  margin-top:52px;
}
@media(max-width:860px){.plans-grid{grid-template-columns:1fr;max-width:400px;margin-left:auto;margin-right:auto;}}
.plan-card{
  background:var(--surface);border:1.5px solid var(--border);
  border-radius:22px;padding:32px 26px;position:relative;transition:all .3s;
}
.plan-card.featured{
  border-color:var(--cyan);
  background:linear-gradient(145deg,rgba(0,212,255,0.06),rgba(157,78,221,0.06));
  box-shadow:0 0 48px rgba(0,212,255,0.1);
}
.plan-card:hover{transform:translateY(-4px);}
.plan-badge{
  position:absolute;top:-13px;left:50%;transform:translateX(-50%);
  background:linear-gradient(90deg,var(--cyan),var(--purple));
  color:#04080f;font-size:10px;font-weight:800;letter-spacing:0.15em;
  padding:4px 16px;border-radius:99px;white-space:nowrap;
}
.plan-name{font-size:13px;font-weight:800;letter-spacing:0.15em;color:var(--muted);margin-bottom:12px;}
.plan-price{font-size:44px;font-weight:900;letter-spacing:-0.04em;line-height:1;}
.plan-price span{font-size:20px;font-weight:600;vertical-align:top;margin-top:8px;display:inline-block;}
.plan-price sub{font-size:14px;font-weight:400;color:var(--muted);}
.plan-desc{color:var(--muted);font-size:14px;margin:10px 0 22px;line-height:1.5;}
.plan-features{display:grid;gap:10px;margin-bottom:26px;}
.plan-feat{display:flex;align-items:center;gap:10px;font-size:14px;}
.plan-feat-icon{width:18px;height:18px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:11px;flex-shrink:0;}
.plan-feat-icon.yes{background:rgba(0,255,136,0.1);color:var(--green);}
.plan-feat-icon.no{background:rgba(255,255,255,0.05);color:var(--muted);}
.btn-plan{
  width:100%;padding:13px;border-radius:11px;
  font-family:var(--font);font-size:14px;font-weight:800;
  letter-spacing:0.07em;cursor:pointer;transition:all .2s;
}
.btn-plan.outlined{
  background:none;border:1.5px solid var(--border);color:var(--text);
}
.btn-plan.outlined:hover{border-color:var(--cyan);color:var(--cyan);}
.btn-plan.filled{
  background:linear-gradient(135deg,var(--cyan),var(--purple));
  border:none;color:#04080f;
  box-shadow:0 0 24px rgba(0,212,255,0.3);
}
.btn-plan.filled:hover{transform:translateY(-1px);box-shadow:0 4px 32px rgba(0,212,255,0.5);}

/* TESTIMONIALS */
.test-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-top:48px;}
@media(max-width:760px){.test-grid{grid-template-columns:1fr;}}
.test-card{
  background:var(--surface);border:1.5px solid var(--border);border-radius:18px;padding:24px;
}
.test-stars{color:var(--amber);font-size:14px;margin-bottom:12px;letter-spacing:2px;}
.test-text{color:rgba(232,244,253,0.75);font-size:14px;line-height:1.65;margin-bottom:16px;}
.test-author{display:flex;align-items:center;gap:12px;}
.test-avatar{
  width:38px;height:38px;border-radius:50%;
  display:flex;align-items:center;justify-content:center;font-size:16px;
  border:1.5px solid var(--border);
}
.test-name{font-size:14px;font-weight:700;}
.test-role{font-size:12px;color:var(--muted);}

/* FOOTER */
.footer{
  border-top:1px solid var(--border);padding:48px 40px 32px;
}
.footer-grid{display:grid;grid-template-columns:2fr 1fr 1fr 1fr;gap:40px;max-width:1080px;margin:0 auto;}
@media(max-width:760px){.footer-grid{grid-template-columns:1fr 1fr;}}
.footer-brand-desc{color:var(--muted);font-size:14px;line-height:1.6;margin-top:10px;}
.footer-col-title{font-size:11px;font-weight:800;letter-spacing:0.14em;color:var(--muted);margin-bottom:14px;}
.footer-link{display:block;color:rgba(232,244,253,0.55);font-size:14px;margin-bottom:8px;cursor:pointer;transition:color .2s;text-decoration:none;}
.footer-link:hover{color:var(--cyan);}
.footer-bottom{
  max-width:1080px;margin:32px auto 0;padding-top:24px;
  border-top:1px solid var(--border);
  display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;
}
.footer-copy{color:var(--muted);font-size:13px;}

/* ANIMATIONS */
@keyframes fadeIn{from{opacity:0;}to{opacity:1;}}
@keyframes slideUp{from{opacity:0;transform:translateY(24px);}to{opacity:1;transform:translateY(0);}}
@keyframes fadeDown{from{opacity:0;transform:translateY(-12px);}to{opacity:1;transform:translateY(0);}}

/* SCROLL REVEAL */
.reveal{opacity:0;transform:translateY(28px);transition:opacity .7s ease,transform .7s ease;}
.reveal.visible{opacity:1;transform:none;}
`;

/* ─────────────────────────────────────────
   DATA
───────────────────────────────────────── */
const FEATURES = [
  { icon: "🧠", title: "Neural Route Engine", desc: "Deep learning models trained on 50M+ journey datapoints predict optimal paths in real-time.", tag: "AI CORE", color: "#00d4ff" },
  { icon: "🚦", title: "Live Congestion Map", desc: "Satellite + sensor fusion gives second-by-second congestion heatmaps across 200+ cities.", tag: "REAL-TIME", color: "#00ff88" },
  { icon: "⛽", title: "Fuel Cost Predictor", desc: "Vehicle-specific fuel models calculate precise trip costs factoring grade, speed, and AC usage.", tag: "SMART CALC", color: "#ffb700" },
  { icon: "🪙", title: "Toll Intelligence", desc: "FASTag-linked toll database with dynamic pricing alerts and toll-free route alternatives.", tag: "SAVINGS", color: "#9d4edd" },
  { icon: "📡", title: "Incident Detection", desc: "Computer vision on traffic cameras auto-detects accidents, road works, and signal faults.", tag: "SAFETY", color: "#ff4757" },
  { icon: "🛰️", title: "Multi-Modal Routing", desc: "Seamlessly blend metro, bus, auto, and car legs for the smartest door-to-door journey.", tag: "TRANSIT", color: "#00d4ff" },
];

const PLANS = [
  {
    name: "STARTER",
    price: "0",
    desc: "Perfect for occasional commuters exploring smarter routes.",
    features: [
      { text: "3 route searches/day", yes: true },
      { text: "Basic congestion view", yes: true },
      { text: "Toll estimates", yes: true },
      { text: "AI recommendations", yes: false },
      { text: "Fuel cost calculator", yes: false },
      { text: "Incident alerts", yes: false },
    ],
    btn: "outlined", btnLabel: "GET STARTED FREE",
  },
  {
    name: "PRO",
    price: "149",
    desc: "For daily commuters who demand the fastest, cheapest route every time.",
    features: [
      { text: "Unlimited searches", yes: true },
      { text: "Real-time congestion map", yes: true },
      { text: "Dynamic toll + fuel calc", yes: true },
      { text: "AI route recommendations", yes: true },
      { text: "Incident alerts (push)", yes: true },
      { text: "Multi-city support", yes: false },
    ],
    btn: "filled", btnLabel: "START PRO — ₹149/MO",
    featured: true, badge: "MOST POPULAR",
  },
  {
    name: "FLEET",
    price: "999",
    desc: "Enterprise-grade intelligence for logistics teams and fleet managers.",
    features: [
      { text: "Everything in Pro", yes: true },
      { text: "Fleet dashboard", yes: true },
      { text: "Driver behavior analytics", yes: true },
      { text: "API access", yes: true },
      { text: "Priority support", yes: true },
      { text: "Custom integrations", yes: true },
    ],
    btn: "outlined", btnLabel: "CONTACT SALES",
  },
];

const TESTIMONIALS = [
  { stars: "★★★★★", text: "Cut my Bengaluru commute from 90 minutes to 52. The AI pick is scarily accurate — it even knew about a water-main break before Google Maps did.", name: "Arjun Mehta", role: "Software Engineer, Bengaluru", avatar: "👨🏽‍💻" },
  { stars: "★★★★★", text: "Our delivery fleet saves around ₹40,000/month in fuel and tolls since switching. The fleet dashboard is genuinely impressive.", name: "Priya Sharma", role: "Operations Head, QuickShip", avatar: "👩🏽‍💼" },
  { stars: "★★★★☆", text: "Best traffic app I've used. The incident detection warned me about an accident on ORR 8 minutes before Waze showed it.", name: "Rohan Desai", role: "Freelance Driver, Mumbai", avatar: "🧑🏽‍🦱" },
];

const TICKER_ITEMS = [
  "🚦 Silk Board — Heavy", "⚡ ORR — Clear", "🏗️ NH-48 Hosur — Works",
  "✅ Whitefield — Smooth", "🌧️ Electronic City — Rain", "🚨 Hebbal — Accident cleared",
  "⛽ Petrol ₹103.44/L", "🚌 BMTC Route 500 — Delayed", "🤖 AI saving 12 min avg today",
];

/* ─────────────────────────────────────────
   COMPONENT
───────────────────────────────────────── */
export default function TrafficSmartHome() {
  const [modal, setModal] = useState(null); // 'login' | 'signup' | null
  const [tab, setTab] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "", phone: "" });
  const [loggedIn, setLoggedIn] = useState(false);
  const [userName, setUserName] = useState("");

  // scroll reveal
  const revealRefs = useRef([]);
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.12 }
    );
    revealRefs.current.forEach(r => r && obs.observe(r));
    return () => obs.disconnect();
  }, []);
  const addReveal = (el) => { if (el && !revealRefs.current.includes(el)) revealRefs.current.push(el); };

  const openModal = (type) => { setTab(type === "signup" ? "signup" : "login"); setModal("auth"); };
  const closeModal = () => setModal(null);

  const handleAuth = () => {
    setLoggedIn(true);
    setUserName(tab === "signup" ? form.name || "User" : form.email.split("@")[0] || "User");
    closeModal();
  };

  return (
    <>
      <style>{CSS}</style>
      <div className="root">

        {/* NAV */}
        <nav className="nav">
          <div className="nav-logo">
            <div className="nav-logo-icon">🛣️</div>
            <span className="nav-logo-text">Traffic<span>Smart</span></span>
          </div>
          <div className="nav-links">
            {["Features", "How It Works", "Pricing", "About"].map(l => (
              <a key={l} className="nav-link" href={`#${l.toLowerCase().replace(/ /g, "-")}`}>{l}</a>
            ))}
          </div>
          <div className="nav-actions">
            {loggedIn ? (
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 32, height: 32, borderRadius: "50%", background: "linear-gradient(135deg,var(--cyan),var(--purple))", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, color: "#04080f", fontWeight: 800 }}>
                  {userName[0]?.toUpperCase()}
                </div>
                <span style={{ fontSize: 14, fontWeight: 600 }}>Hi, {userName}</span>
                <button className="btn-ghost" onClick={() => setLoggedIn(false)}>Sign Out</button>
              </div>
            ) : (
              <>
                <button className="btn-ghost" onClick={() => openModal("login")}>Log In</button>
                <button className="btn-primary" onClick={() => openModal("signup")}>Sign Up Free</button>
              </>
            )}
          </div>
        </nav>

        {/* HERO */}
        <section className="hero" id="hero">
          <div className="hero-grid" />
          <div className="hero-orb1" /><div className="hero-orb2" />
          <div style={{ position: "relative", zIndex: 1 }}>
            <div className="hero-badge">
              <div className="hero-badge-dot" />
              AI-POWERED TRAFFIC INTELLIGENCE · INDIA
            </div>
            <h1 className="hero-title">
              Beat the Rush.<br />
              <span className="line2">Own the Road.</span>
            </h1>
            <p className="hero-sub">
              TrafficSmart uses real-time AI to route you smarter — cutting commute time, fuel costs, and toll fees. 200+ Indian cities. Zero guesswork.
            </p>
            <div className="hero-cta">
              <button className="btn-lg" onClick={() => openModal("signup")}>Get Started Free →</button>
              <button className="btn-lg-outline">Watch Demo ▶</button>
            </div>
            <div className="hero-stats">
              {[
                { num: "2.4M+", label: "ACTIVE COMMUTERS", cls: "cyan" },
                { num: "38%", label: "AVG TIME SAVED", cls: "green" },
                { num: "₹820", label: "MONTHLY SAVINGS / USER", cls: "amber" },
              ].map(s => (
                <div key={s.label} style={{ textAlign: "center" }}>
                  <div className={`hero-stat-num ${s.cls}`}>{s.num}</div>
                  <div className="hero-stat-label">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* TICKER */}
        <div className="ticker">
          <div className="ticker-track">
            {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
              <span key={i} className="ticker-item">
                {item} <span className="ticker-sep">·</span>
              </span>
            ))}
          </div>
        </div>

        {/* FEATURES */}
        <section className="section" id="features">
          <div className="max-w">
            <div ref={addReveal} className="reveal">
              <span className="section-label">CAPABILITIES</span>
              <h2 className="section-title">AI That Thinks<br />Ahead of Traffic</h2>
              <p className="section-sub">Six intelligent systems working in real-time, so your commute never stands still.</p>
            </div>
            <div className="features-grid">
              {FEATURES.map((f, i) => (
                <div key={f.title} ref={addReveal} className="reveal feat-card" style={{ "--card-color": f.color, animationDelay: `${i * 0.07}s`, transitionDelay: `${i * 0.07}s` }}>
                  <div className="feat-icon">{f.icon}</div>
                  <div className="feat-title">{f.title}</div>
                  <div className="feat-desc">{f.desc}</div>
                  <div className="feat-tag">{f.tag}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="section" id="how-it-works" style={{ background: "rgba(0,212,255,0.02)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
          <div className="max-w">
            <div ref={addReveal} className="reveal" style={{ textAlign: "center" }}>
              <span className="section-label">HOW IT WORKS</span>
              <h2 className="section-title">From Zero to Optimal Route<br />in Seconds</h2>
            </div>
            <div className="how-grid" style={{ position: "relative" }}>
              <div className="how-connector" />
              {[
                { n: "01", icon: "📍", title: "Enter Your Trip", desc: "Drop your start and destination. Voice input supported." },
                { n: "02", icon: "🤖", title: "AI Analyses", desc: "Our neural engine scans 140+ live data streams instantly." },
                { n: "03", icon: "🗺️", title: "Routes Generated", desc: "Fastest, cheapest, and AI-optimal routes surface in <2s." },
                { n: "04", icon: "🚗", title: "Navigate & Save", desc: "Turn-by-turn guidance adapts live as conditions change." },
              ].map((s, i) => (
                <div key={s.n} ref={addReveal} className="reveal how-step" style={{ transitionDelay: `${i * 0.1}s` }}>
                  <div className="how-num">{s.icon}</div>
                  <div className="how-step-title">{s.title}</div>
                  <div className="how-step-desc">{s.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* AI DEEP DIVE */}
        <section className="section">
          <div className="max-w">
            <div className="ai-panel">
              <div ref={addReveal} className="reveal">
                <span className="section-label">INTELLIGENCE LAYER</span>
                <h2 className="section-title">Built on Real-Time<br />Neural Intelligence</h2>
                <p className="section-sub">Our route engine processes satellite imagery, IoT sensors, FASTag data, and historic patterns every 30 seconds.</p>
                <div className="ai-features-list" style={{ marginTop: 28 }}>
                  {[
                    { icon: "🧬", bg: "rgba(0,212,255,0.1)", title: "Predictive Congestion Model", desc: "Forecasts traffic 45 minutes ahead using LSTM networks." },
                    { icon: "💡", bg: "rgba(0,255,136,0.1)", title: "Dynamic Re-routing", desc: "Mid-trip rerouting triggers within 8 seconds of new incidents." },
                    { icon: "🎯", bg: "rgba(255,183,0,0.1)", title: "Personalised to You", desc: "Learns your preferences, vehicle type, and time sensitivity." },
                  ].map(item => (
                    <div key={item.title} className="ai-feat-item">
                      <div className="ai-feat-icon" style={{ background: item.bg }}>{item.icon}</div>
                      <div>
                        <div className="ai-feat-text-title">{item.title}</div>
                        <div className="ai-feat-text-desc">{item.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div ref={addReveal} className="reveal ai-visual">
                <div className="ai-visual-title">
                  <div className="ai-dot" style={{ background: "#ff5f57" }} />
                  <div className="ai-dot" style={{ background: "#febc2e" }} />
                  <div className="ai-dot" style={{ background: "#28c840" }} />
                  <span style={{ marginLeft: 8 }}>route_analysis.json</span>
                </div>
                {[
                  <><span className="ai-key">"origin"</span>: <span className="ai-val">"Koramangala, BLR"</span>,</>,
                  <><span className="ai-key">"destination"</span>: <span className="ai-val">"Whitefield, BLR"</span>,</>,
                  <><span className="ai-key">"ai_confidence"</span>: <span className="ai-num">0.94</span>,</>,
                  <><span className="ai-key">"optimal_eta"</span>: <span className="ai-num">47</span> <span className="ai-comment">// minutes</span></>,
                  <><span className="ai-key">"toll_saved"</span>: <span className="ai-num">75</span> <span className="ai-comment">// ₹ vs fastest</span></>,
                  <><span className="ai-key">"congestion_score"</span>: <span className="ai-num">0.18</span> <span className="ai-comment">// very low</span></>,
                  <><span className="ai-key">"model"</span>: <span className="ai-val">"TrafficBERT-v3"</span></>,
                ].map((line, i) => (
                  <div key={i} className="ai-line">{line}</div>
                ))}
                <div className="ai-line"><span className="ai-cursor" /></div>
              </div>
            </div>
          </div>
        </section>

        {/* PRICING */}
        <section className="section" id="pricing" style={{ background: "rgba(157,78,221,0.03)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
          <div className="max-w">
            <div ref={addReveal} className="reveal" style={{ textAlign: "center" }}>
              <span className="section-label">PRICING</span>
              <h2 className="section-title">Plans for Every Commuter</h2>
              <p className="section-sub" style={{ margin: "12px auto 0" }}>Start free, upgrade when you're ready. No contracts, cancel anytime.</p>
            </div>
            <div className="plans-grid">
              {PLANS.map((plan, i) => (
                <div key={plan.name} ref={addReveal} className={`reveal plan-card${plan.featured ? " featured" : ""}`} style={{ transitionDelay: `${i * 0.08}s` }}>
                  {plan.badge && <div className="plan-badge">{plan.badge}</div>}
                  <div className="plan-name">{plan.name}</div>
                  <div className="plan-price">
                    <span>₹</span>{plan.price}
                    <sub>/mo</sub>
                  </div>
                  <div className="plan-desc">{plan.desc}</div>
                  <div className="plan-features">
                    {plan.features.map(f => (
                      <div key={f.text} className="plan-feat">
                        <div className={`plan-feat-icon ${f.yes ? "yes" : "no"}`}>{f.yes ? "✓" : "—"}</div>
                        <span style={{ color: f.yes ? "var(--text)" : "var(--muted)", fontSize: 14 }}>{f.text}</span>
                      </div>
                    ))}
                  </div>
                  <button className={`btn-plan ${plan.btn}`} onClick={() => !loggedIn && openModal("signup")}>
                    {plan.btnLabel}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section className="section">
          <div className="max-w">
            <div ref={addReveal} className="reveal" style={{ textAlign: "center" }}>
              <span className="section-label">TESTIMONIALS</span>
              <h2 className="section-title">Trusted by 2.4M Commuters</h2>
            </div>
            <div className="test-grid">
              {TESTIMONIALS.map((t, i) => (
                <div key={t.name} ref={addReveal} className="reveal test-card" style={{ transitionDelay: `${i * 0.08}s` }}>
                  <div className="test-stars">{t.stars}</div>
                  <div className="test-text">"{t.text}"</div>
                  <div className="test-author">
                    <div className="test-avatar">{t.avatar}</div>
                    <div>
                      <div className="test-name">{t.name}</div>
                      <div className="test-role">{t.role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA BANNER */}
        <section style={{ padding: "0 40px 80px" }}>
          <div className="max-w">
            <div ref={addReveal} className="reveal" style={{
              background: "linear-gradient(135deg,rgba(0,212,255,0.1),rgba(157,78,221,0.12))",
              border: "1.5px solid rgba(0,212,255,0.2)",
              borderRadius: 28, padding: "56px 40px", textAlign: "center",
              position: "relative", overflow: "hidden"
            }}>
              <div style={{ position: "absolute", top: -60, right: -60, width: 240, height: 240, borderRadius: "50%", background: "radial-gradient(circle,rgba(0,212,255,0.12),transparent 70%)", pointerEvents: "none" }} />
              <span className="section-label">GET STARTED TODAY</span>
              <h2 style={{ fontSize: "clamp(26px,4vw,42px)", fontWeight: 900, letterSpacing: "-0.03em", marginTop: 8, marginBottom: 16 }}>
                Your Smarter Commute<br />Starts Right Now
              </h2>
              <p style={{ color: "var(--muted)", fontSize: 16, marginBottom: 28 }}>Join 2.4 million commuters saving time and money every day.</p>
              <button className="btn-lg" onClick={() => openModal("signup")}>Create Free Account →</button>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="footer">
          <div className="footer-grid">
            <div>
              <div className="nav-logo" style={{ marginBottom: 12 }}>
                <div className="nav-logo-icon">🛣️</div>
                <span className="nav-logo-text">Traffic<span>Smart</span></span>
              </div>
              <div className="footer-brand-desc">AI-powered traffic intelligence for 200+ Indian cities. Navigate smarter, drive better.</div>
            </div>
            {[
              { title: "PRODUCT", links: ["Features", "How It Works", "Pricing", "API Docs", "Changelog"] },
              { title: "COMPANY", links: ["About Us", "Careers", "Blog", "Press", "Contact"] },
              { title: "LEGAL", links: ["Privacy Policy", "Terms of Use", "Cookie Policy", "Security"] },
            ].map(col => (
              <div key={col.title}>
                <div className="footer-col-title">{col.title}</div>
                {col.links.map(l => <a key={l} className="footer-link">{l}</a>)}
              </div>
            ))}
          </div>
          <div className="footer-bottom">
            <span className="footer-copy">© 2026 TrafficSmart AI. All rights reserved.</span>
            <div style={{ display: "flex", gap: 16 }}>
              {["🐦 Twitter", "💼 LinkedIn", "📸 Instagram"].map(s => (
                <a key={s} className="footer-link" style={{ margin: 0 }}>{s}</a>
              ))}
            </div>
          </div>
        </footer>

        {/* AUTH MODAL */}
        {modal && (
          <div className="modal-overlay" onClick={e => e.target === e.currentTarget && closeModal()}>
            <div className="modal">
              <button className="modal-close" onClick={closeModal}>✕</button>
              <div style={{ textAlign: "center", marginBottom: 24 }}>
                <div style={{ fontSize: 28, marginBottom: 6 }}>🛣️</div>
                <div style={{ fontWeight: 900, fontSize: 20 }}>TrafficSmart</div>
                <div style={{ color: "var(--muted)", fontSize: 13, marginTop: 4 }}>
                  {tab === "login" ? "Welcome back, commuter." : "Join 2.4M smarter commuters."}
                </div>
              </div>
              <div className="modal-tabs">
                {["login", "signup"].map(t => (
                  <button key={t} className={`modal-tab${tab === t ? " active" : ""}`} onClick={() => setTab(t)}>
                    {t === "login" ? "Log In" : "Sign Up"}
                  </button>
                ))}
              </div>

              {tab === "signup" && (
                <div className="field">
                  <label>FULL NAME</label>
                  <input placeholder="Arjun Mehta" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
                </div>
              )}
              <div className="field">
                <label>EMAIL ADDRESS</label>
                <input placeholder="you@example.com" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
              </div>
              {tab === "signup" && (
                <div className="field">
                  <label>PHONE NUMBER</label>
                  <input placeholder="+91 98765 43210" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
                </div>
              )}
              <div className="field">
                <label>PASSWORD</label>
                <input placeholder="••••••••" type="password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
              </div>

              {tab === "login" && (
                <div style={{ textAlign: "right", marginTop: -8, marginBottom: 14 }}>
                  <span style={{ color: "var(--cyan)", fontSize: 13, cursor: "pointer" }}>Forgot password?</span>
                </div>
              )}

              <button className="btn-full" onClick={handleAuth}>
                {tab === "login" ? "LOG IN →" : "CREATE ACCOUNT →"}
              </button>

              <div className="divider">
                <div className="divider-line" /><span>or continue with</span><div className="divider-line" />
              </div>
              <div className="social-row">
                <button className="btn-social">🇬 Google</button>
                <button className="btn-social">📘 Facebook</button>
              </div>

              {tab === "signup" && (
                <div style={{ textAlign: "center", marginTop: 16, fontSize: 12, color: "var(--muted)" }}>
                  By signing up you agree to our <span style={{ color: "var(--cyan)", cursor: "pointer" }}>Terms</span> and <span style={{ color: "var(--cyan)", cursor: "pointer" }}>Privacy Policy</span>.
                </div>
              )}
            </div>
          </div>
        )}

      </div>
    </>
  );
}