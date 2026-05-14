import { useState, useEffect, useRef } from "react";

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
.pricing-section{
  min-height:100vh;
  background:var(--bg);
  font-family:var(--font);
  color:var(--text);
  display:flex;align-items:center;justify-content:center;
  padding:96px 40px;
  position:relative;overflow:hidden;
}
.pricing-section::before{
  content:'';position:absolute;inset:0;
  background-image:
    linear-gradient(rgba(0,212,255,0.025) 1px,transparent 1px),
    linear-gradient(90deg,rgba(0,212,255,0.025) 1px,transparent 1px);
  background-size:60px 60px;
  mask-image:radial-gradient(ellipse 90% 90% at 50% 50%,black 20%,transparent 100%);
  pointer-events:none;
}
.orb{position:absolute;border-radius:50%;pointer-events:none;}
.orb-tl{width:560px;height:560px;top:-200px;left:-180px;
  background:radial-gradient(circle,rgba(0,212,255,0.07) 0%,transparent 70%);}
.orb-br{width:460px;height:460px;bottom:-160px;right:-140px;
  background:radial-gradient(circle,rgba(157,78,221,0.09) 0%,transparent 70%);}
.orb-mid{width:300px;height:300px;top:40%;left:50%;transform:translate(-50%,-50%);
  background:radial-gradient(circle,rgba(157,78,221,0.05) 0%,transparent 70%);}

.pricing-inner{position:relative;z-index:1;max-width:1100px;width:100%;}

/* ── HEADER ── */
.pricing-header{text-align:center;margin-bottom:20px;}
.section-label{
  display:inline-flex;align-items:center;gap:8px;
  font-size:11px;font-weight:700;letter-spacing:.2em;color:var(--cyan);
  margin-bottom:14px;
}
.label-line{width:28px;height:1.5px;background:var(--cyan);opacity:.5;}
.section-title{
  font-size:clamp(28px,4.5vw,48px);font-weight:900;
  letter-spacing:-.035em;line-height:1.08;margin-bottom:14px;
}
.section-title .accent{
  background:linear-gradient(90deg,var(--cyan),var(--purple));
  -webkit-background-clip:text;-webkit-text-fill-color:transparent;
}
.section-sub{color:var(--muted);font-size:16px;line-height:1.65;max-width:500px;margin:0 auto;}

/* ── BILLING TOGGLE ── */
.toggle-wrap{
  display:inline-flex;align-items:center;gap:14px;
  margin:32px auto 52px;
  background:rgba(255,255,255,0.04);
  border:1.5px solid var(--border);
  border-radius:99px;padding:6px 20px;
}
.toggle-label{font-size:13px;font-weight:700;color:var(--muted);transition:color .2s;cursor:pointer;}
.toggle-label.active{color:var(--text);}
.toggle-track{
  width:48px;height:26px;border-radius:99px;
  background:linear-gradient(135deg,var(--cyan),var(--purple));
  position:relative;cursor:pointer;
  box-shadow:0 0 14px rgba(0,212,255,0.3);
  transition:background .3s;
  flex-shrink:0;
}
.toggle-thumb{
  position:absolute;top:3px;left:3px;
  width:20px;height:20px;border-radius:50%;
  background:#04080f;
  transition:transform .3s cubic-bezier(.4,0,.2,1);
}
.toggle-track.yearly .toggle-thumb{transform:translateX(22px);}
.save-badge{
  font-size:10px;font-weight:800;letter-spacing:.1em;
  padding:3px 10px;border-radius:99px;
  background:rgba(0,255,136,0.1);color:var(--green);
  border:1px solid rgba(0,255,136,0.25);
}

/* ── PLANS GRID ── */
.plans-grid{
  display:grid;
  grid-template-columns:repeat(3,1fr);
  gap:22px;
  align-items:start;
}
@media(max-width:900px){
  .plans-grid{grid-template-columns:1fr;max-width:420px;margin:0 auto;}
}

