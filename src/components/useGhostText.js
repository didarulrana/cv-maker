import { useLayoutEffect } from 'react';
import { GHOST_END, GHOST_START } from '../core/placeholder.js';

export const canGhost = typeof window.Highlight === 'function' && Boolean(window.CSS?.highlights);

// Colours the marked sample text without changing the template's DOM.
export default function useGhostText(ref, data) {
  useLayoutEffect(() => {
    if (!canGhost || !ref.current) return undefined;
    const ranges = [];
    const walker = document.createTreeWalker(ref.current, NodeFilter.SHOW_TEXT);
    let open = false;
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      let start = 0;
      const add = (end) => {
        const range = new Range();
        range.setStart(node, start);
        range.setEnd(node, end);
        ranges.push(range);
      };
      for (let i = 0; i < node.length; i += 1) {
        if (node.data[i] === GHOST_START) { open = true; start = i; }
        if (node.data[i] === GHOST_END && open) { add(i + 1); open = false; }
      }
      if (open) add(node.length);
    }
    window.CSS.highlights.set('cv-ghost', new window.Highlight(...ranges));
    return () => window.CSS.highlights.delete('cv-ghost');
  }, [ref, data]);
}
