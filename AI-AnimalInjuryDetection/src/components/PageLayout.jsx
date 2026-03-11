import Header from "./Header";

export default function PageLayout({ children }) {
  return (
    <div className="min-h-screen bg-slate-50 bg-[radial-gradient(circle_at_top_right,_rgba(16,185,129,0.10),_transparent_40%),radial-gradient(circle_at_bottom_left,_rgba(16,185,129,0.08),_transparent_35%)]">
      <Header />
      <div className="px-10 py-8">{children}</div>
    </div>
  );
}

