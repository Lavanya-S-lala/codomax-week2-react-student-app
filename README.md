# Student Registration & Management App (React.js) — Week 2

A responsive Student Registration and Management application built with **React.js** and **Vite** for the Week 2 module of the Codomax Digital Solutions Full Stack Web Development Internship.

## Features

- **Student Registration Form:** Controlled form with validation for Full Name, Roll Number (uniqueness check), Email (format + uniqueness), 10-digit Phone, Department, Semester (1–8), and CGPA (0–10).
- **Display Student Details:** Responsive student card grid with live summary statistics (Total Students, Departments, Average CGPA).
- **Search & Filter:** Real-time search across name, roll number, email, and department, plus a department dropdown filter.
- **Edit & Delete:** Inline edit mode pre-fills the form cleanly, and delete removes records immediately.
- **Local Persistence:** Automatically persists student records in `localStorage`.

## Component Structure

- `src/App.jsx` — Root state management and layout
- `src/components/StudentForm.jsx` — Registration & editing form with validation
- `src/components/SearchFilterBar.jsx` — Search and department filtering controls
- `src/components/StudentList.jsx` — Responsive grid and empty state
- `src/components/StudentCard.jsx` — Individual student details and Edit/Delete actions
- `src/utils/validation.js` — Form validation and search filtering helpers

## Setup & Scripts

```bash
npm install
npm run dev
npm test
npm run build
```
