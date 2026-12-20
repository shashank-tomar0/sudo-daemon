import { ImageResponse } from "next/og"
import { profile } from "@/lib/content/profile"

export const size = { width: 1200, height: 630 }
export const alt = profile.name
export const contentType = "image/png"

export default function Preview() {
  return new ImageResponse(
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", width: "100%", height: "100%", padding: 100, color: "#fafafa", background: "#111" }}>
      <div style={{ fontSize: 96 }}>{profile.name}</div>
      <div style={{ fontSize: 40, color: "#bbb" }}>{profile.title}</div>
    </div>,
    size
  )
}
