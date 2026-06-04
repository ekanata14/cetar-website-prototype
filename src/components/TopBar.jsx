import Ico, { icons } from './Ico.jsx';
import Logo from './Logo.jsx';

export default function TopBar({ withMenu = true }) {
  return (
    <header className="h-[68px] shrink-0 bg-white border-b border-slate-100 flex items-center justify-between px-6">
      <div className="flex items-center gap-4">
        {withMenu && (
          <button className="text-slate-700">
            <Ico d={icons.menu} size={26} />
          </button>
        )}
        <Logo />
      </div>
      <button className="flex items-center gap-2 text-slate-400">
        <span className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-400">
          <Ico d={icons.user} size={22} fill="currentColor" sw={0} />
        </span>
        <Ico d={icons.chevron} size={18} />
      </button>
    </header>
  );
}
