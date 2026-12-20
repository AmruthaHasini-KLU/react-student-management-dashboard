import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { UserPlus, ArrowLeft } from "lucide-react";
import { useStudents } from "../hooks/useStudents";
import { COURSE_OPTIONS, validateStudent } from "../utils/validation";

const INITIAL_FORM = {
  name: "",
  email: "",
  phone: "",
  course: "",
};

function AddStudent() {
  const navigate = useNavigate();
  const { students, addStudent } = useStudents();
  const redirectTimerRef = useRef(null);

  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  useEffect(() => {
    return () => {
      if (redirectTimerRef.current) {
        clearTimeout(redirectTimerRef.current);
      }
    };
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors((previousErrors) => ({
        ...previousErrors,
        [name]: "",
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (success) return;

    const newErrors = validateStudent(formData, students);
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    const result = addStudent({
      ...formData,
      status: "Active",
    });

    if (!result.ok) {
      setErrors(result.errors);
      return;
    }

    setSuccess("Student added successfully! Redirecting to students list...");
    setFormData(INITIAL_FORM);

    redirectTimerRef.current = setTimeout(() => {
      navigate("/students");
    }, 1000);
  };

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

      <div className="form-card">
        <div style={{ marginBottom: "22px" }}>
          <UserPlus size={30} color="#2563eb" />
          <h1 className="page-title" style={{ marginTop: "10px" }}>
            Add New Student
          </h1>
          <p className="page-subtitle">
            Enter the student information below to register them.
          </p>
        </div>

        {success && (
          <p className="alert-success" role="status">
            {success}
          </p>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="student-name" className="form-label">
              Student Name
            </label>
            <input
              id="student-name"
              className={`form-control ${errors.name ? "form-control-error" : ""}`}
              type="text"
              name="name"
              placeholder="Enter full name"
              value={formData.name}
              onChange={handleChange}
            />
            {errors.name && <p className="form-error">{errors.name}</p>}
          </div>

          <div className="form-group">
            <label htmlFor="student-email" className="form-label">
              Email Address
            </label>
            <input
              id="student-email"
              className={`form-control ${errors.email ? "form-control-error" : ""}`}
              type="email"
              name="email"
              placeholder="Enter email address"
              value={formData.email}
              onChange={handleChange}
            />
            {errors.email && <p className="form-error">{errors.email}</p>}
          </div>

          <div className="form-group">
            <label htmlFor="student-phone" className="form-label">
              Phone Number
            </label>
            <input
              id="student-phone"
              className={`form-control ${errors.phone ? "form-control-error" : ""}`}
              type="tel"
              name="phone"
              placeholder="Enter 10-digit phone number"
              value={formData.phone}
              onChange={handleChange}
            />
            {errors.phone && <p className="form-error">{errors.phone}</p>}
          </div>

          <div className="form-group" style={{ marginBottom: "24px" }}>
            <label htmlFor="student-course" className="form-label">
              Course
            </label>
            <select
              id="student-course"
              className={`form-control ${errors.course ? "form-control-error" : ""}`}
              name="course"
              value={formData.course}
              onChange={handleChange}
            >
              <option value="">Select a course</option>
              {COURSE_OPTIONS.map((course) => (
                <option key={course} value={course}>
                  {course}
                </option>
              ))}
            </select>
            {errors.course && <p className="form-error">{errors.course}</p>}
          </div>

          <button
            type="submit"
            className="btn-primary"
            style={{ width: "100%", padding: "13px" }}
            disabled={Boolean(success)}
          >
            {success ? "Added!" : "Add Student"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddStudent;
