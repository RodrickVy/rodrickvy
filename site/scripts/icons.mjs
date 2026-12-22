// Rebuilds the favicon and app icons from the cartoon portrait:
//   node scripts/icons.mjs
// The source sits on a grey textured backdrop, which is stripped here so the
// icon reads cleanly at 16px.
import sharp from 'sharp';

const SRC = '../assets/images/icon_animated.png';
const PAPER = { r: 0xf4, g: 0xf1, b: 0xe9, alpha: 1 };

const img = sharp(SRC).ensureAlpha();
const { width: W, height: H } = await img.metadata();
const buf = await img.raw().toBuffer();

const idx = (x, y) => (y * W + x) * 4;
// The backdrop is a flat-ish grey texture: low saturation, mid lightness.
const isBackdrop = (i) => {
	const r = buf[i], g = buf[i + 1], b = buf[i + 2];
	const mx = Math.max(r, g, b), mn = Math.min(r, g, b);
	return mx - mn < 34 && mn > 95 && mx < 215;
};

// Flood fill inward from the edges, so the white teeth and the light sticker
// outline, which the backdrop never reaches, keep their pixels.
const bg = new Uint8Array(W * H);
const stack = [];
for (let x = 0; x < W; x++) stack.push(x, 0, x, H - 1);
for (let y = 0; y < H; y++) stack.push(0, y, W - 1, y);
while (stack.length) {
	const y = stack.pop();
	const x = stack.pop();
	if (x < 0 || y < 0 || x >= W || y >= H) continue;
	const p = y * W + x;
	if (bg[p] || !isBackdrop(idx(x, y))) continue;
	bg[p] = 1;
	stack.push(x + 1, y, x - 1, y, x, y + 1, x, y - 1);
}

const alpha = Buffer.alloc(W * H);
for (let p = 0; p < W * H; p++) alpha[p] = bg[p] ? 0 : 255;

const cut = await sharp(buf, { raw: { width: W, height: H, channels: 4 } })
	.joinChannel(await sharp(alpha, { raw: { width: W, height: H, channels: 1 } }).png().toBuffer())
	.png()
	.toBuffer();

// Trim the transparent margin, then scale the whole portrait down so it sits
// inside the circle with room to spare. Nothing gets clipped.
const subject = await sharp(cut).trim({ threshold: 1 }).toBuffer();
const sm = await sharp(subject).metadata();

const S = 512;
// The hoodie is widest at the bottom, so its lower corners decide the fit:
// at this height they land about 10px inside the circle.
const FIT = 0.78; // portrait height as a share of the icon
const h = Math.round(S * FIT);
const w = Math.round((h * sm.width) / sm.height);
const scaled = await sharp({
	create: { width: S, height: S, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } }
})
	.composite([{ input: await sharp(subject).resize(w, h).png().toBuffer(), gravity: 'center' }])
	.png()
	.toBuffer();

const circle = Buffer.from(
	`<svg width="${S}" height="${S}"><circle cx="${S / 2}" cy="${S / 2}" r="${S / 2}" fill="#fff"/></svg>`
);

// favicon: a paper disc, so it holds up on a light or a dark browser tab.
await sharp(scaled)
	.flatten({ background: PAPER })
	.composite([{ input: circle, blend: 'dest-in' }])
	.png()
	.toFile('static/favicon.png');

// Home-screen icons: square on paper, since iOS rounds the corners itself and
// composites any transparency onto black.
for (const [file, px] of [
	['static/apple-touch-icon.png', 180],
	['static/icon-192.png', 192],
	['static/icon-512.png', 512]
]) {
	await sharp(scaled).flatten({ background: PAPER }).resize(px, px).png().toFile(file);
}

console.log(`backdrop stripped, subject ${sm.width}x${sm.height}, icons written`);
