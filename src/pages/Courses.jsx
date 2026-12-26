import { useEffect, useState } from "react";
import {
  BookOpen,
  Clock,
  User,
  Search,
  ArrowRight,
} from "lucide-react";
import { getCourses } from "../api/courseApi";
import RegisterModal from "../components/RegisterModal";

export default function Courses() {
  const [courses, setCourses] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getCourses()
      .then((res) => setCourses(res.data))
      .catch(() => setError("Failed to load courses."))
      .finally(() => setLoading(false));
  }, []);

  const filteredCourses = courses.filter((course) =>
    `${course.courseName} ${course.trainer}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <main className="container">
      <div className="page-heading">
        <h1>Explore Courses</h1>
        <p>Find the perfect course for your career.</p>
      </div>

      <div className="search-box">
        <Search size={20} />

        <input
          type="text"
          placeholder="Search courses or trainers..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {loading && <div className="loader" />}
      {error && <p className="error">{error}</p>}

      {!loading && !error && filteredCourses.length === 0 && (
        <div className="empty-state">
          No courses found.
        </div>
      )}

      <div className="course-grid">
        {filteredCourses.map((course) => (
          <article className="course-card" key={course.courseId}>
            <div className="course-banner">
              <BookOpen size={48} />
            </div>

            <div className="course-content">
              <span className="course-tag">
                Available
              </span>

              <h2>{course.courseName}</h2>

              <p className="course-detail">
                <User size={18} />
                {course.trainer}
              </p>

              <p className="course-detail">
                <Clock size={18} />
                {course.durationInWeeks} Weeks
              </p>

              <button
                className="primary-btn"
                onClick={() => setSelectedCourse(course)}
              >
                Enroll Now <ArrowRight size={18} />
              </button>
            </div>
          </article>
        ))}
      </div>

      {selectedCourse && (
        <RegisterModal
          course={selectedCourse}
          onClose={() => setSelectedCourse(null)}
        />
      )}
    </main>
  );
}