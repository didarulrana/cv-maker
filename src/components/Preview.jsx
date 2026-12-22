import { useEffect, useRef, useState } from 'react';

const A4_WIDTH = 794; // px at 96dpi

export default function Preview({ template, data }) {
  const { Component } = template;
  const box = useRef(null);
  const [scale, setScale] = useState(1);

  // Shrinks the A4 page to fit narrow screens. Printing ignores this (print.css).
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      const { width } = entry.contentRect;
      if (width > 0) setScale(Math.min(1, width / A4_WIDTH));
    });
    observer.observe(box.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="preview" ref={box}>
      <div className="preview-scale" style={{ zoom: scale }}>
        <Component data={data} />
      </div>
    </div>
  );
}
