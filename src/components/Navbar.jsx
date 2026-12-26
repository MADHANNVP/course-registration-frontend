import { NavLink } from "react-router-dom";
import {
  GraduationCap,
  LayoutDashboard,
  BookOpen,
  Users,
} from "lucide-react";

export default function Navbar() {
  return (
    <nav className="navbar">
      <NavLink to="/" className="logo">
        <GraduationCap size={32} />
        CourseHub
      </NavLink>

      <div className="nav-links">
        <NavLink to="/" end>
          <LayoutDashboard size={18} />
          Home
        </NavLink>

        <NavLink to="/courses">
          <BookOpen size={18} />
          Courses
        </NavLink>

        <NavLink to="/students">
          <Users size={18} />
          Students
        </NavLink>
      </div>
    </nav>
  );
}