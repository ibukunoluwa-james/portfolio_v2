import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Ibukunoluwa James — Software Engineer";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0a0a09",
          padding: "72px 80px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 10,
              background: "#f1f0ec",
              color: "#0a0a09",
              fontSize: 20,
              fontWeight: 700,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            IJ
          </div>
          <div style={{ fontSize: 22, color: "#9c9a94", letterSpacing: 2 }}>
            SOFTWARE ENGINEER
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              fontSize: 82,
              fontWeight: 700,
              color: "#f1f0ec",
              lineHeight: 1.05,
              letterSpacing: -3,
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span>Ibukunoluwa</span>
            <span style={{ color: "#f1f0ec" }}>James</span>
          </div>
          <div style={{ fontSize: 30, color: "#9c9a94", maxWidth: 900 }}>
            Append-only ledgers, idempotent settlement, HMAC-verified webhooks.
          </div>
        </div>

        <div
          style={{ display: "flex", gap: 40, fontSize: 22, color: "#9c9a94" }}
        >
          <div style={{ display: "flex" }}>8 currencies settled</div>
          <div style={{ display: "flex" }}>6 tax regimes</div>
          <div style={{ display: "flex" }}>
            &lt;200ms under downstream failure
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
