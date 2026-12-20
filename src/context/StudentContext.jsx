import { useEffect, useState } from "react";
import initialStudents from "../data/students";
import { StudentContext } from "./studentContextObject";

const STORAGE_KEY = "students";

function loadInitialStudents() {
  try {
    const savedStudents = localStorage.getItem(STORAGE_KEY);
    if (!savedStudents) return initialStudents;

    const parsed = JSON.parse(savedStudents);
    return Array.isArray(parsed) ? parsed : initialStudents;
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
    const newStudent = {
      id: Date.now(),
      name: student.name.trim(),
      email: student.email.trim(),
      phone: student.phone.trim(),
      course: student.course.trim(),
      status: student.status || "Active",
    };

    setStudents((previousStudents) => [newStudent, ...previousStudents]);
  };

  return (
    <StudentContext.Provider value={{ students, addStudent }}>
      {children}
    </StudentContext.Provider>
  );
}
