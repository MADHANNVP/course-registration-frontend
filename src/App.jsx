import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import { Toaster } from "react-hot-toast";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Courses from "./pages/Courses";
import Students from "./pages/Students";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Toaster position="top-right" />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/students" element={<Students />} />
      </Routes>

      <footer>
        © 2026 CourseHub. All rights reserved.
      </footer>
    </BrowserRouter>
  );
}