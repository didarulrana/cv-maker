import { exportJSON } from '../services/storage.js';

export async function downloadCV(cv) {
  const blob = new Blob([await exportJSON(cv)], { type: 'application/json' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `cv-${cv.data.basics.name.trim().replace(/\s+/g, '-') || 'untitled'}.json`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}
