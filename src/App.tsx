import { useEffect, useState } from "react";
import { ArrowDownRight, ArrowUpRight, ArrowRight, Menu, X, Github, Linkedin, Mail } from "lucide-react";
import "./styles/animations.css";
import { Link } from "react-router-dom";
import { Routes, Route } from "react-router-dom";
import ProjectPage from "./pages/ProjectPage";

const projects = [
  {
    number: "01",
    type: "AI ENGINEERING",
    name: "ELYSIAN",
    slug: "elysian",
    description: "A locally operated AI assistant exploring language models, voice interaction and application integration.",
    stack: ["Python", "PyTorch", "FastAPI", "Spring Boot", "React"],
    status: "COMPLETED BUILD",
    note: "Personal engineering project",
  },
  {
    number: "02",
    type: "CYBERSECURITY ANALYTICS",
    name: "BADAR",
    slug: "badar",
    description: "A cybersecurity data intelligence dashboard concept focused on turning network activity into understandable insights.",
    stack: ["React", "TypeScript", "Data Visualization"],
    status: "IN DEVELOPMENT",
    note: "Portfolio project",
  },
  // {
  //   number: "03",
  //   type: "SOFTWARE QUALITY",
  //   name: "MINI SONARQUBE",
  //   description: "An exploration of static analysis, code quality rules and cross-file software analysis.",
  //   stack: ["Java", "Analysis Engine", "React"],
  //   status: "PLANNING",
  //   note: "Portfolio project",
  // },
];

const expertise = [
  { index: "01", title: "Backend Engineering", detail: "Java · Spring MVC · Spring Data JPA · Hibernate · REST APIs" },
  { index: "02", title: "Frontend Development", detail: "React · TypeScript · JavaScript · HTML · CSS" },
  { index: "03", title: "Data & Persistence", detail: "Oracle SQL · Relational Databases · ORM" },
  { index: "04", title: "AI & Experimentation", detail: "Python · PyTorch · Local LLMs · API Integration" },
];

