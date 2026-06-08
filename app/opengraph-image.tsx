import { ImageResponse } from "next/og";
import { SITE_NAME } from "@/lib/constants";

export const alt = `${SITE_NAME} — eyeglass repair in Edmonton, Alberta`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          background: "linear-gradient(135deg, #01599f 0%, #0070c4 50%, #0c8ee6 100%)",
          padding: "64px",
          color: "white",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div
          style={{
            fontSize: 28,
            fontWeight: 600,
            opacity: 0.9,
            marginBottom: 16,
          }}
        >
          Edmonton, Alberta
        </div>
        <div
          style={{
            fontSize: 64,
            fontWeight: 800,
            lineHeight: 1.1,
            maxWidth: 900,
          }}
        >
          Eyeglass Repair Edmonton
        </div>
        <div
          style={{
            fontSize: 32,
            marginTop: 24,
            opacity: 0.95,
            maxWidth: 800,
            lineHeight: 1.4,
          }}
        >
          Glasses · Sunglasses · Frame & Eyewear Repair
        </div>
      </div>
    ),
    { ...size }
  );
}
