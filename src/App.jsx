import React, { useEffect, useState } from "react";

import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  BriefcaseBusiness,
  Code2,
  Download,
  ExternalLink,
  Github,
  GraduationCap,
  Home,
  Mail,
  Menu,
  Moon,
  Rocket,
  Send,
  ShieldCheck,
  Sparkles,
  Sun,
  UserRound,
  X,
  Linkedin,
  Database,
  Cloud,
  Bot,
  Cpu,
  Server,
  Terminal,
  BrainCircuit,
  Workflow
} from "lucide-react";

/* ==========================================
   PROFILE PHOTO
========================================== */

const PHOTO = "/images/akshay-patil.webp";

/* ==========================================
   SKILLS
========================================== */

const skills = [
  { name: "Java 8 / 17", group: "Backend", icon: Code2 },
  { name: "Spring Boot", group: "Backend", icon: ShieldCheck },
  { name: "Spring Security", group: "Backend", icon: ShieldCheck },
  { name: "Microservices", group: "Backend", icon: Workflow },
  { name: "Hibernate / JPA", group: "Backend", icon: Database },
  { name: "REST APIs", group: "Backend", icon: Server },
  { name: "PostgreSQL", group: "Database", icon: Database },
  { name: "Redis", group: "Database", icon: Database },
  { name: "AWS ECS", group: "Cloud", icon: Cloud },
  { name: "AWS Lambda", group: "Cloud", icon: Cloud },
  { name: "AWS SQS", group: "Cloud", icon: Cloud },
  { name: "Secrets Manager", group: "Cloud", icon: ShieldCheck },
  { name: "JWT / JWS / JWE", group: "Security", icon: ShieldCheck },
  { name: "Microsoft Entra ID", group: "Security", icon: ShieldCheck },
  { name: "Docker", group: "Tools", icon: Terminal },
  { name: "Git & Maven", group: "Tools", icon: Code2 },
  { name: "Python", group: "AI", icon: Bot },
  { name: "Generative AI", group: "AI", icon: Sparkles },
  { name: "LLMs & AI Agents", group: "AI", icon: BrainCircuit },
  { name: "FastAPI / Django", group: "AI", icon: Cpu }
];

/* ==========================================
   PROJECTS
========================================== */

const projects = [
  {
    number: "01",
    title: "Enterprise IAM Service",
    type: "Identity & Access Management",
    description:
      "Centralized identity, user and role management with secure JWT-based authentication, permission checks and session lifecycle handling.",
    stack: [
      "Java",
      "Spring Boot",
      "Spring Security",
      "JWT",
      "Redis",
      "PostgreSQL",
      "AWS"
    ],
    icon: ShieldCheck
  },
  {
    number: "02",
    title: "E-Mandate Loan Application",
    type: "Financial Services",
    description:
      "Backend services supporting digital loan mandate workflows, API integrations and reliable transaction processing.",
    stack: [
      "Java",
      "Spring Boot",
      "Microservices",
      "PostgreSQL",
      "AWS"
    ],
    icon: Database
  },
  {
    number: "03",
    title: "Reverse Penny Drop",
    type: "Bank Account Verification",
    description:
      "Secure integration using JWS/JWE concepts for protected request and response handling in account verification workflows.",
    stack: [
      "Java",
      "JWS",
      "JWE",
      "REST APIs",
      "Spring Boot"
    ],
    icon: ShieldCheck
  },
  {
    number: "04",
    title: "Java 8 to 17 Modernization",
    type: "Platform Modernization",
    description:
      "Modernization work across Java services, cloud integrations and operational observability.",
    stack: [
      "Java 17",
      "Spring Boot",
      "AWS",
      "SQS",
      "Lambda",
      "Kibana"
    ],
    icon: Cloud
  }
];

/* ==========================================
   EXPERIENCE
========================================== */

const experienceHighlights = [
  "Designing and developing RESTful backend services using Java and Spring Boot.",
  "Building secure authentication and authorization flows with JWT and Spring Security.",
  "Working with microservices, PostgreSQL, Redis and AWS services.",
  "Contributing to IAM, identity integration and enterprise application modernization."
];

/* ==========================================
   SOCIAL LINKS
========================================== */

const socialLinks = [
  {
    href: "https://www.linkedin.com/in/akshay-patil-341399274",
    label: "LinkedIn",
    icon: Linkedin
  },
  {
    href: "https://github.com/akshaypatil7897",
    label: "GitHub",
    icon: Github
  },
  {
    href: "mailto:akshaypatil07081997@gmail.com",
    label: "Email",
    icon: Mail
  }
];

