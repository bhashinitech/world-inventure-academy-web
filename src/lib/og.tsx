import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "./site";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

const ink = "#1e2850";
const ruleRed = "#e7909b";
const ruleBlue = "#a9c4e4";

/**
 * Share card: the academy emblem beside the page title, on copybook ruling.
 * 1200 x 630 PNG, which WhatsApp, Facebook, LinkedIn and X all accept.
 */
export async function ogImage(title: string, subtitle: string) {
  const logo = await readFile(join(process.cwd(), "public/images/logo.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  const rule = (color: string) => (
    <div style={{ height: 3, width: "100%", background: color }} />
  );

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#fdfdf8",
          color: ink,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 22, paddingTop: 44 }}>
          {rule(ruleRed)}
          {rule(ruleBlue)}
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 56,
            padding: "0 72px",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={logoSrc}
            alt=""
            width={300}
            height={300}
            style={{ borderRadius: 150, flexShrink: 0 }}
          />
          <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
            <div style={{ fontSize: 30, color: "#1379b0", fontWeight: 700 }}>
              {site.name}
            </div>
            <div
              style={{
                marginTop: 14,
                fontSize: title.length > 34 ? 60 : 74,
                fontWeight: 700,
                lineHeight: 1.08,
                letterSpacing: -1.5,
              }}
            >
              {title}
            </div>
            <div
              style={{
                marginTop: 22,
                fontSize: 32,
                lineHeight: 1.3,
                color: "#4d567a",
              }}
            >
              {subtitle}
            </div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22, paddingBottom: 44 }}>
          {rule(ruleBlue)}
          {rule(ruleRed)}
        </div>
      </div>
    ),
    ogSize,
  );
}