/* ── PLAN CARD ── */
.plan-card{
  background:var(--surface);
  border:1.5px solid var(--border);
  border-radius:24px;
  padding:34px 28px 28px;
  position:relative;
  transition:transform .3s,box-shadow .3s,border-color .3s;
  overflow:hidden;
}
.plan-card::before{
  content:'';position:absolute;top:0;left:0;right:0;height:3px;
  background:var(--plan-color,transparent);
  opacity:0;transition:opacity .3s;
}
.plan-card:hover{transform:translateY(-6px);}
.plan-card:hover::before{opacity:1;}
.plan-card.featured{
  border-color:var(--cyan);
  background:linear-gradient(160deg,rgba(0,212,255,0.07),rgba(157,78,221,0.06));
  box-shadow:0 0 60px rgba(0,212,255,0.12),0 20px 60px rgba(0,0,0,.5);
  transform:scale(1.03);
}
.plan-card.featured:hover{transform:scale(1.03) translateY(-6px);}
.plan-card.featured::before{opacity:1;background:linear-gradient(90deg,var(--cyan),var(--purple));}

/* popular badge */
.plan-popular{
  position:absolute;top:-1px;left:50%;transform:translateX(-50%);
  background:linear-gradient(90deg,var(--cyan),var(--purple));
  color:#04080f;font-size:10px;font-weight:800;letter-spacing:.15em;
  padding:5px 20px;border-radius:0 0 12px 12px;
  white-space:nowrap;
}

/* plan header */
.plan-icon{font-size:28px;margin-bottom:12px;}
.plan-name{font-size:12px;font-weight:800;letter-spacing:.18em;color:var(--muted);margin-bottom:6px;}
.plan-tagline{font-size:13px;color:var(--muted);line-height:1.5;margin-bottom:20px;min-height:40px;}

/* price */
.plan-price-wrap{
  display:flex;align-items:flex-end;gap:4px;
  margin-bottom:6px;
}
.plan-currency{font-size:22px;font-weight:700;color:var(--muted);margin-bottom:6px;}
.plan-amount{font-size:52px;font-weight:900;letter-spacing:-.04em;line-height:1;}
.plan-period{font-size:13px;color:var(--muted);margin-bottom:6px;}
.plan-orig{
  font-size:13px;color:var(--muted);margin-bottom:22px;min-height:20px;
  text-decoration:line-through;
}

/* divider */
.plan-divider{
  height:1px;background:var(--border);
  margin:0 0 22px;border-radius:1px;
}

/* features */
.plan-features{display:flex;flex-direction:column;gap:11px;margin-bottom:28px;}
.plan-feat{
  display:flex;align-items:flex-start;gap:10px;
  font-size:13.5px;
}
.feat-check{
  width:20px;height:20px;border-radius:50%;flex-shrink:0;
  display:flex;align-items:center;justify-content:center;
  font-size:11px;margin-top:1px;
}
.feat-check.yes{background:rgba(0,255,136,0.1);color:var(--green);}
.feat-check.no{background:rgba(255,255,255,0.04);color:var(--muted);}
.feat-text{line-height:1.4;}
.feat-text.dimmed{color:var(--muted);}
.feat-highlight{
  display:inline-block;margin-left:6px;
  font-size:10px;font-weight:700;letter-spacing:.1em;
  padding:1px 7px;border-radius:99px;
  background:rgba(0,212,255,0.08);color:var(--cyan);
  border:1px solid rgba(0,212,255,0.2);vertical-align:middle;
}

