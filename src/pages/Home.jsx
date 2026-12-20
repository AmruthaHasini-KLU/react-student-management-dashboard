import { useNavigate } from "react-router-dom";
import {
  Users,
  LayoutDashboard,
  UserPlus,
  Info,
  ArrowRight,
  GraduationCap,
} from "lucide-react";

const FEATURES = [
  {
    icon: LayoutDashboard,
    title: "Dashboard Overview",
    description: "Track student statistics and recently added records at a glance.",
    path: "/dashboard",
  },
  {
    icon: Users,
    title: "Manage Students",
    description: "Browse, search, and inspect complete profiles for every student.",
    path: "/students",
  },
  {
    icon: UserPlus,
    title: "Add New Students",
    description: "Register new students quickly with built-in form validation.",
    path: "/add-student",
  },
  {
    icon: Info,
    title: "About StudentHub",
    description: "Learn more about the purpose and technologies behind this app.",
    path: "/about",
  },
];

function Home() {
  const navigate = useNavigate();

  return (
    <div>
      <section className="hero-banner">
        <GraduationCap size={42} />

        <h1 className="hero-title">Welcome to StudentHub!</h1>

        <p className="hero-text">
          Your one-stop platform to manage student information, monitor academic
          overview statistics, search records, and organize student profiles
          efficiently.
        </p>

        <div className="hero-actions">
          <button
            type="button"
            className="btn-white"
            onClick={() => navigate("/dashboard")}
          >
            Explore Dashboard
            <ArrowRight size={16} />
          </button>

          <button
            type="button"
            className="btn-outline-light"
            onClick={() => navigate("/add-student")}
          >
            <UserPlus size={16} />
            Add Student
          </button>
        </div>
      </section>

      <h2 className="section-title">What You Can Do</h2>

      <div className="card-grid card-grid-4">
        {FEATURES.map((feature) => {
          const Icon = feature.icon;

          return (
            <button
              key={feature.title}
              type="button"
              className="feature-card feature-card-interactive"
              onClick={() => navigate(feature.path)}
            >
              <Icon size={28} color="#2563eb" />
              <h3 className="feature-card-title">{feature.title}</h3>
              <p className="feature-card-text">{feature.description}</p>
              <span className="feature-card-link">
                Get Started <ArrowRight size={14} />
              </span>
            </button>
          );
        })}
      </div>

      <p className="page-footer">
        © 2026 StudentHub. Student Management Dashboard.
      </p>
    </div>
  );
}

export default Home;
