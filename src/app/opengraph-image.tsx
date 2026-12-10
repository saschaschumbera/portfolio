import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export const alt = "Sascha Schumbera — AI Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#fbf7f2",
          backgroundImage:
            "radial-gradient(circle at 20% 30%, rgba(200,86,45,0.14), transparent 45%), radial-gradient(circle at 80% 70%, rgba(217,154,43,0.14), transparent 45%)",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "10px 28px",
            borderRadius: 999,
            border: "1px solid rgba(95,143,114,0.35)",
            background: "#e3efe6",
            color: "#5f8f72",
            fontSize: 26,
            marginBottom: 44,
          }}
        >
          AI &amp; Automatisierung im Finanzkontext
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 96,
            fontWeight: 700,
            color: "#2b2420",
            letterSpacing: -2,
          }}
        >
          Sascha&nbsp;
          <span
            style={{
              backgroundImage: "linear-gradient(90deg, #c8562d, #d99a2b)",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            Schumbera
          </span>
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 36,
            color: "#5b5049",
            marginTop: 24,
          }}
        >
          AI-orientierter Softwareentwickler · 10+ Jahre Finance
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 26,
            color: "#c8562d",
            marginTop: 56,
          }}
        >
          sascha-schumbera.de
        </div>
      </div>
    ),
    { ...size }
  );
}