/* CTA button */
.plan-btn{
  width:100%;padding:14px;border-radius:12px;
  font-family:var(--font);font-size:14px;font-weight:800;
  letter-spacing:.07em;cursor:pointer;transition:all .25s;
}
.plan-btn.outline{
  background:none;border:1.5px solid var(--border);color:var(--text);
}
.plan-btn.outline:hover{border-color:var(--cyan);color:var(--cyan);box-shadow:0 0 20px rgba(0,212,255,0.1);}
.plan-btn.filled{
  background:linear-gradient(135deg,var(--cyan),var(--purple));
  border:none;color:#04080f;
  box-shadow:0 0 28px rgba(0,212,255,0.35);
}
.plan-btn.filled:hover{transform:translateY(-1px);box-shadow:0 6px 36px rgba(0,212,255,0.55);}
.plan-btn.ghost{
  background:rgba(255,255,255,0.04);
  border:1.5px solid var(--border);color:var(--muted);
}
.plan-btn.ghost:hover{border-color:var(--purple);color:var(--purple);}

/* ── FEATURE COMPARE TABLE ── */
.compare-wrap{margin-top:72px;}
.compare-title{
  text-align:center;font-size:22px;font-weight:800;
  letter-spacing:-.02em;margin-bottom:32px;
}
.compare-title span{color:var(--cyan);}

.compare-table{width:100%;border-collapse:collapse;}
.compare-table th{
  padding:14px 18px;font-size:11px;font-weight:700;
  letter-spacing:.14em;color:var(--muted);text-align:center;
  border-bottom:1px solid var(--border);
}
.compare-table th:first-child{text-align:left;width:36%;}
.compare-table td{
  padding:13px 18px;font-size:13.5px;
  border-bottom:1px solid rgba(255,255,255,0.04);
  text-align:center;color:var(--muted);
}
.compare-table td:first-child{text-align:left;color:var(--text);font-weight:600;}
.compare-table tr:hover td{background:rgba(255,255,255,0.02);}
.compare-table .section-row td{
  padding-top:22px;padding-bottom:6px;
  font-size:10px;font-weight:700;letter-spacing:.16em;color:var(--cyan);
  background:none;border-bottom:1px solid rgba(0,212,255,0.15);
}
.check-yes{color:var(--green);font-size:16px;}
.check-no{color:rgba(255,255,255,0.15);font-size:16px;}
.check-val{color:var(--amber);font-weight:700;font-size:13px;}

/* ── FAQ ── */
.faq-wrap{margin-top:72px;}
.faq-title{text-align:center;font-size:22px;font-weight:800;letter-spacing:-.02em;margin-bottom:32px;}
.faq-title span{color:var(--cyan);}
.faq-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px;}
@media(max-width:680px){.faq-grid{grid-template-columns:1fr;}}

.faq-item{
  background:var(--surface);border:1.5px solid var(--border);
  border-radius:14px;overflow:hidden;cursor:pointer;
  transition:border-color .3s;
}
.faq-item:hover,.faq-item.open{border-color:rgba(0,212,255,0.3);}
.faq-q{
  display:flex;align-items:center;justify-content:space-between;
  padding:16px 18px;font-size:14px;font-weight:700;gap:12px;
  user-select:none;
}
.faq-arrow{
  color:var(--cyan);font-size:16px;flex-shrink:0;
  transition:transform .3s;
}
.faq-item.open .faq-arrow{transform:rotate(180deg);}
.faq-a{
  max-height:0;overflow:hidden;
  transition:max-height .35s ease,padding .3s;
  font-size:13.5px;color:var(--muted);line-height:1.65;
  padding:0 18px;
}
.faq-item.open .faq-a{max-height:200px;padding:0 18px 16px;}

