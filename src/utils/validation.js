export const COURSE_OPTIONS = [
  "Computer Science",
  "Information Technology",
  "Data Science",
  "Cloud Computing",
  "Artificial Intelligence",
];

export const deduplicateStudents = (students) => {
  const seenEmails = new Set();
  const seenPhones = new Set();
  const seenIds = new Set();
  const uniqueReversed = [];

  // Walk oldest -> newest so original records are kept while preserving order
  for (let i = students.length - 1; i >= 0; i -= 1) {
    const item = students[i];
    if (!item || typeof item !== "object") continue;

    const name = typeof item.name === "string" ? item.name.trim() : "";
    const email = typeof item.email === "string" ? item.email.trim() : "";
    const phone = typeof item.phone === "string" ? item.phone.trim() : "";
    const course = typeof item.course === "string" ? item.course.trim() : "";
    const status = item.status === "Inactive" ? "Inactive" : "Active";

    if (!name || !email || !phone || !course) continue;

    const normalizedEmail = email.toLowerCase();
    const idKey = item.id !== undefined && item.id !== null ? String(item.id) : "";

    if (
      seenEmails.has(normalizedEmail) ||
      seenPhones.has(phone) ||
      (idKey && seenIds.has(idKey))
    ) {
      continue;
    }

    seenEmails.add(normalizedEmail);
    seenPhones.add(phone);
    if (idKey) seenIds.add(idKey);

    uniqueReversed.push({
      id: item.id ?? `${Date.now()}-${i}`,
      name,
      email,
      phone,
      course,
      status,
    });
  }

  return uniqueReversed.reverse();
};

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
