import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import Header from "./components/Header";
import CourseBar from "./components/coursebar";
import aboutUsImage from "./assets/coach.png";
import "./App.css";
function App() {
  return (
    <>
      <div className="wrapper">
        <div className="container hero-container">
          <Header />
          <CourseBar />
          <section className="hero">
            <div className="hero-content">
              <h1>Connecting Parents with Trusted Tutors</h1>
              <p>Find the perfect teacher for your child’s learning journey.</p>
            </div>
            <div className="searchBar">
              <input type="text" placeholder="what do you want to learn ?" />
              <button>any location</button>
            </div>
          </section>
        </div>
        <div className="container categories-container">
          <section className="categories-section">
            <div className="categories-header">
              <h2>Categories</h2>
              <button className="see-all-btn">See all courses</button>
            </div>
            <div className="categories-grid">
              {[
                "Math",
                "Science",
                "History",
                "English",
                "Art",
                "Music",
                "PE",
                "Technology",
              ].map((cat) => (
                <div key={cat} className="category-card">
                  <span>{cat}</span>
                </div>
              ))}
            </div>
          </section>
        </div>
        <div className="container about-us-container">
          <section className="about-section">
            <div className="about-grid">
              <div className="about-image-wrapper">
                <img src={aboutUsImage} alt="Coach" className="about-image" />
                <div className="about-decor"></div>
              </div>
              <div className="about-content">
                <span className="about-label">About Us</span>
                <h2 className="about-title">
                  We Offering Coaching by Skilled Advisors
                </h2>
                <p className="about-desc">
                  We’re here to make learning easier. ITXlearning connects
                  parents with skilled, passionate tutors who bring out the best
                  in every student. From homework help to advanced subjects, we
                  make sure your child has the right support to succeed.
                </p>
                <div className="about-features">
                  <div className="feature-card">
                    <strong>Exclusive Coach</strong>
                    <p>
                      Non deserunt ullamco est sit aliqua dolor do amet sint.
                    </p>
                  </div>
                  <div className="feature-card">
                    <strong>Master Certified</strong>
                    <p>
                      Non deserunt ullamco est sit aliqua dolor do amet sint.
                    </p>
                  </div>
                  <div className="feature-card">
                    <strong>Creative Minds</strong>
                    <p>
                      Non deserunt ullamco est sit aliqua dolor do amet sint.
                    </p>
                  </div>
                  <div className="feature-card">
                    <strong>Video Tutorials</strong>
                    <p>
                      Non deserunt ullamco est sit aliqua dolor do amet sint.
                    </p>
                  </div>
                </div>
                <button className="about-btn">Get a Professional Tutor</button>
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}

export default App;