/* ── BOTTOM CTA ── */
.bottom-cta{
  margin-top:72px;
  background:linear-gradient(135deg,rgba(0,212,255,0.08),rgba(157,78,221,0.1));
  border:1.5px solid rgba(0,212,255,0.18);
  border-radius:28px;padding:56px 40px;
  text-align:center;position:relative;overflow:hidden;
}
.bottom-cta::before{
  content:'';position:absolute;top:-80px;right:-80px;
  width:280px;height:280px;border-radius:50%;
  background:radial-gradient(circle,rgba(0,212,255,0.1),transparent 70%);
  pointer-events:none;
}
.cta-title{font-size:clamp(22px,3.5vw,36px);font-weight:900;letter-spacing:-.03em;margin-bottom:12px;}
.cta-sub{color:var(--muted);font-size:15px;margin-bottom:28px;}
.cta-btns{display:flex;gap:14px;justify-content:center;flex-wrap:wrap;}
.btn-lg{
  background:linear-gradient(135deg,var(--cyan),var(--purple));
  border:none;border-radius:12px;color:#04080f;
  font-family:var(--font);font-size:15px;font-weight:800;
  letter-spacing:.06em;padding:14px 32px;cursor:pointer;
  box-shadow:0 0 32px rgba(0,212,255,0.35);transition:all .25s;
}
.btn-lg:hover{transform:translateY(-2px);box-shadow:0 8px 40px rgba(0,212,255,0.55);}
.btn-lg-ghost{
  background:none;border:1.5px solid var(--border);
  border-radius:12px;color:var(--text);
  font-family:var(--font);font-size:15px;font-weight:700;
  letter-spacing:.06em;padding:14px 28px;cursor:pointer;transition:all .25s;
}
.btn-lg-ghost:hover{border-color:var(--cyan);color:var(--cyan);}

