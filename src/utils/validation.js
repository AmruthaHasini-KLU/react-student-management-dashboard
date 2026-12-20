export const COURSE_OPTIONS = [
  "Computer Science",
  "Information Technology",
  "Data Science",
  "Cloud Computing",
  "Artificial Intelligence",
];

export const validateStudent = (student, existingStudents = []) => {
  const errors = {};
  const name = student.name.trim();
  const email = student.email.trim();
  const normalizedEmail = email.toLowerCase();
  const phone = student.phone.trim();
  const course = student.course.trim();

  if (!name) {
    errors.name = "Name is required";
  }

  if (!email) {
    errors.email = "Email is required";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Enter a valid email address";
  } else if (
    existingStudents.some(
      (item) => item.email.trim().toLowerCase() === normalizedEmail
    )
  ) {
    errors.email = "A student with this email address already exists";
  }

  if (!phone) {
    errors.phone = "Phone number is required";
  } else if (!/^[0-9]{10}$/.test(phone)) {
    errors.phone = "Enter a valid 10-digit phone number";
  } else if (
    existingStudents.some((item) => item.phone.trim() === phone)
  ) {
    errors.phone = "A student with this phone number already exists";
  }

  if (!course) {
    errors.course = "Please select a course";
  }

  return errors;
};
