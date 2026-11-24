import { ImageResponse } from "next/og";

export const alt = "Joseph Gitau Chege — Systems that stay up";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0A0B0A",
          color: "#F2F4EC",
          fontFamily: "Permanent Marker, cursive",
          padding: "56px 64px",
          position: "relative",
        }}
      >
        {/* Corner accents */}
        <div style={{ position: "absolute", top: 32, left: 32, width: 2, height: 64, background: "#C8FF00" }} />
        <div style={{ position: "absolute", top: 32, left: 32, width: 64, height: 2, background: "#C8FF00" }} />
        <div style={{ position: "absolute", bottom: 32, right: 32, width: 2, height: 64, background: "#4E6200" }} />
        <div style={{ position: "absolute", bottom: 32, right: 32, width: 64, height: 2, background: "#4E6200" }} />

        {/* Header rail */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div
            style={{
              display: "flex",
              fontSize: 20,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "#F2F4EC",
            }}
          >
            Mfalme·0
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 14,
              letterSpacing: "0.2em",
              color: "#8F9486",
              textTransform: "uppercase",
            }}
          >
            Senior Backend Engineer
          </div>
        </div>

        {/* Headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div
            style={{
              display: "flex",
              fontSize: 16,
              letterSpacing: "0.2em",
              color: "#C8FF00",
              textTransform: "uppercase",
            }}
          >
            Systems that stay up
          </div>
          <div style={{ fontSize: 96, lineHeight: 0.95, textTransform: "uppercase" }}>
            Joseph Gitau Chege
          </div>
          <div style={{ fontSize: 96, lineHeight: 0.95, textTransform: "uppercase" }}>
            Nairobi
          </div>
        </div>

        {/* Footer rail */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", borderTop: "1px solid #262A22", paddingTop: 24 }}>
          <div style={{ fontSize: 14, letterSpacing: "0.14em", color: "#8F9486", textTransform: "uppercase" }}>
            Hire me · Work with me
          </div>
          <div style={{ fontSize: 14, letterSpacing: "0.14em", color: "#F2F4EC" }}>
            gitau.vercel.app
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}