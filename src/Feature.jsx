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
  background:rgba(4,8,15,0.85);
  backdrop-filter:blur(20px);
  border-bottom:1px solid var(--border);
}
.nav-logo{display:flex;align-items:center;gap:10px;text-decoration:none;}
.nav-logo-icon{
  width:36px;height:36px;border-radius:9px;
  background:linear-gradient(135deg,var(--cyan),var(--purple));
  display:flex;align-items:center;justify-content:center;font-size:18px;
}
.nav-logo-text{font-size:18px;font-weight:900;letter-spacing:-0.02em;color:var(--text);}
.nav-logo-text span{color:var(--cyan);}
.nav-links{display:flex;align-items:center;gap:28px;}
.nav-link{
  color:var(--muted);font-size:14px;font-weight:600;letter-spacing:0.04em;
  cursor:pointer;transition:color .2s;text-decoration:none;background:none;border:none;
}
.nav-link:hover,.nav-link.active{color:var(--cyan);}
.btn-primary{
  background:linear-gradient(135deg,var(--cyan),var(--purple));
  border:none;border-radius:9px;color:#04080f;
  font-family:var(--font);font-size:13px;font-weight:800;
  letter-spacing:0.06em;padding:9px 22px;cursor:pointer;transition:all .2s;
  box-shadow:0 0 20px rgba(0,212,255,0.3);
}
.btn-primary:hover{transform:translateY(-1px);box-shadow:0 4px 28px rgba(0,212,255,0.5);}

/* PAGE HERO */
.page-hero{
  padding:160px 40px 80px;text-align:center;position:relative;overflow:hidden;
}
.page-hero-grid{
  position:absolute;inset:0;
  background-image:linear-gradient(rgba(0,212,255,0.04) 1px,transparent 1px),
    linear-gradient(90deg,rgba(0,212,255,0.04) 1px,transparent 1px);
  background-size:60px 60px;
  mask-image:radial-gradient(ellipse 80% 80% at 50% 40%,black 30%,transparent 100%);
}
.page-hero-orb{
  position:absolute;top:-120px;left:50%;transform:translateX(-50%);
  width:600px;height:600px;border-radius:50%;
  background:radial-gradient(circle,rgba(0,212,255,0.08) 0%,transparent 70%);
  pointer-events:none;
}
.badge{
  display:inline-flex;align-items:center;gap:8px;
  background:rgba(0,212,255,0.08);border:1px solid rgba(0,212,255,0.25);
  border-radius:99px;padding:6px 16px;margin-bottom:20px;
  font-size:12px;font-weight:700;letter-spacing:0.12em;color:var(--cyan);
}
.badge-dot{width:6px;height:6px;border-radius:50%;background:var(--cyan);box-shadow:0 0 8px var(--cyan);animation:blink 2s infinite;}
@keyframes blink{0%,100%{opacity:1;}50%{opacity:.3;}}
.page-hero h1{
  font-size:clamp(32px,6vw,72px);font-weight:900;line-height:1.0;letter-spacing:-0.04em;
}
.page-hero h1 .grad{
  background:linear-gradient(90deg,var(--cyan),var(--green));
  -webkit-background-clip:text;-webkit-text-fill-color:transparent;
}
.page-hero p{
  max-width:560px;margin:18px auto 0;color:var(--muted);font-size:17px;line-height:1.65;
}

/* FEATURE TABS NAV */
.tabs-bar{
  display:flex;align-items:center;justify-content:center;gap:8px;
  flex-wrap:wrap;padding:12px 40px 0;position:sticky;top:69px;z-index:90;
  background:rgba(4,8,15,0.8);backdrop-filter:blur(20px);
  border-bottom:1px solid var(--border);
}
.tab-btn{
  padding:10px 20px;border:none;border-radius:8px;
  background:none;color:var(--muted);
  font-family:var(--font);font-size:13px;font-weight:700;letter-spacing:0.06em;
  cursor:pointer;transition:all .2s;position:relative;
}
.tab-btn:hover{color:var(--text);}
.tab-btn.active{color:var(--cyan);}
.tab-btn.active::after{
  content:'';position:absolute;bottom:-1px;left:0;right:0;height:2px;
  background:var(--cyan);border-radius:2px 2px 0 0;
}

/* SECTIONS */
.section{padding:88px 40px;}
.max-w{max-width:1100px;margin:0 auto;}
.section-label{
  display:inline-block;font-size:11px;font-weight:700;
  letter-spacing:0.2em;color:var(--cyan);margin-bottom:10px;
}
.section-title{font-size:clamp(26px,4vw,42px);font-weight:900;letter-spacing:-0.03em;line-height:1.1;}
.section-sub{color:var(--muted);font-size:16px;line-height:1.6;max-width:520px;margin-top:10px;}

/* REVEAL */
.reveal{opacity:0;transform:translateY(28px);transition:opacity .7s ease,transform .7s ease;}
.reveal.visible{opacity:1;transform:none;}

/* ── FEATURE DEEP DIVE ── */
.deep-grid{display:grid;grid-template-columns:1fr 1fr;gap:60px;align-items:center;margin-top:56px;}
@media(max-width:760px){.deep-grid{grid-template-columns:1fr;gap:36px;}}
.deep-grid.flip{direction:rtl;}
.deep-grid.flip>*{direction:ltr;}

