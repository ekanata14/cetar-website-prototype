import { useState, useEffect, useRef } from 'react';
import {
  Home, BookOpen, User, CreditCard, Menu, X, ChevronRight, ChevronLeft,
  Clock, CheckCircle, XCircle, Star, Zap, Award, Bell, LogOut,
  Eye, EyeOff, Grid, AlertCircle, Trophy, TrendingUp, Users, Lock,
} from 'lucide-react';

/* ─── Mock Data ─────────────────────────────────────────────── */
const TRYOUTS = [
  { id: 1, title: 'SKD CPNS 2024 — Paket A', category: 'SKD', questions: 110, duration: '90 menit', difficulty: 'Sedang', rating: 4.8 },
  { id: 2, title: 'SKD CPNS 2024 — Paket B', category: 'SKD', questions: 110, duration: '90 menit', difficulty: 'Sulit', rating: 4.7 },
  { id: 3, title: 'TWK Intensif — Wawasan Kebangsaan', category: 'TWK', questions: 35, duration: '30 menit', difficulty: 'Mudah', rating: 4.9 },
  { id: 4, title: 'TIU Intensif — Penalaran Analitis', category: 'TIU', questions: 35, duration: '30 menit', difficulty: 'Sedang', rating: 4.6 },
];

const TAB_COUNTS = { TWK: 35, TIU: 35, TKP: 40 };

const buildQuestions = () => ({
  TWK: Array.from({ length: 35 }, (_, i) => ({
    id: `TWK-${i + 1}`,
    text: `Soal TWK No. ${i + 1}: Dalam rangka menjaga persatuan dan kesatuan bangsa, sikap yang paling mencerminkan nilai-nilai Pancasila sila ke-3 adalah…`,
    options: [
      'Mengutamakan kepentingan suku dan daerah asal sendiri',
      'Menghargai perbedaan budaya dan menjunjung kebersamaan',
      'Menolak segala bentuk pengaruh dari luar negeri',
      'Mendahulukan keputusan pribadi di atas musyawarah',
      'Tidak peduli terhadap kondisi masyarakat sekitar',
    ],
  })),
  TIU: Array.from({ length: 35 }, (_, i) => ({
    id: `TIU-${i + 1}`,
    text: `Soal TIU No. ${i + 1}: Jika x² − 5x + 6 = 0, maka jumlah semua nilai x yang memenuhi persamaan tersebut adalah…`,
    options: ['2', '3', '5', '6', '8'],
  })),
  TKP: Array.from({ length: 40 }, (_, i) => ({
    id: `TKP-${i + 1}`,
    text: `Soal TKP No. ${i + 1}: Atasan Anda meminta Anda mengerjakan tugas di luar kompetensi utama Anda dengan tenggat waktu yang sangat ketat. Sikap Anda adalah…`,
    options: [
      'Menolak dengan tegas karena bukan bidang keahlian saya',
      'Menerima, lalu segera belajar dan meminta bimbingan yang tepat',
      'Mengerjakan seadanya agar tidak terlihat menolak',
      'Diam dan berharap atasan memberikan tugas lain',
      'Menyerahkan tugas tersebut ke rekan tanpa sepengetahuan atasan',
    ],
  })),
});

const PLANS = {
  bulanan: [
    {
      name: 'Gratis', price: 'Rp 0', period: '/ bulan', color: 'slate', current: true,
      features: ['5 Try Out per bulan', 'Soal dasar TWK, TIU, TKP', 'Skor & statistik dasar'],
      disabled: ['Pembahasan video', 'Analisis AI Personal', 'Akses 500+ Paket TO', 'Live Session & Webinar'],
    },
    {
      name: 'Pro', price: 'Rp 89.000', period: '/ bulan', color: 'orange', popular: true,
      features: ['Try Out Unlimited', 'Semua soal TWK, TIU, TKP', 'Pembahasan video lengkap', 'Analisis AI Personal', 'Akses 500+ Paket TO'],
      disabled: ['Live Session & Webinar'],
    },
    {
      name: 'Elite', price: 'Rp 149.000', period: '/ bulan', color: 'purple',
      features: ['Semua fitur Pro', 'Live Session & Webinar', 'Konsultasi 1-on-1', 'Garansi Uang Kembali', 'Materi Eksklusif'],
      disabled: [],
    },
  ],
  tahunan: [
    {
      name: 'Gratis', price: 'Rp 0', period: '/ tahun', color: 'slate', current: true,
      features: ['5 Try Out per bulan', 'Soal dasar TWK, TIU, TKP', 'Skor & statistik dasar'],
      disabled: ['Pembahasan video', 'Analisis AI Personal', 'Akses 500+ Paket TO', 'Live Session & Webinar'],
    },
    {
      name: 'Pro', price: 'Rp 799.000', period: '/ tahun', color: 'orange', popular: true, savings: 'Hemat Rp 269.000',
      features: ['Try Out Unlimited', 'Semua soal TWK, TIU, TKP', 'Pembahasan video lengkap', 'Analisis AI Personal', 'Akses 500+ Paket TO'],
      disabled: ['Live Session & Webinar'],
    },
    {
      name: 'Elite', price: 'Rp 1.299.000', period: '/ tahun', color: 'purple', savings: 'Hemat Rp 489.000',
      features: ['Semua fitur Pro', 'Live Session & Webinar', 'Konsultasi 1-on-1', 'Garansi Uang Kembali', 'Materi Eksklusif'],
      disabled: [],
    },
  ],
};

/* ─── Helpers ────────────────────────────────────────────────── */
const pad = (n) => String(n).padStart(2, '0');
const fmt = (s) => `${pad(Math.floor(s / 3600))}:${pad(Math.floor((s % 3600) / 60))}:${pad(s % 60)}`;

