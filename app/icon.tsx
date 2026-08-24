import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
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
          background: "#1A1A1A",
          border: "3px solid #D4AF37",
          borderRadius: 14,
          boxSizing: "border-box",
        }}
      >
        <span
          style={{
            color: "#D4AF37",
            fontSize: 34,
            fontWeight: 800,
            letterSpacing: -1,
            fontFamily: "Arial, Helvetica, sans-serif",
          }}
        >
          H
        </span>
      </div>
    ),
    size
  );
}
