import { useState, useEffect } from "react";

const routes = [
  {
    label: "FASTEST",
    icon: "⚡",
    eta: "48 mins",
    toll: "₹135",
    fuel: "₹210",
    distance: "32.4 km",
    traffic: "Medium",
    trafficColor: "#f59e0b",
    trafficPct: 60,
    color: "#3b82f6",
    bg: "rgba(59,130,246,0.08)",
  },
  {
    label: "ECONOMICAL",
    icon: "💰",
    eta: "62 mins",
    toll: "₹0",
    fuel: "₹185",
    distance: "29.1 km",
    traffic: "Low",
    trafficColor: "#22c55e",
    trafficPct: 25,
    color: "#10b981",
    bg: "rgba(16,185,129,0.08)",
    badge: null,
  },
  {
    label: "AI PICK",
    icon: "🤖",
    eta: "52 mins",
    toll: "₹60",
    fuel: "₹195",
    distance: "30.8 km",
    traffic: "Lowest",
    trafficColor: "#22c55e",
    trafficPct: 15,
    color: "#a855f7",
    bg: "rgba(168,85,247,0.1)",
    recommended: true,
  },
];

function TrafficBar({ pct, color }) {
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setWidth(pct), 400);
    return () => clearTimeout(t);
  }, [pct]);
  return (
    <div style={{ background: "rgba(255,255,255,0.08)", borderRadius: 99, height: 6, overflow: "hidden", marginTop: 4 }}>
      <div
        style={{
          width: `${width}%`,
          height: "100%",
          background: color,
          borderRadius: 99,
          transition: "width 1s cubic-bezier(.4,0,.2,1)",
          boxShadow: `0 0 8px ${color}`,
        }}
      />
    </div>
  );
}

function RouteCard({ route, idx }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? route.bg : "rgba(255,255,255,0.04)",
        border: route.recommended
          ? `1.5px solid ${route.color}`
          : "1.5px solid rgba(255,255,255,0.08)",
        borderRadius: 20,
        padding: "28px 24px",
        position: "relative",
        cursor: "pointer",
        transition: "all 0.3s cubic-bezier(.4,0,.2,1)",
        transform: hovered ? "translateY(-4px)" : "none",
        boxShadow: hovered
          ? `0 16px 48px rgba(0,0,0,0.4), 0 0 0 1px ${route.color}44`
          : route.recommended
          ? `0 0 24px ${route.color}33`
          : "none",
        animationDelay: `${idx * 0.12}s`,
        animationFillMode: "both",
      }}
      className="card-fadein"
    >
      {route.recommended && (
        <div
          style={{
            position: "absolute",
            top: -13,
            left: "50%",
            transform: "translateX(-50%)",
            background: route.color,
            color: "#fff",
            fontSize: 10,
            fontWeight: 800,
            letterSpacing: "0.15em",
            padding: "4px 14px",
            borderRadius: 99,
            whiteSpace: "nowrap",
            boxShadow: `0 0 16px ${route.color}99`,
          }}
        >
          RECOMMENDED
        </div>
      )}

      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18 }}>
        <span style={{ fontSize: 22 }}>{route.icon}</span>
        <span
          style={{
            color: route.color,
            fontWeight: 800,
            fontSize: 12,
            letterSpacing: "0.18em",
          }}
        >
          {route.label}
        </span>
      </div>

      <div style={{ fontSize: 38, fontWeight: 900, color: "#f1f5f9", letterSpacing: "-0.03em", lineHeight: 1 }}>
        {route.eta}
      </div>
      <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 12, marginTop: 4, marginBottom: 20 }}>
        {route.distance}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px 16px", marginBottom: 18 }}>
        {[
          { label: "Toll", val: route.toll },
          { label: "Fuel Est.", val: route.fuel },
        ].map((item) => (
          <div key={item.label}>
            <div style={{ color: "rgba(255,255,255,0.38)", fontSize: 11, letterSpacing: "0.08em" }}>{item.label}</div>
            <div style={{ color: "#f1f5f9", fontWeight: 700, fontSize: 16 }}>{item.val}</div>
          </div>
        ))}
      </div>

      <div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, marginBottom: 2 }}>
          <span style={{ color: "rgba(255,255,255,0.38)", letterSpacing: "0.08em" }}>CONGESTION</span>
          <span style={{ color: route.trafficColor, fontWeight: 700 }}>{route.traffic}</span>
        </div>
        <TrafficBar pct={route.trafficPct} color={route.trafficColor} />
      </div>
    </div>
  );
}

