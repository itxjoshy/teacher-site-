import { useState } from "react";
import Header from "../components/Header";
import CourseBar from "../components/coursebar";
import aboutUsImage from "../assets/coach.png";
import heroImage from "../assets/hero-img.webp";
import blob from "../assets/image.png";
import blob2 from "../assets/blob2.png";

import "../App.css";
function Home() {
  return (
    <>
      <div className="wrapper">
        <div className="container hero-container">
          <Header />
          <CourseBar />
          <section className="hero">
            <img src={blob} alt="" className="blob" />
            <img src={blob2} alt="" className="blob2" />
            <div className="hero-content">
              <h1>
                Find the right <br /> course for you
              </h1>
              <p>
                Find the right teacher anytime, anywhere. Whether it’s academic
                support, skill-building, or one-on-one tutoring, our app
                connects you with trusted educators in minutes.
              </p>
              <div className="searchBar">
                <input type="text" placeholder="what do you want to learn ?" />
                <button>any location</button>
              </div>
            </div>
            <div className="hero-img">
              <img src={heroImage} alt="Hero" />
            </div>
            <div className="custom-shape-divider-bottom-1756810940">
              <svg
                data-name="Layer 1"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 1200 120"
                preserveAspectRatio="none"
              >
                <path
                  d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
                  class="shape-fill"
                ></path>
              </svg>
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
                <div className="about-decor">
                  <img src={aboutUsImage} alt="Coach" className="about-image" />
                </div>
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
          <div className="container">
            <section className="about">
              <div className="about-text">
                <h2>helping our students grow with the best teachers</h2>
                <p
                  style={{
                    alignSelf: "center",
                  }}
                >
                  We understand that everyone is different. Thats why we offer
                  many options from the best teachers we could find
                </p>
              </div>
              <div className="about-content2">
                {[
                  {
                    id: 1,
                    title: "flexible learning experience",
                    description:
                      "following structuctured methods, you can decide when the teachjer comes to meet your child and teach",
                  },
                  {
                    id: 2,
                    title: "experienced tutors",
                    description:
                      "all our tutors are highly qualified with years of experience in teaching and mentoring students",
                  },
                  {
                    id: 3,
                    title: "personalized approach",
                    description:
                      "we understand that every student is unique, so we tailor our teaching methods to meet individual needs",
                  },
                  {
                    id: 4,
                    title: "affordable pricing",
                    description:
                      "we believe that quality education should be accessible to everyone, which is why we offer competitive pricing",
                  },
                ].map((feature) => (
                  <div key={feature.id} className="feature-item">
                    <h3>{feature.title}</h3>
                    <p>{feature.description}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </>
  );
}

export default Home;
