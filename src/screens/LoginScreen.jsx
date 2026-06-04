import { useState } from 'react';
import Ico, { icons } from '../components/Ico.jsx';
import Logo from '../components/Logo.jsx';

function Field({ icon, value, onChange, placeholder, readOnly }) {
  return (
    <div className="flex items-center gap-3 border border-slate-200 rounded-xl px-4 py-3 focus-within:border-orange-400 transition">
      <span className="text-orange-400">
        <Ico d={icon} size={20} />
      </span>
      <input
        value={value}
        placeholder={placeholder}
        readOnly={readOnly}
        onChange={(e) => onChange && onChange(e.target.value)}
        className="flex-1 outline-none text-[15px] text-slate-700 placeholder:text-slate-400 bg-transparent"
      />
    </div>
  );
}

export default function LoginScreen() {
  const [u, setU] = useState('ryanpratama');
  const [p] = useState('password');
  const [remember, setRemember] = useState(false);

  return (
    <div className="relative w-full h-full bg-white overflow-hidden">
      {/* decorative blobs top-left */}
      <div className="absolute -top-24 -left-24 w-[360px] h-[360px]">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              inset: i * 34,
              background: 'linear-gradient(135deg,#FBBF24,#F59E0B)',
              opacity: 0.9 - i * 0.12,
            }}
          />
        ))}
      </div>
      {/* decorative blobs bottom-right */}
      <div className="absolute -bottom-28 right-[-60px] w-[420px] h-[420px]">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              inset: i * 44,
              background: 'linear-gradient(135deg,#FBBF24,#F59E0B)',
              opacity: 0.9 - i * 0.15,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 w-full h-full flex items-center justify-center">
        <div className="w-[400px] bg-white rounded-3xl shadow-[0_30px_60px_-20px_rgba(15,23,42,0.25)] px-9 py-9">
          <div className="flex justify-center mb-7">
            <Logo size="lg" stacked />
          </div>

          <Field icon={icons.user} value={u} onChange={setU} placeholder="Username" />
          <div className="h-3.5" />
          <Field
            icon={icons.key}
            value={'•'.repeat(p.length)}
            placeholder="Password"
            readOnly
          />

          <div className="flex items-center justify-between mt-5">
            <button
              onClick={() => setRemember(!remember)}
              className="flex items-center gap-2 text-slate-700 text-[15px]"
            >
              <span
                className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition
                  ${remember ? 'bg-orange-500 border-orange-500' : 'border-orange-400'}`}
              >
                {remember && (
                  <Ico d="M5 12l4 4 10-10" size={14} sw={3} className="text-white" />
                )}
              </span>
              Ingat saya
            </button>
            <button className="text-orange-500 font-bold text-[15px]">Lupa password?</button>
          </div>

          <button className="mt-6 w-full py-3.5 rounded-xl font-bold text-white text-[16px] shadow-lg shadow-orange-500/30 bg-gradient-to-r from-orange-500 to-amber-400 hover:from-orange-600 hover:to-amber-500 transition">
            Masuk
          </button>

          <p className="text-center text-slate-700 text-[15px] mt-6">Belum punya akun?</p>
          <p className="text-center">
            <button className="text-orange-500 font-extrabold text-[16px] hover:underline">
              Daftar di sini!
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
