import Ico, { icons } from '../components/Ico.jsx';
import TopBar from '../components/TopBar.jsx';

const SUBS = [
  ['Tes Wawasan Kebangsaan (TWK)', '30 soal', '30 menit', '65 poin'],
  ['Tes Intelegensia Umum (TIU)', '35 soal', '30 menit', '80 poin'],
  ['Tes Karakteristik Pribadi (TKP)', '30 soal', '40 menit', '166 poin'],
];

const INSTRUCTIONS = [
  'Jangan menutup atau me-refresh halaman saat ujian berlangsung.',
  'Waktu akan terus berjalan meskipun Anda kehilangan koneksi internet sesaat.',
  'Kerjakan semaksimal mungkin! Hasil tryout ini akan menjadi tolok ukur progres belajarmu sebelum menghadapi ujian sesungguhnya.',
];

function Pill({ ic, t }) {
  return (
    <span className="inline-flex items-center gap-1.5 bg-slate-100 text-slate-600 rounded-md px-2.5 py-1 text-[13px] font-medium">
      <Ico d={ic} size={15} /> {t}
    </span>
  );
}

export default function PreExamScreen() {
  return (
    <div className="w-full h-full flex flex-col bg-white">
      <TopBar />
      <div className="flex-1 bg-slate-50 overflow-hidden flex justify-center pt-8 px-6">
        <div className="w-[820px] bg-white rounded-2xl shadow-md p-8 self-start">
          <div className="flex items-center gap-3 mb-3">
            <button className="text-slate-400 hover:text-slate-600">
              <Ico d={icons.arrowLeft} size={24} />
            </button>
            <h2 className="text-[24px] font-extrabold text-slate-800">
              Try Out Prediksi 27 – SKD CPNS
            </h2>
          </div>

          <div className="flex gap-2 mb-6">
            <Pill ic={icons.doc} t="110 soal" />
            <Pill ic={icons.clock} t="100 menit" />
            <Pill ic={icons.trophy} t="Passing grade: Lulus semua subtes" />
          </div>

          <div className="grid grid-cols-3 gap-4 mb-7">
            {SUBS.map(([name, ...rows]) => (
              <div key={name} className="bg-slate-50 rounded-xl p-5 text-center">
                <div className="font-bold text-slate-800 text-[15px] leading-snug mb-3 min-h-[42px]">
                  {name}
                </div>
                {rows.map((r) => (
                  <div key={r} className="text-slate-500 text-[14px]">{r}</div>
                ))}
              </div>
            ))}
          </div>

          <h3 className="text-center font-bold text-slate-800 text-[16px] mb-3">Sistem Penilaian</h3>
          <div className="flex items-center justify-center gap-7 mb-7 text-[15px] text-slate-600">
            <span className="flex items-center gap-2">
              Benar{' '}
              <b className="bg-emerald-500 text-white rounded-md px-2 py-0.5 text-[13px]">+5</b>
            </span>
            <span className="flex items-center gap-2">
              Salah{' '}
              <b className="bg-red-500 text-white rounded-md px-2.5 py-0.5 text-[13px]">0</b>
            </span>
            <span className="flex items-center gap-2">
              Kosong{' '}
              <b className="bg-slate-400 text-white rounded-md px-2.5 py-0.5 text-[13px]">0</b>
            </span>
          </div>

          <h3 className="text-center font-bold text-slate-800 text-[16px] mb-3">
            Instruksi dan Peringatan
          </h3>
          <ul className="space-y-2 text-slate-600 text-[15px] mb-8 max-w-[680px] mx-auto">
            {INSTRUCTIONS.map((t, i) => (
              <li key={i} className="flex gap-2.5">
                <span className="text-slate-400 mt-1.5">•</span>
                <span>{t}</span>
              </li>
            ))}
          </ul>

          <button className="w-full py-3.5 rounded-xl font-bold text-white text-[17px] shadow-md bg-gradient-to-r from-orange-500 to-amber-400 hover:shadow-lg transition">
            Mulai Ujian
          </button>
        </div>
      </div>
    </div>
  );
}
