import puppeteer from "puppeteer-core";

const URL = process.env.URL ?? "http://localhost:4188";
const CHROME = "/usr/bin/google-chrome";
const results = [];
const errors = [];

function assert(name, condition, detail = "") {
  results.push({ name, pass: Boolean(condition), detail });
  if (!condition) errors.push(`${name}${detail ? `: ${detail}` : ""}`);
}

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: "new",
  args: ["--no-sandbox", "--disable-gpu", "--hide-scrollbars"],
});

// ── Desktop flows ─────────────────────────────────────────────────────────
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

const toNumber = (text) => Number(text.replace(/[^\d]/g, ""));

// Gallery
await page.click(".gallery__thumb:nth-child(2)");
const caption = await page.$eval(".gallery__caption", (el) => el.innerText);
assert("gallery switches to stick", /stick/i.test(caption), caption);
await page.click(".gallery__stage");
assert("lightbox opens", Boolean(await page.$("dialog.lightbox[open]")));
await page.click(".lightbox .icon-button");
await page.waitForFunction(() => !document.querySelector("dialog.lightbox[open]"));

// Price and quantity
const oneBox = await page.$eval(".buy-panel__price strong", (el) => el.innerText);
assert("one box is 79.000", toNumber(oneBox) === 79000, oneBox);
assert(
  "shipping bar shows the remaining amount",
  Boolean(await page.$(".ship-bar:not(.ship-bar--done)")),
);

await page.click(".qty-picker .qty button:last-child");
const twoBoxes = await page.$eval(".buy-panel__price strong", (el) => el.innerText);
assert("second box doubles the total", toNumber(twoBoxes) === 158000, twoBoxes);
await page.click(".qty-picker .qty button:first-child");
const backToOne = await page.$eval(".buy-panel__price strong", (el) => el.innerText);
assert("quantity stepper returns to one box", toNumber(backToOne) === 79000, backToOne);

// Purchase mode
await page.click(".purchase-mode label:nth-of-type(2)");
const subPrice = await page.$eval(".buy-panel__price strong", (el) => el.innerText);
assert("subscription keeps the list price", toNumber(subPrice) === 79000, subPrice);
assert("subscription note appears", Boolean(await page.$(".purchase-mode__note")));
await page.click(".purchase-mode label:nth-of-type(1)");

// Add to cart
await page.click(".buy-panel__add");
await page.waitForSelector("dialog.cart[open]");
const cartLines = await page.$$eval(".cart-line", (els) => els.length);
assert("cart opens with one line", cartLines === 1, String(cartLines));
const cartGrand = await page.$eval(".cart__grand dd", (el) => el.innerText);
assert("cart total is 79.000 plus 30.000 shipping", toNumber(cartGrand) === 109000, cartGrand);

// Qty stepper
await page.click(".cart .qty button:last-child");
const qty = await page.$eval(".cart .qty span", (el) => el.innerText);
assert("cart quantity increments", qty === "2", qty);
await page.click(".cart .qty button:first-child");

// Checkout
await page.click(".cart__footer .btn");
await page.waitForSelector("dialog.checkout[open]");
await page.waitForSelector("#co-name");

// Empty submit → errors
await page.click(".checkout-actions .btn:last-child");
await page.waitForSelector(".field__error");
const fieldErrors = await page.$$eval(".field__error", (els) => els.map((el) => el.innerText));
assert("empty form shows inline errors", fieldErrors.length >= 3, fieldErrors.join(" | "));

// Fill
await page.type("#co-name", "Nguyễn An");
await page.type("#co-phone", "0901234567");
await page.type("#co-email", "an@example.com");
await page.select("#co-city", "TP. Hồ Chí Minh");
await page.type("#co-address", "12 Nguyễn Trãi, Phường Bến Thành, Quận 1");
await page.type("#co-note", "Giao sau 17h");
await page.click(".checkout-actions .btn:last-child");
await page.waitForSelector(".pay-methods");

// Payment + review
await page.click(".pay-methods label:nth-of-type(2)");
const paymentChecked = await page.$eval('input[name="payment"][value="bank"]', (el) => el.checked);
assert("bank transfer selectable", paymentChecked);
const step2Total = await page.$eval(".order-summary__grand dd", (el) => el.innerText);
assert("checkout total resolved before final step", toNumber(step2Total) === 109000, step2Total);
await page.click(".checkout-actions .btn:last-child");
await page.waitForSelector(".review-blocks");

