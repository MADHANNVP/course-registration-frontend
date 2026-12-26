import { useState } from "react";
import { X, GraduationCap } from "lucide-react";
import toast from "react-hot-toast";
import { registerStudent } from "../api/courseApi";

export default function RegisterModal({ course, onClose }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    course: course.courseName,
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name.trim()) {
      toast.error("Please enter your name.");
      return;
    }

    setLoading(true);

    try {
      const response = await registerStudent(form);

      toast.success(response.data);
      onClose();
    } catch (error) {
      toast.error("Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="modal-overlay"
      onClick={() => !loading && onClose()}
    >
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="registration-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="close-btn"
          onClick={onClose}
          disabled={loading}
          aria-label="Close registration"
        >
          <X />
        </button>

        <GraduationCap size={40} color="#4f46e5" />

        <h2 id="registration-title">
          Course Registration
        </h2>

        <p>Enter your details to enroll.</p>

        <form onSubmit={handleSubmit}>
          <label htmlFor="name">Full Name</label>
          <input
            id="name"
            type="text"
            name="name"
            placeholder="Enter your name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <label htmlFor="email">Email Address</label>
          <input
            id="email"
            type="email"
            name="email"
            placeholder="Enter your email"
            value={form.email}
            onChange={handleChange}
            required
          />

          <label htmlFor="course">Selected Course</label>
          <input
            id="course"
            type="text"
            value={form.course}
            readOnly
          />

          <button
            className="primary-btn"
            type="submit"
            disabled={loading}
          >
            {loading
              ? "Registering..."
              : "Confirm Enrollment"}
          </button>
        </form>
      </div>
    </div>
  );
}