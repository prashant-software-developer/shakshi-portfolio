import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { fonts } from "./og-font";

export const alt = "Shakshi Patel: software developer and AI evaluation specialist";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const photo = await readFile(join(process.cwd(), "public/shakshi-patel.jpg"));
const photoSrc = `data:image/jpeg;base64,${photo.toString("base64")}`;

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
        }}
      >
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "64px 56px 56px 72px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 24, fontWeight: 400 }}>
            <div
              style={{
                width: 36,
                height: 36,
                background: "#205ff3",
                color: "#fff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 22,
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
                fontSize: 18,
                letterSpacing: 2,
                textTransform: "uppercase",
                color: "#6c717f",
                marginBottom: 22,
              }}
            >
              <div style={{ width: 10, height: 10, background: "#205ff3" }} />
              Software developer · AI evaluation
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                fontSize: 64,
                fontWeight: 300,
                lineHeight: 1.04,
                letterSpacing: -2.4,
              }}
            >
              <span>I build software and help</span>
              <span>
                AI models <span style={{ color: "#205ff3", marginLeft: 16 }}>write it better.</span>
              </span>
            </div>
          </div>

          <div style={{ display: "flex", gap: 36, fontSize: 20, color: "#6c717f" }}>
            <span>Co-founder, FynoLabs</span>
            <span>100+ Terminal-Bench tasks</span>
            <span style={{ color: "#205ff3" }}>shakshi.fynolabs.si</span>
          </div>
        </div>
        <div style={{ width: 400, height: "100%", display: "flex", background: "#f2f3f6" }}>
          <img src={photoSrc} width={400} height={630} style={{ objectFit: "cover" }} alt="" />
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
