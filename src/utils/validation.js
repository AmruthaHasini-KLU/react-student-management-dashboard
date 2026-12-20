export const COURSE_OPTIONS = [
  "Computer Science",
  "Information Technology",
  "Data Science",
  "Cloud Computing",
  "Artificial Intelligence",
];

export const validateStudent = (student) => {
  const errors = {};
  const name = student.name.trim();
  const email = student.email.trim();
  const phone = student.phone.trim();
  const course = student.course.trim();

  if (!name) {
    errors.name = "Name is required";
  }

  if (!email) {
    errors.email = "Email is required";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Enter a valid email address";
  }

  if (!phone) {
    errors.phone = "Phone number is required";
  } else if (!/^[0-9]{10}$/.test(phone)) {
    errors.phone = "Enter a valid 10-digit phone number";
  }

  if (!course) {
    errors.course = "Please select a course";
  }

  return errors;
};