// Agreement gate
await page.click(".checkout-actions .btn:last-child");
const agreeError = await page.$eval(".checkout-step .field__error", (el) => el.innerText).catch(() => "");
assert("agreement required", agreeError.includes("đồng ý"), agreeError);
await page.click(".agree input");
await page.click(".checkout-actions .btn:last-child");
await page.waitForSelector(".checkout-confirm");
const code = await page.$eval(".checkout-confirm__meta strong", (el) => el.innerText);
assert("order confirmation shows code", /^BC-\d{2}-[A-Z0-9]{4}$/.test(code), code);
const stored = await page.evaluate(() => ({
  cart: JSON.parse(localStorage.getItem("buildco.cart.v2") ?? "null"),
  orders: JSON.parse(localStorage.getItem("buildco.orders.v1") ?? "[]"),
}));
assert("cart cleared after order", Array.isArray(stored.cart) && stored.cart.length === 0, JSON.stringify(stored.cart));
assert("order persisted", stored.orders.length === 1, String(stored.orders.length));
assert("no page errors (desktop)", pageErrors.length === 0, pageErrors.join(" | "));

// Policy dialog in footer
await page.click(".checkout-confirm .btn");
await page.waitForFunction(() => !document.querySelector("dialog.checkout[open]"));
await page.click(".footer__policy button");
await page.waitForSelector("dialog.policy-dialog[open]");
const policyTitle = await page.$eval("#policy-title", (el) => el.innerText);
assert("policy dialog opens", policyTitle.length > 0, policyTitle);
await page.click(".policy-dialog .icon-button");
await page.waitForFunction(() => !document.querySelector("dialog.policy-dialog[open]"));

await page.close();

// ── Mobile flows ─────────────────────────────────────────────────────────
const mobile = await browser.newPage();
const mobileErrors = [];
mobile.on("pageerror", (err) => mobileErrors.push(String(err)));
mobile.on("console", (msg) => {
  if (msg.type() === "error") mobileErrors.push(msg.text());
});
await mobile.setViewport({ width: 375, height: 700 });
await mobile.goto(URL, { waitUntil: "networkidle0" });
await mobile.evaluate(() => document.fonts.ready);

// Menu sheet
await mobile.click(".header__menu");
await mobile.waitForSelector("dialog.menu-sheet[open]");
assert("mobile menu opens", Boolean(await mobile.$("dialog.menu-sheet[open]")));
await mobile.keyboard.press("Escape");
await mobile.waitForFunction(() => !document.querySelector("dialog.menu-sheet[open]"));

// Sticky add-to-cart after scrolling past the inline button
await mobile.evaluate(() => document.querySelector("#so-sanh")?.scrollIntoView());
await mobile.waitForSelector(".sticky-buy", { timeout: 3000 }).catch(() => null);
const sticky = Boolean(await mobile.$(".sticky-buy"));
assert("sticky mobile buy appears after buy button leaves view", sticky);

// Buy box fits the viewport
await mobile.evaluate(() => document.querySelector("#san-pham")?.scrollIntoView());
const buyMetrics = await mobile.evaluate(() => {
  const box = document.querySelector(".buy-panel")?.getBoundingClientRect();
  const btn = document.querySelector(".buy-panel__add")?.getBoundingClientRect();
  return { boxWidth: box?.width, btnRight: btn?.right, vw: innerWidth };
});
assert("buy panel fits mobile width", buyMetrics.btnRight <= buyMetrics.vw + 1, JSON.stringify(buyMetrics));
assert("no page errors (mobile)", mobileErrors.length === 0, mobileErrors.join(" | "));

await mobile.close();
await browser.close();

const failed = results.filter((r) => !r.pass);
for (const r of results) console.log(`${r.pass ? "PASS" : "FAIL"}  ${r.name}${r.pass ? "" : `  → ${r.detail}`}`);
console.log(`\n${results.length - failed.length}/${results.length} flow checks passed.`);
if (failed.length) process.exitCode = 1;
