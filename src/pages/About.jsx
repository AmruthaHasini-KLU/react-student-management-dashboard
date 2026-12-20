import { GraduationCap, Users, LayoutDashboard, Code } from "lucide-react";

const FEATURES = [
  {
    icon: Users,
    title: "Student Management",
    description:
      "Browse, search, add, and inspect detailed student records in one organized place.",
  },
  {
    icon: LayoutDashboard,
    title: "Dashboard Overview",
    description:
      "Track live statistics for total students, active students, courses, and recent additions.",
  },
  {
    icon: GraduationCap,
    title: "Course Tracking",
    description:
      "Organize student profiles based on their enrolled academic programs.",
  },
];

function About() {
  return (
    <div>
      <section className="hero-banner hero-banner-centered">
        <GraduationCap size={48} />
        <h1 className="hero-title">About StudentHub</h1>
        <p className="hero-text">
          StudentHub is a Student Management Dashboard built to simplify
          handling student records, course enrollments, and academic overview
          tracking through a clean, responsive interface.
        </p>
      </section>

      <h2 className="section-title">What We Offer</h2>

      <div className="card-grid">
        {FEATURES.map((feature) => {
          const Icon = feature.icon;

          return (
            <div key={feature.title} className="feature-card">
              <Icon size={30} color="#2563eb" />
              <h3 className="feature-card-title">{feature.title}</h3>
              <p className="feature-card-text">{feature.description}</p>
            </div>
          );
        })}
      </div>

      <div className="info-panel">
        <Code size={24} color="#2563eb" />
        <h3 className="feature-card-title">Built With React</h3>
        <p className="feature-card-text">
          This mini project demonstrates React functional components, React
          Router DOM (including dynamic routing and 404 handling), reusable
          components, Context API with custom hooks, form validation,
          responsive design, and browser LocalStorage persistence.
        </p>
      </div>
    </div>
  );
}

export default About;
