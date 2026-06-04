import Ico, { icons } from '../components/Ico.jsx';
import Badge from '../components/Badge.jsx';
import TopBar from '../components/TopBar.jsx';
import Sidebar from '../components/Sidebar.jsx';

function TryOutCard({ n, status }) {
  return (
    <div className="rounded-xl bg-amber-50/70 border border-amber-100/80 p-4 shadow-sm hover:shadow-md transition">
      <div className="flex items-center flex-wrap gap-2 mb-1">
        <h4 className="font-bold text-slate-800 text-[16px] mr-1">Try Out Prediksi {n}</h4>
        <Badge kind="cpns" />
        <Badge kind={status} />
      </div>
      <div className="text-[13px] text-slate-400 mb-3">110 soal&nbsp;&nbsp;|&nbsp;&nbsp;100 menit</div>
      <div className="flex gap-2">
        <button className="flex-1 py-2.5 rounded-lg font-bold text-white text-[14px] shadow-sm bg-gradient-to-r from-orange-500 to-amber-400 hover:shadow-md hover:from-orange-600 transition">
          Mulai Ujian
        </button>
        <button className="w-11 rounded-lg bg-slate-800 text-white flex items-center justify-center hover:bg-slate-900 transition">
          <Ico d={icons.chart} size={20} />
        </button>
      </div>
    </div>
  );
}

const CARDS = [
  [27, 'belum'], [26, 'belum'], [25, 'lulus'], [24, 'lulus'], [23, 'lulus'], [22, 'tidak'],
];

const STATS = [
  [icons.bookOpen, 'Materi Diselesaikan', 1],
  [icons.docEdit, 'Try Out Diselesaikan', 4],
  [icons.star, 'Try Out Lulus', 3],
];

export default function DashboardScreen() {
  return (
    <div className="w-full h-full flex flex-col bg-white">
      <TopBar />
      <div className="flex-1 flex overflow-hidden">
        <Sidebar active="Dashboard" />
        <main className="flex-1 bg-slate-50 overflow-hidden p-7">
          {/* welcome banner */}
          <div className="rounded-2xl px-8 py-6 mb-6 flex items-center justify-between bg-gradient-to-r from-amber-200/80 via-amber-100 to-orange-100">
            <div>
              <h2 className="text-[28px] font-extrabold text-slate-800 leading-tight">
                Halo, Moch Ryan Yudha P!
              </h2>
              <p className="text-slate-600 text-[15px] mt-1">
                Siap belajar hari ini? Lanjutkan progres Try Out CPNS-mu!
              </p>
            </div>
            <button className="shrink-0 px-5 py-3 rounded-xl font-bold text-white text-[15px] shadow-md bg-gradient-to-r from-orange-500 to-amber-400">
              Lanjutkan Try Out
            </button>
          </div>

          {/* stat cards */}
          <div className="grid grid-cols-3 gap-5 mb-6">
            {STATS.map(([ic, label, val]) => (
              <div
                key={label}
                className="bg-white rounded-xl shadow-sm hover:shadow-md transition px-6 py-5 flex items-center gap-5"
              >
                <span className="text-orange-500">
                  <Ico d={ic} size={40} sw={1.6} />
                </span>
                <div className="text-center flex-1">
                  <div className="text-[15px] text-slate-500 font-medium">{label}</div>
                  <div className="text-[32px] font-extrabold text-slate-800 leading-tight">{val}</div>
                </div>
              </div>
            ))}
          </div>

          {/* recommendations */}
          <div className="bg-white rounded-2xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-[22px] font-extrabold text-slate-800">
                Rekomendasi Try Out CPNS
              </h3>
              <button className="text-orange-500 font-semibold text-[15px]">Lihat semua</button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {CARDS.map(([n, s]) => (
                <TryOutCard key={n} n={n} status={s} />
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