.deep-visual{
  background:linear-gradient(145deg,#081422,#0a1828);
  border:1.5px solid var(--border);border-radius:22px;overflow:hidden;
}
.visual-header{
  padding:12px 16px;border-bottom:1px solid var(--border);
  display:flex;align-items:center;gap:8px;
}
.vdot{width:10px;height:10px;border-radius:50%;}
.visual-title-bar{
  flex:1;height:20px;background:rgba(255,255,255,0.05);border-radius:6px;margin-left:8px;
}
.visual-body{padding:24px;}

/* heatmap */
.heatmap-grid{display:grid;grid-template-columns:repeat(8,1fr);gap:4px;}
.hm-cell{
  aspect-ratio:1;border-radius:4px;
  transition:opacity .3s;
}
.hm-label-row{display:flex;justify-content:space-between;margin-top:10px;font-size:10px;color:var(--muted);font-family:var(--mono);}

/* route cards */
.route-list{display:grid;gap:10px;}
.route-card{
  display:flex;align-items:center;justify-content:space-between;
  background:rgba(255,255,255,0.04);border:1px solid var(--border);
  border-radius:12px;padding:14px 16px;transition:all .2s;cursor:pointer;
}
.route-card:hover{border-color:rgba(0,212,255,0.3);}
.route-card.best{border-color:var(--cyan);background:rgba(0,212,255,0.06);}
.route-tag{font-size:10px;font-weight:700;letter-spacing:0.1em;padding:2px 8px;border-radius:99px;}
.route-tag.ai{background:rgba(0,212,255,0.12);color:var(--cyan);border:1px solid rgba(0,212,255,0.3);}
.route-tag.fast{background:rgba(0,255,136,0.08);color:var(--green);border:1px solid rgba(0,255,136,0.2);}
.route-tag.eco{background:rgba(255,183,0,0.08);color:var(--amber);border:1px solid rgba(255,183,0,0.2);}
.route-meta{font-size:12px;color:var(--muted);font-family:var(--mono);}
.route-time{font-size:20px;font-weight:900;letter-spacing:-0.03em;}

/* fuel bars */
.fuel-bar-row{margin-bottom:14px;}
.fuel-bar-header{display:flex;justify-content:space-between;margin-bottom:6px;font-size:13px;}
.fuel-bar-track{height:8px;background:rgba(255,255,255,0.07);border-radius:99px;overflow:hidden;}
.fuel-bar-fill{height:100%;border-radius:99px;transition:width 1s ease;}

/* toll map */
.toll-map{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;}
.toll-node{
  background:rgba(255,255,255,0.04);border:1px solid var(--border);
  border-radius:12px;padding:12px;text-align:center;
}
.toll-node.avoided{border-color:rgba(0,255,136,0.3);background:rgba(0,255,136,0.04);}
.toll-node .amount{font-size:18px;font-weight:900;font-family:var(--mono);}
.toll-node .label{font-size:10px;color:var(--muted);letter-spacing:0.08em;margin-top:3px;}

/* incident feed */
.incident-feed{display:grid;gap:10px;}
.incident-item{
  display:flex;align-items:flex-start;gap:12px;
  background:rgba(255,255,255,0.03);border:1px solid var(--border);
  border-radius:12px;padding:14px;
}
.incident-icon{
  width:36px;height:36px;border-radius:9px;
  display:flex;align-items:center;justify-content:center;font-size:16px;
  flex-shrink:0;
}
.incident-title{font-size:14px;font-weight:700;margin-bottom:3px;}
.incident-sub{font-size:12px;color:var(--muted);}
.incident-time{font-size:11px;font-family:var(--mono);color:var(--muted);margin-left:auto;flex-shrink:0;}

/* transit steps */
.transit-steps{display:grid;gap:0;}
.transit-step{display:flex;align-items:flex-start;gap:14px;padding:12px 0;}
.transit-step:not(:last-child){border-bottom:1px solid var(--border);}
.t-icon{
  width:36px;height:36px;border-radius:9px;flex-shrink:0;
  display:flex;align-items:center;justify-content:center;font-size:18px;
}
.t-step-title{font-size:14px;font-weight:700;}
.t-step-meta{font-size:12px;color:var(--muted);margin-top:3px;}
.t-badge{
  margin-left:auto;font-size:11px;font-weight:700;letter-spacing:0.06em;
  padding:3px 10px;border-radius:99px;flex-shrink:0;
}

/* DEEP INFO */
.deep-info{display:grid;gap:20px;}
.deep-stat-row{display:flex;gap:16px;}
.deep-stat{
  flex:1;background:var(--surface);border:1px solid var(--border);
  border-radius:14px;padding:16px;text-align:center;
}
.deep-stat-num{font-size:28px;font-weight:900;letter-spacing:-0.03em;}
.deep-stat-label{font-size:11px;color:var(--muted);letter-spacing:0.08em;margin-top:3px;}
.deep-bullets{display:grid;gap:10px;}
.deep-bullet{
  display:flex;align-items:flex-start;gap:12px;
  padding:14px;background:var(--surface);border:1px solid var(--border);
  border-radius:12px;
}
.db-icon{
  width:32px;height:32px;border-radius:8px;flex-shrink:0;
  display:flex;align-items:center;justify-content:center;font-size:16px;
}
.db-title{font-size:14px;font-weight:700;margin-bottom:3px;}
.db-desc{font-size:13px;color:var(--muted);line-height:1.5;}

/* SPECS TABLE */
.specs-section{
  padding:80px 40px;
  background:rgba(0,212,255,0.02);border-top:1px solid var(--border);border-bottom:1px solid var(--border);
}
.specs-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-top:48px;}
@media(max-width:760px){.specs-grid{grid-template-columns:1fr;}}
.spec-card{
  background:var(--surface);border:1.5px solid var(--border);border-radius:18px;padding:24px;
}
.spec-card-header{
  display:flex;align-items:center;gap:12px;margin-bottom:18px;
  padding-bottom:16px;border-bottom:1px solid var(--border);
}
.spec-card-icon{font-size:24px;}
.spec-card-title{font-size:16px;font-weight:800;}
.spec-card-sub{font-size:12px;color:var(--muted);}
.spec-row{display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid rgba(255,255,255,0.04);}
.spec-row:last-child{border-bottom:none;}
.spec-key{font-size:13px;color:var(--muted);}
.spec-val{font-size:13px;font-weight:700;font-family:var(--mono);}
.spec-val.cyan{color:var(--cyan);}
.spec-val.green{color:var(--green);}
.spec-val.amber{color:var(--amber);}

