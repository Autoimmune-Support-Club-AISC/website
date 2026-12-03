import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #EAE0D7 0%, #F5F0EB 55%, #E4B8A2 100%)",
          color: "#4A3F35",
          padding: "64px",
          textAlign: "center",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            fontSize: 22,
            letterSpacing: "0.24em",
            textTransform: "uppercase",
            color: "#C4815F",
            marginBottom: 24,
            fontFamily: "sans-serif",
            fontWeight: 600,
          }}
        >
          Autoimmune Support Club (AUSO)
        </div>
        <div
          style={{
            fontSize: 64,
            lineHeight: 1.15,
            fontWeight: 700,
            maxWidth: 920,
            marginBottom: 28,
          }}
        >
          All we ask for is to be heard.
        </div>
        <div
          style={{
            fontSize: 26,
            color: "#6B5D50",
            maxWidth: 820,
            lineHeight: 1.45,
            fontFamily: "sans-serif",
          }}
        >
          A global, community-driven peer support space for people living with
          autoimmune diseases and chronic illnesses (formerly AISC).
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
