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
        background: "#211C19",
        color: "#F7F3EE",
        fontSize: 92,
        fontFamily: "Georgia, serif",
      }}
    >
      A
    </div>,
    { ...size },
  );
}
