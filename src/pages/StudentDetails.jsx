import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, User, Mail, Phone, BookOpen, AlertCircle } from "lucide-react";
import StatusBadge from "../components/common/StatusBadge";
import { useStudents } from "../hooks/useStudents";

function StudentDetails() {
  const { students } = useStudents();
  const { id } = useParams();
  const navigate = useNavigate();

  const student = students.find((item) => String(item.id) === id);

  if (!student) {
    return (
      <div className="not-found-card">
        <AlertCircle size={46} color="#dc2626" />
        <h2 className="page-title" style={{ marginTop: "12px" }}>
          Student Not Found
        </h2>
        <p className="page-subtitle" style={{ marginBottom: "20px" }}>
          The student record you are looking for does not exist or may have been
          removed.
        </p>
        <button
          type="button"
          className="btn-primary"
          onClick={() => navigate("/students")}
        >
          <ArrowLeft size={16} />
          Back to Students
        </button>
      </div>
    );
  }

  const details = [
    { label: "Full Name", value: student.name, icon: User },
    { label: "Email Address", value: student.email, icon: Mail },
    { label: "Phone Number", value: student.phone, icon: Phone },
    { label: "Course", value: student.course, icon: BookOpen },
  ];

  return (
    <div>
      <button
        type="button"
        className="btn-back"
        onClick={() => navigate("/students")}
      >
        <ArrowLeft size={18} />
        Back to Students
      </button>

      <div className="details-card">
        <h1 className="page-title">Student Details</h1>
        <p className="page-subtitle">
          Complete information for the selected student.
        </p>

        <div className="details-profile">
          <div className="details-avatar">
            {student.name.charAt(0).toUpperCase()}
          </div>

          <div>
            <h2 className="details-name">{student.name}</h2>
            <span className="details-id">Student ID: {student.id}</span>
          </div>
        </div>

        <div className="details-grid">
          {details.map((detail) => {
            const Icon = detail.icon;

            return (
              <div key={detail.label} className="details-item">
                <Icon size={20} color="#64748b" style={{ marginTop: "2px" }} />
                <div>
                  <p className="details-item-label">{detail.label}</p>
                  <p className="details-item-value">{detail.value}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="details-footer">
          <span className="page-subtitle">Status:</span>
          <StatusBadge status={student.status} />
        </div>
      </div>
    </div>
  );
}

export default StudentDetails;
