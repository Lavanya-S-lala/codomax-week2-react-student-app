import StudentCard from "./StudentCard.jsx";

/**
 * Responsive list wrapper displaying filtered students or an empty state.
 */
export default function StudentList({ students, editingId, onEdit, onDelete }) {
  if (students.length === 0) {
    return (
      <div className="empty-state">
        <h3>No matching students found</h3>
        <p>Try adjusting your search query or register a new student.</p>
      </div>
    );
  }

  return (
    <div className="student-grid">
      {students.map((student) => (
        <StudentCard
          key={student.id}
          student={student}
          isEditing={student.id === editingId}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
