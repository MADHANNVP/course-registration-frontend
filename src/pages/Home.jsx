import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  BookOpen,
  Users,
  GraduationCap,
  ArrowRight,
} from "lucide-react";
import { getCourses, getStudents } from "../api/courseApi";

export default function Home() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([getCourses(), getStudents()])
      .then(([courses, students]) => {
        setStats({
          courses: courses.data.length,
          students: students.data.length,
          trainers: new Set(
            courses.data.map((c) => c.trainer)
          ).size,
        });
      })
      .catch(() => {
        setError("Unable to connect to the backend.");
      });
  }, []);

  return (
    <main className="container">
      <section className="hero">
        <span className="eyebrow">
          YOUR LEARNING JOURNEY
        </span>

        <h1>
          Upgrade your skills.
          <br />
          Build your future.
        </h1>

        <p>
          Discover new courses, learn from expert trainers
          and take the next step in your career.
        </p>

        <Link to="/courses" className="hero-btn">
          Explore Courses <ArrowRight size={20} />
        </Link>
      </section>

      {error && <p className="error">{error}</p>}

      <section className="stats-grid">
        <div className="stat-card">
          <BookOpen />
          <h2>{stats?.courses ?? "—"}</h2>
          <p>Available Courses</p>
        </div>

        <div className="stat-card">
          <Users />
          <h2>{stats?.students ?? "—"}</h2>
          <p>Total Enrollments</p>
        </div>

        <div className="stat-card">
          <GraduationCap />
          <h2>{stats?.trainers ?? "—"}</h2>
          <p>Expert Trainers</p>
        </div>
      </section>

      <section className="welcome-card">
        <GraduationCap size={48} />

        <h2>Start your learning journey today</h2>

        <p>
          Choose your favourite course and register
          in just a few simple steps.
        </p>

        <Link to="/courses" className="primary-btn">
          View All Courses
        </Link>
      </section>
    </main>
  );
}