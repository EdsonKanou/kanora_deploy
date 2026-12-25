import { ImageResponse } from "next/og";

export const alt = "KANORA, studio branding, web et IA";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#4a3aed", color: "#fff", padding: 80 }}>
        <div style={{ fontSize: 190, letterSpacing: -8, lineHeight: 1 }}>KANORA</div>
        <div style={{ display: "flex", alignSelf: "flex-start", background: "#ffd21f", color: "#14111f", fontSize: 44, padding: "20px 36px", borderRadius: 60 }}>
          Branding, web et IA. Paris · Yaoundé
        </div>
      </div>
    ),
    size
  );
}
