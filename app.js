// Claude invite link.
const REFERRAL_URL = "https://claude.ai/referral/tq5fYHm_-w";

// ---------- Ordered-dither gradient (8x8 Bayer matrix) ----------
const BAYER = (() => {
  let m = [[0]];
  while (m.length < 8) {
    const n = m.length;
    m = Array.from({ length: n * 2 }, (_, y) =>
      Array.from({ length: n * 2 }, (_, x) =>
        4 * m[y % n][x % n] + [[0, 2], [3, 1]][+(y >= n)][+(x >= n)]));
  }
  return m.map(row => row.map(v => (v + 0.5) / 64));
})();

const rgb = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));

// shade(x, y) returns 0..1; each pixel picks one of the two neighbouring colours.
function dither(canvas, colors, shade) {
  const { width: w, height: h } = canvas;
  const ctx = canvas.getContext("2d");
  const img = ctx.createImageData(w, h);
  const palette = colors.map(rgb);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const t = Math.min(1, Math.max(0, shade(x / w, y / h))) * (palette.length - 1);
      const i = Math.floor(t);
      const c = palette[t - i > BAYER[y % 8][x % 8] ? i + 1 : i];
      img.data.set([...c, 255], (y * w + x) * 4);
    }
  }
  ctx.putImageData(img, 0, 0);
}

const bg = document.getElementById("bg");
function paintBackground() {
  const PIXEL = 4;
  bg.width = Math.ceil(bg.clientWidth / PIXEL);
  bg.height = Math.ceil(bg.clientHeight / PIXEL);
  dither(bg, ["#0d0a1f", "#2b1656", "#6d2a7a", "#c94a6a", "#f28c48", "#f8d58c"],
    (x, y) => y * 0.85 + 0.12 * Math.sin(x * 5 + y * 3) + 0.08 * Math.sin(x * 11 - y * 7));
}
paintBackground();
addEventListener("resize", paintBackground);

dither(document.getElementById("flyer"), ["#6d2a7a", "#c94a6a", "#f28c48", "#f8d58c", "#f6ead6"],
  (x, y) => {
    const d = Math.hypot(x - 0.75, (y - 0.68) * 1.3);
    return d < 0.34 ? 0.1 + d : 0.95 - y * 0.45 + 0.12 * Math.sin(d * 38);
  });

// ---------- Link ----------
const status = document.querySelector(".status");
const say = text => { status.textContent = text; };

for (const a of document.querySelectorAll(".js-ref")) {
  if (REFERRAL_URL) {
    a.href = REFERRAL_URL;
    a.target = "_blank";
    a.rel = "noopener";
  } else {
    a.setAttribute("aria-disabled", "true");
  }
}
if (!REFERRAL_URL) say("Link pending: set REFERRAL_URL in app.js.");

async function copy() {
  if (!REFERRAL_URL) return say("No link to copy yet.");
  try {
    await navigator.clipboard.writeText(REFERRAL_URL);
    say("Link copied.");
  } catch {
    say("Could not copy. Link: " + REFERRAL_URL);
  }
}
document.querySelector(".js-copy").addEventListener("click", copy);
document.querySelector(".js-share").addEventListener("click", async () => {
  if (!navigator.share || !REFERRAL_URL) return copy();
  try { await navigator.share({ title: document.title, url: REFERRAL_URL }); } catch {}
});

// Bottom bar once the tickets block has scrolled above the screen.
const sticky = document.querySelector(".sticky");
new IntersectionObserver(([e]) => {
  sticky.hidden = e.isIntersecting || e.boundingClientRect.top > 0;
}).observe(document.getElementById("entradas"));
