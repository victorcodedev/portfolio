import { ImageResponse } from "next/og"

export const runtime = "edge"
export const alt = "Software Developer Portfolio"
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = "image/png"

export default async function Image() {
  return new ImageResponse(
    <div
      style={{
        background: "linear-gradient(135deg, #0B0B12 0%, #1A1A2E 100%)",
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "system-ui",
      }}
    >
      <div
        style={{
          fontSize: 72,
          fontWeight: "bold",
          background: "linear-gradient(90deg, #6E3CBC 0%, #8B5CF6 50%, #A78BFA 100%)",
          backgroundClip: "text",
          color: "transparent",
          marginBottom: 20,
        }}
      >
        Software Developer
      </div>
      <div
        style={{
          fontSize: 32,
          color: "#A78BFA",
          textAlign: "center",
          maxWidth: 800,
        }}
      >
        Backend Specialist | TypeScript • NestJS • Java • Spring Boot
      </div>
    </div>,
    {
      ...size,
    },
  )
}
