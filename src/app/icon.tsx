import { ImageResponse } from "next/og";

export const size = {
  width: 64,
  height: 64,
};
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
          borderRadius: "16px",
          background: "linear-gradient(135deg, #06020B 0%, #291153 55%, #5521A0 100%)",
          border: "2px solid #A452A1",
          color: "#F6EFFA",
          fontSize: 24,
          fontWeight: 700,
          letterSpacing: "1px",
        }}
      >
        GSS
      </div>
    ),
    { ...size }
  );
}
