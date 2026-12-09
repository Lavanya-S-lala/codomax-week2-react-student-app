export const DEPARTMENTS = [
  "Computer Science",
  "Information Technology",
  "Electronics & Communication",
  "Electrical & Electronics",
  "Mechanical Engineering",
  "Artificial Intelligence & Data Science",
];

/**
 * Validate a student registration form payload.
 * Returns an object mapping field names to error messages.
 */
export function validateStudentForm(values, existingStudents = [], editingId = null) {
  const errors = {};
  const fullName = String(values.fullName || "").trim();
  const rollNumber = String(values.rollNumber || "").trim().toUpperCase();
  const email = String(values.email || "").trim().toLowerCase();
  const phone = String(values.phone || "").trim();
  const department = String(values.department || "").trim();
  const semesterNum = Number(values.semester);
  const cgpaNum = Number(values.cgpa);

  if (fullName.length < 3) {
    errors.fullName = "Full name must be at least 3 characters.";
  } else if (!/^[A-Za-z\s.'-]+$/.test(fullName)) {
    errors.fullName = "Full name may only contain letters, spaces, and basic punctuation.";
  }

  if (!/^[A-Z0-9-]{4,16}$/.test(rollNumber)) {
    errors.rollNumber = "Roll number must be 4-16 alphanumeric characters (e.g., CS2026-01).";
  } else {
    const duplicateRoll = existingStudents.some(
      (s) => s.id !== editingId && s.rollNumber.toUpperCase() === rollNumber
    );
    if (duplicateRoll) {
      errors.rollNumber = "This roll number is already registered.";
    }
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Enter a valid email address.";
  } else {
    const duplicateEmail = existingStudents.some(
      (s) => s.id !== editingId && s.email.toLowerCase() === email
    );
    if (duplicateEmail) {
      errors.email = "This email address is already registered.";
    }
  }

  if (!/^\d{10}$/.test(phone)) {
    errors.phone = "Phone number must be exactly 10 digits.";
  }

  if (!department) {
    errors.department = "Please select a department.";
  }

  if (!Number.isInteger(semesterNum) || semesterNum < 1 || semesterNum > 8) {
    errors.semester = "Semester must be a whole number between 1 and 8.";
  }

  if (values.cgpa === "" || Number.isNaN(cgpaNum) || cgpaNum < 0 || cgpaNum > 10) {
    errors.cgpa = "CGPA must be between 0.0 and 10.0.";
  }

  return errors;
}

/**
 * Filter students by text query and department.
 */
export function filterStudents(students, searchQuery, departmentFilter) {
  const query = String(searchQuery || "").trim().toLowerCase();
  return students.filter((student) => {
    const matchesDepartment =
      !departmentFilter ||
      departmentFilter === "ALL" ||
      student.department === departmentFilter;

    if (!matchesDepartment) return false;
    if (!query) return true;

    return (
      student.fullName.toLowerCase().includes(query) ||
      student.rollNumber.toLowerCase().includes(query) ||
      student.email.toLowerCase().includes(query) ||
      student.department.toLowerCase().includes(query)
    );
  });
}
