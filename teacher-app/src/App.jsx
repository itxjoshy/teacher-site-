import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./components/home";
import SignupLogin from "./components/signup";
import ParentDashboard from "./components/ParentDashboard";
import TeacherDashboard from "./components/TeacherDashboard";
import TeacherApplication from "./TeacherApplication";

function App() {
  return (
    <Router>
      {/* Routes decide which page to show */}
      <Routes>
        <Route path="/" element={<Home />} /> {/* ✅ Home is the first page */}
        <Route path="/auth" element={<SignupLogin />} />
        <Route path="/teacher-reg" element={<TeacherApplication />} />
        <Route path="/parent-dashboard" element={<ParentDashboard />} />
        <Route path="/teacher-dashboard" element={<TeacherDashboard />} />
      </Routes>
    </Router>
  );
}

export default App;
