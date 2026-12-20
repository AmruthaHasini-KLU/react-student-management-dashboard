import { useEffect, useState } from "react";
import initialStudents from "../data/students";
import { deduplicateStudents } from "../utils/validation";
import { StudentContext } from "./studentContextObject";

const STORAGE_KEY = "students";

function loadInitialStudents() {
  try {
    const savedStudents = localStorage.getItem(STORAGE_KEY);
    if (!savedStudents) return initialStudents;

    const parsed = JSON.parse(savedStudents);
    if (!Array.isArray(parsed)) return initialStudents;

    const cleaned = deduplicateStudents(parsed);
    return cleaned.length > 0 ? cleaned : initialStudents;
  } catch {
    return initialStudents;
  }
}

export function StudentProvider({ children }) {
  const [students, setStudents] = useState(loadInitialStudents);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
    } catch {
      // Ignore storage quota or private browsing errors
    }
  }, [students]);

  const addStudent = (student) => {
    const normalizedEmail = student.email.trim().toLowerCase();
    const trimmedPhone = student.phone.trim();

    const emailExists = students.some(
      (item) => item.email.trim().toLowerCase() === normalizedEmail
    );
    const phoneExists = students.some(
      (item) => item.phone.trim() === trimmedPhone
    );

    if (emailExists || phoneExists) {
      return {
        ok: false,
        errors: {
          ...(emailExists && {
            email: "A student with this email address already exists",
          }),
          ...(phoneExists && {
            phone: "A student with this phone number already exists",
          }),
        },
      };
    }

    const newStudent = {
      id: Date.now(),
      name: student.name.trim(),
      email: student.email.trim(),
      phone: trimmedPhone,
      course: student.course.trim(),
      status: student.status || "Active",
    };

    setStudents((previousStudents) => {
      const hasDuplicate = previousStudents.some(
        (item) =>
          item.email.trim().toLowerCase() === normalizedEmail ||
          item.phone.trim() === trimmedPhone
      );

      return hasDuplicate
        ? previousStudents
        : [newStudent, ...previousStudents];
    });

    return { ok: true, student: newStudent };
  };

  return (
    <StudentContext.Provider value={{ students, addStudent }}>
      {children}
    </StudentContext.Provider>
  );
}
