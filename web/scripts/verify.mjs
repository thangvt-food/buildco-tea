import puppeteer from "puppeteer-core";

const URL = process.env.URL ?? "http://localhost:4173";
const CHROME = "/usr/bin/google-chrome";

const viewports = [
  { width: 1440, height: 900, name: "desktop" },
  { width: 1280, height: 800, name: "laptop" },
  { width: 768, height: 900, name: "tablet" },
  { width: 375, height: 700, name: "mobile" },
];

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: "new",
  args: ["--no-sandbox", "--disable-gpu", "--hide-scrollbars"],
});

let failed = false;

for (const vp of viewports) {
  const page = await browser.newPage();
  await page.setViewport({ width: vp.width, height: vp.height, deviceScaleFactor: 1 });
  await page.goto(URL, { waitUntil: "networkidle0" });
  await page.evaluate(() => document.fonts.ready);
  const metrics = await page.evaluate(() => {
    const rect = (selector) => {
      const el = document.querySelector(selector);
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return { top: Math.round(r.top), bottom: Math.round(r.bottom), height: Math.round(r.height), width: Math.round(r.width) };
    };
    const heroTitle = document.querySelector(".hero__title");
    const overflowing = [...document.querySelectorAll("main *, footer *")]
      .filter((el) => {
        if (el.closest(".ticker, .compare__scroll, .hero__decor")) return false;
        if (el.matches(".hero__orbit, .final__orbit")) return false;
        if (el.ownerSVGElement) return false;
        const r = el.getBoundingClientRect();
        if (r.width === 0 || r.height === 0) return false;
        return r.right > innerWidth + 1 || r.left < -1;
      })
      .slice(0, 12)
      .map((el) => `${el.tagName.toLowerCase()}.${el.getAttribute("class") ?? ""} right=${Math.round(el.getBoundingClientRect().right)} in=${el.closest("section,header,footer")?.id || el.closest("section,header,footer")?.className || "?"}`);
    const clippedText = [...document.querySelectorAll("h1,h2,h3,p,span,strong,em,label,button,a,dt,dd")]
      .filter((el) => {
        const style = getComputedStyle(el);
        if (style.overflow === "visible" || style.overflowX === "visible") return false;
        if (el.closest(".ticker, .gallery__main, .gallery__thumb-img, .toast-viewport")) return false;
        return el.scrollHeight > el.clientHeight + 3 || el.scrollWidth > el.clientWidth + 3;
      })
      .slice(0, 12)
      .map((el) => `${el.tagName.toLowerCase()}.${String(el.className).split(" ")[0]} (${el.scrollWidth}x${el.scrollHeight} vs ${el.clientWidth}x${el.clientHeight})`);
    return {
      viewport: { w: innerWidth, h: innerHeight },
      docScrollWidth: document.documentElement.scrollWidth,
      horizontalOverflow: document.documentElement.scrollWidth > innerWidth + 1,
      hero: rect(".hero"),
      header: rect(".header"),
      heroTitle: rect(".hero__title"),
      heroTitleLines: heroTitle ? Math.round(heroTitle.getBoundingClientRect().height / parseFloat(getComputedStyle(heroTitle).lineHeight)) : null,
      heroFitsFirstScreen: (() => {
        const h = document.querySelector(".hero")?.getBoundingClientRect();
        return h ? h.bottom <= innerHeight + 1 : null;
      })(),
      overflowing,
      clippedText,
    };
  });
  const ok = !metrics.horizontalOverflow && metrics.overflowing.length === 0 && metrics.clippedText.length === 0;
  if (!ok) failed = true;
  console.log(`\n${vp.name} ${vp.width}x${vp.height} ${ok ? "OK" : "FAIL"}`);
  console.log(JSON.stringify(metrics, null, 2));
  await page.screenshot({ path: `/tmp/opencode/buildco-${vp.name}.png`, fullPage: false });
  if (vp.name === "desktop") {
    await page.screenshot({ path: "/tmp/opencode/buildco-full.png", fullPage: true });
  }
  await page.close();
}

await browser.close();
if (failed) {
  console.error("\nLayout checks failed.");
  process.exitCode = 1;
} else {
  console.log("\nAll layout checks passed.");
}
