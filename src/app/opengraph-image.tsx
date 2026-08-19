import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const alt = `${site.name} — ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Social card, rendered at the edge so it always matches the site copy. */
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
          background: "#0b0a09",
          backgroundImage:
            "radial-gradient(circle at 12% 8%, rgba(255,107,61,0.30), transparent 45%), radial-gradient(circle at 88% 92%, rgba(255,173,74,0.20), transparent 45%)",
          padding: 72,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              background: "#ff6b3d",
              color: "#fff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 26,
              fontWeight: 700,
            }}
          >
            PB
          </div>
          <div style={{ color: "#9c948a", fontSize: 26 }}>{site.url.replace("https://", "")}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ color: "#ff8a63", fontSize: 26, letterSpacing: 4, textTransform: "uppercase" }}>
            {site.role}
          </div>
          <div
            style={{
              color: "#f5f1ea",
              fontSize: 82,
              fontWeight: 700,
              letterSpacing: -3,
              marginTop: 18,
              lineHeight: 1.05,
            }}
          >
            I build fast, pixel-perfect
          </div>
          <div style={{ color: "#ff6b3d", fontSize: 82, fontWeight: 700, letterSpacing: -3, lineHeight: 1.05 }}>
            web products.
          </div>
        </div>

        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          {["React", "Next.js", "TypeScript", "Laravel", "WordPress", "Tailwind CSS"].map((tech) => (
            <div
              key={tech}
              style={{
                border: "1px solid #292420",
                background: "#16130f",
                color: "#9c948a",
                borderRadius: 999,
                padding: "10px 22px",
                fontSize: 24,
              }}
            >
              {tech}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
