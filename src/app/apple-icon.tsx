import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

/**
 * 180x180 PNG Apple Touch Icon for iOS Safari / home screen bookmarks.
 */
export default function AppleIcon() {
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
          fontFamily: "sans-serif",
          fontWeight: 800,
          fontSize: 84,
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