/* COMPARE TABLE */
.compare-section{padding:80px 40px;}
.compare-table{
  width:100%;border-collapse:collapse;margin-top:48px;
  background:var(--surface);border:1.5px solid var(--border);border-radius:18px;overflow:hidden;
}
.compare-table th{
  padding:16px 20px;font-size:12px;font-weight:700;letter-spacing:0.12em;
  color:var(--muted);text-align:left;border-bottom:1px solid var(--border);
}
.compare-table th.highlight{background:rgba(0,212,255,0.06);color:var(--cyan);}
.compare-table td{
  padding:14px 20px;font-size:14px;border-bottom:1px solid rgba(255,255,255,0.04);
}
.compare-table td.highlight{background:rgba(0,212,255,0.04);}
.compare-table tr:last-child td{border-bottom:none;}
.check{color:var(--green);}
.cross{color:rgba(255,255,255,0.2);}
.partial{color:var(--amber);}
.compare-table tr:hover td{background:rgba(255,255,255,0.02);}
.compare-table tr:hover td.highlight{background:rgba(0,212,255,0.07);}

/* CTA */
.cta-section{padding:60px 40px 100px;}
.cta-box{
  background:linear-gradient(135deg,rgba(0,212,255,0.09),rgba(157,78,221,0.11));
  border:1.5px solid rgba(0,212,255,0.2);border-radius:28px;
  padding:64px 48px;text-align:center;position:relative;overflow:hidden;
  max-width:1100px;margin:0 auto;
}
.cta-orb{
  position:absolute;top:-60px;right:-60px;width:240px;height:240px;border-radius:50%;
  background:radial-gradient(circle,rgba(0,212,255,0.1),transparent 70%);pointer-events:none;
}
.btn-lg{
  background:linear-gradient(135deg,var(--cyan),var(--purple));
  border:none;border-radius:12px;color:#04080f;
  font-family:var(--font);font-size:15px;font-weight:800;
  letter-spacing:0.06em;padding:14px 32px;cursor:pointer;
  transition:all .25s;box-shadow:0 0 32px rgba(0,212,255,0.35);margin-top:24px;
}
.btn-lg:hover{transform:translateY(-2px);box-shadow:0 8px 40px rgba(0,212,255,0.55);}

