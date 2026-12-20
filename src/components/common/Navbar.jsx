import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Menu, UserCircle } from "lucide-react";

function Navbar({ title = "Dashboard", onMenuClick }) {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    const trimmed = query.trim();

    if (trimmed) {
      navigate(`/students?search=${encodeURIComponent(trimmed)}`);
      setQuery("");
    } else {
      navigate("/students");
    }
  };

  return (
    <header className="navbar">
      <div className="navbar-left">
        <button
          type="button"
          className="menu-toggle-btn"
          aria-label="Open navigation menu"
          onClick={onMenuClick}
        >
          <Menu size={20} />
        </button>

        <h2 className="navbar-title">{title}</h2>
      </div>

      <div className="navbar-right">
        <form className="navbar-search" onSubmit={handleSearch}>
          <Search size={17} color="#64748b" />
          <input
            type="text"
            placeholder="Search students..."
            aria-label="Search students"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </form>

        <div className="navbar-profile">
          <UserCircle size={34} color="#2563eb" />
          <div className="navbar-profile-info">
            <p className="navbar-profile-name">Admin</p>
            <p className="navbar-profile-role">Administrator</p>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
