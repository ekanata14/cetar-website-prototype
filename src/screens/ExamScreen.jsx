import { useState, useEffect } from 'react';
import Ico, { icons } from '../components/Ico.jsx';

const TOTAL = 45;

function buildInitialStates() {
  const s = {};
  for (let i = 1; i <= TOTAL; i++) s[i] = 'answered';
  [16, 19, 33, 43, 44].forEach((n) => { s[n] = 'unanswered'; });
  [7, 20].forEach((n) => { s[n] = 'doubt'; });
  return s;
}

const OPTS = [
  ['A', 'Memprioritaskan penyelesaian tugas pada unit Anda sendiri sambil tetap memantau kontribusi unit lain secara umum.'],
  ['B', 'Memberikan waktu adaptasi lebih panjang kepada kedua unit agar pola kerja kolaboratif terbentuk secara bertahap.'],
  ['C', 'Menyesuaikan cara kerja pribadi dengan pola masing-masing unit agar proses tetap berjalan tanpa menimbulkan gesekan.'],
  ['D', 'Menyampaikan perkembangan situasi kepada pimpinan dan menunggu arahan lanjutan terkait mekanisme koordinasi yang akan diterapkan.'],
  ['E', 'Mengusulkan pertemuan koordinasi awal yang difokuskan pada penyamaan ekspektasi, alur komunikasi, dan indikator keberhasilan bersama.'],
];

function fmtTime(s) {
  return [Math.floor(s / 3600), Math.floor(s / 60) % 60, s % 60]
    .map((x) => String(x).padStart(2, '0'))
    .join(':');
}

function Legend({ cls, t }) {
  return (
    <span className="flex items-center gap-2">
      <span className={`w-4 h-4 rounded ${cls}`} />
      {t}
    </span>
  );
}

