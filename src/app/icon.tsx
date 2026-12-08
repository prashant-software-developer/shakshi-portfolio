import { ImageResponse } from "next/og";
import { fonts } from "./og-font";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default async function Icon() {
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
          fontWeight: 500,
          fontSize: 44,
          lineHeight: 1,
          paddingBottom: 3,
        }}
      >
        S
      </div>
    ),
    { ...size, fonts },
  );
}
