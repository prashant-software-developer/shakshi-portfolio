import { ImageResponse } from "next/og";
import { fonts } from "./og-font";

export const alt = "Shakshi Patel: AI engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const B = "#205ff3";
const G = "#c3c8d2";

// 4 × 4 grid of test results, as on the site's hero
const passes = new Set([0, 1, 2, 4, 5, 6, 7, 9, 10, 11, 12, 14, 15]);

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#ffffff",
          fontFamily: "Inter Tight",
          color: "#191c24",
          padding: 72,
        }}
      >
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 26 }}>
            <div
              style={{
                width: 38,
                height: 38,
                borderRadius: 8,
                background: B,
                color: "#fff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 23,
                fontWeight: 500,
              }}
            >
              S
            </div>
            Shakshi Patel
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                fontSize: 19,
                letterSpacing: 2.4,
                color: "#6c717f",
                marginBottom: 26,
              }}
            >
              <div style={{ width: 10, height: 10, borderRadius: 2, background: B }} />
              AI ENGINEER · LUCKNOW, INDIA
            </div>
            <div style={{ display: "flex", flexDirection: "column", fontSize: 66, fontWeight: 300, lineHeight: 1.04, letterSpacing: -2.6 }}>
              <span>I build AI systems, and</span>
              <span>the tests that</span>
              <span style={{ color: B }}>keep them honest.</span>
            </div>
          </div>

          <div style={{ display: "flex", gap: 40, fontSize: 21, color: "#6c717f" }}>
            <span>Co-founder, FynoLabs</span>
            <span>100+ Terminal-Bench tasks</span>
            <span style={{ color: B }}>shakshi.fynolabs.si</span>
          </div>
        </div>

        <div
          style={{
            width: 330,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "#f5f6f8",
            borderRadius: 32,
          }}
        >
          <div style={{ display: "flex", flexWrap: "wrap", width: 220, gap: 16 }}>
            {Array.from({ length: 16 }, (_, i) => (
              <div
                key={i}
                style={{
                  width: 43,
                  height: 43,
                  borderRadius: 7,
                  background: passes.has(i) ? B : "#ffffff",
                  border: `1.5px solid ${passes.has(i) ? B : G}`,
                }}
              />
            ))}
          </div>
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
