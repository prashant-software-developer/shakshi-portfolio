import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#ffffff",
      }}
    >
      <svg width="132" height="132" viewBox="0 0 32 32">
        <path
          d="M16 3.2 28.8 16 16 28.8 3.2 16Z"
          fill="none"
          stroke="#191c24"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path d="M16 10.4 21.6 16 16 21.6 10.4 16Z" fill="#205ff3" />
      </svg>
    </div>,
    size,
  );
}
