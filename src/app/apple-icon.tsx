import { ImageResponse } from "next/og";
import { fonts } from "./og-font";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default async function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#205ff3",
          color: "#ffffff",
          fontFamily: "Inter Tight",
          fontWeight: 400,
          fontSize: 112,
          lineHeight: 1,
          paddingBottom: 8,
        }}
      >
        S
      </div>
    ),
    { ...size, fonts },
  );
}
