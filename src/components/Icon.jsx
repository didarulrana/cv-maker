const paths = {
  free: 'M12 3l7 4v5c0 5-3.5 8-7 9-3.5-1-7-4-7-9V7z M9 12l2 2 4-4',
  eye: 'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z M12 9a3 3 0 100 6 3 3 0 000-6z',
  file: 'M6 3h9l4 4v14H6z M14 3v5h5 M9 13h7 M9 17h7',
  phone: 'M8 2h8a1 1 0 011 1v18a1 1 0 01-1 1H8a1 1 0 01-1-1V3a1 1 0 011-1z M11 18h2',
  lock: 'M6 11h12v10H6z M8 11V7a4 4 0 018 0v4',
  globe: 'M12 3a9 9 0 100 18 9 9 0 000-18z M3 12h18 M12 3c3 3 3 15 0 18 M12 3c-3 3-3 15 0 18',
  image: 'M4 5h16v14H4z M4 17l5-5 4 4 3-3 4 4 M15 9h.01',
  user: 'M12 4a4 4 0 100 8 4 4 0 000-8z M4 21c1-5 15-5 16 0',
  check: 'M12 3a9 9 0 100 18 9 9 0 000-18z M8 12l3 3 5-6',
  pen: 'M4 20l4-1L19 8l-3-3L5 16z M14 7l3 3',
  mail: 'M3 6h18v12H3z M3 7l9 7 9-7',
  clock: 'M12 3a9 9 0 100 18 9 9 0 000-18z M12 7v5l3 3',
  pin: 'M12 21s-7-6-7-11a7 7 0 0114 0c0 5-7 11-7 11z M12 8a2 2 0 100 4 2 2 0 000-4z',
};

export default function Icon({ name, color }) {
  return (
    <span className="icon" style={color && { color }} aria-hidden="true">
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d={paths[name]} />
      </svg>
    </span>
  );
}