/* ANIMATIONS */
@keyframes fadeDown{from{opacity:0;transform:translateY(-12px);}to{opacity:1;transform:translateY(0);}}
@keyframes slideUp{from{opacity:0;transform:translateY(24px);}to{opacity:1;transform:translateY(0);}}
`;

/* ─────────────────────────────────────────
   DATA
───────────────────────────────────────── */
const TABS = [
  { id: "routing", label: "AI Routing" },
  { id: "congestion", label: "Congestion Map" },
  { id: "fuel", label: "Fuel Calculator" },
  { id: "toll", label: "Toll Intelligence" },
  { id: "incident", label: "Incident Detection" },
  { id: "transit", label: "Multi-Modal" },
];

const HEATMAP_COLORS = [
  "#00ff8822", "#00ff8844", "#00ff8877", "#ffb70055",
  "#ffb700aa", "#ff4757aa", "#ff4757dd", "#ff4757ff",
];

function randomHeatRow() {
  return Array.from({ length: 8 }, () => Math.floor(Math.random() * 8));
}

const HEATMAP_DATA = Array.from({ length: 6 }, randomHeatRow);

const SPECS = [
  {
    icon: "🧠", title: "Neural Route Engine", sub: "Core AI System",
    rows: [
      { k: "Model", v: "TrafficBERT-v3", c: "cyan" },
      { k: "Training data", v: "50M+ journeys", c: "green" },
      { k: "Inference latency", v: "<180ms", c: "green" },
      { k: "Accuracy (ETA)", v: "94.3%", c: "cyan" },
      { k: "Re-route trigger", v: "8 seconds", c: "amber" },
      { k: "Horizon", v: "45 min ahead", c: "cyan" },
    ],
  },
  {
    icon: "🗺️", title: "Coverage & Data", sub: "Live Intelligence Layer",
    rows: [
      { k: "Cities covered", v: "200+", c: "cyan" },
      { k: "Sensors / IoT nodes", v: "1.8M+", c: "green" },
      { k: "Data refresh rate", v: "30 seconds", c: "amber" },
      { k: "Cameras integrated", v: "14,000+", c: "green" },
      { k: "FASTag lanes", v: "All NH + SH", c: "cyan" },
      { k: "GTFS transit feeds", v: "220 agencies", c: "cyan" },
    ],
  },
  {
    icon: "⚡", title: "Performance SLA", sub: "Reliability Metrics",
    rows: [
      { k: "Uptime (90-day)", v: "99.98%", c: "green" },
      { k: "Route gen (P95)", v: "1.8 sec", c: "cyan" },
      { k: "Push alert delay", v: "<4 seconds", c: "green" },
      { k: "SDK footprint", v: "2.4 MB", c: "amber" },
      { k: "Offline cache", v: "7 day history", c: "cyan" },
      { k: "API rate limit", v: "1000 req/min", c: "amber" },
    ],
  },
];

const COMPARE_ROWS = [
  { feature: "AI-powered route optimisation", ts: "✓", gm: "✓", waze: "✗", here: "partial" },
  { feature: "Real-time congestion heatmap", ts: "✓", gm: "partial", waze: "partial", here: "partial" },
  { feature: "Granular fuel cost calculator", ts: "✓", gm: "✗", waze: "✗", here: "✗" },
  { feature: "FASTag toll price intelligence", ts: "✓", gm: "partial", waze: "✗", here: "✗" },
  { feature: "Computer-vision incident detection", ts: "✓", gm: "✗", waze: "partial", here: "✗" },
  { feature: "Multi-modal door-to-door routing", ts: "✓", gm: "✓", waze: "✗", here: "✓" },
  { feature: "Predictive 45-min traffic forecast", ts: "✓", gm: "partial", waze: "✗", here: "partial" },
  { feature: "Fleet management dashboard", ts: "✓", gm: "✗", waze: "✗", here: "✓" },
  { feature: "Personalised learning model", ts: "✓", gm: "✗", waze: "✗", here: "✗" },
];

/* ─────────────────────────────────────────
   SUB-COMPONENTS
───────────────────────────────────────── */

function HeatmapVisual() {
  return (
    <div className="deep-visual">
      <div className="visual-header">
        <div className="vdot" style={{ background: "#ff5f57" }} />
        <div className="vdot" style={{ background: "#febc2e" }} />
        <div className="vdot" style={{ background: "#28c840" }} />
        <div className="visual-title-bar" />
        <span style={{ fontSize: 11, color: "var(--muted)", fontFamily: "var(--mono)", marginLeft: 8 }}>live_heatmap.feed</span>
      </div>
      <div className="visual-body">
        <div style={{ fontSize: 11, color: "var(--muted)", letterSpacing: "0.1em", marginBottom: 12 }}>BENGALURU — REAL-TIME CONGESTION</div>
        {HEATMAP_DATA.map((row, ri) => (
          <div key={ri} className="heatmap-grid" style={{ marginBottom: 4 }}>
            {row.map((val, ci) => (
              <div key={ci} className="hm-cell" style={{ background: HEATMAP_COLORS[val] }} />
            ))}
          </div>
        ))}
        <div className="hm-label-row">
          <span>06:00</span><span>09:00</span><span>12:00</span><span>15:00</span>
          <span>18:00</span><span>21:00</span><span>23:00</span><span>NOW</span>
        </div>
        <div style={{ display: "flex", gap: 8, marginTop: 16, alignItems: "center" }}>
          {[["#00ff8844", "Light"], ["#ffb70055", "Moderate"], ["#ff475799", "Heavy"]].map(([c, l]) => (
            <div key={l} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, color: "var(--muted)" }}>
              <div style={{ width: 14, height: 14, borderRadius: 3, background: c }} />
              {l}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function RouteVisual() {
  return (
    <div className="deep-visual">
      <div className="visual-header">
        <div className="vdot" style={{ background: "#ff5f57" }} />
        <div className="vdot" style={{ background: "#febc2e" }} />
        <div className="vdot" style={{ background: "#28c840" }} />
        <div className="visual-title-bar" />
        <span style={{ fontSize: 11, color: "var(--muted)", fontFamily: "var(--mono)", marginLeft: 8 }}>route_optimizer.ai</span>
      </div>
      <div className="visual-body">
        <div style={{ marginBottom: 16 }}>
          <div style={{ fontSize: 11, color: "var(--muted)", letterSpacing: "0.1em", marginBottom: 8 }}>KORAMANGALA → WHITEFIELD</div>
          <div style={{ display: "flex", gap: 8 }}>
            <div style={{ flex: 1, background: "rgba(0,212,255,0.06)", border: "1px solid rgba(0,212,255,0.2)", borderRadius: 10, padding: "8px 12px", fontSize: 12 }}>
              <div style={{ color: "var(--muted)", fontSize: 10, marginBottom: 4 }}>FROM</div>
              <div style={{ fontWeight: 700 }}>📍 Koramangala</div>
            </div>
            <div style={{ display: "flex", alignItems: "center", color: "var(--muted)", fontSize: 18 }}>→</div>
            <div style={{ flex: 1, background: "rgba(157,78,221,0.06)", border: "1px solid rgba(157,78,221,0.2)", borderRadius: 10, padding: "8px 12px", fontSize: 12 }}>
              <div style={{ color: "var(--muted)", fontSize: 10, marginBottom: 4 }}>TO</div>
              <div style={{ fontWeight: 700 }}>🏁 Whitefield</div>
            </div>
          </div>
        </div>
        <div className="route-list">
          {[
            { tag: "ai", label: "AI OPTIMAL", name: "Via Outer Ring Road", time: "47", mins: "min", fuel: "₹68", best: true },
            { tag: "fast", label: "FASTEST", name: "Via NICE Road", time: "52", mins: "min", fuel: "₹74", best: false },
            { tag: "eco", label: "ECO ROUTE", name: "Via Old Airport Rd", time: "61", mins: "min", fuel: "₹51", best: false },
          ].map((r) => (
            <div key={r.label} className={`route-card${r.best ? " best" : ""}`}>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                  <span className={`route-tag ${r.tag}`}>{r.label}</span>
                  {r.best && <span style={{ fontSize: 10, color: "var(--cyan)" }}>● AI pick</span>}
                </div>
                <div style={{ fontSize: 13, color: "var(--muted)" }}>{r.name}</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div className="route-time" style={{ color: r.best ? "var(--cyan)" : "var(--text)" }}>{r.time}<span style={{ fontSize: 13, fontWeight: 400 }}> {r.mins}</span></div>
                <div className="route-meta">{r.fuel} fuel</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function FuelVisual() {
  return (
    <div className="deep-visual">
      <div className="visual-header">
        <div className="vdot" style={{ background: "#ff5f57" }} />
        <div className="vdot" style={{ background: "#febc2e" }} />
        <div className="vdot" style={{ background: "#28c840" }} />
        <div className="visual-title-bar" />
        <span style={{ fontSize: 11, color: "var(--muted)", fontFamily: "var(--mono)", marginLeft: 8 }}>fuel_model.calc</span>
      </div>
      <div className="visual-body">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 20 }}>
          {[
            { label: "VEHICLE", value: "Maruti Swift", icon: "🚗" },
            { label: "FUEL TYPE", value: "Petrol", icon: "⛽" },
            { label: "DISTANCE", value: "28.4 km", icon: "📏" },
            { label: "PETROL RATE", value: "₹103.44/L", icon: "💰" },
          ].map((item) => (
            <div key={item.label} style={{ background: "rgba(255,255,255,0.04)", border: "1px solid var(--border)", borderRadius: 10, padding: "12px" }}>
              <div style={{ fontSize: 10, color: "var(--muted)", letterSpacing: "0.1em", marginBottom: 4 }}>{item.icon} {item.label}</div>
              <div style={{ fontSize: 14, fontWeight: 700 }}>{item.value}</div>
            </div>
          ))}
        </div>
        <div style={{ fontSize: 11, color: "var(--muted)", letterSpacing: "0.1em", marginBottom: 12 }}>COST BREAKDOWN BY ROUTE</div>
        {[
          { label: "AI Optimal (ORR)", cost: 68, max: 120, color: "var(--cyan)" },
          { label: "Fastest (NICE Rd)", cost: 74, max: 120, color: "var(--green)" },
          { label: "Eco Route (Old Airport)", cost: 51, max: 120, color: "var(--amber)" },
        ].map((bar) => (
          <div key={bar.label} className="fuel-bar-row">
            <div className="fuel-bar-header">
              <span style={{ color: "var(--text)", fontSize: 13 }}>{bar.label}</span>
              <span style={{ fontFamily: "var(--mono)", fontWeight: 700, color: bar.color }}>₹{bar.cost}</span>
            </div>
            <div className="fuel-bar-track">
              <div className="fuel-bar-fill" style={{ width: `${(bar.cost / bar.max) * 100}%`, background: bar.color }} />
            </div>
          </div>
        ))}
        <div style={{ marginTop: 16, padding: "12px 14px", background: "rgba(0,255,136,0.06)", border: "1px solid rgba(0,255,136,0.2)", borderRadius: 10 }}>
          <div style={{ fontSize: 11, color: "var(--green)", letterSpacing: "0.1em", marginBottom: 4 }}>ESTIMATED MONTHLY SAVINGS</div>
          <div style={{ fontSize: 24, fontWeight: 900, color: "var(--green)" }}>₹820 <span style={{ fontSize: 13, fontWeight: 400, color: "var(--muted)" }}>vs unoptimised route</span></div>
        </div>
      </div>
    </div>
  );
}

function TollVisual() {
  return (
    <div className="deep-visual">
      <div className="visual-header">
        <div className="vdot" style={{ background: "#ff5f57" }} />
        <div className="vdot" style={{ background: "#febc2e" }} />
        <div className="vdot" style={{ background: "#28c840" }} />
        <div className="visual-title-bar" />
        <span style={{ fontSize: 11, color: "var(--muted)", fontFamily: "var(--mono)", marginLeft: 8 }}>fastag_intelligence.db</span>
      </div>
      <div className="visual-body">
        <div style={{ fontSize: 11, color: "var(--muted)", letterSpacing: "0.1em", marginBottom: 14 }}>TOLL PLAZAS — KORAMANGALA → WHITEFIELD</div>
        <div className="toll-map">
          {[
            { name: "Bommasandra", amount: "₹75", status: "active", avoided: false },
            { name: "Silk Board", amount: "₹0", status: "avoided", avoided: true },
            { name: "Kadugodi", amount: "₹35", status: "active", avoided: false },
            { name: "NICE Rd Gate", amount: "₹0", status: "avoided", avoided: true },
            { name: "KR Puram", amount: "₹45", status: "active", avoided: false },
            { name: "ITPL Gate", amount: "₹0", status: "free", avoided: true },
          ].map((t) => (
            <div key={t.name} className={`toll-node${t.avoided ? " avoided" : ""}`}>
              <div className="amount" style={{ color: t.avoided ? "var(--green)" : "var(--amber)" }}>{t.amount}</div>
              <div className="label">{t.name}</div>
              <div style={{ fontSize: 9, marginTop: 4, color: t.avoided ? "var(--green)" : "var(--muted)", letterSpacing: "0.06em" }}>
                {t.avoided ? "✓ BYPASSED" : "FASTAG"}
              </div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 16, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          <div style={{ background: "rgba(255,183,0,0.06)", border: "1px solid rgba(255,183,0,0.2)", borderRadius: 10, padding: "10px 14px", textAlign: "center" }}>
            <div style={{ fontSize: 10, color: "var(--muted)", letterSpacing: "0.08em" }}>TOLLS ON ROUTE</div>
            <div style={{ fontSize: 22, fontWeight: 900, color: "var(--amber)", fontFamily: "var(--mono)" }}>₹155</div>
          </div>
          <div style={{ background: "rgba(0,255,136,0.06)", border: "1px solid rgba(0,255,136,0.2)", borderRadius: 10, padding: "10px 14px", textAlign: "center" }}>
            <div style={{ fontSize: 10, color: "var(--muted)", letterSpacing: "0.08em" }}>SAVED BY AI</div>
            <div style={{ fontSize: 22, fontWeight: 900, color: "var(--green)", fontFamily: "var(--mono)" }}>₹75</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function IncidentVisual() {
  return (
    <div className="deep-visual">
      <div className="visual-header">
        <div className="vdot" style={{ background: "#ff5f57" }} />
        <div className="vdot" style={{ background: "#febc2e" }} />
        <div className="vdot" style={{ background: "#28c840" }} />
        <div className="visual-title-bar" />
        <span style={{ fontSize: 11, color: "var(--muted)", fontFamily: "var(--mono)", marginLeft: 8 }}>incident_stream.live</span>
      </div>
      <div className="visual-body">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
          <div style={{ fontSize: 11, color: "var(--muted)", letterSpacing: "0.1em" }}>ACTIVE INCIDENTS — BLR</div>
          <div style={{ fontSize: 11, color: "var(--red)", display: "flex", alignItems: "center", gap: 6 }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--red)", animation: "blink 1.5s infinite" }} />
            LIVE
          </div>
        </div>
        <div className="incident-feed">
          {[
            { icon: "🚨", bg: "rgba(255,71,87,0.1)", title: "Accident on ORR near Marathahalli", sub: "Lane 2 blocked · 3.2km backup · Police notified", time: "2 min ago", color: "var(--red)" },
            { icon: "🏗️", bg: "rgba(255,183,0,0.1)", title: "Road works — NH-48 Hosur", sub: "Single lane · Expected until 18:00 · Detour active", time: "12 min ago", color: "var(--amber)" },
            { icon: "🌧️", bg: "rgba(0,212,255,0.1)", title: "Heavy rain — Electronic City Flyover", sub: "Reduced visibility · Speed advisory: 40 km/h", time: "18 min ago", color: "var(--cyan)" },
            { icon: "✅", bg: "rgba(0,255,136,0.1)", title: "Cleared — Hebbal flyover accident", sub: "All lanes open · Traffic normalising", time: "31 min ago", color: "var(--green)" },
          ].map((inc) => (
            <div key={inc.title} className="incident-item">
              <div className="incident-icon" style={{ background: inc.bg }}>{inc.icon}</div>
              <div style={{ flex: 1 }}>
                <div className="incident-title" style={{ color: inc.color }}>{inc.title}</div>
                <div className="incident-sub">{inc.sub}</div>
              </div>
              <div className="incident-time">{inc.time}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function TransitVisual() {
  return (
    <div className="deep-visual">
      <div className="visual-header">
        <div className="vdot" style={{ background: "#ff5f57" }} />
        <div className="vdot" style={{ background: "#febc2e" }} />
        <div className="vdot" style={{ background: "#28c840" }} />
        <div className="visual-title-bar" />
        <span style={{ fontSize: 11, color: "var(--muted)", fontFamily: "var(--mono)", marginLeft: 8 }}>multimodal_journey.plan</span>
      </div>
      <div className="visual-body">
        <div style={{ fontSize: 11, color: "var(--muted)", letterSpacing: "0.1em", marginBottom: 4 }}>KORAMANGALA → WHITEFIELD</div>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
          <div style={{ fontSize: 22, fontWeight: 900, color: "var(--cyan)" }}>52 min</div>
          <div style={{ fontSize: 13, color: "var(--muted)" }}>· ₹42 total · 3 legs</div>
          <div style={{ marginLeft: "auto", fontSize: 11, padding: "3px 10px", background: "rgba(0,212,255,0.1)", color: "var(--cyan)", borderRadius: 99, border: "1px solid rgba(0,212,255,0.25)" }}>AI BLEND</div>
        </div>
        <div className="transit-steps">
          {[
            { icon: "🚶", bg: "rgba(255,255,255,0.06)", title: "Walk to bus stop", meta: "BTM Layout — 4 min, 280m", badge: "4 min", bc: "rgba(255,255,255,0.06)", btc: "var(--muted)" },
            { icon: "🚌", bg: "rgba(0,212,255,0.08)", title: "BMTC 500C — Namma Metro Feeder", meta: "Koramangala → Mahadevapura · 8 stops", badge: "22 min", bc: "rgba(0,212,255,0.1)", btc: "var(--cyan)" },
            { icon: "🚇", bg: "rgba(157,78,221,0.08)", title: "Namma Metro — Purple Line", meta: "Mahadevapura → Whitefield · 2 stops", badge: "18 min", bc: "rgba(157,78,221,0.12)", btc: "var(--purple)" },
            { icon: "🛺", bg: "rgba(255,183,0,0.08)", title: "Auto-rickshaw", meta: "Whitefield Metro → Destination", badge: "8 min", bc: "rgba(255,183,0,0.1)", btc: "var(--amber)" },
          ].map((step) => (
            <div key={step.title} className="transit-step">
              <div className="t-icon" style={{ background: step.bg }}>{step.icon}</div>
              <div style={{ flex: 1 }}>
                <div className="t-step-title">{step.title}</div>
                <div className="t-step-meta">{step.meta}</div>
              </div>
              <div className="t-badge" style={{ background: step.bc, color: step.btc, border: `1px solid ${step.btc}44` }}>{step.badge}</div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 12, padding: "10px 14px", background: "rgba(0,255,136,0.05)", border: "1px solid rgba(0,255,136,0.15)", borderRadius: 10, fontSize: 12, color: "var(--green)" }}>
          🌿 Saves 2.4 kg CO₂ vs driving alone
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   FEATURE SECTION DATA
───────────────────────────────────────── */
const FEATURE_SECTIONS = {
  congestion: {
    label: "REAL-TIME INTELLIGENCE",
    title: <>Live Congestion Map<br /><span style={{ color: "var(--cyan)" }}>That Never Sleeps</span></>,
    sub: "Satellite imagery, IoT sensors and camera feeds fused every 30 seconds to give you the truest picture of traffic on any road.",
    stats: [{ num: "1.8M+", label: "SENSOR NODES", c: "cyan" }, { num: "30s", label: "REFRESH RATE", c: "green" }],
    bullets: [
      { icon: "🛰️", bg: "rgba(0,212,255,0.1)", title: "Satellite + Sensor Fusion", desc: "Combines ISRO satellite passes, 14,000+ CCTV cameras, and IoT road sensors for city-wide awareness." },
      { icon: "🌡️", bg: "rgba(255,71,87,0.1)", title: "Colour-coded Heatmaps", desc: "From free-flow green to standstill red — zone-level granularity down to 200m road segments." },
      { icon: "📊", bg: "rgba(255,183,0,0.1)", title: "Historical Pattern Overlay", desc: "Toggle 30-day averages to spot structurally bad junctions vs one-off incidents." },
    ],
    visual: <HeatmapVisual />,
    flip: false,
  },
  routing: {
    label: "AI CORE",
    title: <>Neural Route Engine<br /><span style={{ color: "var(--green)" }}>Smarter Than GPS</span></>,
    sub: "TrafficBERT-v3 analyses 140+ live data streams to surface not just the fastest route, but the smartest one for your vehicle, schedule, and wallet.",
    stats: [{ num: "94%", label: "ETA ACCURACY", c: "green" }, { num: "<2s", label: "ROUTE GEN", c: "cyan" }],
    bullets: [
      { icon: "🧠", bg: "rgba(0,212,255,0.1)", title: "Three Routes, One AI Pick", desc: "Fastest, cheapest, and our AI-optimal blend route — scored on time, cost, and congestion simultaneously." },
      { icon: "🔄", bg: "rgba(0,255,136,0.1)", title: "Mid-Trip Re-Routing", desc: "Detects new incidents and silently recalculates within 8 seconds, nudging you before you hit the jam." },
      { icon: "🎯", bg: "rgba(157,78,221,0.1)", title: "Learns Your Preferences", desc: "Over 10 journeys the model calibrates to your vehicle, tolling preferences, and time-vs-cost priorities." },
    ],
    visual: <RouteVisual />,
    flip: true,
  },
  fuel: {
    label: "SMART CALCULATOR",
    title: <>Fuel Cost Predictor<br /><span style={{ color: "var(--amber)" }}>Down to the Rupee</span></>,
    sub: "Vehicle-specific consumption models factor road gradient, speed profile, AC usage, and live petrol prices to calculate exactly what each route will cost you.",
    stats: [{ num: "₹820", label: "AVG MONTHLY SAVED", c: "amber" }, { num: "98%", label: "COST ACCURACY", c: "green" }],
    bullets: [
      { icon: "⛽", bg: "rgba(255,183,0,0.1)", title: "Vehicle-Specific Models", desc: "Database of 800+ Indian car/bike models with real-world mileage data from 2M+ verified trips." },
      { icon: "📈", bg: "rgba(0,212,255,0.1)", title: "Live Petrol & Diesel Prices", desc: "City-specific fuel rates updated daily from OMC data. CNG and EV charging cost support included." },
      { icon: "🌄", bg: "rgba(0,255,136,0.1)", title: "Gradient & Speed Modelling", desc: "Accounts for flyovers, hills, and stop-start traffic — because flat-road estimates are always wrong." },
    ],
    visual: <FuelVisual />,
    flip: false,
  },
  toll: {
    label: "SAVINGS ENGINE",
    title: <>Toll Intelligence<br /><span style={{ color: "var(--purple)" }}>FASTag-Smart</span></>,
    sub: "Real-time FASTag pricing, toll-free alternatives, and dynamic pricing alerts so you're never surprised at a plaza.",
    stats: [{ num: "₹75", label: "AVG TOLL SAVED/TRIP", c: "purple" }, { num: "100%", label: "NH + SH COVERAGE", c: "cyan" }],
    bullets: [
      { icon: "🪙", bg: "rgba(157,78,221,0.1)", title: "FASTag-Linked Database", desc: "Live toll rates for every National and State Highway toll plaza, refreshed with NHAI price changes." },
      { icon: "🗺️", bg: "rgba(0,212,255,0.1)", title: "Toll-Free Route Alternatives", desc: "When time allows, the AI surfaces viable toll-free paths with accurate time-cost trade-off analysis." },
      { icon: "🔔", bg: "rgba(255,183,0,0.1)", title: "Dynamic Pricing Alerts", desc: "Notifies you before entering a peak-rate window or when a plaza switches to cashless-only mode." },
    ],
    visual: <TollVisual />,
    flip: true,
  },
  incident: {
    label: "SAFETY LAYER",
    title: <>Incident Detection<br /><span style={{ color: "var(--red)" }}>Before You Hit It</span></>,
    sub: "Computer vision on traffic cameras auto-classifies accidents, roadworks, waterlogging, and signal faults — alerting you minutes before mainstream apps.",
    stats: [{ num: "8 min", label: "AHEAD OF WAZE AVG", c: "red" }, { num: "14K+", label: "CAMERAS MONITORED", c: "amber" }],
    bullets: [
      { icon: "📡", bg: "rgba(255,71,87,0.1)", title: "Camera-Based CV Detection", desc: "ResNet vision models classify incident types from 14,000+ city cameras with <4 second alert latency." },
      { icon: "🚦", bg: "rgba(255,183,0,0.1)", title: "Signal Fault Monitoring", desc: "Detects black-out or stuck signals before police arrive — re-routes you before the cascade builds." },
      { icon: "🌊", bg: "rgba(0,212,255,0.1)", title: "Waterlogging & Weather Alerts", desc: "Rain sensors and historical flood data combine to warn you about submerged underpasses in real time." },
    ],
    visual: <IncidentVisual />,
    flip: false,
  },
  transit: {
    label: "MULTI-MODAL",
    title: <>Smart Transit Blending<br /><span style={{ color: "var(--cyan)" }}>Metro + Bus + Auto</span></>,
    sub: "Stop optimising car routes only. TrafficSmart calculates optimal door-to-door journeys blending Namma Metro, BMTC, auto, and walking — live.",
    stats: [{ num: "220", label: "TRANSIT AGENCIES", c: "cyan" }, { num: "2.4kg", label: "CO₂ SAVED/TRIP AVG", c: "green" }],
    bullets: [
      { icon: "🚇", bg: "rgba(0,212,255,0.1)", title: "Live GTFS Transit Feeds", desc: "220 city agencies feed real-time departure data so your bus leg shows actual ETAs, not scheduled." },
      { icon: "🛺", bg: "rgba(255,183,0,0.1)", title: "Last-Mile Auto & Cab Booking", desc: "One tap to book Namma Yatri or OLA for last-mile, pre-calculated into the total journey cost and time." },
      { icon: "🌿", bg: "rgba(0,255,136,0.1)", title: "Carbon Footprint Tracking", desc: "Each multi-modal trip shows CO₂ savings vs single-occupancy driving — gamified over your commute history." },
    ],
    visual: <TransitVisual />,
    flip: true,
  },
};

/* ─────────────────────────────────────────
   MAIN COMPONENT
───────────────────────────────────────── */
export default function TrafficSmartFeatures() {
  const [activeTab, setActiveTab] = useState("routing");
  const revealRefs = useRef([]);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.1 }
    );
    revealRefs.current.forEach(r => r && obs.observe(r));
    return () => obs.disconnect();
  }, []);

  const addReveal = (el) => { if (el && !revealRefs.current.includes(el)) revealRefs.current.push(el); };

  const scrollToSection = (id) => {
    setActiveTab(id);
    document.getElementById(`feat-${id}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const sect = FEATURE_SECTIONS;
  const renderCheckmark = (val) => {
    if (val === "✓") return <span className="check">✓</span>;
    if (val === "✗") return <span className="cross">✗</span>;
    return <span className="partial">◑</span>;
  };

  return (
    <>
      <style>{CSS}</style>
      <div className="root">

        {/* NAV */}
        <nav className="nav">
          <a className="nav-logo" href="#">
            <div className="nav-logo-icon">🛣️</div>
            <span className="nav-logo-text">Traffic<span>Smart</span></span>
          </a>
          <div className="nav-links">
            {["Features", "How It Works", "Pricing", "About"].map(l => (
              <a key={l} className={`nav-link${l === "Features" ? " active" : ""}`} href="#">{l}</a>
            ))}
          </div>
          <button className="btn-primary">Get Started Free →</button>
        </nav>

        {/* PAGE HERO */}
        <section className="page-hero">
          <div className="page-hero-grid" />
          <div className="page-hero-orb" />
          <div style={{ position: "relative", zIndex: 1 }}>
            <div className="badge"><div className="badge-dot" /> FEATURE DEEP DIVE</div>
            <h1 className="page-hero h1">
              Everything Under<br />
              <span className="grad">The Hood</span>
            </h1>
            <p className="page-hero p">
              Six AI-powered systems working in concert. Here's exactly how each one makes your commute smarter, cheaper, and safer.
            </p>
          </div>
        </section>

        {/* STICKY TABS */}
        <div className="tabs-bar">
          {TABS.map(t => (
            <button
              key={t.id}
              className={`tab-btn${activeTab === t.id ? " active" : ""}`}
              onClick={() => scrollToSection(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* FEATURE DEEP DIVES */}
        {Object.entries(sect).map(([id, s]) => (
          <section
            key={id}
            id={`feat-${id}`}
            className="section"
            style={id === "congestion" || id === "toll" || id === "transit"
              ? { background: "rgba(0,212,255,0.015)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }
              : {}}
          >
            <div className="max-w">
              <div className={`deep-grid${s.flip ? " flip" : ""}`}>
                {/* INFO SIDE */}
                <div ref={addReveal} className="reveal deep-info">
                  <div>
                    <span className="section-label">{s.label}</span>
                    <h2 className="section-title" style={{ marginBottom: 10 }}>{s.title}</h2>
                    <p className="section-sub">{s.sub}</p>
                  </div>
                  <div className="deep-stat-row">
                    {s.stats.map(st => (
                      <div key={st.label} className="deep-stat">
                        <div className={`deep-stat-num`} style={{ color: `var(--${st.c})` }}>{st.num}</div>
                        <div className="deep-stat-label">{st.label}</div>
                      </div>
                    ))}
                  </div>
                  <div className="deep-bullets">
                    {s.bullets.map(b => (
                      <div key={b.title} className="deep-bullet">
                        <div className="db-icon" style={{ background: b.bg }}>{b.icon}</div>
                        <div>
                          <div className="db-title">{b.title}</div>
                          <div className="db-desc">{b.desc}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                {/* VISUAL SIDE */}
                <div ref={addReveal} className="reveal" style={{ transitionDelay: "0.12s" }}>
                  {s.visual}
                </div>
              </div>
            </div>
          </section>
        ))}

        {/* TECH SPECS */}
        <section className="specs-section">
          <div className="max-w">
            <div ref={addReveal} className="reveal" style={{ textAlign: "center" }}>
              <span className="section-label">TECHNICAL SPECIFICATIONS</span>
              <h2 className="section-title">Built for Engineers<br />as Much as Commuters</h2>
              <p className="section-sub" style={{ margin: "10px auto 0" }}>Transparent performance numbers, no marketing fluff.</p>
            </div>
            <div className="specs-grid">
              {SPECS.map((spec, i) => (
                <div key={spec.title} ref={addReveal} className="reveal spec-card" style={{ transitionDelay: `${i * 0.09}s` }}>
                  <div className="spec-card-header">
                    <div className="spec-card-icon">{spec.icon}</div>
                    <div>
                      <div className="spec-card-title">{spec.title}</div>
                      <div className="spec-card-sub">{spec.sub}</div>
                    </div>
                  </div>
                  {spec.rows.map(row => (
                    <div key={row.k} className="spec-row">
                      <span className="spec-key">{row.k}</span>
                      <span className={`spec-val ${row.c}`}>{row.v}</span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* COMPARISON TABLE */}
        <section className="compare-section">
          <div className="max-w">
            <div ref={addReveal} className="reveal" style={{ textAlign: "center" }}>
              <span className="section-label">COMPETITIVE COMPARISON</span>
              <h2 className="section-title">TrafficSmart vs the Rest</h2>
              <p className="section-sub" style={{ margin: "10px auto 0" }}>Feature-by-feature, for Indian roads specifically.</p>
            </div>
            <div style={{ overflowX: "auto", marginTop: 0 }}>
              <table className="compare-table">
                <thead>
                  <tr>
                    <th style={{ width: "38%" }}>Feature</th>
                    <th className="highlight" style={{ textAlign: "center" }}>TrafficSmart</th>
                    <th style={{ textAlign: "center" }}>Google Maps</th>
                    <th style={{ textAlign: "center" }}>Waze</th>
                    <th style={{ textAlign: "center" }}>HERE Maps</th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARE_ROWS.map(row => (
                    <tr key={row.feature}>
                      <td style={{ color: "var(--muted)", fontSize: 14 }}>{row.feature}</td>
                      <td className="highlight" style={{ textAlign: "center", fontSize: 16 }}>{renderCheckmark(row.ts)}</td>
                      <td style={{ textAlign: "center", fontSize: 16 }}>{renderCheckmark(row.gm)}</td>
                      <td style={{ textAlign: "center", fontSize: 16 }}>{renderCheckmark(row.waze)}</td>
                      <td style={{ textAlign: "center", fontSize: 16 }}>{renderCheckmark(row.here)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div style={{ textAlign: "center", marginTop: 14, fontSize: 12, color: "var(--muted)" }}>
              ◑ = partial / limited support · based on publicly documented features, Jan 2026
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="cta-section">
          <div ref={addReveal} className="reveal cta-box">
            <div className="cta-orb" />
            <span className="section-label">START FOR FREE</span>
            <h2 style={{ fontSize: "clamp(24px,4vw,40px)", fontWeight: 900, letterSpacing: "-0.03em", marginTop: 8, marginBottom: 14 }}>
              Six AI Systems.<br />One Smarter Commute.
            </h2>
            <p style={{ color: "var(--muted)", fontSize: 16 }}>Join 2.4 million commuters. No credit card required.</p>
            <button className="btn-lg">Create Free Account →</button>
          </div>
        </section>

        {/* MINIMAL FOOTER */}
        <footer style={{ borderTop: "1px solid var(--border)", padding: "24px 40px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <div className="nav-logo" style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div className="nav-logo-icon">🛣️</div>
            <span className="nav-logo-text">Traffic<span>Smart</span></span>
          </div>
          <span style={{ color: "var(--muted)", fontSize: 13 }}>© 2026 TrafficSmart AI. All rights reserved.</span>
          <div style={{ display: "flex", gap: 20 }}>
            {["Privacy", "Terms", "API Docs", "Careers"].map(l => (
              <a key={l} href="#" style={{ color: "var(--muted)", fontSize: 13, textDecoration: "none", transition: "color .2s" }}
                onMouseOver={e => e.target.style.color = "var(--cyan)"}
                onMouseOut={e => e.target.style.color = "var(--muted)"}
              >{l}</a>
            ))}
          </div>
        </footer>

      </div>
    </>
  );
}
