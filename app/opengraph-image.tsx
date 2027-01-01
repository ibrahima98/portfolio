import { profil } from "@/lib/portfolio";
import { ImageResponse } from "next/og";

export const alt = `${profil.nom} — ${profil.titre}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#0f4c81",
          color: "#ffffff",
        }}
      >
        <div style={{ fontSize: 72, fontWeight: 700 }}>{profil.nom}</div>
        <div style={{ fontSize: 38, marginTop: 20, opacity: 0.9 }}>{profil.titre}</div>
        <div style={{ fontSize: 28, marginTop: 48, opacity: 0.75 }}>
          {`Atos Sénégal · Applications iOS et Android · ${profil.ville}`}
        </div>
      </div>
    ),
    size
  );
}
