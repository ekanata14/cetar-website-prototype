export const icons = {
  menu: 'M4 6h16M4 12h16M4 18h16',
  search: ['M11 19a8 8 0 100-16 8 8 0 000 16z', 'M21 21l-4.3-4.3'],
  home: ['M3 11l9-8 9 8', 'M5 10v10a1 1 0 001 1h12a1 1 0 001-1V10'],
  briefcase: ['M3 8h18v11a1 1 0 01-1 1H4a1 1 0 01-1-1V8z', 'M8 8V6a2 2 0 012-2h4a2 2 0 012 2v2'],
  doc: ['M6 2h8l4 4v16H6z', 'M14 2v4h4', 'M9 13h6', 'M9 17h6'],
  bolt: 'M13 2L4 14h7l-1 8 9-12h-7l1-8z',
  clock: ['M12 22a10 10 0 100-20 10 10 0 000 20z', 'M12 7v5l3 2'],
  bookOpen: [
    'M12 6c-1.5-1.2-4-2-7-2v14c3 0 5.5.8 7 2',
    'M12 6c1.5-1.2 4-2 7-2v14c-3 0-5.5.8-7 2',
    'M12 6v14',
  ],
  video: ['M3 6h13v12H3z', 'M16 10l5-3v10l-5-3'],
  clipboard: ['M9 4h6v3H9z', 'M9 5H6v15h12V5h-3', 'M9 12l2 2 4-4'],
  calendar: ['M4 6h16v15H4z', 'M4 10h16', 'M8 3v4M16 3v4'],
  swap: ['M4 8h13l-3-3', 'M20 16H7l3 3'],
  user: ['M12 12a4 4 0 100-8 4 4 0 000 8z', 'M5 21a7 7 0 0114 0'],
  chevron: 'M6 9l6 6 6-6',
  chart: ['M5 19V11', 'M10 19V5', 'M15 19v-6', 'M20 19v-9'],
  star: 'M12 3l2.6 5.7 6.2.7-4.6 4.2 1.3 6.1L12 16.8 6.5 19.7l1.3-6.1L3.2 9.4l6.2-.7L12 3z',
  docEdit: ['M6 2h8l4 4v9', 'M14 2v4h4', 'M19.5 14.5l2 2-5 5H14v-2.5l5.5-4.5z'],
  arrowLeft: ['M19 12H5', 'M12 19l-7-7 7-7'],
  trophy: [
    'M7 4h10v4a5 5 0 01-10 0V4z',
    'M7 6H4v2a3 3 0 003 3',
    'M17 6h3v2a3 3 0 01-3 3',
    'M9 16h6',
    'M10 19h4',
    'M12 13v3',
  ],
  info: ['M12 22a10 10 0 100-20 10 10 0 000 20z', 'M12 11v5', 'M12 8h.01'],
  lock: ['M5 11h14v9H5z', 'M8 11V8a4 4 0 018 0v3'],
  key: ['M15 8a5 5 0 11-3.2 8.8L8 21H5v-3l4.2-4.2A5 5 0 0115 8z', 'M16.5 9.5h.01'],
};

export default function Ico({ d, size = 22, sw = 1.8, fill = 'none', className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={fill}
      stroke="currentColor"
      strokeWidth={sw}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {Array.isArray(d)
        ? d.map((p, i) => <path key={i} d={p} />)
        : <path d={d} />}
    </svg>
  );
}
