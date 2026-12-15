import puppeteer from "puppeteer-core";

const URL = process.env.URL ?? "http://localhost:4188";
const results = [];
const assert = (name, condition, detail = "") => {
  results.push({ name, pass: Boolean(condition), detail });
};

const browser = await puppeteer.launch({
  executablePath: "/usr/bin/google-chrome",
  headless: "new",
  args: ["--no-sandbox", "--disable-gpu", "--hide-scrollbars", "--autoplay-policy=no-user-gesture-required"],
});

const page = await browser.newPage();
const pageErrors = [];
page.on("pageerror", (err) => pageErrors.push(String(err)));
page.on("console", (msg) => {
  if (msg.type() === "error") pageErrors.push(msg.text());
});
await page.setViewport({ width: 1440, height: 900 });
await page.goto(URL, { waitUntil: "networkidle0" });
await page.evaluate(() => localStorage.clear());
await page.reload({ waitUntil: "networkidle0" });
await page.evaluate(() => document.fonts.ready);

// All main sections are present and have height
const sections = await page.evaluate(() =>
  [...document.querySelectorAll("main > section, main > .final")].map((el) => ({
    id: el.id || el.className,
    h: Math.round(el.getBoundingClientRect().height),
  })),
);
assert("10 main sections rendered", sections.length >= 10, JSON.stringify(sections));
assert("every section has height", sections.every((s) => s.h > 80), JSON.stringify(sections.filter((s) => s.h <= 80)));

// FAQ accordion
await page.evaluate(() => document.querySelector("#hoi-dap")?.scrollIntoView());
await page.evaluate(() => document.querySelector(".faq__item:nth-child(2) summary").click());
await page.waitForFunction(
  () => document.querySelector(".faq__item:nth-child(2)")?.hasAttribute("open"),
  { timeout: 4000 },
).catch(() => {});
const faqOpen = await page.$$eval(".faq__item[open]", (els) => els.length);
assert("FAQ opens one item", faqOpen === 1, String(faqOpen));
const secondOpen = await page.$eval(".faq__item:nth-child(2)", (el) => el.hasAttribute("open"));
assert("FAQ second item is the open one", secondOpen);

// Partner form: empty then valid
await page.evaluate(() => document.querySelector("#hop-tac")?.scrollIntoView());
await page.evaluate(() => document.querySelector(".lead-form").requestSubmit());
await page.waitForSelector(".lead-form__error");
const leadErrors = await page.$$eval(".lead-form__error", (els) => els.length);
assert("empty lead form shows inline errors", leadErrors === 3, String(leadErrors));
await page.type("#lead-name", "Nguyễn An");
await page.type("#lead-org", "CLB Chạy bộ Thủ Đức");
await page.type("#lead-contact", "0901234567");
await page.evaluate(() => document.querySelector(".lead-form").requestSubmit());
await page.waitForSelector(".capture__success");
const savedLeads = await page.evaluate(() => JSON.parse(localStorage.getItem("buildco.leads.v1") ?? "[]"));
assert("lead saved locally", savedLeads.length === 1 && savedLeads[0].org === "CLB Chạy bộ Thủ Đức", JSON.stringify(savedLeads));

// Overlay geometry at desktop
await page.evaluate(() => document.querySelector("#san-pham")?.scrollIntoView());
await page.click(".buy-panel__add");
await page.waitForSelector("dialog.cart[open]");
const cartRect = await page.$eval("dialog.cart", (el) => {
  const r = el.getBoundingClientRect();
  return { left: r.left, right: r.right, top: r.top, bottom: r.bottom, sw: el.scrollWidth, cw: el.clientWidth };
});
assert("cart drawer fits desktop viewport", cartRect.left >= 0 && cartRect.right <= 1440 && cartRect.sw <= cartRect.cw + 1, JSON.stringify(cartRect));

