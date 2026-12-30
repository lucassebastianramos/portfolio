// Regenerates the resume PDFs and the social/app images from the running site.
// Usage: npm run build && npm run start, then: node scripts/render-assets.mjs [baseUrl]
// With CV_PHONE set, it only writes resumes that include that number, to private/ (gitignored).
// Requires Playwright with Chromium (not a project dependency).
import { createRequire } from "node:module";
import { mkdirSync, readFileSync } from "node:fs";

const { chromium } = createRequire(import.meta.url)("playwright");
const base = process.argv[2] ?? "http://localhost:3000";
const root = new URL("..", import.meta.url).pathname;
const phone = process.env.CV_PHONE;
const pdfDir = `${root}${phone ? "private" : "public"}`;
if (phone) mkdirSync(pdfDir, { recursive: true });

const browser = await chromium.launch();

for (const lang of ["es", "en"]) {
  const page = await browser.newPage();
  await page.goto(`${base}/cv?lang=${lang}`);
  await page.locator(`html[lang="${lang}"]`).waitFor({ state: "attached" });
  await page.evaluate(() => document.fonts.ready);
  await page.emulateMedia({ media: "print" });
  await page.setViewportSize({ width: 794, height: 1123 });
  // The PDF takes its title from the document.
  await page.evaluate((t) => (document.title = t), lang === "es" ? "CV de Lucas Sebastián Ramos" : "Lucas Sebastián Ramos, resume");
  if (phone) {
    await page.evaluate((number) => {
      const email = document.querySelector('.cv-sheet a[href^="mailto:"]').closest("li");
      const item = email.cloneNode(true);
      const link = item.querySelector("a");
      link.href = `tel:${number.replace(/[^+\d]/g, "")}`;
      link.textContent = number;
      email.after(item);
    }, phone);
  }
  const overflow = await page
    .locator(".cv-sheet")
    .evaluate((el) => el.scrollHeight - el.clientHeight);
  if (overflow > 0) throw new Error(`Resume (${lang}) overflows one page by ${overflow}px`);
  await page.pdf({
    path: `${pdfDir}/CV-Lucas-Sebastian-Ramos-${lang.toUpperCase()}.pdf`,
    preferCSSPageSize: true,
    printBackground: true,
    tagged: true,
  });
  await page.close();
}

if (phone) {
  await browser.close();
  process.exit(0);
}

// Social image and app icon, drawn on the site itself so they share its font.
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.goto(base);
const shot = (name) =>
  `data:image/png;base64,${readFileSync(`${root}public/screenshots/${name}.png`).toString("base64")}`;

const draw = async (html, width, height, path) => {
  await page.setViewportSize({ width, height });
  await page.evaluate((markup) => {
    document.body.innerHTML = markup;
    document.documentElement.style.scrollbarGutter = "auto";
  }, html);
  await page.evaluate(() =>
    Promise.all([document.fonts.ready, ...[...document.images].map((img) => img.decode())])
  );
  await page.screenshot({ path, animations: "disabled" });
};

await draw(
  `<div style="position:fixed;inset:0;background:#f7f7f5;color:#111214;overflow:hidden">
    <div style="position:absolute;left:72px;top:0;bottom:0;width:500px;display:flex;flex-direction:column;justify-content:center">
      <div style="font-size:68px;line-height:1.04;font-weight:600;letter-spacing:-.035em">Lucas Sebastián Ramos</div>
      <div style="margin-top:26px;font-size:29px;line-height:1.3;white-space:nowrap;color:#4e525a">Desarrollador backend y full-stack</div>
      <div style="margin-top:44px;font-size:23px;font-weight:500;color:#0066cc">lucassramos.codekatzen.dev</div>
    </div>
    <img src="${shot("timbrarg")}" style="position:absolute;left:628px;top:56px;width:660px;max-width:none;border-radius:20px">
    <img src="${shot("estetica-javo")}" style="position:absolute;left:628px;top:486px;width:322px;max-width:none;border-radius:20px">
    <img src="${shot("tecnica7")}" style="position:absolute;left:966px;top:486px;width:322px;max-width:none;border-radius:20px">
  </div>`,
  1200,
  630,
  `${root}src/app/opengraph-image.png`
);

const icon = (size, radius) =>
  `<div style="position:fixed;inset:0;background:transparent"><div style="width:${size}px;height:${size}px;border-radius:${radius}px;background:#111214;color:#f7f7f5;display:flex;align-items:center;justify-content:center;font-weight:700;letter-spacing:-.05em;font-size:${size * 0.5}px">LR</div></div>`;
await draw(icon(180, 0), 180, 180, `${root}src/app/apple-icon.png`);

await browser.close();
