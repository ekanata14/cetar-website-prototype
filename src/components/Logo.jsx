export default function Logo({ size = 'md', stacked = false }) {
  const dim = { sm: 30, md: 38, lg: 64 }[size];
  const txt = { sm: 'text-lg', md: 'text-xl', lg: 'text-2xl' }[size];

  const mark = (
    <span
      className="relative inline-flex items-center justify-center shrink-0"
      style={{ width: dim, height: dim }}
    >
      <svg viewBox="0 0 48 48" width={dim} height={dim}>
        <defs>
          <linearGradient id="lg1" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#FB923C" />
            <stop offset="1" stopColor="#F97316" />
          </linearGradient>
        </defs>
        <rect x="1" y="14" width="9" height="3.2" rx="1.6" fill="#FDBA74" />
        <rect x="3" y="21" width="7" height="3.2" rx="1.6" fill="#FCD34D" />
        <rect x="1" y="28" width="9" height="3.2" rx="1.6" fill="#FDBA74" />
        <path
          d="M40 16a14 14 0 1 0 0 16"
          fill="none"
          stroke="url(#lg1)"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M30 9l-7 12h6l-2 11 10-14h-6l3-9z"
          fill="#F59E0B"
          stroke="#fff"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );

  if (stacked) {
    return (
      <div className="flex flex-col items-center gap-1">
        {mark}
        <div className="text-center leading-none">
          <div className="font-extrabold tracking-wide text-[20px] text-orange-500">BIMBEL CETAR</div>
          <div className="text-[8px] tracking-[0.18em] text-orange-400 font-semibold mt-1">
            CEPAT PINTAR DENGAN RUMUS CEPAT
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2.5">
      {mark}
      <span className={`font-extrabold tracking-wide text-orange-500 whitespace-nowrap ${txt}`}>
        BIMBEL CETAR
      </span>
    </div>
  );
}
