import { useState, useEffect } from "react";
import { MantineProvider } from "@mantine/core";
import { IconServer, IconDeviceDesktop, IconDatabase } from "@tabler/icons-react";
import axios from "axios";

const ACCENT = "#00E5FF";
const ACCENT_DIM = "rgba(0, 229, 255, 0.08)";
const ACCENT_BORDER = "rgba(0, 229, 255, 0.25)";

const CARDS = [
  {
    title: "Frontend",
    desc: "React 18 + Mantine UI. Styled with modern design tokens and component architecture.",
    icon: IconDeviceDesktop,
    tag: "UI Layer",
  },
  {
    title: "Backend",
    desc: "Express.js with npm workspaces for seamless API scaling across services.",
    icon: IconServer,
    tag: "API Layer",
  },
  {
    title: "Database",
    desc: "Postgres + Sequelize. Type-safe models optimized for enterprise ERP data.",
    icon: IconDatabase,
    tag: "Data Layer",
  },
];

const STATS = [
  { value: "3", label: "Packages" },
  { value: "100%", label: "TypeSafe" },
  { value: "v1.0", label: "Stable" },
];

function PulseDot({ active }) {
  return (
    <span
      style={{
        display: "inline-block",
        width: 8,
        height: 8,
        borderRadius: "50%",
        backgroundColor: active ? "#22C55E" : "#EF4444",
        animation: active ? "pulse 2s infinite" : "none",
        flexShrink: 0,
      }}
    />
  );
}

