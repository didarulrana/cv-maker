// Every folder here with an index.jsx is picked up automatically.
const modules = import.meta.glob('./*/index.jsx', { eager: true });

export const templates = Object.values(modules)
  .map((mod) => ({ ...mod.meta, Component: mod.default }))
  .sort((a, b) => a.id.localeCompare(b.id));

export function getTemplate(id) {
  return templates.find((t) => t.id === id) || null;
}
