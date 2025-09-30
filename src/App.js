import React from 'react';
// Import images from assets folder
import profileImage from './assets/images/profile-pic.jpg';
import project1Image from './assets/images/project1.png';
import project2Image from './assets/images/project2.png';
import project3Image from './assets/images/project3.png';

const App = () => {

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans">
      <style>{`
        .app {
          background: #0a0a0a;
          color: #eaeaea;
          font-family: 'Inter', sans-serif;
          scroll-behavior: smooth;
        }

        .section {
          min-height: auto;
          padding: 60px 10%;
          border-bottom: 1px solid #1f1f1f;
          display: flex;
          flex-direction: column;
          justify-content: center;
          position: relative;
        }

        .section h1, .section h2 {
          color: #08fdd8;
          text-transform: uppercase;
          margin-bottom: 20px;
          font-weight: 700;
        }

        .section p, .section li {
          font-size: 18px;
          line-height: 1.6;
        }

        .section ul {
          list-style: none;
          padding: 0;
        }

        .section ul li::before {
          content: "▹";
          color: #ff2e63;
          margin-right: 10px;
          font-weight: bold;
        }

        .home {
          text-align: center;
        }

        .home h1 {
          font-size: 56px;
          color: #ff2e63;
          text-shadow: 0 0 20px rgba(255, 46, 99, 0.5);
          margin-bottom: 30px;
        }

        .home p {
          font-size: 22px;
          color: #eaeaea;
        }

        /* Profile Image Styles */
        .profile-image-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          margin-bottom: 30px;
        }

        .profile-image {
          width: 200px;
          height: 200px;
          border-radius: 50%;
          object-fit: cover;
          border: 4px solid #08fdd8;
          box-shadow: 0 0 30px rgba(8, 253, 216, 0.4);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .profile-image:hover {
          transform: scale(1.05);
          box-shadow: 0 0 40px rgba(8, 253, 216, 0.6);
        }

        /* Project Card Styles */
        .project-card {
          background: #1f1f1f;
          padding: 20px;
          margin: 20px 0;
          border-radius: 12px;
          box-shadow: 0 0 20px rgba(255, 46, 99, 0.2);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          display: flex;
          flex-direction: column;
          gap: 15px;
        }

        .project-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 0 30px rgba(255, 46, 99, 0.4);
        }

        .project-card h3 {
          color: #08fdd8;
          text-shadow: 0 0 10px rgba(8, 253, 216, 0.3);
          margin-bottom: 10px;
        }

        .project-image-container {
          width: 100%;
          height: 250px;
          border-radius: 8px;
          overflow: hidden;
          background: #0a0a0a;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 2px solid #ff2e63;
        }

        .project-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.3s ease;
        }

        .project-card:hover .project-image {
          transform: scale(1.05);
        }

        .project-content {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        @media (max-width: 768px) {
          .section {
            padding: 60px 5%;
          }
          
          .home h1 {
            font-size: 42px;
          }
          
          .home p {
            font-size: 18px;
          }
          
          .section p, .section li {
            font-size: 16px;
          }

          .profile-image {
            width: 150px;
            height: 150px;
          }

          .project-image-container {
            height: 200px;
          }
        }

        /* Fix for scroll issues */
        html, body {
          margin: 0;
          padding: 0;
          overflow-x: hidden;
        }

        .app {
          width: 100%;
          height: auto;
          overflow-x: hidden;
        }
      `}</style>

      <div className="app">
        <section id="home" className="section home">
          <div className="profile-image-container">
            <img src={profileImage} alt="Aishwarya" className="profile-image" />
          </div>
          <h1>Hi, I'm Aishwarya</h1>
          <p>Welcome to my world — blending tech, design, and creativity.</p>
        </section>

        <section id="about" className="section about">
          <h2>About Me</h2>
          <p>
            I'm passionate about AI, frontend development, and crafting
            user-centric digital experiences. I love creating innovative solutions
            that bridge the gap between technology and human needs.
          </p>
        </section>

        <section id="skills" className="section skills">
          <h2>Skills</h2>
          <ul>
            <li>Frontend: React, HTML, CSS, JavaScript</li>
            <li>AI/ML: TensorFlow, PyTorch, Machine Learning</li>
            <li>UI/UX: Figma, Prototyping, User Research</li>
            <li>Tools: Git, VS Code, AppWrite</li>
            <li>Languages: Python, JavaScript, CSS/SCSS</li>
          </ul>
        </section>

        <section id="projects" className="section projects">
          <h2>Projects</h2>
          
          <div className="project-card">
            <div className="project-image-container">
              <img src={project1Image} alt="Blood Cell Classification" className="project-image" />
            </div>
            <div className="project-content">
              <h3>Blood Cell Classification (AI)</h3>
              <p>Engineered a CNN-based blood cell classification model (12K+ images) achieving 98.5% accuracy. 
                Leveraged Transfer Learning to reduce training time by 40%, optimized preprocessing with OpenCV and 
                TensorFlow, and built a Flask API prototype for real-time telehealth integration.
                 Validated robustness through benchmark evaluations.</p>
            </div>
          </div>

          <div className="project-card">
            <div className="project-image-container">
              <img src={project2Image} alt="Frontend Portfolio" className="project-image" />
            </div>
            <div className="project-content">
              <h3>Movie Finder</h3>
              <p>Developed a full-stack movie discovery app (React 18 + Appwrite) with Netflix-style carousel, real-time debounced search, and mobile-first responsive design. 
                Integrated TMDB API to serve 1000+ movies, implemented user authentication, favorites, and watchlists with seamless cross-session synchronization, 
                reducing API calls by 70% and supporting 5+ device breakpoints.</p>
            </div>
          </div>

          <div className="project-card">
            <div className="project-image-container">
              <img src={project3Image} alt="UI/UX Design System" className="project-image" />
            </div>
            <div className="project-content">
              <h3>EventSkill</h3>
              <p>Developed a responsive web app for discovering and registering 50+ tech events, with optimized search, filtering,
                 and DOM handling (25% faster load time). Designed a PC-first UI with cross-device support, and collaborated using Git to maintain a clean, 
                 modular codebase.</p>
            </div>
          </div>
        </section>

        <section id="experience" className="section experience">
          <h2>Experience</h2>
          <p>
            Worked on AI-driven projects, frontend applications, and UI/UX prototypes. 
            Experience includes developing machine learning models, creating responsive web applications,
            and designing user-centered digital experiences.
          </p>
          <div className="project-card">
            <h3>Frontend Developer</h3>
            <p>Built responsive web applications using React, JavaScript, and modern CSS frameworks.</p>
          </div>
          <div className="project-card">
            <h3>UI/UX Developer</h3>
            <p>Developed fluid and responsive interfaces ,created prototypes and wireframes using Figma.</p>
          </div>
        </section>

        <section id="contact" className="section contact">
          <h2>Get In Touch</h2>
          <p>
            I'm always interested in new opportunities and collaborations.
            Feel free to reach out if you'd like to work together!
          </p>
          <div style={{marginTop: '30px'}}>
            <p style={{color: '#08fdd8'}}>📧 Email: aish14205@gmail.com</p>
            <p style={{color: '#ff2e63'}}>🔗 LinkedIn: linkedin.com/in/aishwarya-kumar-8301812a4</p>
            <p style={{color: '#08fdd8'}}>💻 GitHub: https://github.com/Aishwarya356</p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default App;