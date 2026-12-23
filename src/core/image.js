// In-browser image helpers for the photo tools. Nothing is uploaded.
export function drawFrame(canvas, image, { zoom, x, y }, fit) {
  const { width, height } = canvas;
  const pick = fit === 'contain' ? Math.min : Math.max;
  const scale = pick(width / image.width, height / image.height) * zoom;
  const w = image.width * scale;
  const h = image.height * scale;
  const context = canvas.getContext('2d');
  context.fillStyle = '#fff';
  context.fillRect(0, 0, width, height);
  context.imageSmoothingQuality = 'high';
  context.drawImage(image, (width - w) / 2 + x * width, (height - h) / 2 + y * height, w, h);
}

const toBlob = (canvas, quality) => new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', quality));

// Writes the print resolution into the JPEG header, so the photo prints at its real size.
async function setDPI(blob, dpi) {
  const bytes = new Uint8Array(await blob.arrayBuffer());
  if (bytes[3] !== 0xe0) return blob; // no JFIF header
  bytes.set([1, dpi >> 8, dpi & 255, dpi >> 8, dpi & 255], 13);
  return new Blob([bytes], { type: 'image/jpeg' });
}

// Returns a JPEG, lowering the quality until it fits under maxKB (if given).
export async function exportFrame(image, { width, height, view, fit, maxKB, dpi }) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  drawFrame(canvas, image, view, fit);
  let quality = 0.92;
  let blob = await toBlob(canvas, quality);
  while (maxKB && blob.size > maxKB * 1024 && quality > 0.3) {
    quality -= 0.07;
    blob = await toBlob(canvas, quality);
  }
  return dpi ? setDPI(blob, dpi) : blob;
}

export function saveBlob(blob, name) {
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}
