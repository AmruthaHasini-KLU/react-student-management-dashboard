import { Eye } from "lucide-react";
import { useNavigate } from "react-router-dom";
import StatusBadge from "../common/StatusBadge";

function StudentTable({ students }) {
  const navigate = useNavigate();

  return (
    <div className="table-card">
      <div className="table-scroll">
        <table className="data-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Course</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {students.length > 0 ? (
              students.map((student) => (
                <tr key={student.id}>
                  <td className="student-name-cell">{student.name}</td>
                  <td>{student.email}</td>
                  <td>{student.course}</td>
                  <td>
                    <StatusBadge status={student.status} />
                  </td>
                  <td>
                    <button
                      type="button"
                      className="btn-view"
                      onClick={() => navigate(`/students/${student.id}`)}
                    >
                      <Eye size={16} />
                      View
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="empty-table-cell">
                  No students found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default StudentTable;