/* ── REVEAL ── */
.reveal{opacity:0;transform:translateY(28px);transition:opacity .7s ease,transform .7s ease;}
.reveal.visible{opacity:1;transform:none;}
`;

// ── DATA ──────────────────────────────────────────────────────────────────────

const PLANS = [
  {
    icon: "🚦",
    name: "STARTER",
    tagline: "For occasional commuters exploring smarter routes.",
    monthly: 0,
    yearly: 0,
    color: "#00d4ff",
    btn: "outline",
    btnLabel: "GET STARTED FREE",
    features: [
      { yes: true,  text: "3 route searches / day" },
      { yes: true,  text: "Basic congestion view" },
      { yes: true,  text: "Toll estimates" },
      { yes: false, text: "AI recommendations", dimmed: true },
      { yes: false, text: "Fuel cost calculator", dimmed: true },
      { yes: false, text: "Incident push alerts", dimmed: true },
      { yes: false, text: "Multi-city support", dimmed: true },
    ],
  },
  {
    icon: "⚡",
    name: "PRO",
    tagline: "For daily commuters who demand the fastest, cheapest route every time.",
    monthly: 149,
    yearly: 99,
    color: "#00d4ff",
    featured: true,
    popular: true,
    btn: "filled",
    btnLabel: "START PRO",
    features: [
      { yes: true,  text: "Unlimited route searches" },
      { yes: true,  text: "Real-time congestion map" },
      { yes: true,  text: "Dynamic toll + fuel calc" },
      { yes: true,  text: "AI route recommendations", highlight: "NEW" },
      { yes: true,  text: "Incident push alerts" },
      { yes: true,  text: "5 saved home/work routes" },
      { yes: false, text: "Multi-city + fleet tools", dimmed: true },
    ],
  },
  {
    icon: "🛸",
    name: "FLEET",
    tagline: "Enterprise-grade intelligence for logistics teams and fleet managers.",
    monthly: 999,
    yearly: 749,
    color: "#9d4edd",
    btn: "ghost",
    btnLabel: "CONTACT SALES",
    features: [
      { yes: true,  text: "Everything in Pro" },
      { yes: true,  text: "Fleet dashboard" },
      { yes: true,  text: "Driver behaviour analytics" },
      { yes: true,  text: "REST API access", highlight: "API" },
      { yes: true,  text: "Priority 24/7 support" },
      { yes: true,  text: "Custom integrations" },
      { yes: true,  text: "Unlimited cities" },
    ],
  },
];

const COMPARE_ROWS = [
  { section: "ROUTING" },
  { label: "Route searches/day",    vals: ["3",      "Unlimited", "Unlimited"] },
  { label: "AI-optimal route",      vals: [false,    true,        true] },
  { label: "Real-time rerouting",   vals: [false,    true,        true] },
  { label: "Multi-modal routing",   vals: [false,    true,        true] },
  { section: "INTELLIGENCE" },
  { label: "Congestion heatmap",    vals: ["Basic",  "Live",      "Live"] },
  { label: "Toll intelligence",     vals: ["Est.",   "Dynamic",   "Dynamic"] },
  { label: "Fuel cost predictor",   vals: [false,    true,        true] },
  { label: "Incident detection",    vals: [false,    "Push",      "Push + API"] },
  { section: "PLATFORM" },
  { label: "Saved routes",          vals: ["1",      "5",         "Unlimited"] },
  { label: "API access",            vals: [false,    false,       true] },
  { label: "Fleet dashboard",       vals: [false,    false,       true] },
  { label: "Driver analytics",      vals: [false,    false,       true] },
  { section: "SUPPORT" },
  { label: "Support",               vals: ["Email",  "Priority",  "24/7 Dedicated"] },
  { label: "SLA uptime",            vals: ["—",      "99.5%",     "99.9%"] },
];

const FAQS = [
  { q: "Can I switch plans anytime?", a: "Yes — upgrades take effect immediately. Downgrades apply at the end of your current billing cycle. No cancellation fees." },
  { q: "Is there a free trial for Pro?", a: "Pro comes with a 14-day free trial. No credit card required to start — you'll only be charged if you choose to continue." },
  { q: "How does yearly billing work?", a: "Yearly plans are billed as a single upfront payment. You save ~33% compared to monthly, and you can cancel anytime for a pro-rated refund." },
  { q: "What payment methods are accepted?", a: "We accept UPI, all major credit/debit cards, net banking, and FASTag-linked accounts. Fleet billing supports invoicing." },
  { q: "Does the Starter plan expire?", a: "No — the free Starter plan is yours forever. It's not a trial; you simply unlock more features by upgrading." },
  { q: "Can I add team members on Fleet?", a: "Fleet supports unlimited drivers/users under one account. Each driver gets a mobile login with their own route history and analytics." },
];

// ── COMPONENT ─────────────────────────────────────────────────────────────────

export default function Pricing() {
  const [yearly, setYearly] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);
  const revealRefs = useRef([]);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.08 }
    );
    revealRefs.current.forEach((r) => r && obs.observe(r));
    return () => obs.disconnect();
  }, []);

  const addReveal = (el) => {
    if (el && !revealRefs.current.includes(el)) revealRefs.current.push(el);
  };

  const price = (plan) => yearly && plan.yearly !== undefined ? plan.yearly : plan.monthly;

  return (
    <>
      <style>{CSS}</style>

      <section className="pricing-section">
        <div className="orb orb-tl" /><div className="orb orb-br" /><div className="orb orb-mid" />

        <div className="pricing-inner">

          {/* ── HEADER ── */}
          <div ref={addReveal} className="pricing-header reveal">
            <div className="section-label">
              <span className="label-line" />PRICING<span className="label-line" />
            </div>
            <h2 className="section-title">
              Plans for Every <span className="accent">Commuter</span>
            </h2>
            <p className="section-sub">
              Start free, upgrade when you're ready. No contracts, cancel anytime.
            </p>
          </div>

          {/* ── BILLING TOGGLE ── */}
          <div ref={addReveal} className="reveal" style={{ display:"flex", justifyContent:"center", transitionDelay:"0.1s" }}>
            <div className="toggle-wrap">
              <span
                className={`toggle-label${!yearly ? " active" : ""}`}
                onClick={() => setYearly(false)}
              >MONTHLY</span>

              <div
                className={`toggle-track${yearly ? " yearly" : ""}`}
                onClick={() => setYearly(v => !v)}
              >
                <div className="toggle-thumb" />
              </div>

              <span
                className={`toggle-label${yearly ? " active" : ""}`}
                onClick={() => setYearly(true)}
              >YEARLY</span>

              {yearly && <span className="save-badge">SAVE 33%</span>}
            </div>
          </div>

          {/* ── PLAN CARDS ── */}
          <div ref={addReveal} className="plans-grid reveal" style={{ transitionDelay:"0.15s" }}>
            {PLANS.map((plan, i) => (
              <div
                key={plan.name}
                className={`plan-card${plan.featured ? " featured" : ""}`}
                style={{ "--plan-color": plan.color, transitionDelay: `${0.1 + i * 0.08}s` }}
              >
                {plan.popular && <div className="plan-popular">MOST POPULAR</div>}

                <div className="plan-icon">{plan.icon}</div>
                <div className="plan-name">{plan.name}</div>
                <div className="plan-tagline">{plan.tagline}</div>

                <div className="plan-price-wrap">
                  <span className="plan-currency">₹</span>
                  <span className="plan-amount">{price(plan)}</span>
                  <span className="plan-period">/mo</span>
                </div>

                <div className="plan-orig">
                  {yearly && plan.monthly > 0
                    ? `₹${plan.monthly}/mo billed monthly`
                    : "\u00A0"}
                </div>

                <div className="plan-divider" />

                <div className="plan-features">
                  {plan.features.map((f, fi) => (
                    <div key={fi} className="plan-feat">
                      <div className={`feat-check ${f.yes ? "yes" : "no"}`}>
                        {f.yes ? "✓" : "—"}
                      </div>
                      <span className={`feat-text${f.dimmed ? " dimmed" : ""}`}>
                        {f.text}
                        {f.highlight && (
                          <span className="feat-highlight">{f.highlight}</span>
                        )}
                      </span>
                    </div>
                  ))}
                </div>

                <button className={`plan-btn ${plan.btn}`}>
                  {plan.btnLabel}
                  {plan.name !== "FLEET" && plan.monthly > 0 && ` — ₹${price(plan)}/mo`}
                </button>
              </div>
            ))}
          </div>

          {/* ── COMPARE TABLE ── */}
          <div ref={addReveal} className="compare-wrap reveal" style={{ transitionDelay:"0.2s" }}>
            <div className="compare-title">Full <span>Feature Comparison</span></div>
            <table className="compare-table">
              <thead>
                <tr>
                  <th style={{ textAlign:"left" }}>FEATURE</th>
                  {PLANS.map(p => (
                    <th key={p.name} style={{ color: p.featured ? "var(--cyan)" : undefined }}>
                      {p.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COMPARE_ROWS.map((row, i) =>
                  row.section ? (
                    <tr key={i} className="section-row">
                      <td colSpan={4}>{row.section}</td>
                    </tr>
                  ) : (
                    <tr key={i}>
                      <td>{row.label}</td>
                      {row.vals.map((v, vi) => (
                        <td key={vi}>
                          {v === true  && <span className="check-yes">✓</span>}
                          {v === false && <span className="check-no">—</span>}
                          {typeof v === "string" && <span className="check-val">{v}</span>}
                        </td>
                      ))}
                    </tr>
                  )
                )}
              </tbody>
            </table>
          </div>

          {/* ── FAQ ── */}
          <div ref={addReveal} className="faq-wrap reveal" style={{ transitionDelay:"0.25s" }}>
            <div className="faq-title">Frequently Asked <span>Questions</span></div>
            <div className="faq-grid">
              {FAQS.map((faq, i) => (
                <div
                  key={i}
                  className={`faq-item${openFaq === i ? " open" : ""}`}
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <div className="faq-q">
                    <span>{faq.q}</span>
                    <span className="faq-arrow">▾</span>
                  </div>
                  <div className="faq-a">{faq.a}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ── BOTTOM CTA ── */}
          <div ref={addReveal} className="bottom-cta reveal" style={{ transitionDelay:"0.3s" }}>
            <div className="cta-title">Your Smarter Commute Starts Right Now</div>
            <div className="cta-sub">Join 2.4 million commuters saving time and money every day. Free forever — no card needed.</div>
            <div className="cta-btns">
              <button className="btn-lg">Get Started Free →</button>
              <button className="btn-lg-ghost">Talk to Sales</button>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}