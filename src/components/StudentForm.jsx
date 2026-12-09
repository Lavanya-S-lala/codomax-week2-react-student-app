import { useEffect, useState } from "react";
import { DEPARTMENTS, validateStudentForm } from "../utils/validation.js";

const INITIAL_FORM = {
  fullName: "",
  rollNumber: "",
  email: "",
  phone: "",
  department: "",
  semester: "1",
  cgpa: "",
};

/**
 * Controlled registration and edit form component with client-side validation.
 */
export default function StudentForm({
  onSave,
  editingStudent,
  onCancelEdit,
  existingStudents,
}) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [statusMessage, setStatusMessage] = useState("");

  useEffect(() => {
    if (editingStudent) {
      setFormData({
        fullName: editingStudent.fullName,
        rollNumber: editingStudent.rollNumber,
        email: editingStudent.email,
        phone: editingStudent.phone,
        department: editingStudent.department,
        semester: String(editingStudent.semester),
        cgpa: String(editingStudent.cgpa),
      });
      setErrors({});
      setStatusMessage("");
    } else {
      setFormData(INITIAL_FORM);
      setErrors({});
    }
  }, [editingStudent]);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
    if (statusMessage) {
      setStatusMessage("");
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    const validationErrors = validateStudentForm(
      formData,
      existingStudents,
      editingStudent?.id ?? null
    );

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatusMessage("");
      return;
    }

    const cleanedPayload = {
      fullName: formData.fullName.trim(),
      rollNumber: formData.rollNumber.trim().toUpperCase(),
      email: formData.email.trim().toLowerCase(),
      phone: formData.phone.trim(),
      department: formData.department,
      semester: Number(formData.semester),
      cgpa: Number(Number(formData.cgpa).toFixed(2)),
    };

    onSave(cleanedPayload);
    setStatusMessage(
      editingStudent
        ? `Updated record for ${cleanedPayload.fullName}.`
        : `Registered ${cleanedPayload.fullName} successfully.`
    );
    if (!editingStudent) {
      setFormData(INITIAL_FORM);
    }
    setErrors({});
  }

  return (
    <section className="panel form-panel" aria-labelledby="formHeading">
      <div className="panel-header">
        <h2 id="formHeading">
          {editingStudent ? "Edit Student Record" : "Register New Student"}
        </h2>
        <p className="panel-subtitle">
          {editingStudent
            ? `Updating ${editingStudent.rollNumber}`
            : "All fields are validated before saving."}
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="student-form">
        <div className="field-group">
          <label htmlFor="fullName">Full Name *</label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="e.g., Ananya Krishnan"
            aria-invalid={Boolean(errors.fullName)}
          />
          {errors.fullName && <span className="error-text">{errors.fullName}</span>}
        </div>

        <div className="form-row">
          <div className="field-group">
            <label htmlFor="rollNumber">Roll Number *</label>
            <input
              id="rollNumber"
              name="rollNumber"
              type="text"
              value={formData.rollNumber}
              onChange={handleChange}
              placeholder="e.g., CS2026-04"
              aria-invalid={Boolean(errors.rollNumber)}
            />
            {errors.rollNumber && (
              <span className="error-text">{errors.rollNumber}</span>
            )}
          </div>

          <div className="field-group">
            <label htmlFor="phone">Phone (10 digits) *</label>
            <input
              id="phone"
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={handleChange}
              placeholder="9876543210"
              aria-invalid={Boolean(errors.phone)}
            />
            {errors.phone && <span className="error-text">{errors.phone}</span>}
          </div>
        </div>

        <div className="field-group">
          <label htmlFor="email">Email Address *</label>
          <input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="student@college.edu"
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email && <span className="error-text">{errors.email}</span>}
        </div>

        <div className="field-group">
          <label htmlFor="department">Department *</label>
          <select
            id="department"
            name="department"
            value={formData.department}
            onChange={handleChange}
            aria-invalid={Boolean(errors.department)}
          >
            <option value="">Select department</option>
            {DEPARTMENTS.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>
          {errors.department && (
            <span className="error-text">{errors.department}</span>
          )}
        </div>

        <div className="form-row">
          <div className="field-group">
            <label htmlFor="semester">Semester (1–8) *</label>
            <input
              id="semester"
              name="semester"
              type="number"
              min="1"
              max="8"
              value={formData.semester}
              onChange={handleChange}
              aria-invalid={Boolean(errors.semester)}
            />
            {errors.semester && (
              <span className="error-text">{errors.semester}</span>
            )}
          </div>

          <div className="field-group">
            <label htmlFor="cgpa">CGPA (0–10) *</label>
            <input
              id="cgpa"
              name="cgpa"
              type="number"
              step="0.01"
              min="0"
              max="10"
              value={formData.cgpa}
              onChange={handleChange}
              placeholder="8.75"
              aria-invalid={Boolean(errors.cgpa)}
            />
            {errors.cgpa && <span className="error-text">{errors.cgpa}</span>}
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            {editingStudent ? "Save Changes" : "Register Student"}
          </button>
          {editingStudent && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onCancelEdit}
            >
              Cancel
            </button>
          )}
        </div>

        {statusMessage && (
          <p className="status-banner" role="status">
            {statusMessage}
          </p>
        )}
      </form>
    </section>
  );
}
