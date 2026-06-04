export default function Frame({ children, h = 900 }) {
  return (
    <div
      className="rounded-2xl overflow-hidden bg-white shadow-2xl ring-1 ring-slate-900/5"
      style={{ width: 1280 }}
    >
      <div className="h-9 bg-slate-100 border-b border-slate-200 flex items-center gap-2 px-4">
        <span className="w-3 h-3 rounded-full bg-red-400" />
        <span className="w-3 h-3 rounded-full bg-amber-400" />
        <span className="w-3 h-3 rounded-full bg-emerald-400" />
        <div className="ml-4 flex-1 max-w-md h-5 rounded-md bg-white border border-slate-200" />
      </div>
      <div className="overflow-hidden" style={{ height: h }}>
        {children}
      </div>
    </div>
  );
}
