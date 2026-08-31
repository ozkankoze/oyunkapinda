/**
 * Özgün ürün kapak görseli üreteci.
 *
 * Neden var: gerçek oyun kapakları telifli. Doğrudan kullanmak hem hukuki
 * risk, hem de Meta reklamlarında kreatif reddine yol açıyor. Bu script
 * her ürün için deterministik (aynı slug -> aynı görsel) soyut bir kapak
 * üretir. Gerçek ürün görselleri geldiğinde public/art içeriği değiştirilir,
 * kod değişmez.
 *
 * Çalıştırma:  node scripts/gen-art.mjs
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const OUT = resolve(HERE, "..", "public", "art");
mkdirSync(OUT, { recursive: true });

/* ---------- deterministik rastgelelik ---------- */
function hash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
function rng(seed) {
  let s = seed || 1;
  return () => {
    s ^= s << 13; s >>>= 0;
    s ^= s >> 17;
    s ^= s << 5;  s >>>= 0;
    return s / 4294967296;
  };
}

/* ---------- palet ---------- */
const PALETTES = [
  { a: "#0e7490", b: "#7c3aed", c: "#22d3ee", name: "cyan-violet" },
  { a: "#4c1d95", b: "#be185d", c: "#f472b6", name: "violet-rose" },
  { a: "#065f46", b: "#0e7490", c: "#34d399", name: "emerald-teal" },
  { a: "#7c2d12", b: "#b45309", c: "#fbbf24", name: "amber-rust" },
  { a: "#1e3a8a", b: "#4338ca", c: "#60a5fa", name: "indigo-blue" },
  { a: "#831843", b: "#4c1d95", c: "#f0abfc", name: "magenta-purple" },
  { a: "#134e4a", b: "#1e40af", c: "#5eead4", name: "teal-navy" },
  { a: "#581c87", b: "#0369a1", c: "#a78bfa", name: "purple-sky" },
];

const W = 600;
const H = 800;

/* ---------- motifler ---------- */
function motifArcs(r, p) {
  let out = "";
  const cx = W * (0.3 + r() * 0.4);
  const cy = H * (0.3 + r() * 0.25);
  for (let i = 0; i < 7; i++) {
    const rad = 90 + i * (52 + r() * 26);
    out += `<circle cx="${cx.toFixed(0)}" cy="${cy.toFixed(0)}" r="${rad.toFixed(0)}" fill="none" stroke="${p.c}" stroke-opacity="${(0.32 - i * 0.035).toFixed(3)}" stroke-width="${(2.4 - i * 0.18).toFixed(2)}"/>`;
  }
  return out;
}

function motifShards(r, p) {
  let out = "";
  for (let i = 0; i < 9; i++) {
    const x = r() * W;
    const y = r() * H;
    const w = 40 + r() * 190;
    const h = 8 + r() * 26;
    const rot = -32 + r() * 64;
    out += `<rect x="${x.toFixed(0)}" y="${y.toFixed(0)}" width="${w.toFixed(0)}" height="${h.toFixed(0)}" rx="${(h / 2).toFixed(1)}" fill="${i % 3 === 0 ? p.c : "#ffffff"}" fill-opacity="${(0.05 + r() * 0.13).toFixed(3)}" transform="rotate(${rot.toFixed(1)} ${(x + w / 2).toFixed(0)} ${(y + h / 2).toFixed(0)})"/>`;
  }
  return out;
}

function motifGrid(r, p) {
  let out = `<g stroke="${p.c}" stroke-opacity="0.16" stroke-width="1">`;
  const step = 44 + Math.floor(r() * 26);
  for (let x = step; x < W; x += step) {
    out += `<line x1="${x}" y1="0" x2="${x}" y2="${H}"/>`;
  }
  for (let y = step; y < H; y += step) {
    out += `<line x1="0" y1="${y}" x2="${W}" y2="${y}"/>`;
  }
  out += `</g>`;
  // Izgara üstünde birkaç dolu hücre
  for (let i = 0; i < 12; i++) {
    const gx = Math.floor(r() * (W / step)) * step;
    const gy = Math.floor(r() * (H / step)) * step;
    out += `<rect x="${gx}" y="${gy}" width="${step}" height="${step}" fill="${p.c}" fill-opacity="${(0.05 + r() * 0.16).toFixed(3)}"/>`;
  }
  return out;
}

function motifPeaks(r, p) {
  const baseY = H * (0.62 + r() * 0.12);
  let out = "";
  for (let layer = 0; layer < 3; layer++) {
    const amp = 130 - layer * 34;
    const y = baseY + layer * 62;
    let d = `M0 ${H} L0 ${y.toFixed(0)}`;
    const segs = 5 + Math.floor(r() * 3);
    for (let i = 1; i <= segs; i++) {
      const px = (W / segs) * i;
      const py = y - (i % 2 === 0 ? amp * r() : amp * r() * 0.45);
      d += ` L${px.toFixed(0)} ${py.toFixed(0)}`;
    }
    d += ` L${W} ${H} Z`;
    out += `<path d="${d}" fill="${layer === 0 ? p.c : "#ffffff"}" fill-opacity="${(0.14 - layer * 0.04).toFixed(3)}"/>`;
  }
  return out;
}

function motifOrbits(r, p) {
  const cx = W / 2;
  const cy = H * 0.42;
  let out = `<circle cx="${cx}" cy="${cy}" r="${(60 + r() * 40).toFixed(0)}" fill="${p.c}" fill-opacity="0.20"/>`;
  for (let i = 0; i < 4; i++) {
    const rx = 110 + i * 62;
    const ry = rx * (0.32 + r() * 0.2);
    const rot = r() * 180;
    out += `<ellipse cx="${cx}" cy="${cy}" rx="${rx.toFixed(0)}" ry="${ry.toFixed(0)}" fill="none" stroke="${p.c}" stroke-opacity="${(0.34 - i * 0.06).toFixed(3)}" stroke-width="1.6" transform="rotate(${rot.toFixed(1)} ${cx} ${cy})"/>`;
  }
  return out;
}

