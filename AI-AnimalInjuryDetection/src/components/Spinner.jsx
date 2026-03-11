export default function Spinner({ label }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-10 text-slate-600">
      <div className="h-6 w-6 rounded-full border-2 border-slate-300 border-t-emerald-600 animate-spin" />
      {label ? <p className="text-sm">{label}</p> : null}
    </div>
  );
}