function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      }),
      { threshold: 0.12 },
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="site-header">
        <a className="wordmark" href="#top" onClick={closeMenu}>AINUN AMIRAH<span>®</span></a>
        <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={menuOpen ? "navigation navigation-open" : "navigation"}>
          {[["Work", "#work"], ["About", "#about"], ["Expertise", "#expertise"], ["Experience", "#experience"], ["Contact", "#contact"]].map(([label, href]) =>
            <a key={label} href={href} onClick={closeMenu}>{label}</a>
          )}
        </nav>
        <a className="header-note" href="#contact">AVAILABLE FOR OPPORTUNITIES <span>↗</span></a>
      </header>

      <main id="top">
        <section className="hero page-grid">
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-dot" /> FULL STACK SOFTWARE ENGINEER <span className="eyebrow-divider">/</span> MALAYSIA</p>
            <h1>From complex problems to <em>thoughtful</em> software solutions.</h1>
            <p className="hero-description">I build applications, engineer backend systems and turn challenging problems into practical software experiences.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">EXPLORE MY WORK <ArrowUpRight size={15} /></a>
              <a className="text-link" href="#about">A LITTLE ABOUT ME <ArrowDownRight size={15} /></a>
            </div>
          </div>
          <div className="portrait-column">
            <div className="portrait-frame">
              <img src="/images/portrait-placeholder.svg" alt="Portrait placeholder for Ainun Amirah" />
              <span className="portrait-index">FIG. 01 — PORTRAIT</span>
            </div>
            <p className="portrait-caption">Curious by nature.<br />Engineer by practice.</p>
          </div>
          <div className="hero-bottom">
            <span>SCROLL TO EXPLORE <ArrowDownRight size={14} /></span>
            <span>JAVA&nbsp;&nbsp; / &nbsp;&nbsp;SPRING&nbsp;&nbsp; / &nbsp;&nbsp;REACT&nbsp;&nbsp; / &nbsp;&nbsp;PYTHON</span>
            <span>01 — 06</span>
          </div>
        </section>

        <section className="work-section section-wrap" id="work">
          <div className="section-heading reveal">
            <p className="eyebrow">01 / SELECTED WORK</p>
            <div><h2>Ideas made <em>tangible.</em></h2><p className="section-intro">A selection of experiments and engineering projects shaped by curiosity and a desire to solve meaningful problems.</p></div>
          </div>
          <div className="project-list">
            {projects.map((project) => (
              <article className="project-row reveal" key={project.number}>
                <span className="project-number">{project.number}</span>
                <div className="project-main">
                  <p className="eyebrow">{project.type}</p>
                  <h3>{project.name}</h3>
                  <p className="project-description">{project.description}</p>
                  <div className="tag-list">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div>
                </div>
                <div className="project-meta"><span>{project.status}</span><small>{project.note}</small></div>
                <Link
                  to={`/projects/${project.slug}`}
                  className="project-arrow"
                  aria-label={`View ${project.name} project details`}
                >
                  <ArrowUpRight size={22} />
                </Link>
              </article>
            ))}
          </div>
          <p className="disclaimer">Project status is stated transparently. In-progress concepts are not presented as completed products.</p>
        </section>

        <section className="about-section section-wrap" id="about">
          <div className="section-heading reveal">
            <p className="eyebrow">02 / ABOUT</p>
            <div><h2>Engineering with <em>intention.</em></h2></div>
          </div>
          <div className="about-grid reveal">
            <p className="about-lead">I’m a software developer who enjoys understanding how things work — from application interfaces to the systems and data structures behind them.</p>
            <div className="about-body">
              <p>My professional journey began with VB.NET and grew into Java-based application development. Along the way, I’ve worked with backend frameworks, databases, APIs and application integration.</p>
              <p>Outside my day-to-day work, I explore independent projects in AI, cybersecurity and software quality. These experiments help me deepen my understanding of engineering beyond a single technology stack.</p>
              <p>I value thoughtful problem-solving, maintainable code and technology that serves a real purpose.</p>
            </div>
          </div>
        </section>

        <section className="expertise-section section-wrap" id="expertise">
          <div className="section-heading reveal">
            <p className="eyebrow">03 / EXPERTISE</p>
            <div><h2>Tools for turning<br /><em>thought into practice.</em></h2></div>
          </div>
          <div className="expertise-list">
            {expertise.map((item) => <div className="expertise-row reveal" key={item.index}>
              <span className="project-number">{item.index}</span><h3>{item.title}</h3><p>{item.detail}</p>
            </div>)}
          </div>
          <p className="disclaimer">Technologies listed reflect experience and active learning; proficiency varies by tool and project.</p>
        </section>

        <section className="experience-section section-wrap" id="experience">
          <div className="section-heading reveal">
            <p className="eyebrow">04 / EXPERIENCE</p>
            <div>
              <h2>Learning through <em>building.</em></h2>
            </div>
          </div>

          <div className="experience-entry reveal">
            <div>
              <p className="eyebrow">TECHNICAL EXPERTISE</p>
              <h3>Software Development</h3>
            </div>

            <p className="experience-copy">
              Experience in developing software applications, building backend
              solutions, integrating APIs, managing databases and solving
              technical problems through practical engineering.
            </p>
          </div>
        </section>

        <section className="contact-section section-wrap" id="contact">
          <div className="contact-inner reveal">
            <p className="eyebrow">05 / CONTACT</p>
            <h2>Have a problem<br />worth <em>solving?</em></h2>
            <p>I'm interested in meaningful engineering challenges and opportunities to build useful software.</p>
            <a className="button button-primary" href="mailto:n.ainunamirah@gmail.com">LET'S TALK <ArrowUpRight size={15} /></a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="wordmark" href="#top">AINUN AMIRAH<span>®</span></a>
        <span>DESIGNED WITH INTENTION · BUILT WITH CURIOSITY</span>
        <div className="social-links">
          <a href="https://github.com/NurAinunAmirah" aria-label="GitHub"><Github size={17} /></a>
          <a href="https://www.linkedin.com/in/ainunamirah/" aria-label="LinkedIn"><Linkedin size={17} /></a>
          <a href="mailto:n.ainunamirah@gmail.com" aria-label="Email"><Mail size={17} /></a>
        </div>  
        <span>© {new Date().getFullYear()} AINUN AMIRAH</span>
      </footer>
    </>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/projects/:slug" element={<ProjectPage />} />
    </Routes>
  );
}

export default App;