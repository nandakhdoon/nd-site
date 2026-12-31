import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";

const rootDir = process.cwd();
const distDir = path.join(rootDir, "dist");
const templateHtml = readFileSync(path.join(distDir, "index.html"), "utf-8");
const doctors = JSON.parse(
  readFileSync(path.join(rootDir, "src", "data", "doctors.json"), "utf-8")
);

function escapeHtmlAttr(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function replaceRequired(html, pattern, replacement, label) {
  if (!pattern.test(html)) {
    throw new Error(`generate-doctor-pages: could not find ${label} in dist/index.html`);
  }
  return html.replace(pattern, replacement);
}

function renderPage(title, description) {
  const safeTitle = escapeHtmlAttr(title);
  const safeDescription = escapeHtmlAttr(description);
  let html = templateHtml;

  html = replaceRequired(
    html,
    /<title>[\s\S]*?<\/title>/,
    `<title>${safeTitle}</title>`,
    "<title>"
  );
  html = replaceRequired(
    html,
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${safeDescription}" />`,
    'meta[name="description"]'
  );
  html = replaceRequired(
    html,
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:title" content="${safeTitle}" />`,
    'meta[property="og:title"]'
  );
  html = replaceRequired(
    html,
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:description" content="${safeDescription}" />`,
    'meta[property="og:description"]'
  );

  return html;
}

for (const doctor of doctors) {
  const pageTitle = `${doctor.name} | ${doctor.role} | دندانپزشکی نن‌دخدون`;
  const html = renderPage(pageTitle, doctor.seoDescription);
  const doctorDir = path.join(distDir, "doctors", doctor.slug);
  mkdirSync(doctorDir, { recursive: true });
  writeFileSync(path.join(doctorDir, "index.html"), html, "utf-8");
}

const careTitle = "مراقبت‌های درمانی | اینفوگرافیک راهنمای بیمار | دندانپزشکی نن‌دخدون";
const careDescription =
  "راهنمای تصویری و اینفوگرافیک مراقبت‌های پس از جراحی دهان، درمان ریشه، کشیدن دندان کودکان، وارنیش فلوراید، روکش دندان شیری و پرکردگی آمالگام در کلینیک نن‌دخدون.";
const careDir = path.join(distDir, "care");
mkdirSync(careDir, { recursive: true });
writeFileSync(path.join(careDir, "index.html"), renderPage(careTitle, careDescription), "utf-8");

writeFileSync(path.join(distDir, "404.html"), templateHtml, "utf-8");

const hasCustomBase = Boolean(process.env.GITHUB_PAGES_BASE?.trim());
if (!hasCustomBase) {
  const readyDir = path.join(rootDir, "ready");
  rmSync(readyDir, { recursive: true, force: true });
  cpSync(distDir, readyDir, { recursive: true });
  console.log(
    `Generated ${doctors.length} static doctor pages, dist/care/index.html, dist/404.html, and synced /ready`
  );
} else {
  console.log(
    `Generated ${doctors.length} static doctor pages, dist/care/index.html, and dist/404.html`
  );
}
