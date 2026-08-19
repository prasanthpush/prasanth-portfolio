import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

/** Monogram favicon, generated at build time — no binary asset to keep in sync. */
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
          background: "linear-gradient(135deg, #ff6b3d 0%, #e2451b 100%)",
          color: "#fff",
          fontSize: 19,
          fontWeight: 700,
          borderRadius: 7,
          letterSpacing: -0.5,
        }}
      >
        PB
      </div>
    ),
    size,
  );
}
