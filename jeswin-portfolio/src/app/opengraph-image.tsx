import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = `${profile.name}, ${profile.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Social preview card, generated at build time. */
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
          padding: "72px 80px",
          background: "#0B1020",
          backgroundImage:
            "radial-gradient(circle at 15% 0%, rgba(79,140,255,0.30), transparent 45%), radial-gradient(circle at 95% 90%, rgba(155,123,255,0.25), transparent 45%)",
          color: "#EAF0FA",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 76,
              height: 76,
              borderRadius: 18,
              border: "2px solid #2A3852",
              background: "#182238",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 30,
              fontWeight: 700,
              color: "#8FB4FF",
            }}
          >
            {"</>"}
          </div>
          <div style={{ display: "flex", fontSize: 26, color: "#A9B4C7" }}>{profile.title} · Mumbai, India</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 700, letterSpacing: -3, lineHeight: 1.05 }}>{profile.name}</div>
          <div style={{ display: "flex", fontSize: 38, color: "#A9B4C7", marginTop: 18 }}>
            Building ideas into digital experiences.
          </div>
        </div>
        <div style={{ display: "flex", gap: 14, fontSize: 24 }}>
          {["Backend", "Full-Stack", "Web", "Data Analytics"].map((t) => (
            <div
              key={t}
              style={{
                display: "flex",
                padding: "10px 20px",
                borderRadius: 999,
                border: "1.5px solid #2A3852",
                background: "#121A2B",
                color: "#C4D4F5",
              }}
            >
              {t}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