/* ==========================================
   BRAND COMPONENT
========================================== */

function Brand({ onClick }) {
  return (
    <button
      type="button"
      className="brand"
      onClick={onClick}
      aria-label="Back to welcome"
    >
      <span className="brand-mark">&lt;/&gt;</span>
      <span>Akshay Patil</span>
    </button>
  );
}

/* ==========================================
   PORTRAIT COMPONENT
========================================== */

function Portrait({ className = "" }) {
  return (
    <div className={`portrait-wrap ${className}`}>
      <img
        src={PHOTO}
        alt="Akshay Patil"
        className="portrait"
      />

      <span className="ap-mark" aria-label="AP monogram">
        AP
      </span>
    </div>
  );
}

/* ==========================================
   DEVELOPER TERMINAL
========================================== */

function DeveloperTerminal() {
  const lines = [
    {
      text: "> Initializing Akshay's Universe...",
      color: "white"
    },
    {
      text: "> Java Backend: READY ✓",
      color: "green"
    },
    {
      text: "> Spring Boot: ONLINE ✓",
      color: "green"
    },
    {
      text: "> AWS Cloud: CONNECTED ✓",
      color: "green"
    },
    {
      text: "> AI Systems: ACTIVATED ✓",
      color: "green"
    },
    {
      text: "> Let's build something amazing_",
      color: "red"
    }
  ];

  return (
    <div className="developer-terminal">

      <div className="terminal-header">
        <div className="terminal-dots">
          <span />
          <span />
          <span />
        </div>

        <span>akshay@developer ~ terminal</span>
      </div>

      <div className="terminal-body">
        {lines.map((line, index) => (
          <div
            key={index}
            className={`terminal-line ${line.color}`}
            style={{
              animationDelay: `${index * 0.6}s`
            }}
          >
            {line.text}
          </div>
        ))}
      </div>

    </div>
  );
}

/* ==========================================
   WELCOME SCREEN
========================================== */

function WelcomeScreen({
  onEnter,
  lightMode,
  setLightMode
}) {
  return (
    <main
      className={`welcome-screen screen ${
        lightMode ? "welcome-light" : ""
      }`}
    >

      {/* Background */}

      <div className="welcome-grid" />

      <div className="orbit orbit-one" />
      <div className="orbit orbit-two" />

      {/* Header */}

      <div className="welcome-top">

        <Brand
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: "smooth"
            })
          }
        />

        <div className="welcome-top-actions">

          <span className="top-caption">
            <span className="live-dot" />
            PORTFOLIO EXPERIENCE / 2026
          </span>

          {/* Theme Toggle */}

          <button
            type="button"
            className="welcome-theme-toggle"
            onClick={() => setLightMode(!lightMode)}
            aria-label={
              lightMode
                ? "Switch to dark mode"
                : "Switch to light mode"
            }
          >
            {lightMode ? (
              <Moon size={19} />
            ) : (
              <Sun size={19} />
            )}
          </button>

        </div>
      </div>

      {/* Welcome Content */}

      <div className="welcome-copy">

        <p className="eyebrow">
          <span />
          SOFTWARE ENGINEER · BACKEND DEVELOPER · AI EXPLORER
        </p>

        <h1>
          Welcome to
          <br />
          <em>
            My <b>World</b>
          </em>
        </h1>

        <h2>
          I'm Akshay Patil
          <span className="wave"> ✦</span>
        </h2>

        <p className="welcome-description">
          I build the logic behind the magic, from powerful
          Java backends to intelligent AI-powered experiences.
        </p>

        {/* Enter Button */}

        <button
          className="enter-button"
          onClick={onEnter}
        >
          <span className="enter-icon">
            <ArrowRight size={19} />
          </span>

          <span>Enter My World</span>

          <ArrowRight size={18} />
        </button>

        {/* Developer Terminal */}

        <DeveloperTerminal />

        <div className="welcome-foot">
          <span>SCROLL TO EXPLORE</span>
          <ArrowDown size={15} />
        </div>

      </div>

      {/* ==================================
          HERO IMAGE SECTION
      ================================== */}

      <div className="hero-visual">

        {/* Background Glow */}

        <div className="hero-halo" />

        {/* Animated Rings */}

        <div className="hero-ring ring-a" />
        <div className="hero-ring ring-b" />

        {/* Circular Profile Photo */}

        <div className="hero-photo-panel">
          <Portrait className="hero-portrait" />
        </div>

        {/* Existing Tags */}

        <div className="hero-tag tag-top">
          JAVA / SPRING / AWS
        </div>

        <div className="hero-tag tag-bottom">
          BUILDING WHAT'S NEXT <span>↗</span>
        </div>

        {/* Floating Code */}

        <div className="floating-code code-one">
          {"public class Future { }"}
        </div>

        <div className="floating-code code-two">
          0101 · AI · 1010
        </div>

        {/* Floating Tech Badges */}

        <div className="floating-tech tech-java">
          <Code2 size={16} />
          <span>Java 17</span>
        </div>

        <div className="floating-tech tech-spring">
          <ShieldCheck size={16} />
          <span>Spring Boot</span>
        </div>

        <div className="floating-tech tech-aws">
          <Cloud size={16} />
          <span>AWS Cloud</span>
        </div>

        <div className="floating-tech tech-ai">
          <BrainCircuit size={16} />
          <span>AI Engineer</span>
        </div>

      </div>

      {/* Bottom Footer */}

      <div className="welcome-bottom">

        <span>PUNE, INDIA</span>

        <span>
          SCROLL DOWN <ArrowDown size={13} />
        </span>

        <span>AVAILABLE FOR GREAT IDEAS</span>

      </div>

    </main>
  );
}

