import { ImageResponse } from "next/og";

import { person } from "@/data/site";

export const alt = `${person.name} — AI Engineer & Software Engineer`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Generated at build time. Deliberately typographic — a screenshot at this
 * size is unreadable in a link preview, and the point of the card is the
 * name and the role.
 */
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
          padding: 72,
          background:
            "linear-gradient(135deg, #ffffff 0%, #f8fafc 55%, #eef2ff 100%)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 16,
              background: "#0f172a",
              color: "white",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 20,
              fontWeight: 600,
              letterSpacing: -0.5,
            }}
          >
            MI
          </div>
          <div
            style={{
              fontSize: 20,
              letterSpacing: 4,
              textTransform: "uppercase",
              color: "#64748b",
            }}
          >
            AI Engineer · Software Engineer
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 76,
              fontWeight: 700,
              letterSpacing: -2.5,
              lineHeight: 1.02,
              color: "#0f172a",
            }}
          >
            Building intelligent systems
          </div>
          <div
            style={{
              fontSize: 76,
              fontWeight: 700,
              letterSpacing: -2.5,
              lineHeight: 1.02,
              background: "linear-gradient(100deg,#2563eb,#7c3aed 60%,#06b6d4)",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            &amp; premium digital products.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #e2e8f0",
            paddingTop: 28,
            fontSize: 24,
            color: "#334155",
          }}
        >
          <div style={{ fontWeight: 600 }}>{person.name}</div>
          <div style={{ color: "#94a3b8", fontSize: 20 }}>
            3+ years · Machine Learning · Deep Learning · Software
          </div>
        </div>
      </div>
    ),
    size,
  );
}
