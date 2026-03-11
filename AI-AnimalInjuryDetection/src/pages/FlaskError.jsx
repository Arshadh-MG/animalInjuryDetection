import { NavLink } from "react-router-dom";
import PageLayout from "../components/PageLayout";
import RevealOnScroll from "../components/RevealOnScroll";

export default function FlaskError({ message }) {
  return (
    <PageLayout>
      <RevealOnScroll direction="up">
        <div className="max-w-2xl mx-auto text-center">
        <div className="text-6xl">⚠️</div>
        <h1 className="mt-4 text-3xl font-bold text-slate-900">Oops! Something went wrong</h1>
        <p className="mt-2 text-slate-600">{message}</p>
        <div className="mt-6 flex items-center justify-center gap-3">
          <NavLink
            to="/"
            className="bg-emerald-600 text-white px-5 py-2 rounded-lg font-medium shadow-sm hover:bg-emerald-700 hover:shadow-md transition"
          >
            Go to Home
          </NavLink>
          <NavLink
            to="/dashboard"
            className="bg-white text-slate-900 px-5 py-2 rounded-lg font-medium border border-slate-200 shadow-sm hover:bg-slate-50 transition"
          >
            Go to Dashboard
          </NavLink>
        </div>
      </div>
      </RevealOnScroll>
    </PageLayout>
  );
}