/* ==========================================
   PORTAL SCREEN
========================================== */

function PortalScreen({ onComplete }) {

  useEffect(() => {
    const timer = window.setTimeout(
      onComplete,
      3100
    );

    return () => window.clearTimeout(timer);
  }, [onComplete]);

  return (
    <main className="portal-screen screen">

      <div className="portal-stars" />

      <div className="portal-header">
        <Brand onClick={onComplete} />
        <span>INITIALIZING PERSONAL UNIVERSE</span>
      </div>

      <div className="portal-copy">

        <p className="eyebrow">
          IDENTITY CONFIRMED
          <span className="live-dot" />
        </p>

        <h2>
          Entering
          <br />
          <em>
            My <b>World...</b>
          </em>
        </h2>

        <p>
          Connecting ideas. Building possibilities.
        </p>

        <div className="loading-track">
          <span />
        </div>

        <small>
          PLEASE WAIT · EXPERIENCE LOADING
        </small>

      </div>

      <div className="portal-tunnel">

        {Array.from({ length: 8 }, (_, i) => (
          <i
            key={i}
            style={{ "--i": i }}
          />
        ))}

        <div className="portal-core">
          <span className="portal-ap">AP</span>
        </div>

        <div className="portal-walker">
          <div className="walker-head" />
          <div className="walker-body">AP</div>
          <div className="walker-legs" />
        </div>

      </div>

      <div className="portal-floor" />

      <div className="portal-status">
        WELCOME ABOARD <span>●</span>
      </div>

    </main>
  );
}

/* ==========================================
   SECTION TITLE
========================================== */

function SectionTitle({
  kicker,
  title,
  accent
}) {
  return (
    <div className="section-title">
      <span>{kicker}</span>

      <h2>
        {title} <em>{accent}</em>
      </h2>
    </div>
  );
}

/* ==========================================
   DASHBOARD
========================================== */

