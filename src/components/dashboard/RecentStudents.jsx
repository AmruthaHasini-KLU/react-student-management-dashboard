import { useNavigate } from "react-router-dom";
import StatusBadge from "../common/StatusBadge";

function RecentStudents({ students }) {
  const navigate = useNavigate();

  return (
    <div className="table-card">
      <div className="table-card-header">
        <h2 className="table-card-title">Recently Added Students</h2>
        <button
          type="button"
          className="btn-view"
          onClick={() => navigate("/students")}
        >
          View All
        </button>
      </div>

      <div className="table-scroll">
        <table className="data-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Course</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {students.map((student) => (
              <tr key={student.id}>
                <td className="student-name-cell">{student.name}</td>
                <td>{student.email}</td>
                <td>{student.course}</td>
                <td>
                  <StatusBadge status={student.status} />
                </td>
              </tr>
            ))}

            {students.length === 0 && (
              <tr>
                <td colSpan="4" className="empty-table-cell">
                  No students available.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default RecentStudents;
