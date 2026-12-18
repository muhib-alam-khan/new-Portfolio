
import "./App.css";
import muhibImage from "./assets/muhib.jpg";

function App() {
  return (
    <div className="portfolio">
      <nav className="navbar">
        <h2>M<span>K</span></h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section className="hero" id="home">
        <div className="hero-content">
          <p className="intro">HELLO, I'M</p>

          <h1>Muhib Alam Khan</h1>

          <h2>Full Stack Web Developer</h2>

          <p className="description">
            I build modern, responsive websites and
            powerful web applications for businesses.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn">
              View My Work
            </a>

            <a href="#contact" className="btn-outline">
              Contact Me
            </a>
          </div>
        </div>

        <div className="hero-image">
          <div className="image-circle">
            <img src={muhibImage} alt="Muhib Alam Khan" />
          </div>
        </div>
      </section>

      <section className="about" id="about">
        <h2>About <span>Me</span></h2>

        <p>
          I am Muhib Alam Khan, a Full Stack Web Developer
          passionate about building modern and professional
          web applications.

          I work with React, JavaScript, Node.js, Express
          and MongoDB to create useful digital solutions
          for businesses.
        </p>
      </section>

      <section className="skills" id="skills">
        <h2>My <span>Skills</span></h2>

        <div className="skills-grid">
          {["HTML", "CSS", "JavaScript", "React.js",
            "Node.js", "Express.js", "MongoDB",
            "Bootstrap", "Git & GitHub"].map((skill) => (
              <div className="skill-card" key={skill}>
                {skill}
              </div>
            ))}
        </div>
      </section>


      <section className="projects" id="projects">
        <h2>My <span>Projects</span></h2>

        <div className="projects-grid">

          <div className="project-card">
            <div className="project-image">School ERP</div>
            <h3>School Management System</h3>
            <p>
              A web application to manage students,
              teachers, fees and attendance.
            </p>
            <div className="tech">
              React • Node.js • MongoDB
            </div>
            <a
              href="https://akkhor-school-m-system.vercel.app/"
              target="_blank"
              rel="noreferrer"
            >
              Live Demo
            </a>
          </div>

          <div className="project-card">
            <div className="project-image">Business</div>
            <h3>Business Website</h3>
            <p>
              A responsive website for modern businesses
              and professional services.
            </p>
            <div className="tech">
              HTML • CSS • JavaScript
            </div>
            <a href="https://rose-valley-hotel-62g6qdxyk-muhib-alam-khan1.vercel.app/" target="_blank" rel="noreferrer">
              Live Demo
            </a>
          </div>

          <div className="project-card">
            <div className="project-image">Inventory</div>
            <h3>Inventory Dashboard</h3>
            <p>
              A dashboard concept for managing products,
              stock and business reports.
            </p>
            <div className="tech">
              React • JavaScript • CSS
            </div>
            <a href="#contact">View Details</a>
          </div>

        </div>
      </section>
      {/* //contact section */}

      <section className="contact" id="contact">
        <h2>Contact <span>Me</span></h2>

        <p>
          Have a project in mind? Let's work together!
        </p>

        <div className="contact-info">
          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=muhibalamkhan4848@gmail.com"
            target="_blank"
            rel="noreferrer"
          >
            Email Me
          </a>

          <a
            href="https://wa.me/923069564508"
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp Me
          </a>

          <a
            href="https://www.linkedin.com/in/muhib-ullah-551a38408?utm_source=share_via&utm_content=profile&utm_medium=member_android"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
        </div>
      </section>

      <footer className="footer">
        <p>© 2026 Muhib Alam Khan. All Rights Reserved.</p>
      </footer>


    </div>
  );
}

export default App;
