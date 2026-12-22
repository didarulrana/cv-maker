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

export async function importJSON(text) {
  let cv;
  try {
    cv = JSON.parse(text);
  } catch {
    throw new Error('This is not a JSON file');
  }
  if (!cv?.data?.basics || typeof cv.templateId !== 'string') throw new Error('Invalid CV file');
  if (cv.schemaVersion > SCHEMA_VERSION) throw new Error('CV file is from a newer version');
  return saveCV(createCV(cv.templateId, normalizeData(cv.data)));
}