function FeatureCard({ title, desc, icon: Icon, tag, index }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        borderTop: `1px solid ${hovered ? ACCENT_BORDER : "#1E1E23"}`,
        borderBottom: `1px solid ${hovered ? ACCENT_BORDER : "#1E1E23"}`,
        borderLeft: `2px solid ${hovered ? ACCENT : "#1E1E23"}`,
        borderRight: "none",
        padding: "28px 28px 28px 26px",
        transition: "all 0.2s ease",
        cursor: "default",
        animation: `fadeUp 0.5s ease both`,
        animationDelay: `${index * 0.1 + 0.3}s`,
        animationFillMode: "forwards",
        opacity: 0,
        backgroundColor: "transparent",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          marginBottom: 20,
        }}
      >
        <div
          style={{
            width: 40,
            height: 40,
            border: `1px solid ${hovered ? ACCENT_BORDER : "#2D2D33"}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: hovered ? ACCENT_DIM : "transparent",
            transition: "all 0.2s ease",
          }}
        >
          <Icon size={18} color={hovered ? ACCENT : "#6B6B80"} strokeWidth={1.5} />
        </div>
        <span
          style={{
            fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
            color: hovered ? ACCENT : "#444450",
            letterSpacing: "0.08em",
            transition: "color 0.2s",
            fontSize: 10,
            textTransform: "uppercase",
          }}
        >
          {tag}
        </span>
      </div>

      <p
        style={{
          fontFamily: "'Syne', sans-serif",
          fontWeight: 600,
          fontSize: "1.05rem",
          letterSpacing: "-0.3px",
          color: hovered ? "#FFFFFF" : "#BDBDCC",
          transition: "color 0.2s",
          margin: "0 0 8px 0",
        }}
      >
        {title}
      </p>

      <p
        style={{
          fontSize: "0.875rem",
          color: hovered ? "#7A7A8C" : "#55555F",
          lineHeight: 1.65,
          fontFamily: "'DM Sans', sans-serif",
          transition: "color 0.2s",
          margin: 0,
        }}
      >
        {desc}
      </p>
    </div>
  );
}

function App() {
  const [status, setStatus] = useState("Checking...");

  useEffect(() => {
    axios
      .get("/api/status")
      .then((res) => setStatus(res.data.status))
      .catch((err) => {
        console.error("API Error:", err.message);
        setStatus("Offline");
      });
  }, []);

  const isOnline = status === "Online";

  return (
    <MantineProvider>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:wght@400;500&family=JetBrains+Mono:wght@400;500&display=swap');

        *, *::before, *::after { box-sizing: border-box; }

        html, body, #root {
          margin: 0;
          padding: 0;
          background-color: #080809 !important;
        }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-12px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        @keyframes barFade {
          from { opacity: 0; }
          to   { opacity: 1; }
        }

        @keyframes pulse {
          0%   { box-shadow: 0 0 0 0 rgba(34,197,94,0.4); }
          70%  { box-shadow: 0 0 0 6px rgba(34,197,94,0); }
          100% { box-shadow: 0 0 0 0 rgba(34,197,94,0); }
        }
      `}</style>

      {/* Root wrapper */}
      <div
        style={{
          backgroundColor: "#080809",
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          position: "relative",
          overflow: "hidden",
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.018) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.018) 1px, transparent 1px)
          `,
          backgroundSize: "48px 48px",
        }}
      >
        {/* Top accent line */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 1,
            background: `linear-gradient(90deg, transparent 0%, ${ACCENT} 50%, transparent 100%)`,
            opacity: 0.4,
          }}
        />

        {/* Corner watermark */}
        <div
          style={{
            position: "absolute",
            bottom: 32,
            right: 40,
            opacity: 0.04,
            fontFamily: "'Syne', sans-serif",
            fontSize: "7rem",
            fontWeight: 800,
            color: "#FFF",
            letterSpacing: "-4px",
            lineHeight: 1,
            userSelect: "none",
            pointerEvents: "none",
          }}
        >
          MR
        </div>

        {/* Main content */}
        <div
          style={{
            maxWidth: 900,
            margin: "0 auto",
            padding: "80px 24px",
            width: "100%",
            position: "relative",
            zIndex: 1,
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 64 }}>

            {/* ── Header ── */}
            <div style={{ animation: "fadeIn 0.6s ease both" }}>
              <div style={{ marginBottom: 20 }}>
                <span
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 11,
                    color: ACCENT,
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                    border: `1px solid ${ACCENT_BORDER}`,
                    padding: "4px 10px",
                    backgroundColor: ACCENT_DIM,
                  }}
                >
                  v1.0.0 · Stable
                </span>
              </div>

              <h1
                style={{
                  fontFamily: "'Syne', sans-serif",
                  fontSize: "clamp(3rem, 8vw, 5.5rem)",
                  fontWeight: 800,
                  letterSpacing: "-3px",
                  lineHeight: 0.92,
                  color: "#FFFFFF",
                  margin: "0 0 20px 0",
                }}
              >
                MONO
                <span
                  style={{
                    color: "transparent",
                    WebkitTextStroke: `1px ${ACCENT}`,
                    opacity: 0.6,
                  }}
                >
                  REPO
                </span>
              </h1>

              <div style={{ display: "flex", gap: 24, alignItems: "flex-end", flexWrap: "wrap" }}>
                <p
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "1.05rem",
                    color: "#52525E",
                    maxWidth: 420,
                    lineHeight: 1.6,
                    margin: 0,
                    flex: 1,
                    minWidth: 240,
                  }}
                >
                  A high-performance boilerplate for{" "}
                  <span style={{ color: "#8C8C9E" }}>enterprise applications</span>{" "}
                  with a unified development workflow.
                </p>

                <div style={{ display: "flex", borderLeft: "1px solid #1C1C22", paddingLeft: 24, flexShrink: 0 }}>
                  {STATS.map((s, i) => (
                    <div
                      key={i}
                      style={{
                        textAlign: "center",
                        padding: "0 20px",
                        borderRight: i < STATS.length - 1 ? "1px solid #1C1C22" : "none",
                      }}
                    >
                      <div
                        style={{
                          fontFamily: "'Syne', sans-serif",
                          fontWeight: 700,
                          fontSize: "1.4rem",
                          color: "#FFFFFF",
                          lineHeight: 1,
                        }}
                      >
                        {s.value}
                      </div>
                      <div
                        style={{
                          fontFamily: "'JetBrains Mono', monospace",
                          fontSize: 10,
                          color: "#3A3A45",
                          letterSpacing: "0.1em",
                          textTransform: "uppercase",
                          marginTop: 4,
                        }}
                      >
                        {s.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* ── Divider ── */}
            <div
              style={{
                height: 1,
                background: "linear-gradient(90deg, #1A1A20 0%, #2D2D36 40%, #1A1A20 100%)",
              }}
            />

            {/* ── Feature Cards ── */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              }}
            >
              {CARDS.map((card, i) => (
                <FeatureCard key={i} {...card} index={i} />
              ))}
            </div>

            {/* ── Status Bar ── */}
            <div style={{ display: "flex", justifyContent: "center" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 20,
                  border: "1px solid #18181F",
                  padding: "12px 24px",
                  backgroundColor: "#0C0C10",
                  animation: "barFade 0.8s ease 0.6s both",
                  animationFillMode: "forwards",
                  opacity: 0,
                  flexWrap: "wrap",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <PulseDot active={isOnline} />
                  <span
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: 12,
                      color: isOnline ? "#22C55E" : "#EF4444",
                      letterSpacing: "0.05em",
                    }}
                  >
                    API {status.toUpperCase()}
                  </span>
                </div>

                <div style={{ width: 1, height: 14, backgroundColor: "#1E1E26" }} />

                <span
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 11,
                    color: "#333340",
                    letterSpacing: "0.03em",
                  }}
                >
                  localhost:5000/api/status
                </span>

                <div style={{ width: 1, height: 14, backgroundColor: "#1E1E26" }} />

                <span
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 11,
                    color: "#252530",
                  }}
                >
                  {new Date().toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </span>
              </div>
            </div>

          </div>
        </div>
      </div>
    </MantineProvider>
  );
}

export default App;