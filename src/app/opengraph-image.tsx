import { ImageResponse } from "next/og";
import { SITE_DOMAIN } from "@/lib/site";

export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "space-between",
          backgroundColor: "#0B2910",
          backgroundImage:
            "radial-gradient(circle at 85% 15%, rgba(183, 239, 92, 0.22) 0%, transparent 60%)",
          padding: "70px 80px",
          color: "#ffffff",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              fontSize: 48,
              fontWeight: 800,
              letterSpacing: "-0.03em",
              color: "#ffffff",
              display: "flex",
              alignItems: "baseline",
            }}
          >
            <span>GrowX</span>
            <span
              style={{
                fontSize: 16,
                letterSpacing: "0.35em",
                color: "#B7EF5C",
                marginLeft: "10px",
                fontWeight: 700,
              }}
            >
              MEDIA
            </span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            maxWidth: "920px",
          }}
        >
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              fontSize: 68,
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: "-0.04em",
              color: "#ffffff",
            }}
          >
            <span style={{ marginRight: "16px" }}>We make brands look better.</span>
            <span style={{ color: "#B7EF5C" }}>Grow bigger.</span>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 26,
              color: "#CFE3D2",
              lineHeight: 1.4,
              fontWeight: 400,
            }}
          >
            <span>Websites, videos and ad campaigns that turn attention into inquiries.</span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            borderTop: "1px solid rgba(255, 255, 255, 0.15)",
            paddingTop: "24px",
            fontSize: 20,
            color: "#A2C4A7",
          }}
        >
          <div style={{ display: "flex" }}>
            <span>{SITE_DOMAIN} · Founded by Nitin Tailor</span>
          </div>
          <div style={{ display: "flex", color: "#B7EF5C", fontWeight: 600 }}>
            <span>Pan India</span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
