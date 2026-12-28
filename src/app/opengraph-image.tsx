import { ImageResponse } from "next/og";

export const alt = "HeadwayBrew — Pesan Kopi Lebih Cepat Tanpa Antre";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

/**
 * 1200x630 OpenGraph / Google Share preview card in the warm-stone
 * editorial theme.
 */
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#FAF8F5",
          color: "#141413",
          padding: "64px 72px",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top Brand Row */}
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: 14,
              backgroundColor: "#141413",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 24,
              fontWeight: 800,
              letterSpacing: -1,
              color: "#FAF8F5",
            }}
          >
            <span>hb</span>
            <span style={{ color: "#F59E0B" }}>.</span>
          </div>
          <div style={{ fontSize: 28, fontWeight: 700, letterSpacing: -0.5 }}>
            HeadwayBrew
          </div>
        </div>

        {/* Center Editorial Headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              fontSize: 68,
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: -2,
              maxWidth: 960,
            }}
          >
            Pesan kopi lebih cepat untuk penikmat &amp; barista.
          </div>
          <div
            style={{
              fontSize: 28,
              color: "#5C5A55",
              lineHeight: 1.4,
              maxWidth: 880,
            }}
          >
            Cek estimasi antrean real-time, bayar QRIS 0% komisi, dan ambil
            pesanan pakai PIN 4 digit.
          </div>
        </div>

        {/* Bottom Feature Pills */}
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div
            style={{
              backgroundColor: "#141413",
              color: "#FAF8F5",
              padding: "10px 22px",
              borderRadius: 999,
              fontSize: 20,
              fontWeight: 600,
            }}
          >
            0% Komisi
          </div>
          <div
            style={{
              backgroundColor: "#EFECE5",
              color: "#141413",
              padding: "10px 22px",
              borderRadius: 999,
              fontSize: 20,
              fontWeight: 600,
            }}
          >
            Antrean Live
          </div>
          <div
            style={{
              backgroundColor: "#EFECE5",
              color: "#141413",
              padding: "10px 22px",
              borderRadius: 999,
              fontSize: 20,
              fontWeight: 600,
            }}
          >
            PIN 4 Digit
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
