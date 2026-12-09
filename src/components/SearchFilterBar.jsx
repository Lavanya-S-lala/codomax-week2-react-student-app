import { DEPARTMENTS } from "../utils/validation.js";

/**
 * Search and department filter toolbar for the student directory.
 */
export default function SearchFilterBar({
  searchQuery,
  onSearchChange,
  departmentFilter,
  onDepartmentChange,
  filteredCount,
  totalCount,
}) {
  return (
    <div className="search-bar">
      <div className="search-inputs">
        <div className="field-group search-input-wrap">
          <label htmlFor="searchStudents" className="sr-only">
            Search students
          </label>
          <input
            id="searchStudents"
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search by name, roll number, email, or department..."
          />
        </div>

        <div className="field-group dept-filter-wrap">
          <label htmlFor="departmentFilter" className="sr-only">
            Filter by department
          </label>
          <select
            id="departmentFilter"
            value={departmentFilter}
            onChange={(e) => onDepartmentChange(e.target.value)}
          >
            <option value="ALL">All Departments</option>
            {DEPARTMENTS.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>
        </div>
      </div>

      <p className="results-count">
        Showing <strong>{filteredCount}</strong> of <strong>{totalCount}</strong>{" "}
        students
      </p>
    </div>
  );
}
