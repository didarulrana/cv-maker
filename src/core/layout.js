// Section order, hidden sections and custom sections.
// A template's meta.layout lists its columns from top to bottom. A block of two ids
// ("education references") is a pair the design keeps side by side.
// data.hidden lists section ids. data.order keeps one such list per template, because
// designs have different columns.

// Puts the blocks named in `order` into the user's order. The others stay where they are.
export function arrange(blocks, order, idsOf) {
  const rank = (block) => Math.min(...idsOf(block).split(' ').map((id) => {
    const at = order.indexOf(id);
    return at < 0 ? Infinity : at;
  }));
  const movable = blocks.filter((b) => idsOf(b) && rank(b) !== Infinity);
  const sorted = [...movable].sort((a, b) => rank(a) - rank(b));
  return blocks.map((b) => (movable.includes(b) ? sorted.shift() : b));
}

// The columns as the user sees them: "custom" stands for the user's own sections.
export const columnsFor = (layout, data, order) =>
  layout.map((column) => arrange(
    column.flatMap((block) => (block === 'custom' ? data.custom.map((c) => c.id) : [block])),
    order,
    (block) => block,
  ));

const IN_BASICS = ['summary', 'declaration'];

// Empties hidden sections for the preview and print. Saved data is never deleted.
export function applyHidden(data) {
  const hidden = data.hidden || [];
  if (!hidden.length) return data;
  const result = { ...data, basics: { ...data.basics }, custom: (data.custom || []).filter((c) => !hidden.includes(c.id)) };
  for (const id of hidden) {
    if (IN_BASICS.includes(id)) result.basics[id] = '';
    else if (Array.isArray(result[id]) && id !== 'custom') result[id] = [];
  }
  return result;
}
