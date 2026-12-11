import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "Sascha Schumbera · Werkschau privater KI- und Softwareprojekte";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <div style={{
      width: "100%", height: "100%", display: "flex", padding: 48, background: "#0c0c0a",
      color: "#f0ebe1", fontFamily: "sans-serif",
    }}>
      <div style={{
        width: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between",
        border: "1px solid #49463d", padding: 45,
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", color: "#3fd39a", fontSize: 24 }}>
          <span>WERKSCHAU</span><span>01–04</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <span style={{ fontSize: 77, letterSpacing: -4 }}>Sascha Schumbera</span>
          <span style={{ fontSize: 36, color: "#c5beb0" }}>Private KI- und Softwareprojekte</span>
        </div>
        <div style={{ display: "flex", borderTop: "1px solid #49463d", paddingTop: 20, fontSize: 23, color: "#c5beb0" }}>
          DocInspect · Papierkram-Orakel · Content Autopilot · Essensplan
        </div>
      </div>
    </div>,
    size,
  );
}
