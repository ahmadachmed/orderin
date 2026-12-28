import { ImageResponse } from "next/og";

export const size = {
  width: 192,
  height: 192,
};

export const contentType = "image/png";

/**
 * 192x192 PNG icon (multiple of 48x48) for Google Search Favicon crawler.
 * Matches the T1 "hb." typography mark in src/app/icon.svg.
 */
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#141413",
          borderRadius: 44,
          fontFamily: "sans-serif",
          fontWeight: 800,
          fontSize: 88,
          letterSpacing: -4,
          color: "#FAF8F5",
        }}
      >
        <span>hb</span>
        <span style={{ color: "#F59E0B" }}>.</span>
      </div>
    ),
    { ...size }
  );
}