function StatPill({ icon, label, value }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 10,
        background: "rgba(255,255,255,0.05)",
        border: "1px solid rgba(255,255,255,0.08)",
        borderRadius: 12,
        padding: "12px 16px",
      }}
    >
      <span style={{ fontSize: 20 }}>{icon}</span>
      <div>
        <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 11, letterSpacing: "0.1em" }}>{label}</div>
        <div style={{ color: "#f1f5f9", fontWeight: 700, fontSize: 15 }}>{value}</div>
      </div>
    </div>
  );
}

export default function TrafficSmartWebsite() {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);
  const [fuelType, setFuelType] = useState("petrol");
  const [mileage, setMileage] = useState("15");
  const [fuelPrice, setFuelPrice] = useState("103");
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 3000);
    return () => clearInterval(id);
  }, []);

  const handleSearch = () => {
    if (!from || !to) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSearched(true);
    }, 1200);
  };

  const calcFuel = (km) => {
    const cost = (parseFloat(km) / parseFloat(mileage || 1)) * parseFloat(fuelPrice || 0);
    return isNaN(cost) ? "—" : `₹${Math.round(cost)}`;
  };

  const liveAlerts = [
    "🚧  Construction on NH-48 near Hosur Rd — expect 15 min delay",
    "🌧️  Light rain near Electronic City — reduce speed",
    "🚦  Signal malfunction at Silk Board Junction",
    "✅  Outer Ring Road flowing freely",
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800;900&family=DM+Sans:wght@300;400;500;600&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #080c14; }
        .ts-root {
          min-height: 100vh;
          background: #080c14;
          font-family: 'DM Sans', sans-serif;
          color: #f1f5f9;
          padding: 0 0 60px;
        }
        .syne { font-family: 'Syne', sans-serif; }
        input::placeholder { color: rgba(255,255,255,0.28); }
        input:focus { outline: none; }
        .ts-input {
          background: rgba(255,255,255,0.05);
          border: 1.5px solid rgba(255,255,255,0.1);
          border-radius: 12px;
          padding: 14px 16px;
          color: #f1f5f9;
          font-family: 'DM Sans', sans-serif;
          font-size: 15px;
          width: 100%;
          transition: border-color 0.2s;
        }
        .ts-input:focus { border-color: rgba(168,85,247,0.6); }
        .card-fadein {
          animation: fadeUp 0.5s ease both;
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .alert-scroll {
          overflow: hidden;
          white-space: nowrap;
        }
        .alert-track {
          display: inline-block;
          animation: scrollLeft 18s linear infinite;
        }
        @keyframes scrollLeft {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .pulse-dot {
          width: 8px; height: 8px; border-radius: 50%;
          background: #22c55e;
          box-shadow: 0 0 0 0 rgba(34,197,94,0.6);
          animation: pulse 2s infinite;
        }
        @keyframes pulse {
          0% { box-shadow: 0 0 0 0 rgba(34,197,94,0.6); }
          70% { box-shadow: 0 0 0 8px rgba(34,197,94,0); }
          100% { box-shadow: 0 0 0 0 rgba(34,197,94,0); }
        }
        .grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
        .grid-2 { display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px; }
        @media (max-width: 768px) {
          .grid-3, .grid-2 { grid-template-columns: 1fr; }
        }
        select {
          background: rgba(255,255,255,0.05);
          border: 1.5px solid rgba(255,255,255,0.1);
          border-radius: 10px;
          color: #f1f5f9;
          padding: 10px 12px;
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          cursor: pointer;
        }
        select:focus { outline: none; }
        option { background: #1a1f2e; }
      `}</style>

      <div className="ts-root">
        {/* Hero Header */}
        <div
          style={{
            background: "linear-gradient(135deg, #0d1117 0%, #111827 60%, #0f0a1e 100%)",
            borderBottom: "1px solid rgba(255,255,255,0.06)",
            padding: "32px 24px 28px",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* decorative orbs */}
          <div style={{ position: "absolute", top: -60, right: -40, width: 260, height: 260, borderRadius: "50%", background: "radial-gradient(circle, rgba(168,85,247,0.18) 0%, transparent 70%)", pointerEvents: "none" }} />
          <div style={{ position: "absolute", bottom: -40, left: 80, width: 180, height: 180, borderRadius: "50%", background: "radial-gradient(circle, rgba(59,130,246,0.12) 0%, transparent 70%)", pointerEvents: "none" }} />

          <div style={{ maxWidth: 960, margin: "0 auto", position: "relative" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: "linear-gradient(135deg, #a855f7, #3b82f6)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>🛣️</div>
              <span className="syne" style={{ fontSize: 13, fontWeight: 800, letterSpacing: "0.2em", color: "rgba(168,85,247,0.9)", textTransform: "uppercase" }}>TrafficSmart AI</span>
            </div>
            <h1 className="syne" style={{ fontSize: "clamp(28px,5vw,52px)", fontWeight: 900, lineHeight: 1.05, letterSpacing: "-0.03em" }}>
              Navigate Smarter.<br />
              <span style={{ background: "linear-gradient(90deg, #a855f7, #3b82f6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                Drive Better.
              </span>
            </h1>
            <p style={{ color: "rgba(255,255,255,0.45)", marginTop: 12, fontSize: 15, maxWidth: 480 }}>
              AI-powered routing with real-time congestion, toll optimization, and fuel cost analysis.
            </p>

            {/* Live alert bar */}
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 20, background: "rgba(255,255,255,0.04)", borderRadius: 10, padding: "10px 14px", border: "1px solid rgba(255,255,255,0.06)" }}>
              <div className="pulse-dot" />
              <span style={{ color: "rgba(255,255,255,0.35)", fontSize: 11, letterSpacing: "0.12em", whiteSpace: "nowrap" }}>LIVE</span>
              <div className="alert-scroll" style={{ flex: 1 }}>
                <div className="alert-track">
                  {[...liveAlerts, ...liveAlerts].map((a, i) => (
                    <span key={i} style={{ color: "rgba(255,255,255,0.55)", fontSize: 13, marginRight: 48 }}>{a}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div style={{ maxWidth: 960, margin: "0 auto", padding: "0 24px" }}>

          {/* Search Bar */}
          <div style={{ marginTop: 28, background: "rgba(255,255,255,0.03)", border: "1.5px solid rgba(255,255,255,0.08)", borderRadius: 20, padding: "20px 20px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr auto", gap: 12, alignItems: "end" }}>
              <div>
                <label style={{ color: "rgba(255,255,255,0.38)", fontSize: 11, letterSpacing: "0.12em", display: "block", marginBottom: 6 }}>FROM</label>
                <input className="ts-input" placeholder="Current location or address" value={from} onChange={e => setFrom(e.target.value)} />
              </div>
              <div>
                <label style={{ color: "rgba(255,255,255,0.38)", fontSize: 11, letterSpacing: "0.12em", display: "block", marginBottom: 6 }}>TO</label>
                <input className="ts-input" placeholder="Destination" value={to} onChange={e => setTo(e.target.value)} />
              </div>
              <button
                onClick={handleSearch}
                disabled={loading}
                style={{
                  background: loading ? "rgba(168,85,247,0.4)" : "linear-gradient(135deg, #a855f7, #6366f1)",
                  border: "none",
                  borderRadius: 12,
                  color: "#fff",
                  fontFamily: "'Syne', sans-serif",
                  fontWeight: 800,
                  fontSize: 13,
                  letterSpacing: "0.1em",
                  padding: "14px 24px",
                  cursor: loading ? "wait" : "pointer",
                  whiteSpace: "nowrap",
                  transition: "all 0.2s",
                  boxShadow: loading ? "none" : "0 0 20px rgba(168,85,247,0.4)",
                }}
              >
                {loading ? "ANALYSING…" : "FIND ROUTES →"}
              </button>
            </div>
          </div>

          {/* City Stats */}
          <div style={{ marginTop: 20 }} className="grid-3">
            {[
              { icon: "🌆", label: "CITY CONGESTION", value: "Moderate — 62%" },
              { icon: "⛽", label: "PETROL PRICE", value: "₹103.44 / L" },
              { icon: "🕐", label: "PEAK HOURS", value: "8–10 AM · 6–9 PM" },
            ].map(s => <StatPill key={s.label} {...s} />)}
          </div>

          {/* Route Cards */}
          {searched && (
            <>
              <div style={{ marginTop: 36, marginBottom: 16, display: "flex", alignItems: "center", gap: 10 }}>
                <span className="syne" style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.18em", color: "rgba(255,255,255,0.35)" }}>ROUTE OPTIONS</span>
                <div style={{ flex: 1, height: 1, background: "rgba(255,255,255,0.06)" }} />
                <span style={{ fontSize: 12, color: "rgba(255,255,255,0.3)" }}>{from} → {to}</span>
              </div>
              <div className="grid-3">
                {routes.map((r, i) => <RouteCard key={r.label} route={r} idx={i} />)}
              </div>
            </>
          )}

          {/* Map Placeholder */}
          <div
            style={{
              marginTop: 28,
              borderRadius: 20,
              border: "1.5px solid rgba(255,255,255,0.07)",
              height: 280,
              position: "relative",
              overflow: "hidden",
              background: "linear-gradient(135deg, #0d1117 0%, #111827 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {/* grid lines */}
            <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.06 }} xmlns="http://www.w3.org/2000/svg">
              {Array.from({ length: 12 }).map((_, i) => (
                <line key={`v${i}`} x1={`${(i + 1) * 8.33}%`} y1="0" x2={`${(i + 1) * 8.33}%`} y2="100%" stroke="#a855f7" strokeWidth="1" />
              ))}
              {Array.from({ length: 8 }).map((_, i) => (
                <line key={`h${i}`} x1="0" y1={`${(i + 1) * 12.5}%`} x2="100%" y2={`${(i + 1) * 12.5}%`} stroke="#a855f7" strokeWidth="1" />
              ))}
            </svg>
            {/* sample route line */}
            <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="rg" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#3b82f6" />
                  <stop offset="100%" stopColor="#a855f7" />
                </linearGradient>
              </defs>
              <path d="M80,200 C160,200 180,140 240,130 C320,118 380,150 460,120 C540,90 580,80 680,70" stroke="url(#rg)" strokeWidth="3" fill="none" strokeLinecap="round" strokeDasharray="8 4" opacity="0.6" />
              <circle cx="80" cy="200" r="7" fill="#3b82f6" opacity="0.9" />
              <circle cx="680" cy="70" r="7" fill="#a855f7" opacity="0.9" />
            </svg>
            <div style={{ textAlign: "center", position: "relative" }}>
              <div style={{ fontSize: 36, marginBottom: 8 }}>🗺️</div>
              <div className="syne" style={{ color: "rgba(255,255,255,0.25)", fontSize: 12, letterSpacing: "0.15em" }}>LIVE MAP INTEGRATION</div>
              <div style={{ color: "rgba(255,255,255,0.15)", fontSize: 12, marginTop: 4 }}>Connect Google Maps or Mapbox API</div>
            </div>
          </div>

          {/* Fuel + Toll Tools */}
          <div style={{ marginTop: 20 }} className="grid-2">
            {/* Fuel Calculator */}
            <div style={{ background: "rgba(255,255,255,0.03)", border: "1.5px solid rgba(255,255,255,0.08)", borderRadius: 20, padding: "22px 20px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
                <span style={{ fontSize: 20 }}>⛽</span>
                <span className="syne" style={{ fontWeight: 800, fontSize: 14, letterSpacing: "0.1em" }}>FUEL CALCULATOR</span>
              </div>
              <div style={{ display: "grid", gap: 12 }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                  <div>
                    <label style={{ color: "rgba(255,255,255,0.38)", fontSize: 11, letterSpacing: "0.1em", display: "block", marginBottom: 5 }}>FUEL TYPE</label>
                    <select value={fuelType} onChange={e => setFuelType(e.target.value)} style={{ width: "100%" }}>
                      <option value="petrol">Petrol</option>
                      <option value="diesel">Diesel</option>
                      <option value="cng">CNG</option>
                      <option value="ev">Electric</option>
                    </select>
                  </div>
                  <div>
                    <label style={{ color: "rgba(255,255,255,0.38)", fontSize: 11, letterSpacing: "0.1em", display: "block", marginBottom: 5 }}>MILEAGE (km/L)</label>
                    <input className="ts-input" style={{ padding: "10px 12px" }} value={mileage} onChange={e => setMileage(e.target.value)} type="number" />
                  </div>
                </div>
                <div>
                  <label style={{ color: "rgba(255,255,255,0.38)", fontSize: 11, letterSpacing: "0.1em", display: "block", marginBottom: 5 }}>FUEL PRICE (₹/L)</label>
                  <input className="ts-input" style={{ padding: "10px 12px" }} value={fuelPrice} onChange={e => setFuelPrice(e.target.value)} type="number" />
                </div>
              </div>
              <div style={{ marginTop: 16, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
                {[["32.4", "Fastest"], ["29.1", "Economical"], ["30.8", "AI Pick"]].map(([km, name]) => (
                  <div key={name} style={{ background: "rgba(255,255,255,0.04)", borderRadius: 10, padding: "10px 12px", textAlign: "center" }}>
                    <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 10, letterSpacing: "0.08em" }}>{name.toUpperCase()}</div>
                    <div style={{ color: "#f1f5f9", fontWeight: 700, fontSize: 15, marginTop: 2 }}>{calcFuel(km)}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Toll Summary */}
            <div style={{ background: "rgba(255,255,255,0.03)", border: "1.5px solid rgba(255,255,255,0.08)", borderRadius: 20, padding: "22px 20px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
                <span style={{ fontSize: 20 }}>🪙</span>
                <span className="syne" style={{ fontWeight: 800, fontSize: 14, letterSpacing: "0.1em" }}>TOLL COMPARISON</span>
              </div>
              {[
                { name: "Fastest Route", toll: 135, plazas: 3, color: "#3b82f6" },
                { name: "AI Recommended", toll: 60, plazas: 1, color: "#a855f7" },
                { name: "Toll-Free Route", toll: 0, plazas: 0, color: "#22c55e" },
              ].map((r) => (
                <div key={r.name} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                  <div>
                    <div style={{ color: "#f1f5f9", fontSize: 14 }}>{r.name}</div>
                    <div style={{ color: "rgba(255,255,255,0.35)", fontSize: 12 }}>{r.plazas} toll plaza{r.plazas !== 1 ? "s" : ""}</div>
                  </div>
                  <div style={{ color: r.color, fontWeight: 700, fontSize: 18 }}>
                    {r.toll === 0 ? "FREE" : `₹${r.toll}`}
                  </div>
                </div>
              ))}
              <div style={{ marginTop: 14, background: "rgba(34,197,94,0.08)", border: "1px solid rgba(34,197,94,0.2)", borderRadius: 10, padding: "10px 14px", display: "flex", gap: 8, alignItems: "center" }}>
                <span>💡</span>
                <span style={{ fontSize: 13, color: "rgba(255,255,255,0.55)" }}>Choose AI Pick to save <span style={{ color: "#22c55e", fontWeight: 700 }}>₹75</span> vs fastest route.</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}