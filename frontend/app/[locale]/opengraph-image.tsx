import { ImageResponse } from "next/og";

export const alt = "FinanceCalc.app — financial calculators that show their work";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#f7f4ec",
          color: "#1f1c16",
          padding: "72px 80px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              background: "#2f6b52",
              color: "#fbf9f4",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 34,
            }}
          >
            F
          </div>
          <div style={{ display: "flex", fontSize: 30, letterSpacing: -0.5 }}>FinanceCalc.app</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 20, letterSpacing: 3, textTransform: "uppercase", color: "#2f6b52" }}>
            Financial decisions, with the arithmetic shown
          </div>
          <div style={{ display: "flex", marginTop: 24, fontSize: 76, lineHeight: 1.05, letterSpacing: -2.5, maxWidth: 900 }}>
            Know the number before you make the move.
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", borderTop: "1px solid #dcd6c8", paddingTop: 26 }}>
          <div style={{ display: "flex", fontSize: 24, color: "#5c5548" }}>
            Calculators · loans · investing · tax · retirement
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 22, color: "#5c5548" }}>
            <div style={{ width: 10, height: 10, borderRadius: 999, background: "#c48a2f" }} />
            Transparent engine
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
