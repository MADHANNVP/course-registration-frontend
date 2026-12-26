import { useEffect, useState } from "react";
import { Search, RefreshCw } from "lucide-react";
import { getStudents } from "../api/courseApi";

export default function Students() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchStudents = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await getStudents();
      setStudents(response.data);
    } catch (error) {
      setError("Failed to load enrolled students.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const filteredStudents = students.filter((student) =>
    `${student.name} ${student.emailId} ${student.courseName}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <main className="container">
      <div className="page-heading">
        <h1>Enrolled Students</h1>
        <p>View and manage course enrollments.</p>
      </div>

      <div className="table-toolbar">
        <div className="search-box">
          <Search size={20} />

          <input
            placeholder="Search students..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <button
          className="primary-btn"
          onClick={fetchStudents}
          disabled={loading}
        >
          <RefreshCw size={18} />
          Refresh
        </button>
      </div>

      {loading && <div className="loader" />}
      {error && <p className="error">{error}</p>}

      {!loading && !error && (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Student Name</th>
                <th>Email Address</th>
                <th>Course</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredStudents.map((student) => (
                <tr key={student.id}>
                  <td>#{student.id}</td>

                  <td>
                    <div className="student-name">
                      <span className="avatar">
                        {student.name?.charAt(0).toUpperCase()}
                      </span>

                      {student.name}
                    </div>
                  </td>

                  <td>{student.emailId}</td>
                  <td>{student.courseName}</td>

                  <td>
                    <span className="status">
                      Enrolled
                    </span>
                  </td>
                </tr>
              ))}

              {filteredStudents.length === 0 && (
                <tr>
                  <td colSpan="5" className="empty-state">
                    No students found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}