import { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

const PAGE_TITLES = {
  "/": "Home",
  "/dashboard": "Dashboard",
  "/students": "Students",
  "/add-student": "Add Student",
  "/about": "About",
};

function Layout() {
  const location = useLocation();
  const [openForPath, setOpenForPath] = useState(null);
  const sidebarOpen = openForPath === location.pathname;

  const title = location.pathname.startsWith("/students/")
    ? "Student Details"
    : PAGE_TITLES[location.pathname] || "StudentHub";

  useEffect(() => {
    document.title = `${title} | StudentHub`;
  }, [title]);

  return (
    <div className="app-layout">
      <Sidebar isOpen={sidebarOpen} onClose={() => setOpenForPath(null)} />

      <main className="app-main">
        <Navbar
          title={title}
          onMenuClick={() => setOpenForPath(location.pathname)}
        />

        <div className="page-content">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

export default Layout;
