import { useEffect, useMemo, useState } from "react";
import SearchFilterBar from "./components/SearchFilterBar.jsx";
import StudentForm from "./components/StudentForm.jsx";
import StudentList from "./components/StudentList.jsx";
import { filterStudents } from "./utils/validation.js";

const STORAGE_KEY = "codomax_week2_students_v1";

const DEFAULT_STUDENTS = [
  {
    id: "stu-1",
    fullName: "Aarav Menon",
    rollNumber: "CS2026-01",
    email: "aarav.menon@example.edu",
    phone: "9876543210",
    department: "Computer Science",
    semester: 6,
    cgpa: 8.85,
  },
  {
    id: "stu-2",
    fullName: "Divya Ramesh",
    rollNumber: "IT2026-02",
    email: "divya.ramesh@example.edu",
    phone: "9845012345",
    department: "Information Technology",
    semester: 5,
    cgpa: 9.1,
  },
  {
    id: "stu-3",
    fullName: "Karthik Subramanian",
    rollNumber: "AI2026-03",
    email: "karthik.s@example.edu",
    phone: "9789054321",
    department: "Artificial Intelligence & Data Science",
    semester: 4,
    cgpa: 8.4,
  },
];

function loadInitialStudents() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STUDENTS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : DEFAULT_STUDENTS;
  } catch {
    return DEFAULT_STUDENTS;
  }
}

export default function App() {
  const [students, setStudents] = useState(loadInitialStudents);
  const [searchQuery, setSearchQuery] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("ALL");
  const [editingStudent, setEditingStudent] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
    } catch {
      // Ignore storage quota errors
    }
  }, [students]);

  const filteredStudents = useMemo(
    () => filterStudents(students, searchQuery, departmentFilter),
    [students, searchQuery, departmentFilter]
  );

  const averageCgpa = useMemo(() => {
    if (students.length === 0) return "0.00";
    const total = students.reduce((sum, s) => sum + Number(s.cgpa || 0), 0);
    return (total / students.length).toFixed(2);
  }, [students]);

  const departmentCount = useMemo(
    () => new Set(students.map((s) => s.department)).size,
    [students]
  );

  function handleSaveStudent(payload) {
    if (editingStudent) {
      setStudents((prev) =>
        prev.map((item) =>
          item.id === editingStudent.id ? { ...item, ...payload } : item
        )
      );
      setEditingStudent(null);
      return;
    }

    const newStudent = {
      id: `stu-${Date.now()}`,
      ...payload,
    };
    setStudents((prev) => [newStudent, ...prev]);
  }

  function handleDeleteStudent(id) {
    setStudents((prev) => prev.filter((item) => item.id !== id));
    if (editingStudent?.id === id) {
      setEditingStudent(null);
    }
  }

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="container header-content">
          <div>
            <p className="eyebrow">React.js Student Portal</p>
            <h1>Student Registration &amp; Management</h1>
          </div>

          <div className="stats-strip" aria-label="Student summary metrics">
            <div className="stat-box">
              <span>Total Students</span>
              <strong>{students.length}</strong>
            </div>
            <div className="stat-box">
              <span>Departments</span>
              <strong>{departmentCount}</strong>
            </div>
            <div className="stat-box">
              <span>Avg. CGPA</span>
              <strong>{averageCgpa}</strong>
            </div>
          </div>
        </div>
      </header>

      <main className="container main-layout">
        <StudentForm
          onSave={handleSaveStudent}
          editingStudent={editingStudent}
          onCancelEdit={() => setEditingStudent(null)}
          existingStudents={students}
        />

        <section className="panel directory-panel" aria-labelledby="directoryHeading">
          <div className="panel-header">
            <h2 id="directoryHeading">Registered Students</h2>
            <p className="panel-subtitle">
              Search, filter, update, or remove student profiles.
            </p>
          </div>

          <SearchFilterBar
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            departmentFilter={departmentFilter}
            onDepartmentChange={setDepartmentFilter}
            filteredCount={filteredStudents.length}
            totalCount={students.length}
          />

          <StudentList
            students={filteredStudents}
            editingId={editingStudent?.id ?? null}
            onEdit={(student) => setEditingStudent(student)}
            onDelete={handleDeleteStudent}
          />
        </section>
      </main>
    </div>
  );
}
