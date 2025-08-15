// HomePage.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';
import student1 from '../../assets/student1.jpg';
import student2 from '../../assets/student2.jpg';
import student3 from '../../assets/student3.jpg';
import student4 from '../../assets/student4.jpg';
import student5 from '../../assets/student5.jpg';

function HomePage() {
  return (
    <div className="homepage">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-overlay">
          <h1>Welcome to Sai Baba High School</h1>
          <p>Empowering students for a brighter future through excellence in education.</p>
          <div className="hero-buttons">
            <Link to="/contact" className="btn primary">Enroll Now</Link>
            <Link to="/contact" className="btn secondary">Contact Us</Link>
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section id="about" className="about-preview">
        <div className="container">
          <h2>About Our School</h2>
          <p>
            Sai Baba High School has been nurturing young minds since 1990. Our mission is to foster academic excellence,
            creativity, and character development in a safe and inclusive environment. We believe in holistic education
            that prepares students for success in an ever-changing world.
          </p>
          <Link to="/about" className="btn learn-more">Learn More About Us</Link>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="why-choose-us">
        <div className="container">
          <h2>Why Choose Sai Baba High School?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <h3>Academic Excellence</h3>
              <p>Our rigorous curriculum and experienced faculty ensure top-quality education for all students.</p>
            </div>
            <div className="feature-card">
              <h3>Modern Facilities</h3>
              <p>State-of-the-art classrooms, laboratories, and sports facilities to support comprehensive learning.</p>
            </div>
            <div className="feature-card">
              <h3>Holistic Development</h3>
              <p>Focus on character building, extracurricular activities, and life skills development.</p>
            </div>
            <div className="feature-card">
              <h3>Experienced Faculty</h3>
              <p>Dedicated and qualified teachers committed to nurturing each student's potential.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Top Performers Section */}
      <section className="top-performers">
        <div className="container">
          <h2>Our Top Performers</h2>
          <p className="section-subtitle">Celebrating academic excellence across the years</p>
          
          <div className="performers-slider">
            <div className="performers-track">
              <div className="performer-card">
                <img src={student1} alt="Priya Sharma" className="performer-image" />
                <div className="performer-overlay">
                  <h3>Priya Sharma</h3>
                  <p className="year">Class of 2025</p>
                  <p className="marks">98.5%</p>
                  <span className="achievement">Board Topper</span>
                </div>
              </div>
              
              <div className="performer-card">
                <img src={student2} alt="Rahul Patel" className="performer-image" />
                <div className="performer-overlay">
                  <h3>Rahul Patel</h3>
                  <p className="year">Class of 2024</p>
                  <p className="marks">97.8%</p>
                  <span className="achievement">Science Stream Topper</span>
                </div>
              </div>
              
              <div className="performer-card">
                <img src={student3} alt="Anjali Singh" className="performer-image" />
                <div className="performer-overlay">
                  <h3>Anjali Singh</h3>
                  <p className="year">Class of 2024</p>
                  <p className="marks">96.7%</p>
                  <span className="achievement">Commerce Stream Topper</span>
                </div>
              </div>
              
              <div className="performer-card">
                <img src={student4} alt="Arjun Kumar" className="performer-image" />
                <div className="performer-overlay">
                  <h3>Arjun Kumar</h3>
                  <p className="year">Class of 2023</p>
                  <p className="marks">98.1%</p>
                  <span className="achievement">Overall Topper</span>
                </div>
              </div>
              
              <div className="performer-card">
                <img src={student5} alt="Meera Agarwal" className="performer-image" />
                <div className="performer-overlay">
                  <h3>Meera Agarwal</h3>
                  <p className="year">Class of 2023</p>
                  <p className="marks">95.9%</p>
                  <span className="achievement">Arts Stream Topper</span>
                </div>
              </div>
              
              <div className="performer-card">
                <img src={student1} alt="Vikram Reddy" className="performer-image" />
                <div className="performer-overlay">
                  <h3>Vikram Reddy</h3>
                  <p className="year">Class of 2022</p>
                  <p className="marks">97.3%</p>
                  <span className="achievement">Mathematics Excellence</span>
                </div>
              </div>
              
              <div className="performer-card">
                <img src={student2} alt="Sania Khan" className="performer-image" />
                <div className="performer-overlay">
                  <h3>Sania Khan</h3>
                  <p className="year">Class of 2022</p>
                  <p className="marks">96.4%</p>
                  <span className="achievement">English Excellence</span>
                </div>
              </div>
              
              <div className="performer-card">
                <img src={student3} alt="Dev Gupta" className="performer-image" />
                <div className="performer-overlay">
                  <h3>Dev Gupta</h3>
                  <p className="year">Class of 2021</p>
                  <p className="marks">98.7%</p>
                  <span className="achievement">Board Topper</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* News & Announcements Section */}
      <section id="news" className="news-section">
        <div className="container">
          <h2>Latest News & Announcements</h2>
          <div className="news-grid">
            <div className="news-item">
              <span className="news-date">July 10, 2025</span>
              <h3>Summer Camp Registration Open</h3>
              <p>Join our exciting summer camp program with activities in sports, arts, and academics.</p>
            </div>
            <div className="news-item">
              <span className="news-date">June 25, 2025</span>
              <h3>Congratulations Class of 2025!</h3>
              <p>We proudly celebrate our graduating class achieving outstanding results in board examinations.</p>
            </div>
            <div className="news-item">
              <span className="news-date">June 5, 2025</span>
              <h3>New Science Laboratory Inaugurated</h3>
              <p>Our state-of-the-art science laboratory is now open, equipped with modern equipment and technology.</p>
            </div>
          </div>
          <Link to="/blogs" className="btn learn-more">View All News</Link>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="cta-section">
        <div className="container">
          <h2>Ready to Join Our School Community?</h2>
          <p>Take the first step towards your child's bright future. Contact us today to learn more about admissions.</p>
          <div className="cta-buttons">
            <Link to="/contact" className="btn primary large">Get Started Today</Link>
            <Link to="/about" className="btn secondary large">Learn More</Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
