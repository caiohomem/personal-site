import { ImageResponse } from "next/og"

export const size = {
  width: 1200,
  height: 630,
}

export const contentType = "image/png"

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          background:
            "radial-gradient(circle at top left, rgba(56,189,248,0.34), transparent 30%), radial-gradient(circle at right, rgba(139,92,246,0.28), transparent 24%), linear-gradient(180deg, #050816 0%, #020617 100%)",
          color: "#f8fafc",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
          <div
            style={{
              display: "flex",
              width: "68px",
              height: "68px",
              borderRadius: "20px",
              alignItems: "center",
              justifyContent: "center",
              background: "rgba(56,189,248,0.14)",
              border: "1px solid rgba(125,211,252,0.25)",
              fontSize: "26px",
              fontWeight: 700,
            }}
          >
            CC
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: "22px", fontWeight: 700 }}>Caio Chagas</div>
            <div style={{ fontSize: "16px", color: "#94a3b8" }}>
              Principal .NET Developer | AI Engineering Builder
            </div>
          </div>
        </div>

        <div style={{ maxWidth: "920px", display: "flex", flexDirection: "column", gap: "24px" }}>
          <div style={{ fontSize: "64px", lineHeight: 1.02, fontWeight: 700 }}>
            Principal .NET Developer evolving into AI Engineering &amp; Agentic Systems
          </div>
          <div style={{ fontSize: "28px", lineHeight: 1.4, color: "#cbd5e1" }}>
            26 years building enterprise backend systems, now focused on AI-assisted software delivery,
            autonomous coding agents, LLM tool execution and developer automation.
          </div>
        </div>

        <div style={{ display: "flex", gap: "14px", fontSize: "18px", color: "#e2e8f0" }}>
          <div style={{ padding: "10px 16px", borderRadius: "999px", background: "rgba(255,255,255,0.06)" }}>
            Remote startup opportunities
          </div>
          <div style={{ padding: "10px 16px", borderRadius: "999px", background: "rgba(255,255,255,0.06)" }}>
            AI engineering
          </div>
          <div style={{ padding: "10px 16px", borderRadius: "999px", background: "rgba(255,255,255,0.06)" }}>
            Backend leadership
          </div>
        </div>
      </div>
    ),
    size,
  )
}