export default function ExamScreen() {
  const [states, setStates] = useState(buildInitialStates);
  const [cur, setCur] = useState(45);
  const [picked, setPicked] = useState({});
  const [secs, setSecs] = useState(5247);

  useEffect(() => {
    const t = setInterval(() => setSecs((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(t);
  }, []);

  const choose = (letter) => {
    setPicked((p) => ({ ...p, [cur]: letter }));
    setStates((s) => ({ ...s, [cur]: s[cur] === 'doubt' ? 'doubt' : 'answered' }));
  };

  const toggleDoubt = () =>
    setStates((s) => ({
      ...s,
      [cur]: s[cur] === 'doubt' ? (picked[cur] ? 'answered' : 'unanswered') : 'doubt',
    }));

  const cellCls = (n) => {
    const st = states[n];
    const isCur = n === cur;
    let base =
      'h-9 rounded-md text-[14px] font-semibold flex items-center justify-center transition cursor-pointer ';
    if (st === 'answered') base += 'bg-slate-400 text-white hover:bg-slate-500 ';
    else if (st === 'doubt') base += 'bg-amber-400 text-slate-900 hover:bg-amber-500 ';
    else base += 'bg-white text-slate-600 border border-slate-300 hover:border-slate-400 ';
    if (isCur) base += 'ring-2 ring-orange-500 ring-offset-1 ';
    return base;
  };

  return (
    <div className="w-full h-full flex flex-col bg-slate-50">
      {/* sticky header */}
      <header className="h-[68px] shrink-0 bg-white border-b border-slate-100 flex items-center justify-between px-6">
        <span className="w-10 h-10 rounded-lg bg-orange-100 flex items-center justify-center text-orange-500">
          <Ico d={icons.bolt} size={22} fill="currentColor" sw={0} />
        </span>
        <div className="font-mono text-[26px] font-bold tracking-widest text-slate-800 tabular-nums">
          {fmtTime(secs)}
        </div>
        <button className="px-5 py-2.5 rounded-xl font-bold text-white text-[15px] shadow-sm bg-gradient-to-r from-orange-500 to-amber-400">
          Kumpulkan Ujian
        </button>
      </header>

      <div className="flex-1 flex gap-6 p-6 overflow-hidden">
        {/* QUESTION PANEL */}
        <div className="flex-1 flex flex-col gap-4 min-w-0">
          <div className="flex-1 bg-white rounded-2xl shadow-sm p-7 overflow-auto">
            <h3 className="text-center font-bold text-slate-800 text-[17px] mb-4">
              Tes Karakteristik Pribadi (TKP)
            </h3>
            <div className="font-bold text-slate-800 text-[15px] mb-2">Soal nomor {cur}</div>
            <p className="text-slate-600 text-[15px] leading-relaxed text-justify mb-5">
              Dalam pelaksanaan sebuah inisiatif reformasi internal, Anda ditunjuk sebagai penghubung
              antara unit perencana dan unit pelaksana. Kedua unit memiliki ritme kerja dan cara
              pengambilan keputusan yang berbeda. Hingga pertengahan program, koordinasi berjalan
              kurang efektif karena belum ada kesepahaman terkait alur komunikasi dan batas
              kewenangan, sementara tenggat capaian mulai mendekat. Agar kolaborasi lintas divisi
              dapat berjalan lebih efektif dan terarah, langkah paling tepat yang sebaiknya Anda
              lakukan adalah …
            </p>
            <div className="flex flex-col gap-3">
              {OPTS.map(([letter, text]) => {
                const on = picked[cur] === letter;
                return (
                  <button
                    key={letter}
                    onClick={() => choose(letter)}
                    className={`flex items-start gap-3.5 text-left rounded-xl border px-4 py-3.5 transition
                      ${on
                        ? 'border-orange-500 bg-orange-50/40 shadow-sm'
                        : 'border-slate-200 hover:border-orange-300'
                      }`}
                  >
                    <span
                      className={`w-8 h-8 shrink-0 rounded-full flex items-center justify-center text-[14px] font-bold
                        ${on ? 'bg-orange-500 text-white' : 'border border-slate-300 text-slate-600'}`}
                    >
                      {letter}
                    </span>
                    <span className="text-slate-600 text-[14.5px] leading-relaxed pt-1">{text}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* bottom nav */}
          <div className="bg-white rounded-2xl shadow-sm p-4 flex items-center justify-between gap-4">
            <button
              onClick={() => setCur((c) => Math.max(1, c - 1))}
              className="px-6 py-3 rounded-xl bg-slate-700 text-white font-bold text-[15px] hover:bg-slate-800 transition"
            >
              Sebelumnya
            </button>
            <button
              onClick={toggleDoubt}
              className={`px-8 py-3 rounded-xl font-bold text-[15px] border-2 transition
                ${states[cur] === 'doubt'
                  ? 'bg-amber-400 border-amber-400 text-slate-900'
                  : 'border-amber-400 text-amber-500 hover:bg-amber-50'
                }`}
            >
              Ragu-ragu
            </button>
            <button
              onClick={() => setCur((c) => Math.min(TOTAL, c + 1))}
              className="px-6 py-3 rounded-xl text-white font-bold text-[15px] bg-gradient-to-r from-orange-500 to-amber-400 hover:shadow-md transition"
            >
              Selanjutnya
            </button>
          </div>
        </div>

        {/* NAVIGATOR PANEL */}
        <div className="w-[360px] shrink-0 bg-white rounded-2xl shadow-sm p-6 self-start">
          <h3 className="text-center font-bold text-slate-800 text-[16px] mb-4">
            Try Out Prediksi 27 – SKD CPNS
          </h3>
          <div className="grid grid-cols-3 gap-1 bg-slate-100 rounded-xl p-1 mb-5">
            {['TWK', 'TIU', 'TKP'].map((t, i) => (
              <button
                key={t}
                className={`py-2 rounded-lg text-[14px] font-semibold transition
                  ${i === 2 ? 'bg-orange-500 text-white shadow-sm' : 'text-slate-600 hover:bg-white'}`}
              >
                {t}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-2">
            {Array.from({ length: TOTAL }, (_, i) => i + 1).map((n) => (
              <button key={n} onClick={() => setCur(n)} className={cellCls(n)}>
                {n}
              </button>
            ))}
          </div>
          <div className="mt-6 grid grid-cols-2 gap-2 text-[12.5px] text-slate-500">
            <Legend cls="bg-slate-400" t="Terjawab" />
            <Legend cls="bg-white border border-slate-300" t="Belum dijawab" />
            <Legend cls="bg-amber-400" t="Ragu-ragu" />
            <Legend cls="bg-white ring-2 ring-orange-500" t="Soal aktif" />
          </div>
        </div>
      </div>
    </div>
  );
}