function Dashboard({
  onBack,
  lightMode,
  setLightMode
}) {

  const [active, setActive] = useState("Home");

  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    ["Home", Home],
    ["About", UserRound],
    ["Skills", Code2],
    ["Projects", Rocket],
    ["Experience", BriefcaseBusiness],
    ["Education", GraduationCap],
    ["Contact", Mail]
  ];

  const goTo = (name) => {

    setActive(name);
    setMenuOpen(false);

    document
      .getElementById(name.toLowerCase())
      ?.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
  };

  return (
    <main
      className={`dashboard-screen reference-dashboard ${
        lightMode ? "light-mode" : ""
      }`}
    >

      {/* ==================================
          SIDEBAR
      ================================== */}

      <aside
        className={`sidebar ${
          menuOpen ? "sidebar-open" : ""
        }`}
      >

        <Brand onClick={onBack} />

        <div className="side-label">
          MAIN MENU
        </div>

        <nav>
          {navItems.map(([name, Icon]) => (
            <button
              key={name}
              className={
                active === name
                  ? "nav-link active"
                  : "nav-link"
              }
              onClick={() => goTo(name)}
            >
              <Icon size={17} />
              <span>{name}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">

          <div className="side-status">

            <span className="live-dot" />

            <div>
              <b>Open to opportunities</b>
              <small>Let's build something.</small>
            </div>

          </div>

          <a
            className="cv-button"
            href="/Akshay_Patil_Resume.pdf"
            download
          >
            <Download size={16} />
            Download CV
          </a>

          <button
            className="back-welcome"
            onClick={onBack}
          >
            <ArrowLeft size={15} />
            Back to Welcome
          </button>

        </div>

      </aside>

      {/* ==================================
          MAIN CONTENT
      ================================== */}

      <div className="dashboard-main reference-main">

        {/* HEADER */}

        <header className="dash-topbar">

          <button
            className="mobile-menu"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>

          <span className="dash-breadcrumb">
            MY SPACE <span>/</span>
            {active.toUpperCase()}
          </span>

          <div className="top-actions">

            <span className="availability">
              <i />
              AVAILABLE FOR OPPORTUNITIES
            </span>

            <button
              className="theme-toggle"
              onClick={() => setLightMode(!lightMode)}
              aria-label="Toggle theme"
            >
              {lightMode ? (
                <Moon size={17} />
              ) : (
                <Sun size={17} />
              )}
            </button>

            <a
              className="contact-top"
              href="mailto:akshaypatil07081997@gmail.com"
            >
              Contact Me
              <Mail size={14} />
            </a>

          </div>

        </header>

        {/* ==================================
            HOME
        ================================== */}

        <section
          id="home"
          className="reference-home"
        >

          {/* PROFILE CARD */}

          <article className="profile-card glass-card">

            <div className="profile-photo-frame">
              <Portrait className="profile-portrait" />
            </div>

            <div className="profile-card-info">

              <h1>Akshay Patil</h1>

              <p>
                Java Backend Developer & AI Engineer
              </p>

              <div className="profile-socials">

                {socialLinks.map(
                  ({ href, label, icon: Icon }) => (
                    <a
                      key={label}
                      href={href}
                      aria-label={label}
                      target={
                        label === "Email"
                          ? undefined
                          : "_blank"
                      }
                      rel="noreferrer"
                    >
                      <Icon size={17} />
                    </a>
                  )
                )}

              </div>

            </div>

            <span className="profile-orbit orbit-profile-one" />
            <span className="profile-orbit orbit-profile-two" />

          </article>

          {/* ==================================
              OVERVIEW
          ================================== */}

          <div className="reference-overview">

            <div className="overview-top-grid">

              {/* ABOUT ME */}

              <section
                id="about"
                className="overview-card glass-card"
              >

                <div className="overview-heading">
                  <UserRound />
                  <h2>About Me</h2>
                </div>

                <p>
                  I'm a 4.5+ years experienced Java Developer
                  at Bajaj Technology, skilled in Spring Boot,
                  Microservices, AWS and modern backend
                  architectures. I love solving complex
                  problems and building scalable systems.
                </p>

                <p className="about-ai-line">
                  Also exploring Python, Generative AI,
                  LLMs and AI Agents.
                </p>

                <button
                  className="learn-more"
                  onClick={() => goTo("experience")}
                >
                  Learn More
                  <ArrowRight size={14} />
                </button>

              </section>

              {/* SKILLS */}

              <section
                id="skills"
                className="overview-skills"
              >

                <div className="overview-heading skills-heading">
                  <Code2 />
                  <h2>My Skills</h2>
                </div>

                <div className="quick-skill-grid">

                  {skills.map(({ name, icon: Icon }) => (
                    <div
                      className="quick-skill"
                      key={name}
                    >
                      <Icon size={19} />
                      <span>{name}</span>
                    </div>
                  ))}

                </div>

              </section>

            </div>

            {/* ==================================
                PROJECTS
            ================================== */}

            <section
              id="projects"
              className="overview-projects"
            >

              <div className="projects-heading-row">

                <div className="overview-heading projects-heading">
                  <Rocket />
                  <h2>My Projects</h2>
                </div>

                <span>
                  SELECTED WORK
                  <ArrowRight size={13} />
                </span>

              </div>

              <div className="reference-project-grid">

                {projects.map(
                  ({
                    number,
                    title,
                    description,
                    stack,
                    icon: Icon
                  }) => (
                    <article
                      className="reference-project-card glass-card"
                      key={number}
                    >

                      <div className="reference-project-icon">
                        <Icon size={27} />
                      </div>

                      <div className="reference-project-copy">

                        <h3>{title}</h3>

                        <p>{description}</p>

                        <div className="reference-project-stack">

                          {stack.slice(0, 4).map(item => (
                            <span key={item}>
                              {item}
                            </span>
                          ))}

                        </div>

                      </div>

                      <span className="reference-project-number">
                        {number}
                      </span>

                    </article>
                  )
                )}

              </div>

            </section>

          </div>

        </section>

        {/* ==================================
            EXPERIENCE
        ================================== */}

        <section
          id="experience"
          className="content-section reference-lower-section"
        >

          <SectionTitle
            kicker="01 / THE JOURNEY"
            title="Experience &"
            accent="impact."
          />

          <article className="experience-card glass-card">

            <div className="experience-marker">
              <BriefcaseBusiness />
            </div>

            <div className="experience-content">

              <div className="experience-heading">

                <div>

                  <span className="project-type">
                    PROFESSIONAL EXPERIENCE
                  </span>

                  <h3>Java Backend Developer</h3>

                  <p className="company-name">
                    Bajaj Technology
                  </p>

                </div>

                <span className="experience-duration">
                  4.5+ YEARS
                </span>

              </div>

              <ul>
                {experienceHighlights.map(item => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <div className="experience-tags">

                {[
                  "Java",
                  "Spring Boot",
                  "Microservices",
                  "AWS",
                  "PostgreSQL",
                  "Redis"
                ].map(item => (
                  <span key={item}>
                    {item}
                  </span>
                ))}

              </div>

            </div>

          </article>

        </section>

        {/* ==================================
            EDUCATION
        ================================== */}

        <section
          id="education"
          className="content-section reference-lower-section"
        >

          <SectionTitle
            kicker="02 / LEARNING NEVER STOPS"
            title="Education &"
            accent="growth."
          />

          <article className="education-card glass-card">

            <div className="education-icon">
              <GraduationCap />
            </div>

            <div>

              <span className="project-type">
                MASTER'S DEGREE
              </span>

              <h3>Master of Computer Science</h3>

              <p>Shivaji University, Kolhapur</p>

            </div>

            <span className="education-badge">
              POSTGRADUATE
            </span>

          </article>

        </section>

        {/* ==================================
            CONTACT
        ================================== */}

        <section
          id="contact"
          className="content-section contact-section reference-lower-section"
        >

          <SectionTitle
            kicker="03 / HAVE A GOOD IDEA?"
            title="Let's create"
            accent="something great."
          />

          <div className="contact-card glass-card">

            <div>

              <p className="eyebrow">
                THE NEXT CHAPTER STARTS HERE
              </p>

              <h3>
                Have a project or opportunity in mind?
              </h3>

              <p>
                I'm always interested in meaningful
                engineering challenges, backend systems
                and AI-powered ideas.
              </p>

            </div>

            <a
              className="primary-action"
              href="mailto:akshaypatil07081997@gmail.com"
            >
              Start a Conversation
              <Send size={16} />
            </a>

          </div>

          <div className="social-row">

            {socialLinks.map(
              ({ href, label, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={
                    label === "Email"
                      ? undefined
                      : "_blank"
                  }
                  rel="noreferrer"
                >
                  <Icon size={17} />
                  {label}
                  <ExternalLink size={13} />
                </a>
              )
            )}

          </div>

        </section>

        {/* ==================================
            FOOTER
        ================================== */}

        <footer className="footer">

          <Brand onClick={onBack} />

          <span>
            DESIGNED & BUILT BY AKSHAY PATIL · © 2026
          </span>

          <button
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: "smooth"
              })
            }
          >
            BACK TO TOP ↑
          </button>

        </footer>

      </div>

    </main>
  );
}

/* ==========================================
   MAIN APP
========================================== */

export default function App() {

  const [stage, setStage] = useState("welcome");

  // Shared Dark / Light Theme
  const [lightMode, setLightMode] = useState(false);

  const enter = () => {
    setStage("portal");
  };

  const finishPortal = () => {
    setStage("dashboard");
  };

  const backToWelcome = () => {
    setStage("welcome");
  };

  useEffect(() => {

    document.body.classList.toggle(
      "no-scroll",
      stage !== "dashboard"
    );

    return () => {
      document.body.classList.remove("no-scroll");
    };

  }, [stage]);

  return (
    <div className="app-shell">

      {/* Welcome Page */}

      {stage === "welcome" && (
        <WelcomeScreen
          onEnter={enter}
          lightMode={lightMode}
          setLightMode={setLightMode}
        />
      )}

      {/* Portal Animation */}

      {stage === "portal" && (
        <PortalScreen
          onComplete={finishPortal}
        />
      )}

      {/* Dashboard */}

      {stage === "dashboard" && (
        <Dashboard
          onBack={backToWelcome}
          lightMode={lightMode}
          setLightMode={setLightMode}
        />
      )}

    </div>
  );
}