await page.click(".cart__footer .btn");
await page.waitForSelector("dialog.checkout[open]");
const checkoutRect = await page.$eval("dialog.checkout", (el) => {
  const r = el.getBoundingClientRect();
  return { left: r.left, right: r.right, top: r.top, bottom: r.bottom, sw: el.scrollWidth, cw: el.clientWidth };
});
assert("checkout fits desktop viewport", checkoutRect.left >= 0 && checkoutRect.right <= 1440 && checkoutRect.top >= 0 && checkoutRect.bottom <= 900 && checkoutRect.sw <= checkoutRect.cw + 1, JSON.stringify(checkoutRect));
await page.keyboard.press("Escape");
await page.waitForFunction(() => !document.querySelector("dialog.checkout[open]"));

assert("no page errors (details)", pageErrors.length === 0, pageErrors.join(" | "));
await page.close();

// Mobile overlay geometry
const mobile = await browser.newPage();
await mobile.setViewport({ width: 375, height: 700 });
await mobile.goto(URL, { waitUntil: "networkidle0" });
await mobile.evaluate(() => document.fonts.ready);

const fits = async (selector) => {
  return mobile.$eval(selector, (el) => {
    const r = el.getBoundingClientRect();
    return { left: r.left, right: r.right, top: r.top, bottom: r.bottom, sw: el.scrollWidth, cw: el.clientWidth };
  });
};

await mobile.click(".header__menu");
await mobile.waitForSelector("dialog.menu-sheet[open]");
const menuRect = await fits("dialog.menu-sheet");
assert("menu sheet fits mobile", menuRect.left >= 0 && menuRect.right <= 375 && menuRect.sw <= menuRect.cw + 1, JSON.stringify(menuRect));
await mobile.keyboard.press("Escape");

await mobile.evaluate(() => document.querySelector("#san-pham")?.scrollIntoView());
await mobile.click(".buy-panel__add");
await mobile.waitForSelector("dialog.cart[open]");
const cartM = await fits("dialog.cart");
assert("cart fits mobile", cartM.left >= 0 && cartM.right <= 375 && cartM.sw <= cartM.cw + 1, JSON.stringify(cartM));

await mobile.click(".cart__footer .btn");
await mobile.waitForSelector("dialog.checkout[open]");
const checkoutM = await fits("dialog.checkout");
assert("checkout fits mobile", checkoutM.left >= 0 && checkoutM.right <= 375 && checkoutM.top >= 0 && checkoutM.bottom <= 700 && checkoutM.sw <= checkoutM.cw + 1, JSON.stringify(checkoutM));
await mobile.keyboard.press("Escape");

// Comparison table is scrollable + focusable at 375
const compare = await mobile.$eval(".compare__scroll", (el) => ({
  sw: el.scrollWidth,
  cw: el.clientWidth,
  tab: el.getAttribute("tabindex"),
  region: el.getAttribute("role"),
}));
assert("comparison table scrolls on mobile", compare.sw > compare.cw, JSON.stringify(compare));
assert("comparison table is keyboard reachable", compare.tab === "0" && compare.region === "region", JSON.stringify(compare));

// Lightbox at mobile
await mobile.evaluate(() => document.querySelector("#san-pham")?.scrollIntoView());
await mobile.click(".gallery__stage");
await mobile.waitForSelector("dialog.lightbox[open]");
const lightbox = await fits("dialog.lightbox");
assert("lightbox fits mobile", lightbox.left >= 0 && lightbox.right <= 375 && lightbox.sw <= lightbox.cw + 1, JSON.stringify(lightbox));
await mobile.click(".lightbox .icon-button");

await mobile.close();
await browser.close();

const failed = results.filter((r) => !r.pass);
for (const r of results) console.log(`${r.pass ? "PASS" : "FAIL"}  ${r.name}${r.pass ? "" : `  → ${r.detail}`}`);
console.log(`\n${results.length - failed.length}/${results.length} detail checks passed.`);
if (failed.length) process.exitCode = 1;
