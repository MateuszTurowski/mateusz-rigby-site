import { ImageResponse } from "next/og";

export const alt = "Mateusz Turowski: E-commerce Product Lead dla Rigby";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#090909",
          color: "#ffffff",
          padding: "56px 64px",
          border: "1px solid #1b1b1b",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid #1b1b1b",
            paddingBottom: "24px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              background: "#014223",
              border: "1px solid #0a8b48",
              color: "#3bed8f",
              padding: "8px 16px",
              fontSize: 18,
            }}
          >
            Przygotowane przez Mateusza Turowskiego dla zespołu Rigby
          </div>
          <div style={{ color: "#ffd64c", fontSize: 18 }}>2026</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div style={{ fontSize: 22, color: "#a3a3a3" }}>
            E-COMMERCE PRODUCT LEAD
          </div>
          <div
            style={{
              fontSize: 54,
              lineHeight: 1.15,
              fontWeight: 600,
              color: "#ffffff",
              maxWidth: "980px",
            }}
          >
            Od „coś się zmieniło” do decyzji, którą klient rozumie.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #1b1b1b",
            paddingTop: "24px",
            fontSize: 20,
            color: "#d4d4d4",
          }}
        >
          <div style={{ display: "flex", gap: "28px" }}>
            <span style={{ color: "#3bed8f" }}>29 krajów</span>
            <span>kilka mln zł budżetu rocznie</span>
            <span>3 platformy e-commerce</span>
          </div>
          <div
            style={{
              background: "#ffffff",
              color: "#090909",
              padding: "10px 22px",
              fontSize: 18,
              fontWeight: 600,
            }}
          >
            Symulacja + Plan 90 dni →
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
