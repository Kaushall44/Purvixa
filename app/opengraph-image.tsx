import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Purvixa Presence — Websites & Google presence for local businesses";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const logoBytes = await readFile(join(process.cwd(), "public", "logo-p-green-dark-transparent.png"));
  const logo = `data:image/png;base64,${logoBytes.toString("base64")}`;
  return new ImageResponse(<div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: "80px", background: "#0a241a", color: "#ffffff", fontFamily: "Arial" }}><div style={{ display: "flex", alignItems: "center", gap: 22 }}><img src={logo} width="96" height="96" /><span style={{ fontSize: 38, color: "#b5e6cb" }}>Purvixa</span></div><div style={{ marginTop: 48, fontSize: 68, fontWeight: 700 }}>Purvixa Presence</div><div style={{ marginTop: 20, fontSize: 34, color: "#b5e6cb" }}>Websites &amp; Google presence for local businesses</div></div>, size);
}
