// NOW: localStorage. LATER: Supabase (keep the same function signatures).
import { SCHEMA_VERSION, createCV, normalizeData } from '../core/schema.js';

const KEY = 'cv-maker:cvs';

function read() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || [];
  } catch {
    return [];
  }
}

function write(list) {
  localStorage.setItem(KEY, JSON.stringify(list));
}

export async function listCVs(ownerId = 'guest') {
  return read().filter((cv) => cv.ownerId === ownerId);
}

export async function getCV(id) {
  return read().find((cv) => cv.id === id) || null;
}

export async function saveCV(cv) {
  const saved = { ...cv, updatedAt: new Date().toISOString() };
  write([...read().filter((item) => item.id !== cv.id), saved]);
  return saved;
}

export async function deleteCV(id) {
  write(read().filter((cv) => cv.id !== id));
}

export async function exportJSON(cv) {
  return JSON.stringify(cv, null, 2);
}

const BACKUP = 'sohojcv-backup';

export async function renameCV(id, name) {
  write(read().map((cv) => (cv.id === id ? { ...cv, name: name.trim(), updatedAt: new Date().toISOString() } : cv)));
}

export async function duplicateCV(id, name) {
  const cv = read().find((item) => item.id === id);
  if (!cv) return null;
  return saveCV({ ...createCV(cv.templateId, structuredClone(cv.data)), name });
}

export async function exportBackup() {
  return JSON.stringify({ type: BACKUP, schemaVersion: SCHEMA_VERSION, cvs: await listCVs() }, null, 2);
}

// Checks one CV from a file before anything is written.
function checkCV(cv) {
  if (!cv?.data?.basics || typeof cv.templateId !== 'string') throw new Error('Invalid CV file');
  if (cv.schemaVersion > SCHEMA_VERSION) throw new Error('CV file is from a newer version');
  return cv;
}

// Adds the CVs of a backup. Nothing is deleted, and a newer saved copy is never overwritten.
function restore(backup) {
  if (!Array.isArray(backup.cvs)) throw new Error('Invalid CV file');
  const list = new Map(read().map((cv) => [cv.id, cv]));
  for (const cv of backup.cvs.map(checkCV)) {
    const id = typeof cv.id === 'string' ? cv.id : crypto.randomUUID();
    if (list.get(id)?.updatedAt >= cv.updatedAt) continue;
    list.set(id, {
      ...createCV(cv.templateId, normalizeData(cv.data)),
      id,
      name: cv.name || '',
      updatedAt: cv.updatedAt || new Date().toISOString(),
    });
  }
  write([...list.values()]);
}

// Takes a single CV file or a full backup. Returns the CV for a single file, null for a backup.
export async function importJSON(text) {
  let file;
  try {
    file = JSON.parse(text);
  } catch {
    throw new Error('This is not a JSON file');
  }
  if (file?.type === BACKUP) {
    restore(file);
    return null;
  }
  const cv = checkCV(file);
  return saveCV({ ...createCV(cv.templateId, normalizeData(cv.data)), name: cv.name || '' });
}
