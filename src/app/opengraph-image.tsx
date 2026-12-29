import { ImageResponse } from "next/og";

export const alt = "Geetha Sri Singireddy | AI/ML Engineer & Software Developer";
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
          padding: "64px",
          backgroundColor: "#06020B",
          backgroundImage:
            "radial-gradient(circle at 80% 20%, rgba(164, 82, 161, 0.35), transparent 45%), radial-gradient(circle at 20% 80%, rgba(85, 33, 160, 0.45), transparent 50%)",
          color: "#D5C5DC",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              padding: "10px 20px",
              borderRadius: "999px",
              border: "1px solid rgba(164, 82, 161, 0.45)",
              background: "rgba(41, 17, 83, 0.55)",
              color: "#FFFFFF",
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: "3px",
            }}
          >
            GSS
          </div>
          <div
            style={{
              padding: "10px 22px",
              borderRadius: "999px",
              border: "1px solid rgba(213, 197, 220, 0.2)",
              background: "rgba(96, 42, 58, 0.45)",
              color: "#F3ECF7",
              fontSize: 18,
            }}
          >
            Open to Opportunities
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ fontSize: 64, fontWeight: 700, color: "#FFFFFF", lineHeight: 1.1 }}>
            Geetha Sri Singireddy
          </div>
          <div style={{ fontSize: 30, color: "#D5C5DC" }}>
            AI & Machine Learning Undergraduate · Software Developer · Generative AI
          </div>
          <div style={{ fontSize: 22, color: "#A452A1" }}>
            PhishSense-X · Dear Diary AI · MENTO · ServiceNow CSA & CAD
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 20,
            color: "#D5C5DC",
            borderTop: "1px solid rgba(213, 197, 220, 0.15)",
            paddingTop: "24px",
          }}
        >
          <span>Seshadri Rao Gudlavalleru Engineering College (2023–2027)</span>
          <span>CGPA: 8.69 / 10</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
