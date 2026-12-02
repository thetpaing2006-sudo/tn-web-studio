import { createServer, loadEnv } from "vite";
import React from "react";
import { renderToString } from "react-dom/server";
import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outputHtml = path.join(projectRoot, "dist", "public", "index.html");
const socialImage = "https://files.manuscdn.com/user_upload_by_module/session_file/310519663628560952/CofyESdwNdvZZFEq.png";

function getConfiguredOrigin() {
  const env = loadEnv("production", projectRoot, "VITE_");
  const input = (env.VITE_PUBLIC_SITE_URL || process.env.VITE_PUBLIC_SITE_URL || "").trim();
  if (!input) return "";
  try {
    const url = new URL(input);
    if (url.protocol !== "https:" || url.username || url.password || url.search || url.hash) {
      throw new Error("The public site origin must be an HTTPS URL without credentials, query, or fragment.");
    }
    return url.origin;
  } catch (error) {
    throw new Error(`Invalid VITE_PUBLIC_SITE_URL: ${error.message}`);
  }
}

const origin = getConfiguredOrigin();
const vite = await createServer({
  configFile: path.join(projectRoot, "vite.config.ts"),
  appType: "custom",
  logLevel: "error",
  server: { middlewareMode: true },
});

try {
  const [{ default: Home }, { ThemeProvider }] = await Promise.all([
    vite.ssrLoadModule("/src/pages/Home.tsx"),
    vite.ssrLoadModule("/src/contexts/ThemeContext.tsx"),
  ]);
  const body = renderToString(
    React.createElement(
      ThemeProvider,
      { defaultTheme: "light", switchable: true },
      React.createElement(Home),
    ),
  );
  let html = await readFile(outputHtml, "utf8");
  const rootPattern = /<div id="root"><\/div>/;
  if (!rootPattern.test(html)) throw new Error("Could not locate the website root in the generated HTML.");
  html = html.replace(rootPattern, `<div id="root">${body}</div>`);

  const canonicalUrl = origin ? `${origin}/` : "";
  const metadata = [
    `<meta property="og:image" content="${socialImage}" />`,
    `<meta property="og:image:alt" content="T&N Web Studio — Thoughtful websites, made around you" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:image" content="${socialImage}" />`,
    canonicalUrl ? `<link rel="canonical" href="${canonicalUrl}" />` : "",
    canonicalUrl ? `<meta property="og:url" content="${canonicalUrl}" />` : "",
  ].filter(Boolean).join("\n    ");
  html = html.replace("</head>", `    ${metadata}\n  </head>`);
  await writeFile(outputHtml, html);
  console.log(`Prerendered the public home page${canonicalUrl ? ` for ${canonicalUrl}` : " (canonical URL omitted until a public origin is configured)"}.`);
} finally {
  await vite.close();
}
