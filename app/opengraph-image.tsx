import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "#F7F3EE",
        border: "18px solid #C6AD8F",
      }}
    >
      <div style={{ fontSize: 76, fontFamily: "Georgia, serif", color: "#211C19" }}>
        Alexandra Make Up
      </div>
      <div style={{ marginTop: 24, fontSize: 30, color: "#8F8073", letterSpacing: 4 }}>
        MACHIAJ PROFESIONAL &amp; CURSURI DE MAKE-UP · RÂMNICU VÂLCEA
      </div>
    </div>,
    { ...size },
  );
}