/* ═══════════════════════════════════════════════════════════════
   ROOT APP
═══════════════════════════════════════════════════════════════ */
export default function App() {
  /* navigation */
  const [screen, setScreen]           = useState('login');
  const [authMode, setAuthMode]       = useState('login');
  const [sidebarOpen, setSidebar]     = useState(false);
  /* subscription / payment */
  const [selectedPlan, setPlan]       = useState(null);
  const [pricingTab, setPricingTab]   = useState('bulanan');
  const [paymentMethod, setPayMethod] = useState('bank');
  const [paymentSuccess, setPayOK]    = useState(false);
  /* profile */
  const [showPw, setShowPw]           = useState(false);
  /* exam */
  const [questions]                   = useState(buildQuestions);
  const [answers, setAnswers]         = useState({});
  const [examTab, setExamTab]         = useState('TWK');
  const [qIdx, setQIdx]               = useState(0);
  const [timeLeft, setTimeLeft]       = useState(5400);
  const [navDrawer, setNavDrawer]     = useState(false);
  const timerRef                      = useRef(null);

  /* timer lifecycle */
  useEffect(() => {
    if (screen === 'exam-engine') {
      timerRef.current = setInterval(() => {
        setTimeLeft((t) => {
          if (t <= 1) { clearInterval(timerRef.current); go('result'); return 0; }
          return t - 1;
        });
      }, 1000);
    } else {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [screen]);

  const go = (s) => { setScreen(s); setSidebar(false); setNavDrawer(false); };

  const startExam = () => {
    setTimeLeft(5400);
    setAnswers({});
    setExamTab('TWK');
    setQIdx(0);
    go('exam-engine');
  };

  const totalAnswered = Object.keys(answers).length;
  const answeredIn = (tab) => Object.keys(answers).filter((k) => k.startsWith(tab)).length;

  const currentQList = questions[examTab];
  const currentQ     = currentQList[qIdx];

  const timerColor = timeLeft < 600 ? 'text-red-500' : timeLeft < 1800 ? 'text-yellow-500' : 'text-emerald-600';

  /* score mock */
  const twkScore = 75, tiuScore = 80, tkpScore = 156;
  const totalScore = twkScore + tiuScore + tkpScore;
  const passed = totalScore >= 311;

  /* ── Shared sub-components ─────────────────────────────────── */

  /* Sidebar */
  const Sidebar = () => {
    const nav = [
      { icon: Home,       label: 'Dashboard', s: 'dashboard' },
      { icon: BookOpen,   label: 'Try Out',   s: 'pre-exam' },
      { icon: CreditCard, label: 'Langganan', s: 'subscription' },
      { icon: User,       label: 'Profil',    s: 'profile' },
    ];
    return (
      <>
        {sidebarOpen && (
          <div className="fixed inset-0 bg-black/50 z-30 lg:hidden" onClick={() => setSidebar(false)} />
        )}
        <aside className={`
          fixed inset-y-0 left-0 w-64 bg-slate-800 z-40 flex flex-col
          transition-transform duration-300
          lg:relative lg:translate-x-0 lg:z-auto
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        `}>
          {/* logo */}
          <div className="p-5 border-b border-slate-700 flex items-center gap-3">
            <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center flex-shrink-0">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="text-white text-xl font-bold">Cetar</span>
            <button className="ml-auto lg:hidden text-slate-400 hover:text-white" onClick={() => setSidebar(false)}>
              <X className="w-5 h-5" />
            </button>
          </div>
          {/* nav */}
          <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
            {nav.map(({ icon: Icon, label, s }) => (
              <button key={s} onClick={() => go(s)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  screen === s ? 'bg-orange-500 text-white' : 'text-slate-400 hover:bg-slate-700 hover:text-white'
                }`}>
                <Icon className="w-5 h-5 flex-shrink-0" />{label}
              </button>
            ))}
          </nav>
          {/* user */}
          <div className="p-4 border-t border-slate-700">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-orange-200 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-orange-700 text-xs font-bold">BS</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-white text-sm font-semibold truncate">Budi Santoso</p>
                <p className="text-slate-400 text-xs truncate">budi@email.com</p>
              </div>
              <button onClick={() => go('login')} className="text-slate-400 hover:text-red-400">
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          </div>
        </aside>
      </>
    );
  };

  /* Top bar */
  const Topbar = ({ title }) => (
    <header className="sticky top-0 z-20 bg-white border-b border-slate-100 px-4 md:px-6 py-3 flex items-center gap-3">
      <button className="lg:hidden p-2 text-slate-600 hover:text-slate-900 rounded-xl hover:bg-slate-100"
        onClick={() => setSidebar(true)}>
        <Menu className="w-5 h-5" />
      </button>
      <h1 className="text-base md:text-lg font-semibold text-slate-800 flex-1 truncate">{title}</h1>
      <button className="relative p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-xl">
        <Bell className="w-5 h-5" />
        <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-orange-500 rounded-full" />
      </button>
      <button onClick={() => go('profile')}
        className="w-9 h-9 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
        <span className="text-orange-600 text-xs font-bold">BS</span>
      </button>
    </header>
  );

  /* App shell */
  const Shell = ({ title, children }) => (
    <div className="min-h-screen bg-slate-50 flex" style={{ fontFamily: 'Inter, sans-serif' }}>
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Topbar title={title} />
        <main className="flex-1 overflow-y-auto p-4 md:p-6">{children}</main>
      </div>
    </div>
  );

  /* Question nav grid */
  const QGrid = ({ close }) => (
    <div className="space-y-5">
      {['TWK', 'TIU', 'TKP'].map((tab) => (
        <div key={tab}>
          <p className="text-xs font-bold text-slate-500 mb-2 uppercase tracking-wider">{tab}</p>
          <div className="grid grid-cols-7 gap-1">
            {Array.from({ length: TAB_COUNTS[tab] }, (_, i) => {
              const qid = `${tab}-${i + 1}`;
              const answered = !!answers[qid];
              const active = examTab === tab && qIdx === i;
              return (
                <button key={i}
                  onClick={() => { setExamTab(tab); setQIdx(i); close?.(); }}
                  className={`aspect-square rounded-lg text-xs font-semibold transition-all ${
                    active   ? 'bg-orange-500 text-white shadow-md' :
                    answered ? 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200' :
                               'bg-slate-100 text-slate-500 hover:bg-slate-200'
                  }`}>
                  {i + 1}
                </button>
              );
            })}
          </div>
        </div>
      ))}
      <div className="pt-2 space-y-2">
        {[
          { cls: 'bg-orange-500', label: 'Sedang dikerjakan' },
          { cls: 'bg-emerald-100 border border-emerald-300', label: 'Sudah dijawab' },
          { cls: 'bg-slate-100 border border-slate-200', label: 'Belum dijawab' },
        ].map(({ cls, label }) => (
          <div key={label} className="flex items-center gap-2 text-xs text-slate-500">
            <div className={`w-4 h-4 rounded ${cls}`} />
            <span>{label}</span>
          </div>
        ))}
      </div>
    </div>
  );

  /* ── SCREENS ────────────────────────────────────────────────── */

  /* 1. AUTH */
  if (screen === 'login' || screen === 'register') return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-orange-100 flex items-center justify-center p-4"
      style={{ fontFamily: 'Inter, sans-serif' }}>
      <div className="w-full max-w-md">
        {/* logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-500 rounded-2xl shadow-lg shadow-orange-200 mb-4">
            <Zap className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-extrabold text-slate-800">Cetar</h1>
          <p className="text-slate-500 text-sm mt-1">Platform CBT CPNS Terpercaya</p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg shadow-slate-200/60 p-8">
          {/* tabs */}
          <div className="flex bg-slate-100 rounded-xl p-1 mb-6">
            {['login', 'register'].map((m) => (
              <button key={m} onClick={() => setAuthMode(m)}
                className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all ${
                  authMode === m ? 'bg-white text-orange-500 shadow-sm' : 'text-slate-500 hover:text-slate-700'
                }`}>
                {m === 'login' ? 'Masuk' : 'Daftar'}
              </button>
            ))}
          </div>

          {authMode === 'login' ? (
            <div className="space-y-4">
              <Field label="Email"><input type="email" placeholder="nama@email.com" className={inp} /></Field>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
                <div className="relative">
                  <input type={showPw ? 'text' : 'password'} placeholder="••••••••" className={`${inp} pr-11`} />
                  <button onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                    {showPw ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
                <div className="text-right mt-1">
                  <button className="text-xs text-orange-500 hover:underline">Lupa password?</button>
                </div>
              </div>
              <Btn onClick={() => go('dashboard')}>Masuk</Btn>
              <Divider />
              <GoogleBtn />
            </div>
          ) : (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <Field label="Nama Depan"><input type="text" placeholder="Budi" className={inp} /></Field>
                <Field label="Nama Belakang"><input type="text" placeholder="Santoso" className={inp} /></Field>
              </div>
              <Field label="Email"><input type="email" placeholder="nama@email.com" className={inp} /></Field>
              <Field label="No. Telepon"><input type="tel" placeholder="081234567890" className={inp} /></Field>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
                <div className="relative">
                  <input type={showPw ? 'text' : 'password'} placeholder="Min. 8 karakter" className={`${inp} pr-11`} />
                  <button onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                    {showPw ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>
              <Btn onClick={() => go('dashboard')}>Daftar Sekarang</Btn>
              <p className="text-center text-xs text-slate-400">
                Dengan mendaftar, Anda menyetujui{' '}
                <button className="text-orange-500 hover:underline">Syarat &amp; Ketentuan</button>
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  /* 2. DASHBOARD */
  if (screen === 'dashboard') return (
    <Shell title="Dashboard">
      {paymentSuccess && (
        <div className="mb-5 bg-emerald-50 border border-emerald-200 rounded-xl p-4 flex items-center gap-3">
          <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0" />
          <p className="text-sm text-emerald-700 font-medium flex-1">Pembayaran berhasil! Akses Premium Anda sudah aktif.</p>
          <button onClick={() => setPayOK(false)} className="text-emerald-400 hover:text-emerald-600"><X className="w-4 h-4" /></button>
        </div>
      )}

      {/* welcome banner */}
      <div className="bg-gradient-to-r from-orange-500 to-amber-500 rounded-2xl p-6 mb-6 text-white">
        <p className="text-orange-100 text-sm">Selamat datang kembali 👋</p>
        <h2 className="text-2xl font-extrabold mt-0.5">Budi Santoso</h2>
        <p className="text-orange-100 text-sm">Formasi: Analis Kebijakan — Kemenkeu</p>
        <div className="mt-4 bg-white/20 rounded-xl p-3">
          <div className="flex justify-between text-sm mb-2">
            <span>Progress Belajar</span><span className="font-bold">68%</span>
          </div>
          <div className="h-2 bg-white/30 rounded-full">
            <div className="h-2 bg-white rounded-full" style={{ width: '68%' }} />
          </div>
        </div>
      </div>

      {/* stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Try Out Selesai', value: '24', Icon: BookOpen,   bg: 'bg-blue-50',   ic: 'text-blue-500' },
          { label: 'Rata-rata Skor',  value: '342', Icon: TrendingUp, bg: 'bg-emerald-50', ic: 'text-emerald-500' },
          { label: 'Passing Grade',   value: '311', Icon: Award,      bg: 'bg-orange-50', ic: 'text-orange-500' },
          { label: 'Peringkat',       value: '#128', Icon: Trophy,    bg: 'bg-purple-50', ic: 'text-purple-500' },
        ].map(({ label, value, Icon, bg, ic }) => (
          <div key={label} className="bg-white rounded-xl p-4 shadow-sm border border-slate-100">
            <div className={`w-9 h-9 ${bg} rounded-lg flex items-center justify-center mb-3`}>
              <Icon className={`w-5 h-5 ${ic}`} />
            </div>
            <p className="text-2xl font-extrabold text-slate-800">{value}</p>
            <p className="text-xs text-slate-500 mt-0.5">{label}</p>
          </div>
        ))}
      </div>

      {/* try out grid */}
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-base font-bold text-slate-800">Rekomendasi Try Out</h3>
        <button className="text-sm text-orange-500 font-medium hover:underline">Lihat Semua</button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        {TRYOUTS.map((to) => (
          <div key={to.id} className="bg-white rounded-xl p-5 shadow-sm border border-slate-100 hover:border-orange-200 hover:shadow-md transition-all">
            <div className="flex items-start justify-between mb-3">
              <span className={`text-xs font-bold px-2 py-1 rounded-lg ${
                to.category === 'SKD' ? 'bg-blue-100 text-blue-700' :
                to.category === 'TWK' ? 'bg-emerald-100 text-emerald-700' : 'bg-purple-100 text-purple-700'
              }`}>{to.category}</span>
              <div className="flex items-center gap-1">
                <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                <span className="text-xs font-semibold text-slate-600">{to.rating}</span>
              </div>
            </div>
            <h4 className="font-semibold text-slate-800 mb-2 text-sm leading-snug">{to.title}</h4>
            <div className="flex items-center gap-4 text-xs text-slate-500 mb-4">
              <span className="flex items-center gap-1"><BookOpen className="w-3.5 h-3.5" />{to.questions} soal</span>
              <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{to.duration}</span>
              <span className={`font-semibold ${
                to.difficulty === 'Mudah' ? 'text-emerald-500' :
                to.difficulty === 'Sedang' ? 'text-yellow-500' : 'text-red-500'
              }`}>{to.difficulty}</span>
            </div>
            <button onClick={() => go('pre-exam')}
              className="w-full bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold py-2.5 rounded-xl transition-colors">
              Mulai Try Out
            </button>
          </div>
        ))}
      </div>

      {/* upgrade banner */}
      <div className="bg-gradient-to-r from-slate-800 to-slate-700 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Zap className="w-4 h-4 text-orange-400" />
            <span className="text-orange-400 text-xs font-bold tracking-widest uppercase">Premium</span>
          </div>
          <h4 className="text-white font-bold">Akses 500+ Paket Try Out</h4>
          <p className="text-slate-400 text-sm mt-0.5">Analisis AI + Pembahasan Video Lengkap</p>
        </div>
        <button onClick={() => go('subscription')}
          className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-3 rounded-xl text-sm transition-colors flex-shrink-0">
          Upgrade Sekarang
        </button>
      </div>
    </Shell>
  );

  /* 3. PROFILE */
  if (screen === 'profile') return (
    <Shell title="Profil Saya">
      <div className="max-w-2xl mx-auto space-y-5">
        {/* avatar card */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex flex-col sm:flex-row items-center gap-5">
          <div className="relative">
            <div className="w-24 h-24 bg-orange-100 rounded-2xl flex items-center justify-center">
              <span className="text-orange-600 text-3xl font-extrabold">BS</span>
            </div>
            <button className="absolute -bottom-2 -right-2 w-8 h-8 bg-orange-500 text-white rounded-lg flex items-center justify-center shadow-md hover:bg-orange-600 transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
              </svg>
            </button>
          </div>
          <div className="text-center sm:text-left flex-1">
            <h3 className="text-xl font-extrabold text-slate-800">Budi Santoso</h3>
            <p className="text-slate-500 text-sm">budi@email.com</p>
            <span className="inline-block mt-2 bg-orange-100 text-orange-600 text-xs font-bold px-3 py-1 rounded-full">Paket Gratis</span>
          </div>
          <button onClick={() => go('subscription')}
            className="bg-orange-500 text-white text-sm font-semibold px-4 py-2.5 rounded-xl hover:bg-orange-600 transition-colors flex-shrink-0">
            Upgrade Premium
          </button>
        </div>

        {/* personal info */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
          <h4 className="text-sm font-bold text-slate-800 mb-4">Informasi Pribadi</h4>
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field label="Nama Depan"><input defaultValue="Budi" className={inp} /></Field>
              <Field label="Nama Belakang"><input defaultValue="Santoso" className={inp} /></Field>
            </div>
            <Field label="Email"><input type="email" defaultValue="budi@email.com" className={inp} /></Field>
            <Field label="No. Telepon"><input type="tel" defaultValue="081234567890" className={inp} /></Field>
            <Field label="Formasi CPNS"><input defaultValue="Analis Kebijakan — Kemenkeu" className={inp} /></Field>
            <Field label="Kota / Domisili">
              <select className={`${inp} bg-white`}>
                <option>Jakarta Selatan</option>
                <option>Jakarta Pusat</option>
                <option>Bandung</option>
                <option>Surabaya</option>
                <option>Medan</option>
              </select>
            </Field>
          </div>
        </div>

        {/* change password */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
          <h4 className="text-sm font-bold text-slate-800 mb-4">Ganti Password</h4>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Password Lama</label>
              <div className="relative">
                <input type={showPw ? 'text' : 'password'} placeholder="••••••••" className={`${inp} pr-11`} />
                <button onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                  {showPw ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>
            <Field label="Password Baru"><input type="password" placeholder="Min. 8 karakter" className={inp} /></Field>
            <Field label="Konfirmasi Password"><input type="password" placeholder="Ulangi password baru" className={inp} /></Field>
          </div>
        </div>

        <button className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-3.5 rounded-xl transition-colors shadow-md">
          Simpan Perubahan
        </button>
      </div>
    </Shell>
  );

  /* 4. SUBSCRIPTION */
  if (screen === 'subscription') return (
    <Shell title="Langganan">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-extrabold text-slate-800 mb-1">Pilih Paket Terbaik Anda</h2>
          <p className="text-slate-500 text-sm">Hemat hingga 25% dengan paket tahunan</p>
          <div className="inline-flex bg-slate-100 rounded-xl p-1 mt-4">
            {['bulanan', 'tahunan'].map((t) => (
              <button key={t} onClick={() => setPricingTab(t)}
                className={`px-5 py-2 rounded-lg text-sm font-semibold transition-all capitalize ${
                  pricingTab === t ? 'bg-white text-orange-500 shadow-sm' : 'text-slate-500 hover:text-slate-700'
                }`}>
                {t}
                {t === 'tahunan' && (
                  <span className="ml-2 bg-emerald-100 text-emerald-600 text-xs px-2 py-0.5 rounded-full font-bold">−25%</span>
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PLANS[pricingTab].map((plan) => (
            <div key={plan.name} className={`relative bg-white rounded-2xl p-6 border-2 transition-all ${
              plan.color === 'orange' ? 'border-orange-400 shadow-lg shadow-orange-100' : 'border-slate-100 shadow-sm'
            }`}>
              {plan.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <span className="bg-orange-500 text-white text-xs font-extrabold px-4 py-1 rounded-full tracking-wide uppercase">Populer</span>
                </div>
              )}
              {plan.savings && (
                <span className="inline-block bg-emerald-50 text-emerald-600 text-xs font-bold px-3 py-1 rounded-lg mb-3">
                  {plan.savings}
                </span>
              )}
              <h3 className={`text-lg font-extrabold mb-0.5 ${
                plan.color === 'orange' ? 'text-orange-500' :
                plan.color === 'purple' ? 'text-purple-600' : 'text-slate-700'
              }`}>{plan.name}</h3>
              <div className="mb-5">
                <span className="text-2xl font-extrabold text-slate-800">{plan.price}</span>
                <span className="text-slate-400 text-sm"> {plan.period}</span>
              </div>
              <div className="space-y-2.5 mb-6">
                {plan.features.map((f) => (
                  <div key={f} className="flex items-start gap-2 text-sm">
                    <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-700">{f}</span>
                  </div>
                ))}
                {plan.disabled.map((f) => (
                  <div key={f} className="flex items-start gap-2 text-sm">
                    <XCircle className="w-4 h-4 text-slate-300 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-400">{f}</span>
                  </div>
                ))}
              </div>
              {plan.current ? (
                <button disabled className="w-full bg-slate-100 text-slate-400 font-semibold py-3 rounded-xl text-sm cursor-not-allowed">
                  Paket Saat Ini
                </button>
              ) : (
                <button onClick={() => { setPlan(plan); go('payment'); }}
                  className={`w-full font-semibold py-3 rounded-xl text-sm transition-colors ${
                    plan.color === 'orange' ? 'bg-orange-500 hover:bg-orange-600 text-white' : 'bg-slate-800 hover:bg-slate-700 text-white'
                  }`}>
                  Pilih {plan.name}
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </Shell>
  );

  /* 5. PAYMENT */
  if (screen === 'payment') {
    const plan = selectedPlan ?? PLANS.bulanan[1];
    return (
      <Shell title="Pembayaran">
        <div className="max-w-xl mx-auto space-y-5">
          {/* summary */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
            <h4 className="text-sm font-bold text-slate-800 mb-4">Ringkasan Pesanan</h4>
            <div className="flex justify-between py-3 border-b border-slate-100">
              <div>
                <p className="font-semibold text-slate-800 text-sm">Paket {plan.name}</p>
                <p className="text-xs text-slate-500">{plan.period}</p>
              </div>
              <p className="font-semibold text-slate-800 text-sm">{plan.price}</p>
            </div>
            <div className="flex justify-between py-3 border-b border-slate-100 text-sm text-slate-500">
              <span>PPN (11%)</span><span>Rp 9.790</span>
            </div>
            <div className="flex justify-between pt-3">
              <span className="font-bold text-slate-800">Total</span>
              <span className="font-extrabold text-orange-500 text-lg">Rp 98.790</span>
            </div>
          </div>

          {/* promo */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
            <h4 className="text-sm font-bold text-slate-800 mb-3">Kode Promo</h4>
            <div className="flex gap-2">
              <input type="text" placeholder="Masukkan kode promo" className={`${inp} flex-1`} />
              <button className="bg-orange-100 text-orange-600 font-semibold px-4 rounded-xl text-sm hover:bg-orange-200 transition-colors">Pakai</button>
            </div>
          </div>

          {/* payment methods */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
            <h4 className="text-sm font-bold text-slate-800 mb-4">Metode Pembayaran</h4>
            <div className="space-y-3">
              {[
                { id: 'bank',    label: 'Transfer Bank',      desc: 'BCA, BNI, BRI, Mandiri', emoji: '🏦' },
                { id: 'ewallet', label: 'E-Wallet',           desc: 'GoPay, OVO, DANA, ShopeePay', emoji: '📱' },
                { id: 'card',    label: 'Kartu Kredit/Debit', desc: 'Visa, Mastercard', emoji: '💳' },
              ].map((m) => (
                <button key={m.id} onClick={() => setPayMethod(m.id)}
                  className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all text-left ${
                    paymentMethod === m.id ? 'border-orange-400 bg-orange-50' : 'border-slate-100 hover:border-slate-200 bg-white'
                  }`}>
                  <span className="text-2xl">{m.emoji}</span>
                  <div className="flex-1">
                    <p className="font-semibold text-slate-800 text-sm">{m.label}</p>
                    <p className="text-xs text-slate-500">{m.desc}</p>
                  </div>
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                    paymentMethod === m.id ? 'border-orange-500' : 'border-slate-300'
                  }`}>
                    {paymentMethod === m.id && <div className="w-2.5 h-2.5 bg-orange-500 rounded-full" />}
                  </div>
                </button>
              ))}
            </div>

            {paymentMethod === 'bank' && (
              <div className="mt-4 bg-slate-50 rounded-xl p-4">
                <p className="text-xs font-semibold text-slate-600 mb-2">Pilih Bank Tujuan:</p>
                <div className="grid grid-cols-2 gap-2">
                  {['BCA', 'BNI', 'BRI', 'Mandiri'].map((b) => (
                    <button key={b}
                      className="border border-slate-200 bg-white hover:border-orange-300 hover:bg-orange-50 text-slate-700 text-sm font-medium py-2.5 rounded-lg transition-colors">
                      {b}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <button
            onClick={() => { setPayOK(true); go('dashboard'); }}
            className="w-full bg-orange-500 hover:bg-orange-600 text-white font-extrabold py-4 rounded-xl transition-colors shadow-lg text-base">
            Bayar Sekarang — Rp 98.790
          </button>
          <p className="text-center text-xs text-slate-400 flex items-center justify-center gap-1.5">
            <Lock className="w-3.5 h-3.5" /> Pembayaran aman dienkripsi SSL 256-bit
          </p>
        </div>
      </Shell>
    );
  }

  /* 6. PRE-EXAM */
  if (screen === 'pre-exam') return (
    <div className="min-h-screen bg-slate-50" style={{ fontFamily: 'Inter, sans-serif' }}>
      <header className="bg-white border-b border-slate-100 px-4 py-4 flex items-center gap-3 sticky top-0 z-20">
        <button onClick={() => go('dashboard')} className="p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-xl">
          <ChevronLeft className="w-5 h-5" />
        </button>
        <h1 className="font-bold text-slate-800">Detail Try Out</h1>
      </header>

      <div className="max-w-xl mx-auto p-4 md:p-6 space-y-5">
        {/* hero */}
        <div className="bg-gradient-to-br from-orange-500 to-amber-500 rounded-2xl p-6 text-white">
          <span className="bg-white/25 text-white text-xs font-bold px-3 py-1 rounded-full">SKD CPNS 2024</span>
          <h2 className="text-xl font-extrabold mt-3">SKD CPNS 2024 — Paket A</h2>
          <p className="text-orange-100 text-sm mt-1">Simulasi ujian seleksi kompetensi dasar lengkap</p>
          <div className="grid grid-cols-3 gap-3 mt-5">
            {[{ label: 'Total Soal', v: '110' }, { label: 'Durasi', v: '90 Menit' }, { label: 'Peserta', v: '12.4K' }].map(({ label, v }) => (
              <div key={label} className="bg-white/20 rounded-xl p-3 text-center">
                <p className="text-lg font-extrabold">{v}</p>
                <p className="text-orange-100 text-xs">{label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* composition */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
          <h3 className="font-bold text-slate-800 mb-4">Komposisi Soal</h3>
          <div className="space-y-3">
            {[
              { name: 'TWK', full: 'Tes Wawasan Kebangsaan',    count: 35, pg: 65,  max: 175, cls: 'bg-blue-500' },
              { name: 'TIU', full: 'Tes Intelegensia Umum',     count: 35, pg: 80,  max: 175, cls: 'bg-emerald-500' },
              { name: 'TKP', full: 'Tes Karakteristik Pribadi', count: 40, pg: 166, max: 225, cls: 'bg-orange-500' },
            ].map((s) => (
              <div key={s.name} className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl">
                <div className={`w-11 h-11 ${s.cls} rounded-xl flex items-center justify-center text-white font-extrabold text-sm flex-shrink-0`}>{s.name}</div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-slate-800 truncate">{s.full}</p>
                  <p className="text-xs text-slate-500">{s.count} soal</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-xs text-slate-400">Passing Grade</p>
                  <p className="text-sm font-extrabold text-slate-800">{s.pg}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* rules */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
          <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-orange-500" /> Tata Tertib Ujian
          </h3>
          <ul className="space-y-3">
            {[
              'Pastikan koneksi internet Anda stabil selama ujian berlangsung.',
              'Jawab setiap soal dengan jujur dan mandiri tanpa bantuan pihak lain.',
              'Waktu ujian berjalan otomatis setelah Anda menekan tombol Mulai.',
              'Anda dapat mengubah jawaban selama waktu ujian masih tersedia.',
              'Ujian akan dikumpulkan otomatis jika waktu habis.',
            ].map((r, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-slate-600">
                <span className="w-5 h-5 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold mt-0.5">{i + 1}</span>
                {r}
              </li>
            ))}
          </ul>
        </div>

        <button onClick={startExam}
          className="w-full bg-orange-500 hover:bg-orange-600 text-white font-extrabold py-4 rounded-2xl text-base transition-colors shadow-lg shadow-orange-200">
          Mulai Ujian Sekarang
        </button>
      </div>
    </div>
  );

  /* 7. EXAM ENGINE */
  if (screen === 'exam-engine') return (
    <div className="min-h-screen bg-slate-50 flex flex-col" style={{ fontFamily: 'Inter, sans-serif' }}>
      {/* sticky header */}
      <header className="sticky top-0 z-30 bg-white border-b border-slate-200 shadow-sm">
        <div className="px-4 py-3 flex items-center gap-3">
          <div className="flex-1 min-w-0">
            <p className="text-xs text-slate-500 truncate">SKD CPNS 2024 — Paket A</p>
            <div className={`flex items-center gap-1.5 font-extrabold text-xl leading-tight ${timerColor}`}>
              <Clock className="w-5 h-5 flex-shrink-0" />{fmt(timeLeft)}
            </div>
          </div>
          <div className="text-right flex-shrink-0">
            <p className="text-xs text-slate-400">Terjawab</p>
            <p className="text-sm font-bold text-slate-800">{totalAnswered} / 110</p>
          </div>
          <button onClick={() => setNavDrawer(true)}
            className="lg:hidden p-2 bg-slate-100 rounded-xl text-slate-600 hover:bg-slate-200">
            <Grid className="w-5 h-5" />
          </button>
        </div>

        {/* tabs */}
        <div className="flex border-t border-slate-100">
          {['TWK', 'TIU', 'TKP'].map((tab) => (
            <button key={tab} onClick={() => { setExamTab(tab); setQIdx(0); }}
              className={`flex-1 py-2.5 text-xs font-bold transition-colors ${
                examTab === tab ? 'text-orange-500 border-b-2 border-orange-500 bg-orange-50/60' : 'text-slate-500 hover:text-slate-700'
              }`}>
              {tab}
              <span className={`ml-1 ${answeredIn(tab) === TAB_COUNTS[tab] ? 'text-emerald-500' : 'text-slate-400'}`}>
                ({answeredIn(tab)}/{TAB_COUNTS[tab]})
              </span>
            </button>
          ))}
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* question area */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6">
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 mb-4">
              <div className="flex items-center gap-2 mb-4">
                <span className="bg-orange-100 text-orange-600 text-xs font-bold px-3 py-1 rounded-lg">{examTab}</span>
                <span className="text-slate-400 text-sm">Soal {qIdx + 1} dari {currentQList.length}</span>
              </div>
              <p className="text-slate-800 text-sm leading-relaxed">{currentQ.text}</p>
            </div>

            {/* options */}
            <div className="space-y-3 mb-5">
              {currentQ.options.map((opt, i) => {
                const letter = 'ABCDE'[i];
                const selected = answers[currentQ.id] === letter;
                return (
                  <button key={i} onClick={() => setAnswers((a) => ({ ...a, [currentQ.id]: letter }))}
                    className={`w-full text-left p-4 rounded-xl border-2 transition-all text-sm flex items-start gap-3 ${
                      selected ? 'border-orange-400 bg-orange-50' : 'border-slate-100 bg-white hover:border-slate-300 hover:bg-slate-50'
                    }`}>
                    <span className={`w-7 h-7 rounded-lg text-xs font-extrabold flex items-center justify-center flex-shrink-0 mt-0.5 ${
                      selected ? 'bg-orange-500 text-white' : 'bg-slate-100 text-slate-600'
                    }`}>{letter}</span>
                    <span className={selected ? 'text-orange-800' : 'text-slate-700'}>{opt}</span>
                  </button>
                );
              })}
            </div>

            {/* prev / next */}
            <div className="flex gap-3 mb-4">
              <button onClick={() => setQIdx((q) => Math.max(0, q - 1))} disabled={qIdx === 0}
                className="flex-1 border border-slate-200 text-slate-600 font-semibold py-3 rounded-xl text-sm hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-1.5">
                <ChevronLeft className="w-4 h-4" /> Sebelumnya
              </button>
              <button onClick={() => setQIdx((q) => Math.min(currentQList.length - 1, q + 1))} disabled={qIdx === currentQList.length - 1}
                className="flex-1 bg-orange-100 text-orange-600 font-semibold py-3 rounded-xl text-sm hover:bg-orange-200 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-1.5">
                Berikutnya <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <button onClick={() => go('result')}
              className="w-full bg-red-500 hover:bg-red-600 text-white font-extrabold py-4 rounded-xl transition-colors shadow-md">
              Kumpulkan Ujian
            </button>
          </div>
        </main>

        {/* desktop nav sidebar */}
        <aside className="hidden lg:block w-72 border-l border-slate-200 bg-white overflow-y-auto p-4">
          <h3 className="font-bold text-slate-800 mb-4 text-sm">Navigasi Soal</h3>
          <QGrid />
        </aside>
      </div>

      {/* mobile nav drawer */}
      {navDrawer && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setNavDrawer(false)} />
          <div className="absolute right-0 top-0 h-full w-72 bg-white p-4 overflow-y-auto shadow-xl"
            onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-slate-800 text-sm">Navigasi Soal</h3>
              <button onClick={() => setNavDrawer(false)} className="text-slate-400 hover:text-slate-600"><X className="w-5 h-5" /></button>
            </div>
            <QGrid close={() => setNavDrawer(false)} />
          </div>
        </div>
      )}
    </div>
  );

  /* 8. RESULT */
  if (screen === 'result') {
    const scores = [
      { name: 'TWK', full: 'Tes Wawasan Kebangsaan',    score: twkScore, pg: 65,  max: 175, cls: 'bg-blue-500',    bar: 'bg-blue-500' },
      { name: 'TIU', full: 'Tes Intelegensia Umum',     score: tiuScore, pg: 80,  max: 175, cls: 'bg-emerald-500', bar: 'bg-emerald-500' },
      { name: 'TKP', full: 'Tes Karakteristik Pribadi', score: tkpScore, pg: 166, max: 225, cls: 'bg-orange-500',  bar: 'bg-orange-500' },
    ];
    return (
      <div className="min-h-screen bg-slate-50" style={{ fontFamily: 'Inter, sans-serif' }}>
        <header className="bg-white border-b border-slate-100 px-4 py-4 flex items-center gap-3">
          <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center">
            <Zap className="w-5 h-5 text-orange-500" />
          </div>
          <h1 className="font-bold text-slate-800">Hasil Ujian</h1>
        </header>

        <div className="max-w-xl mx-auto p-4 md:p-6 space-y-5">
          {/* score hero */}
          <div className={`rounded-2xl p-6 text-center ${
            passed ? 'bg-gradient-to-br from-emerald-500 to-green-600' : 'bg-gradient-to-br from-red-500 to-rose-600'
          } text-white`}>
            <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
              {passed ? <Trophy className="w-10 h-10" /> : <XCircle className="w-10 h-10" />}
            </div>
            <p className="text-sm text-white/80 mb-1">Total Nilai Akhir</p>
            <p className="text-6xl font-black leading-none">{totalScore}</p>
            <div className={`mt-4 inline-flex items-center gap-2 ${passed ? 'bg-emerald-400/30' : 'bg-red-400/30'} rounded-full px-5 py-2`}>
              {passed ? <CheckCircle className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
              <span className="text-sm font-extrabold tracking-wide">
                {passed ? 'LULUS PASSING GRADE' : 'BELUM LULUS PASSING GRADE'}
              </span>
            </div>
            <p className="text-white/60 text-xs mt-2">Passing Grade Kumulatif: 311 | Nilai Anda: {totalScore}</p>
          </div>

          {/* breakdown */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
            <h3 className="font-bold text-slate-800 mb-4">Rincian Nilai per Subtes</h3>
            <div className="space-y-4">
              {scores.map((s) => {
                const ok = s.score >= s.pg;
                return (
                  <div key={s.name} className="bg-slate-50 rounded-xl p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className={`text-xs font-extrabold text-white ${s.cls} px-2.5 py-1 rounded-lg flex-shrink-0`}>{s.name}</span>
                        <span className="text-sm text-slate-600 truncate">{s.full}</span>
                      </div>
                      <div className="flex items-center gap-1.5 flex-shrink-0">
                        <span className="font-extrabold text-slate-800">{s.score}</span>
                        {ok
                          ? <CheckCircle className="w-4 h-4 text-emerald-500" />
                          : <XCircle className="w-4 h-4 text-red-500" />}
                      </div>
                    </div>
                    <div className="h-2 bg-slate-200 rounded-full">
                      <div className={`h-2 ${s.bar} rounded-full transition-all`} style={{ width: `${(s.score / s.max) * 100}%` }} />
                    </div>
                    <p className="text-xs text-slate-400 mt-1.5">Passing Grade: {s.pg} | Maks: {s.max}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* stats */}
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: 'Soal Terjawab',  value: `${totalAnswered}/110`, Icon: CheckCircle, bg: 'bg-blue-50',    ic: 'text-blue-500' },
              { label: 'Waktu Dipakai',  value: fmt(5400 - timeLeft),   Icon: Clock,       bg: 'bg-orange-50',  ic: 'text-orange-500' },
              { label: 'Peringkat Anda', value: '#128',                 Icon: Trophy,      bg: 'bg-yellow-50',  ic: 'text-yellow-500' },
              { label: 'Rata-rata Peserta', value: '298',               Icon: Users,       bg: 'bg-emerald-50', ic: 'text-emerald-500' },
            ].map(({ label, value, Icon, bg, ic }) => (
              <div key={label} className={`${bg} rounded-xl p-4`}>
                <Icon className={`w-5 h-5 ${ic} mb-2`} />
                <p className="text-lg font-extrabold text-slate-800">{value}</p>
                <p className="text-xs text-slate-500">{label}</p>
              </div>
            ))}
          </div>

          {/* cta */}
          <button onClick={() => go('dashboard')}
            className="w-full bg-orange-500 hover:bg-orange-600 text-white font-extrabold py-4 rounded-xl transition-colors shadow-md">
            Kembali ke Dashboard
          </button>
          <button onClick={startExam}
            className="w-full border-2 border-orange-200 text-orange-600 font-bold py-4 rounded-xl hover:bg-orange-50 transition-colors">
            Ulangi Try Out
          </button>
        </div>
      </div>
    );
  }

  return null;
}

/* ─── Tiny reusable primitives ───────────────────────────────── */
const inp = 'w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent';

function Field({ label, children }) {
  return (
    <div>
      <label className="block text-sm font-medium text-slate-700 mb-1">{label}</label>
      {children}
    </div>
  );
}

function Btn({ children, onClick }) {
  return (
    <button onClick={onClick}
      className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 rounded-xl transition-colors shadow-md shadow-orange-200">
      {children}
    </button>
  );
}

function Divider() {
  return (
    <div className="relative text-center">
      <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-200" /></div>
      <span className="relative bg-white px-3 text-xs text-slate-400">atau lanjutkan dengan</span>
    </div>
  );
}

function GoogleBtn() {
  return (
    <button className="w-full border border-slate-200 text-slate-700 font-medium py-3 rounded-xl flex items-center justify-center gap-2.5 hover:bg-slate-50 transition-colors text-sm">
      <svg className="w-5 h-5" viewBox="0 0 24 24">
        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
      </svg>
      Masuk dengan Google
    </button>
  );
}
