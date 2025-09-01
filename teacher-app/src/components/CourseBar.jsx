import React from "react";
import "./styles/courseBar.css";

const courses = [
  { name: "Math", link: "/math" },
  { name: "Science", link: "/science" },
  { name: "History", link: "/history" },
  { name: "English", link: "/english" },
  { name: "Art", link: "/art" },
  { name: "Music", link: "/music" },
  { name: "PE", link: "/pe" },
];

const CourseBar = () => {
  return (
    <nav className="course-bar">
      {courses.map((course) => (
        <a key={course.name} href={course.link} className="course-link">
          {course.name}
        </a>
      ))}
    </nav>
  );
};
export default CourseBar;
