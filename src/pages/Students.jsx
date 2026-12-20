import { useNavigate, useSearchParams } from "react-router-dom";
import { Search, UserPlus, X } from "lucide-react";
import StudentTable from "../components/students/StudentTable";
import { useStudents } from "../hooks/useStudents";

function Students() {
  const { students } = useStudents();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const searchTerm = searchParams.get("search") || "";
  const normalizedQuery = searchTerm.trim().toLowerCase();

  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(normalizedQuery)
  );

  const handleSearchChange = (e) => {
    const value = e.target.value;

    if (value) {
      setSearchParams({ search: value }, { replace: true });
    } else {
      setSearchParams({}, { replace: true });
    }
  };

  const clearSearch = () => {
    setSearchParams({}, { replace: true });
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Students</h1>
          <p className="page-subtitle">
            Manage and view all registered students.
          </p>
        </div>

        <button
          type="button"
          className="btn-primary"
          onClick={() => navigate("/add-student")}
        >
          <UserPlus size={18} />
          Add Student
        </button>
      </div>

      <div className="search-toolbar">
        <div className="search-field">
          <Search size={18} color="#64748b" />
          <input
            type="text"
            placeholder="Search students by name..."
            aria-label="Search students by name"
            value={searchTerm}
            onChange={handleSearchChange}
          />
          {searchTerm && (
            <button
              type="button"
              className="search-clear-btn"
              aria-label="Clear search"
              onClick={clearSearch}
            >
              <X size={16} />
            </button>
          )}
        </div>

        <span className="result-count">
          Showing {filteredStudents.length} of {students.length} students
        </span>
      </div>

      <StudentTable students={filteredStudents} />
    </div>
  );
}

export default Students;
