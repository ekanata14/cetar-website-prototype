const MAP = {
  cpns:  { t: 'CPNS',             c: 'bg-amber-400 text-slate-900' },
  belum: { t: 'Belum dikerjakan', c: 'bg-slate-200 text-slate-500' },
  lulus: { t: 'Lulus',            c: 'bg-emerald-500 text-white' },
  tidak: { t: 'Tidak lulus',      c: 'bg-red-500 text-white' },
};

export default function Badge({ kind }) {
  const { t, c } = MAP[kind];
  return (
    <span className={`inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-semibold ${c}`}>
      {t}
    </span>
  );
}
