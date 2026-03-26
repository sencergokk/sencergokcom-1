import { ImageResponse } from "next/og"

export const alt = "Sencer Gök — Frontend ve mobil yazılım geliştirici"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          background:
            "linear-gradient(152deg, #0c0a09 0%, #1c1917 42%, #44403c 100%)",
          padding: 72,
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -120,
            right: -80,
            width: 480,
            height: 480,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(212,165,116,0.35) 0%, transparent 70%)",
            filter: "blur(2px)",
          }}
        />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 20,
            maxWidth: 900,
          }}
        >
          <span
            style={{
              fontSize: 26,
              letterSpacing: "0.28em",
              textTransform: "uppercase",
              color: "#a8a29e",
              fontWeight: 500,
            }}
          >
            Frontend · Mobil · Ürün
          </span>
          <span
            style={{
              fontSize: 76,
              fontWeight: 600,
              color: "#fafaf9",
              lineHeight: 1.05,
              letterSpacing: "-0.02em",
            }}
          >
            Sencer Gök
          </span>
          <span
            style={{
              fontSize: 30,
              color: "#d6d3d1",
              lineHeight: 1.45,
              fontWeight: 400,
            }}
          >
            {
              "Web ve mobil uygulama · Next.js, Java Spring Boot, SwiftUI · App Store'da yayınlanan ürünler"
            }
          </span>
        </div>
        <div
          style={{
            position: "absolute",
            bottom: 48,
            left: 72,
            right: 72,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 22,
            color: "#78716c",
          }}
        >
          <span>sencergok.com</span>
          <span>Ankara · Türkiye</span>
        </div>
      </div>
    ),
    { ...size }
  )
}
