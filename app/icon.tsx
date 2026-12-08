import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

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
          // Literal hex: CSS custom properties aren't available inside
          // ImageResponse. Matches --color-accent-strong.
          background: "#141413",
          borderRadius: 6,
        }}
      >
        <span
          style={{
            fontSize: 14,
            fontWeight: 700,
            color: "#f1f0ec",
            letterSpacing: "-0.5px",
            fontFamily: "sans-serif",
          }}
        >
          IJ
        </span>
      </div>
    ),
    { ...size }
  );
}
