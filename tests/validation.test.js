import test from "node:test";
import assert from "node:assert/strict";
import { filterStudents, validateStudentForm } from "../src/utils/validation.js";

const sampleStudents = [
  {
    id: "stu-1",
    fullName: "Aarav Menon",
    rollNumber: "CS2026-01",
    email: "aarav@example.edu",
    phone: "9876543210",
    department: "Computer Science",
    semester: 6,
    cgpa: 8.8,
  },
  {
    id: "stu-2",
    fullName: "Divya Ramesh",
    rollNumber: "IT2026-02",
    email: "divya@example.edu",
    phone: "9845012345",
    department: "Information Technology",
    semester: 5,
    cgpa: 9.1,
  },
];

test("validateStudentForm accepts valid unique student payload", () => {
  const errors = validateStudentForm(
    {
      fullName: "Lavanya S",
      rollNumber: "CS2026-09",
      email: "lavanya@example.edu",
      phone: "9876501234",
      department: "Computer Science",
      semester: "6",
      cgpa: "9.2",
    },
    sampleStudents
  );
  assert.deepEqual(errors, {});
});

test("validateStudentForm catches invalid fields and duplicate roll/email", () => {
  const errors = validateStudentForm(
    {
      fullName: "A",
      rollNumber: "cs2026-01",
      email: "aarav@example.edu",
      phone: "12345",
      department: "",
      semester: "10",
      cgpa: "12",
    },
    sampleStudents
  );
  assert.ok(errors.fullName);
  assert.ok(errors.rollNumber);
  assert.ok(errors.email);
  assert.ok(errors.phone);
  assert.ok(errors.department);
  assert.ok(errors.semester);
  assert.ok(errors.cgpa);
});

test("validateStudentForm allows keeping same roll/email when editing own record", () => {
  const errors = validateStudentForm(
    {
      fullName: "Aarav Menon",
      rollNumber: "CS2026-01",
      email: "aarav@example.edu",
      phone: "9876543210",
      department: "Computer Science",
      semester: "6",
      cgpa: "8.9",
    },
    sampleStudents,
    "stu-1"
  );
  assert.deepEqual(errors, {});
});

test("filterStudents filters by search text and department", () => {
  assert.equal(filterStudents(sampleStudents, "aarav", "ALL").length, 1);
  assert.equal(filterStudents(sampleStudents, "", "Information Technology").length, 1);
  assert.equal(filterStudents(sampleStudents, "CS2026", "Information Technology").length, 0);
});
