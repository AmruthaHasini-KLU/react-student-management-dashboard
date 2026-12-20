import { NavLink } from "react-router-dom";
import {
  Home,
  LayoutDashboard,
  Users,
  UserPlus,
  Info,
  GraduationCap,
  X,
} from "lucide-react";

const MENU_ITEMS = [
  { title: "Home", path: "/", icon: Home, end: true },
  { title: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
  { title: "Students", path: "/students", icon: Users },
  { title: "Add Student", path: "/add-student", icon: UserPlus },
  { title: "About", path: "/about", icon: Info },
];

function Sidebar({ isOpen, onClose }) {
  return (
    <>
      {isOpen && (
        <div
          className="sidebar-backdrop"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside className={`sidebar ${isOpen ? "open" : ""}`}>
        <div className="sidebar-top">
          <NavLink to="/" className="sidebar-brand" onClick={onClose}>
            <div className="sidebar-brand-icon">
              <GraduationCap size={26} />
            </div>
            <div>
              <h2 className="sidebar-brand-title">StudentHub</h2>
              <span className="sidebar-brand-subtitle">Management System</span>
            </div>
          </NavLink>

          <button
            type="button"
            className="sidebar-close-btn"
            aria-label="Close navigation menu"
            onClick={onClose}
          >
            <X size={18} />
          </button>
        </div>

        <p className="sidebar-heading">MAIN MENU</p>

        <nav className="sidebar-menu" aria-label="Main navigation">
          {MENU_ITEMS.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.end}
                onClick={onClose}
                className={({ isActive }) =>
                  `sidebar-link ${isActive ? "active" : ""}`
                }
              >
                <Icon size={20} />
                <span>{item.title}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <GraduationCap size={20} color="#93c5fd" />
          <div>
            <p className="sidebar-footer-title">StudentHub</p>
            <span className="sidebar-footer-sub">Admin Workspace</span>
          </div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
