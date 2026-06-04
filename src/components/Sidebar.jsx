import Ico, { icons } from './Ico.jsx';

const GROUPS = [
  { label: 'Beranda', items: [['home', 'Dashboard']] },
  {
    label: 'Simulasi & Ujian',
    items: [
      ['briefcase', 'Try Out CPNS'],
      ['star', 'Try Out UTBK'],
      ['clipboard', 'Try Out ANBK'],
      ['bolt', 'Mini Try Out'],
      ['clock', 'Riwayat Simulasi'],
    ],
  },
  {
    label: 'Materi Belajar',
    items: [
      ['bookOpen', 'Modul Materi'],
      ['video', 'Video Pembelajaran'],
    ],
  },
  {
    label: 'Fitur Ekstra',
    items: [
      ['clipboard', 'Daftar Tugas'],
      ['calendar', 'Rencana Mingguan'],
      ['swap', 'Panduan'],
    ],
  },
];

export default function Sidebar({ active = 'Dashboard' }) {
  return (
    <aside className="w-[300px] shrink-0 bg-white border-r border-slate-100 py-5 px-5 overflow-hidden">
      <div className="relative mb-5">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
          <Ico d={icons.search} size={18} />
        </span>
        <input
          disabled
          placeholder="Belajar apa hari ini?"
          className="w-full bg-white border border-slate-200 rounded-xl pl-10 pr-3 py-2.5 text-sm text-slate-600 placeholder:text-slate-400"
        />
      </div>
      <nav className="flex flex-col gap-5">
        {GROUPS.map((g) => (
          <div key={g.label}>
            <div className="text-[12px] font-medium text-slate-400 mb-2 px-1">{g.label}</div>
            <div className="flex flex-col gap-1">
              {g.items.map(([ic, name]) => {
                const on = name === active;
                return (
                  <button
                    key={name}
                    className={`flex items-center gap-3 rounded-xl px-2.5 py-2 text-[15px] font-medium transition
                      ${on ? 'bg-orange-50 text-slate-800' : 'text-slate-600 hover:bg-slate-50'}`}
                  >
                    <span
                      className={`w-9 h-9 rounded-lg flex items-center justify-center text-white shrink-0
                        ${on ? 'bg-orange-500' : 'bg-orange-400'}`}
                    >
                      <Ico d={icons[ic]} size={18} />
                    </span>
                    {name}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </nav>
    </aside>
  );
}
