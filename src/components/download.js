import { exportBackup, exportJSON } from '../services/storage.js';

function download(text, fileName) {
  const blob = new Blob([text], { type: 'application/json' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = fileName;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}

export async function downloadCV(cv) {
  download(await exportJSON(cv), `cv-${cv.data.basics.name.trim().replace(/\s+/g, '-') || 'untitled'}.json`);
}

export async function downloadBackup() {
  download(await exportBackup(), `sohojcv-backup-${new Date().toISOString().slice(0, 10)}.json`);
}
