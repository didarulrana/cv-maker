// Draws a LinkedIn banner on a canvas. Everything stays in the browser.
export const BANNER = { width: 1584, height: 396 };

// bg: gradient stops; accent: the small line and shapes.
export const designs = [
  { id: 'silver', name: 'Silver', bg: ['#b9bec2', '#eef0f1', '#cfd2d5'], ink: '#111111', sub: '#3a3f44', accent: '#24408e' },
  { id: 'forest', name: 'Forest', bg: ['#0a2b21', '#0f4c3a', '#146247'], ink: '#ffffff', sub: '#cfe3da', accent: '#d4a72c' },
  { id: 'navy', name: 'Navy', bg: ['#0b1530', '#14265a', '#24408e'], ink: '#ffffff', sub: '#c8d4f5', accent: '#5fb6ff' },
  { id: 'sunrise', name: 'Sunrise', bg: ['#ffe3b3', '#ffc9a8', '#f59aa6'], ink: '#2b1620', sub: '#5a3440', accent: '#8a2846' },
  { id: 'clean', name: 'Clean white', bg: ['#ffffff', '#ffffff', '#f1f5f4'], ink: '#13231e', sub: '#55645f', accent: '#0f4c3a' },
];

const DISPLAY = "'Space Grotesk Variable', 'Noto Sans Bengali', sans-serif";
const BODY = "'Inter Variable', 'Noto Sans Bengali', sans-serif";

// The fonts must be ready before the canvas draws with them.
export const loadFonts = (text) => Promise.all(
  [`700 60px ${DISPLAY}`, `500 30px ${BODY}`].map((font) => document.fonts.load(font, `Aa${text}`)),
);

// Breaks text into lines no wider than `width`.
function wrap(context, text, width) {
  const lines = [''];
  for (const word of text.split(/\s+/).filter(Boolean)) {
    const line = lines[lines.length - 1];
    const next = line ? `${line} ${word}` : word;
    if (line && context.measureText(next).width > width) lines.push(word);
    else lines[lines.length - 1] = next;
  }
  return lines.filter(Boolean);
}

// The largest size at which the text fits in `max` lines.
function fitText(context, text, { font, size, min, width, max }) {
  for (let px = size; ; px -= 2) {
    context.font = font(px);
    const lines = wrap(context, text, width);
    const fits = lines.length <= max && lines.every((l) => context.measureText(l).width <= width);
    if (fits || px <= min) return { px, lines: lines.slice(0, max) };
  }
}

export function drawBanner(canvas, { design, name, title, slogan, phone, email, photo, mark }) {
  const { width, height } = BANNER;
  canvas.width = width;
  canvas.height = height;
  const c = canvas.getContext('2d');
  const { bg, ink, sub, accent } = design;

  const fill = c.createLinearGradient(0, 0, width, height);
  bg.forEach((color, i) => fill.addColorStop(i / (bg.length - 1), color));
  c.fillStyle = fill;
  c.fillRect(0, 0, width, height);

  // Soft circles in two corners.
  c.fillStyle = accent;
  c.globalAlpha = 0.13;
  for (const [x, y, r] of [[120, -40, 260], [width - 60, height + 60, 240]]) {
    c.beginPath();
    c.arc(x, y, r, 0, Math.PI * 2);
    c.fill();
  }
  c.globalAlpha = 1;

  // LinkedIn's profile photo covers the bottom left, so text starts to the right of it.
  const left = 440;
  let right = width - 90;
  if (photo) {
    const r = 150;
    const cx = width - 90 - r;
    const cy = height / 2;
    c.save();
    c.beginPath();
    c.arc(cx, cy, r, 0, Math.PI * 2);
    c.clip();
    const scale = (r * 2) / Math.min(photo.width, photo.height);
    // Tall photos keep the top part, where the face usually is.
    const top = cy - r - Math.max(0, photo.height * scale - r * 2) * 0.2;
    c.drawImage(photo, cx - (photo.width * scale) / 2, top, photo.width * scale, photo.height * scale);
    c.restore();
    c.strokeStyle = accent;
    c.lineWidth = 8;
    c.beginPath();
    c.arc(cx, cy, r + 4, 0, Math.PI * 2);
    c.stroke();
    right = cx - r - 60;
  }

  const area = right - left;
  const center = left + area / 2;
  const blocks = [];
  if (name) blocks.push({ ...fitText(c, name, { font: (p) => `700 ${p}px ${DISPLAY}`, size: 72, min: 36, width: area, max: 1 }), font: (p) => `700 ${p}px ${DISPLAY}`, color: ink });
  if (title) blocks.push({ ...fitText(c, title, { font: (p) => `600 ${p}px ${BODY}`, size: 32, min: 22, width: area, max: 2 }), font: (p) => `600 ${p}px ${BODY}`, color: sub });
  if (slogan) blocks.push({ ...fitText(c, slogan, { font: (p) => `500 ${p}px ${BODY}`, size: 30, min: 20, width: area, max: 2 }), font: (p) => `500 ${p}px ${BODY}`, color: sub, rule: true });

  const contact = [phone, email].map((v) => v?.trim()).filter(Boolean).join('   •   ');
  if (contact) blocks.push({ ...fitText(c, contact, { font: (p) => `600 ${p}px ${BODY}`, size: 24, min: 16, width: area, max: 1 }), font: (p) => `600 ${p}px ${BODY}`, color: ink });

  const gap = contact ? 12 : 18;
  const rule = 30;
  const total = blocks.reduce((sum, b, i) => sum + b.lines.length * b.px * 1.3 + (i ? gap : 0) + (b.rule && i ? rule : 0), 0);
  let y = (height - total) / 2;
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  blocks.forEach((b, i) => {
    if (i) y += gap;
    if (b.rule && i) {
      c.fillStyle = accent;
      c.fillRect(center - 60, y + 4, 120, 6);
      y += rule;
    }
    c.font = b.font(b.px);
    c.fillStyle = b.color;
    for (const line of b.lines) {
      c.fillText(line, center, y + b.px * 0.65);
      y += b.px * 1.3;
    }
  });

  if (mark) {
    c.globalAlpha = 0.6;
    c.font = `600 18px ${BODY}`;
    c.fillStyle = sub;
    c.textAlign = 'right';
    c.fillText('Made with SohojCV', width - 24, height - 22);
    c.globalAlpha = 1;
  }
}
