import Ico, { icons } from '../components/Ico.jsx';
import TopBar from '../components/TopBar.jsx';

const ROWS = [
  { name: 'Try Out Simulasi 27 – SKD CPNS', t: '65 | 130 | 194', total: '389', status: 'lulus', fail: false },
  { name: 'Try Out Simulasi 26 – SKD CPNS', t: '5 | 130 | 0',    total: '135', status: 'tidak', fail: true },
];

export default function ResultsScreen() {
  return (
    <div className="w-full h-full flex flex-col bg-white">
      <TopBar />
      <div className="flex-1 bg-slate-50 overflow-hidden p-7">
        <div className="bg-white rounded-2xl shadow-md p-7">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-[26px] font-extrabold text-slate-800">Riwayat Simulasi</h2>
            <div className="relative w-[300px]">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                <Ico d={icons.search} size={18} />
              </span>
              <input
                disabled
                placeholder="Cari"
                className="w-full border border-slate-200 rounded-xl pl-10 pr-3 py-2.5 text-sm text-slate-600 placeholder:text-slate-400"
              />
            </div>
          </div>
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-slate-600 text-[14px]">
                <th className="font-semibold px-4 py-3 rounded-l-lg">Nama Simulasi</th>
                <th className="font-semibold px-4 py-3">Skor (TWK | TIU | TKP)</th>
                <th className="font-semibold px-4 py-3">Total Skor</th>
                <th className="font-semibold px-4 py-3">Status</th>
                <th className="font-semibold px-4 py-3 rounded-r-lg">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map((r, i) => (
                <tr key={i} className="border-b border-slate-100 text-[15px]">
                  <td className="px-4 py-4 text-slate-700">{r.name}</td>
                  <td className={`px-4 py-4 font-medium ${r.fail ? 'text-red-500' : 'text-slate-700'}`}>
                    {r.t}
                  </td>
                  <td className={`px-4 py-4 font-semibold ${r.fail ? 'text-red-500' : 'text-slate-700'}`}>
                    {r.total}
                  </td>
                  <td className="px-4 py-4">
                    <span
                      className={`inline-flex rounded-full px-3 py-1 text-[13px] font-semibold text-white
                        ${r.status === 'lulus' ? 'bg-emerald-500' : 'bg-red-500'}`}
                    >
                      {r.status === 'lulus' ? 'Lulus' : 'Tidak lulus'}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <button className="text-slate-800 font-bold hover:text-orange-500 transition">
                      Lihat Pembahasan
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
