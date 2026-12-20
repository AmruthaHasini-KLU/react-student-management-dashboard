import { Users, UserCheck, BookOpen } from "lucide-react";
import StatCard from "../components/dashboard/StatCard";
import RecentStudents from "../components/dashboard/RecentStudents";
import { useStudents } from "../hooks/useStudents";

function Dashboard() {
  const { students } = useStudents();

  const activeStudents = students.filter(
    (student) => student.status === "Active"
  ).length;

  const totalCourses = new Set(
    students.map((student) => student.course)
  ).size;

  const stats = [
    {
      title: "Total Students",
      value: students.length,
      icon: Users,
      color: "#2563eb",
    },
    {
      title: "Active Students",
      value: activeStudents,
      icon: UserCheck,
      color: "#16a34a",
    },
    {
      title: "Total Courses",
      value: totalCourses,
      icon: BookOpen,
      color: "#9333ea",
    },
  ];

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Dashboard Overview</h1>
          <p className="page-subtitle">
            Here is a summary of your students and courses.
          </p>
        </div>
      </div>

      <div className="stats-grid">
        {stats.map((stat) => (
          <StatCard
            key={stat.title}
            title={stat.title}
            value={stat.value}
            icon={stat.icon}
            color={stat.color}
          />
        ))}
      </div>

      <RecentStudents students={students.slice(0, 5)} />
    </div>
  );
}

export default Dashboard;
