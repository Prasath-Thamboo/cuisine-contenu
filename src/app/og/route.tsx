import { ImageResponse } from "next/og";
import type { NextRequest } from "next/server";

/** Génère les images Open Graph (1200×630) aux couleurs du site : /og?title=...&subtitle=... */
export function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const title = (searchParams.get("title") ?? "Cuisine&Contenu").slice(0, 90);
  const subtitle = (searchParams.get("subtitle") ?? "L'agence web 100 % restauration").slice(
    0,
    140,
  );

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        background: "linear-gradient(160deg, #8DB9F0 0%, #E9E8F8 55%, #F5B69E 100%)",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ display: "flex", fontSize: 40, fontWeight: 800, color: "#2F2D5F" }}>
        Cuisine<span style={{ color: "#F5B69E", fontStyle: "italic" }}>&amp;</span>Contenu
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          padding: 48,
          borderRadius: 40,
          background: "rgba(255,255,255,0.72)",
          border: "2px solid rgba(255,255,255,0.9)",
        }}
      >
        <div style={{ fontSize: 22, letterSpacing: 6, color: "#4B4878", fontWeight: 700 }}>
          AGENCE WEB · RESTAURATION
        </div>
        <div
          style={{
            marginTop: 18,
            fontSize: title.length > 45 ? 56 : 68,
            fontWeight: 800,
            color: "#2F2D5F",
            lineHeight: 1.05,
          }}
        >
          {title}
        </div>
        <div style={{ marginTop: 20, fontSize: 28, color: "#4B4878", lineHeight: 1.35 }}>
          {subtitle}
        </div>
      </div>
    </div>,
    { width: 1200, height: 630 },
  );
}