function motifCircuit(r, p) {
  let out = `<g stroke="${p.c}" stroke-opacity="0.30" stroke-width="1.8" fill="none" stroke-linecap="round">`;
  for (let i = 0; i < 10; i++) {
    let x = Math.round((r() * W) / 20) * 20;
    let y = Math.round((r() * H) / 20) * 20;
    let d = `M${x} ${y}`;
    const steps = 3 + Math.floor(r() * 4);
    for (let s = 0; s < steps; s++) {
      if (r() > 0.5) x += (r() > 0.5 ? 1 : -1) * (40 + Math.floor(r() * 80));
      else y += (r() > 0.5 ? 1 : -1) * (40 + Math.floor(r() * 80));
      d += ` L${x} ${y}`;
    }
    out += `<path d="${d}"/>`;
    out += `<circle cx="${x}" cy="${y}" r="4" fill="${p.c}" fill-opacity="0.55" stroke="none"/>`;
  }
  out += `</g>`;
  return out;
}

const MOTIFS = [motifArcs, motifShards, motifGrid, motifPeaks, motifOrbits, motifCircuit];

/* ---------- kapak üretimi ---------- */
function escapeXml(s) {
  return s.replace(/[<>&'"]/g, (ch) =>
    ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", "'": "&apos;", '"': "&quot;" })[ch],
  );
}

/** Uzun başlıkları kapağa sığacak şekilde satırlara böler */
function wrapTitle(title, maxChars = 15) {
  const words = title.toUpperCase().split(/\s+/);
  const lines = [];
  let current = "";
  for (const w of words) {
    if (!current) current = w;
    else if ((current + " " + w).length <= maxChars) current += " " + w;
    else { lines.push(current); current = w; }
  }
  if (current) lines.push(current);
  return lines.slice(0, 3);
}

export function buildCover(slug, title) {
  const seed = hash(slug);
  const r = rng(seed);
  const p = PALETTES[seed % PALETTES.length];
  const motif = MOTIFS[(seed >>> 8) % MOTIFS.length];
  const angle = 25 + (seed % 90);

  const lines = wrapTitle(title);
  const fontSize = lines.length > 2 ? 42 : lines.length > 1 ? 50 : 56;
  const startY = H - 78 - (lines.length - 1) * (fontSize + 6);

  const text = lines
    .map(
      (line, i) =>
        `<text x="44" y="${startY + i * (fontSize + 6)}" font-family="'Segoe UI',Roboto,'Helvetica Neue',Arial,sans-serif" font-size="${fontSize}" font-weight="800" letter-spacing="-1.2" fill="#ffffff" fill-opacity="0.96">${escapeXml(line)}</text>`,
    )
    .join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${escapeXml(title)} kapak görseli">
<defs>
<linearGradient id="g" x1="0" y1="0" x2="1" y2="1" gradientTransform="rotate(${angle} 0.5 0.5)">
<stop offset="0" stop-color="${p.a}"/><stop offset="1" stop-color="${p.b}"/>
</linearGradient>
<radialGradient id="v" cx="50%" cy="38%" r="78%">
<stop offset="0.45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#04030c" stop-opacity="0.88"/>
</radialGradient>
<linearGradient id="f" x1="0" y1="0" x2="0" y2="1">
<stop offset="0.52" stop-color="#04030c" stop-opacity="0"/><stop offset="1" stop-color="#04030c" stop-opacity="0.92"/>
</linearGradient>
<filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter>
</defs>
<rect width="${W}" height="${H}" fill="#0b0a18"/>
<rect width="${W}" height="${H}" fill="url(#g)"/>
${motif(r, p)}
<rect width="${W}" height="${H}" fill="url(#v)"/>
<rect width="${W}" height="${H}" fill="url(#f)"/>
<rect width="${W}" height="${H}" filter="url(#n)" opacity="0.055"/>
<rect x="44" y="${startY - fontSize - 22}" width="56" height="4" rx="2" fill="${p.c}"/>
${text}
</svg>`;
}

/* ---------- CLI ---------- */
if (process.argv[1] && process.argv[1].endsWith("gen-art.mjs")) {
  const { readFileSync, existsSync } = await import("node:fs");
  const products = JSON.parse(
    readFileSync(resolve(HERE, "..", "data", "products.json"), "utf8"),
  );

  if (!Array.isArray(products) || products.length === 0) {
    console.error("data/products.json içinde ürün bulunamadı.");
    process.exit(1);
  }

  // `--force` verilmedikçe var olan kapaklara dokunulmaz: yönetim
  // panelinden yüklenen gerçek görselleri ezmemek için.
  const force = process.argv.includes("--force");
  let written = 0;
  let skipped = 0;

  for (const { slug, title, image } of products) {
    // Ürünün kendi görseli varsa (panelden yüklenmiş) üretim yapılmaz.
    const hasUploaded = typeof image === "string" && !image.endsWith(".svg");
    const target = resolve(OUT, `${slug}.svg`);
    if (!force && (hasUploaded || existsSync(target))) {
      skipped++;
      continue;
    }
    writeFileSync(target, buildCover(slug, title), "utf8");
    written++;
  }

  console.log(
    `${written} kapak üretildi, ${skipped} mevcut kapak korundu -> public/art/` +
      (force ? " (--force)" : " (hepsini yenilemek için --force)"),
  );
}
