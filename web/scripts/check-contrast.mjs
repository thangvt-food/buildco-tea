// Computed WCAG contrast for every foreground/background pair used in the UI.
const C = {
  paper: "#FFFFFF",
  paperRaised: "#FFFFFF",
  paperDeep: "#F4F6F1",
  paperTint: "#EEF4E8",
  ink: "#14211A",
  inkSoft: "#3D4A43",
  inkMute: "#647169",
  leaf: "#1F5B3A",
  leafDeep: "#163F28",
  leafBright: "#2F7A4C",
  lime: "#C8F05A",
  limeDeep: "#B2E13F",
  sea: "#2F6F6B",
  melon: "#F6DDD6",
  melonDeep: "#E2705F",
  kraft: "#ECE5D4",
  danger: "#B23A2A",
};

const hex = (h) => {
  const n = parseInt(h.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
const lin = (c) => {
  const s = c / 255;
  return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
};
const lum = (rgb) => 0.2126 * lin(rgb[0]) + 0.7152 * lin(rgb[1]) + 0.0722 * lin(rgb[2]);
const ratio = (a, b) => {
  const [l1, l2] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
};
const mix = (fg, bg, alpha) => fg.map((c, i) => Math.round(c * alpha + bg[i] * (1 - alpha)));

const P = (fg, bg, need, label, alpha = 1) => {
  const bgRgb = hex(bg);
  const fgRgb = alpha === 1 ? hex(fg) : mix(hex(fg), bgRgb, alpha);
  const r = ratio(fgRgb, bgRgb);
  const pass = r >= need;
  console.log(`${pass ? "PASS" : "FAIL"}  ${r.toFixed(2).padStart(5)}  need ${need}  ${label}`);
  return pass;
};

let ok = true;
const check = (...args) => {
  if (!P(...args)) ok = false;
};

console.log("── Light surfaces ──────────────────────────────");
check(C.ink, C.paper, 4.5, "body ink / paper");
check(C.inkSoft, C.paper, 4.5, "lead ink-soft / paper");
check(C.inkMute, C.paper, 4.5, "small ink-mute / paper");
check(C.inkMute, C.paperDeep, 4.5, "hint ink-mute / paper-deep");
check(C.leaf, C.paper, 4.5, "eyebrow leaf / paper");
check(C.ink, C.paperDeep, 4.5, "ink / paper-deep");
check(C.inkSoft, C.paperTint, 4.5, "partner copy ink-soft / tint");
check(C.leaf, C.paperTint, 4.5, "leaf / tint");
check(C.danger, C.paper, 4.5, "error danger / paper");
check(C.inkMute, C.paper, 3, "form border ink-mute / paper (UI)");
check(C.leaf, C.paper, 3, "icon leaf / paper (UI)");
check(C.sea, C.paper, 3, "sea chart / paper (UI)");
check(C.danger, C.paper, 3, "error border danger / paper (UI)");

console.log("\n── Brand & lime ────────────────────────────────");
check(C.paper, C.leaf, 4.5, "paper / leaf (primary button)");
check(C.paper, C.leafDeep, 4.5, "paper / leaf-deep (hover)");
check(C.ink, C.lime, 4.5, "ink / lime (lime CTA)");
check(C.ink, C.limeDeep, 4.5, "ink / lime-deep hover");
check(C.lime, C.leafDeep, 4.5, "lime / leaf-deep (dark accent)");
check(C.ink, C.kraft, 4.5, "ink / kraft");
check(C.ink, C.melon, 4.5, "ink / melon");

console.log("\n── Dark surfaces ───────────────────────────────");
check(C.paper, C.leafDeep, 4.5, "paper / leaf-deep");
check(C.paper, C.ink, 4.5, "paper / ink");
check(C.paper, C.leafDeep, 4.5, "84% paper / leaf-deep", 0.84);
check(C.paper, C.leafDeep, 4.5, "72% paper / leaf-deep", 0.72);
check(C.paper, C.leafDeep, 4.5, "66% paper / leaf-deep", 0.66);
check(C.lime, C.leafDeep, 3, "lime / leaf-deep (UI)");
check(C.paper, C.leafDeep, 4.5, "paper on dark hover", 0.9);

console.log(ok ? "\nAll contrast pairs pass." : "\nSome pairs fail.");
process.exitCode = ok ? 0 : 1;
