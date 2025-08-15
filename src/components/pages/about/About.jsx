import React from 'react';
import './About.css';

function About() {
  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="hero-content">
          <div className="container">
            <h1>About Sai Baba High School</h1>
            <p>Nurturing Excellence, Building Character, Inspiring Futures</p>
            <div className="hero-stats">
              <div className="stat-item">
                <span className="stat-number">35+</span>
                <span className="stat-label">Years of Excellence</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">2000+</span>
                <span className="stat-label">Students Graduated</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">98%</span>
                <span className="stat-label">Success Rate</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="mission-vision">
        <div className="container">
          <div className="content-grid">
            <div className="mission-card">
              <div className="card-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
              </div>
              <h3>Our Mission</h3>
              <p>
                To provide quality education that nurtures intellectual curiosity, 
                develops critical thinking, and builds character while fostering 
                creativity and innovation in a supportive learning environment.
              </p>
            </div>
            <div className="vision-card">
              <div className="card-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                  <circle cx="12" cy="12" r="3"/>
                </svg>
              </div>
              <h3>Our Vision</h3>
              <p>
                To be a leading educational institution that prepares globally 
                competent, ethically grounded, and socially responsible citizens 
                who contribute positively to society and the world.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About Story Section */}
      <section className="about-story">
        <div className="container">
          <div className="story-content">
            <div className="story-text">
              <h2>Our Story</h2>
              <p className="lead">
                Founded in 1990, Sai Baba High School began with a simple yet profound vision: 
                to create an educational environment where every child could thrive.
              </p>
              <p>
                What started as a small community school with just 50 students has grown into 
                one of the region's most respected educational institutions. Our journey has been 
                marked by continuous innovation, dedication to excellence, and an unwavering 
                commitment to student success.
              </p>
              <p>
                Today, we serve over 1,200 students from diverse backgrounds, providing them 
                with world-class education, modern facilities, and opportunities to discover 
                their passions and potential. Our graduates have gone on to excel in universities 
                worldwide and become leaders in their chosen fields.
              </p>
              <div className="story-highlights">
                <div className="highlight-item">
                  <strong>1990</strong> - School established with 50 students
                </div>
                <div className="highlight-item">
                  <strong>2000</strong> - First computer laboratory introduced
                </div>
                <div className="highlight-item">
                  <strong>2010</strong> - New campus expansion completed
                </div>
                <div className="highlight-item">
                  <strong>2020</strong> - Digital learning platform launched
                </div>
              </div>
            </div>
            <div className="story-image">
              <div className="image-placeholder">
                <span>School Building</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="values-section">
        <div className="container">
          <h2>Our Core Values</h2>
          <div className="values-grid">
            <div className="value-card">
              <div className="value-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
                </svg>
              </div>
              <h3>Excellence</h3>
              <p>We strive for the highest standards in education, continuously improving our methods and outcomes.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                  <circle cx="12" cy="7" r="4"/>
                </svg>
              </div>
              <h3>Integrity</h3>
              <p>We uphold honesty, transparency, and ethical behavior in all our interactions and decisions.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                  <circle cx="9" cy="7" r="4"/>
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                  <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                </svg>
              </div>
              <h3>Community</h3>
              <p>We foster a sense of belonging and mutual support among students, staff, and families.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M9 11H1v3h8v3l3-4-3-4v2zM22 12l-4-4v3h-8v2h8v3l4-4z"/>
                </svg>
              </div>
              <h3>Innovation</h3>
              <p>We embrace new ideas, technologies, and teaching methods to enhance learning experiences.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Team Section */}
      <section className="leadership-section">
        <div className="container">
          <h2>Our Leadership Team</h2>
          <div className="leadership-grid">
            <div className="leader-card">
              <div className="leader-image">
                <div className="image-placeholder">
                  <span>Principal</span>
                </div>
              </div>
              <div className="leader-info">
                <h3>Dr. Rajesh Sharma</h3>
                <p className="leader-title">Principal</p>
                <p className="leader-description">
                  With over 25 years in education, Dr. Sharma brings visionary leadership 
                  and a passion for student success to our school community.
                </p>
                <div className="leader-qualifications">
                  <span>Ph.D. in Education</span>
                  <span>M.Ed. Curriculum & Instruction</span>
                </div>
              </div>
            </div>
            <div className="leader-card">
              <div className="leader-image">
                <div className="image-placeholder">
                  <span>Vice Principal</span>
                </div>
              </div>
              <div className="leader-info">
                <h3>Mrs. Priya Patel</h3>
                <p className="leader-title">Vice Principal</p>
                <p className="leader-description">
                  Mrs. Patel oversees academic programs and student affairs, ensuring 
                  excellence in teaching and learning across all grade levels.
                </p>
                <div className="leader-qualifications">
                  <span>M.Ed. Educational Leadership</span>
                  <span>B.Ed. Mathematics</span>
                </div>
              </div>
            </div>
            <div className="leader-card">
              <div className="leader-image">
                <div className="image-placeholder">
                  <span>Academic Director</span>
                </div>
              </div>
              <div className="leader-info">
                <h3>Mr. Arun Kumar</h3>
                <p className="leader-title">Academic Director</p>
                <p className="leader-description">
                  Mr. Kumar leads curriculum development and teacher training initiatives, 
                  ensuring our programs meet the highest educational standards.
                </p>
                <div className="leader-qualifications">
                  <span>M.A. Educational Psychology</span>
                  <span>B.Ed. Science</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="achievements-section">
        <div className="container">
          <h2>Our Achievements</h2>
          <div className="achievements-grid">
            <div className="achievement-card">
              <div className="achievement-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M6 9l6 6 6-6"/>
                </svg>
              </div>
              <h3>Academic Excellence</h3>
              <ul>
                <li>98% board exam pass rate for 5 consecutive years</li>
                <li>Top 10 school in the district ranking</li>
                <li>National Science Olympiad winners</li>
                <li>100+ students in top universities annually</li>
              </ul>
            </div>
            <div className="achievement-card">
              <div className="achievement-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <circle cx="12" cy="12" r="10"/>
                  <polyline points="12,6 12,12 16,14"/>
                </svg>
              </div>
              <h3>Recognition & Awards</h3>
              <ul>
                <li>Best School Award 2023 - State Education Board</li>
                <li>Excellence in STEM Education - 2022</li>
                <li>Outstanding Community Service - 2021</li>
                <li>Green School Certification - 2020</li>
              </ul>
            </div>
            <div className="achievement-card">
              <div className="achievement-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                  <circle cx="9" cy="7" r="4"/>
                </svg>
              </div>
              <h3>Student Success</h3>
              <ul>
                <li>2000+ successful alumni worldwide</li>
                <li>95% university placement rate</li>
                <li>50+ international scholarship recipients</li>
                <li>Active alumni network in 15+ countries</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="about-cta">
        <div className="container">
          <div className="cta-content">
            <h2>Join Our School Community</h2>
            <p>
              Discover how Sai Baba High School can provide your child with the foundation 
              for lifelong success. We invite you to visit our campus and experience our 
              vibrant learning environment firsthand.
            </p>
            <div className="cta-buttons">
              <a href="/contact" className="btn primary">Schedule a Visit</a>
              <a href="/contact" className="btn secondary">Download Brochure</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;