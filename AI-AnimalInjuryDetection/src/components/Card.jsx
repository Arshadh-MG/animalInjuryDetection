export default function Card({ title, icon, actions, children, className = "" }) {
  return (
    <section className={`bg-white/80 backdrop-blur-md border border-slate-200 rounded-2xl shadow-sm ${className}`}>
      {(title || actions) && (
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200">
          <div className="flex items-center gap-2 text-slate-900 font-semibold">
            {icon ? <span className="text-emerald-600">{icon}</span> : null}
            <span>{title}</span>
          </div>
          {actions ? <div className="flex items-center gap-2">{actions}</div> : null}
        </div>
      )}
      <div className="p-5">{children}</div>
    </section>
  );
}

