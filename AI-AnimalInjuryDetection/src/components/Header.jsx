import { NavLink } from "react-router-dom";

function Header() {
  const navItemClass = ({ isActive }) =>
    `hover:text-emerald-600 transition ${isActive ? "text-emerald-600" : ""}`;

  return (
    <header
      className="flex justify-between items-center px-8 py-4
    bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-50"
    >
      <div className="flex items-center gap-2 text-slate-900 text-xl font-bold tracking-tight">
        <span className="text-2xl">🐾</span>
        Animal Injury Detection
      </div>

      <nav>
        <ul className="flex items-center gap-10 text-slate-600 font-medium">
          <li>
            <NavLink to="/" className={navItemClass}>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/dashboard" className={navItemClass}>
              Dashboard
            </NavLink>
          </li>
          <li>
            <NavLink to="/image-upload" className={navItemClass}>
              Image Upload
            </NavLink>
          </li>
          <li>
            <NavLink to="/video-upload" className={navItemClass}>
              Video Upload
            </NavLink>
          </li>
          <li>
            <NavLink to="/live-camera" className={navItemClass}>
              Live Camera
            </NavLink>
          </li>
          <li>
            <NavLink to="/alerts" className={navItemClass}>
              Alerts
            </NavLink>
          </li>
        </ul>
      </nav>

      <NavLink
        to="/dashboard"
        className="bg-emerald-600 text-white px-5 py-2 rounded-lg
      font-medium shadow-sm hover:bg-emerald-700 hover:shadow-md transition"
      >
        Dashboard
      </NavLink>
    </header>
  );
}

export default Header;
