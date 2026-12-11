import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const ComputersCanvas = dynamic(() => import("@/components/canvas/Computers"), {
  ssr: false,
  loading: () => <div className="p3d-computer-fallback"><div className="p3d-fallback-core">DATA<br />SYSTEMS</div></div>,
});

const navItems = [
  ["about", "About"],
  ["experience", "Experience"],
  ["skills", "Skills"],
  ["projects", "Projects"],
  ["contact", "Contact"],
];

const experience = [
  {
    role: "Data Engineer",
    company: "Vector ML Analytics",
    period: "Dec 2024 — Present",
    type: "Current role",
    intro: "Backend data engineering for financial data workflows and data-intensive applications.",
    points: [
      "Build and maintain Python-based ETL workflows and backend data processes.",
      "Work with PostgreSQL and SQL for data transformation, persistence, and reporting.",
      "Use AWS services including Lambda, S3, Glue, and Step Functions in cloud-based workflows.",
      "Focus on reliability, efficient processing, and performance-conscious data engineering.",
    ],
  },
  {
    role: "Data Scientist",
    company: "Trysol Global Services",
    period: "Aug 2024 — Nov 2024",
    type: "Professional experience",
    intro: "Worked across Python development, data science, and applied machine learning.",
    points: [
      "Contributed to Python-based application and data science workflows.",
      "Worked on recommendation-system development and data-driven problem solving.",
      "Applied data analysis and machine-learning techniques to project requirements.",
    ],
  },
  {
    role: "Freelance Python & Data Science Developer",
    company: "Independent client projects",
    period: "2023 — 2024",
    type: "Freelance",
    intro: "Delivered Python development, data analysis, and machine-learning work for independent clients.",
    points: [
      "Built Python scripts and data-processing solutions for project-specific requirements.",
      "Worked on data analysis, predictive modelling, and computer-vision experiments.",
      "Communicated implementation details and delivery progress with clients.",
    ],
  },
  {
    role: "Python Developer Intern",
    company: "Pranathi Software Services Pvt. Ltd.",
    period: "Feb 2023 — May 2023",
    type: "Internship",
    intro: "Started professional software development work with Python and web technologies.",
    points: [
      "Developed Python automation scripts and supported application-development tasks.",
      "Worked with Django, SQL, and data analysis during the internship.",
      "Practised debugging, implementation, and collaborative software development.",
    ],
  },
];

const skillGroups = [
  {
    id: "01",
    title: "Languages & data processing",
    summary: "The core tools I use to move, shape, and validate data.",
    items: ["Python", "SQL", "Pandas", "NumPy", "PySpark"],
    style: "cyan",
  },
  {
    id: "02",
    title: "Cloud & infrastructure",
    summary: "Cloud services and infrastructure for dependable workloads.",
    items: ["AWS Lambda", "Amazon S3", "AWS Glue", "Step Functions", "Docker"],
    style: "violet",
  },
  {
    id: "03",
    title: "Databases",
    summary: "Relational and analytical data stores.",
    items: ["PostgreSQL", "MySQL", "Amazon Redshift", "MongoDB"],
    style: "green",
  },
  {
    id: "04",
    title: "Backend & applied ML",
    summary: "Application development and machine-learning foundations.",
    items: ["Django", "Flask", "scikit-learn", "TensorFlow", "Keras", "OpenCV"],
    style: "amber",
  },
];

const projects = [
  {
    id: "loan",
    category: "FINANCIAL DATA · PYTHON",
    title: "Loan Amortization & Cash Flow Analysis",
    description: "Calculates loan payments, principal and interest, applies CPR-based prepayment assumptions, and produces consolidated amortization schedules for analysis.",
    stack: ["Python", "Pandas", "NumPy", "CSV / Excel"],
    url: "https://github.com/Satyanaryana-Merla/financial-analysis-in-loan-analytics",
    art: "loan",
    label: "01 / FINANCE",
  },
  {
    id: "crop",
    category: "MACHINE LEARNING · AGRICULTURE",
    title: "Crop Recommendation System",
    description: "A machine-learning prototype that uses agricultural input data to recommend suitable crops. The repository describes a 2,200-row dataset and a Streamlit interface.",
    stack: ["Python", "Machine learning", "Streamlit"],
    url: "https://github.com/Satyanaryana-Merla/Crop-Recommendation-System-using-KNN-Algorithm",
    art: "crop",
    label: "02 / APPLIED ML",
  },
  {
    id: "ultrasound",
    category: "COMPUTER VISION · DEEP LEARNING",
    title: "Fetal Ultrasound Image Classification",
    description: "A CNN-based experiment classifying four anatomical structures in 2D fetal ultrasound images. The dataset and labels are not published in the repository for privacy reasons.",
    stack: ["Python", "CNN", "Image processing"],
    url: "https://github.com/Satyanaryana-Merla/Classifying-anatomical-structure-in-2D-fetal-ultrasound-images",
    art: "ultrasound",
    label: "03 / COMPUTER VISION",
  },
  {
    id: "face",
    category: "COMPUTER VISION · OPENCV",
    title: "Face Recognition GUI",
    description: "A desktop GUI project for collecting face samples, training a classifier, and detecting enrolled faces through an OpenCV-based workflow.",
    stack: ["Python", "OpenCV", "Computer vision"],
    url: "https://github.com/Satyanaryana-Merla/Face-Recognition",
    art: "face",
    label: "04 / VISION",
  },
];

const focus = [
  {
    no: "01",
    title: "Data engineering",
    body: "ETL design, transformation, validation, orchestration, and efficient processing.",
    icon: "↗",
  },
  {
    no: "02",
    title: "Cloud & backend",
    body: "Python services, AWS workflows, API integrations, and database-backed applications.",
    icon: "⌘",
  },
  {
    no: "03",
    title: "Financial data systems",
    body: "Loan data, amortization schedules, portfolio workflows, and analytical reporting.",
    icon: "▤",
  },
  {
    no: "04",
    title: "Applied AI / ML",
    body: "Recommendation systems, predictive modelling, NLP, and computer-vision projects.",
    icon: "✳",
  },
];

function Eyebrow({ children }) {
  return <p className="p3d-eyebrow">{children}</p>;
}

function SectionTitle({ index, eyebrow, title, description }) {
  return (
    <div className="p3d-section-title">
      <span className="p3d-section-index">{index}</span>
      <div>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2>{title}</h2>
        {description ? <p>{description}</p> : null}
      </div>
    </div>
  );
}

function SocialLinks() {
  return (
    <div className="p3d-socials">
      <a href="https://github.com/Satyanaryana-Merla" target="_blank" rel="noreferrer">GitHub <span>↗</span></a>
      <a href="https://www.linkedin.com/in/satyanarayanamerla/" target="_blank" rel="noreferrer">LinkedIn <span>↗</span></a>
      <a href="https://www.kaggle.com/satyanarayanamerla" target="_blank" rel="noreferrer">Kaggle <span>↗</span></a>
    </div>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="p3d-header">
      <nav className="p3d-nav p3d-container" aria-label="Main navigation">
        <a className="p3d-brand" href="#home" onClick={() => setOpen(false)}>
          <span className="p3d-brand-mark">SM<span>.</span></span>
          <span className="p3d-brand-copy">SATYANARAYANA MERLA<small>DATA ENGINEER</small></span>
        </a>
        <div className={`p3d-nav-links ${open ? "is-open" : ""}`}>
          {navItems.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>
          ))}
          <a className="p3d-nav-cta" href="mailto:merlasatyanarayana123@gmail.com">Let&apos;s talk <span>↗</span></a>
        </div>
        <button className="p3d-menu-button" type="button" aria-label="Toggle navigation" aria-expanded={open} onClick={() => setOpen(!open)}>
          <span /><span />
        </button>
      </nav>
    </header>
  );
}

function Hero() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 760px)");
    const update = () => setIsMobile(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  return (
    <section className="p3d-hero p3d-container" id="home">
      <div className="p3d-hero-grid">
        <div className="p3d-hero-copy">
          <div className="p3d-status"><i /> PYTHON <b>·</b> SQL <b>·</b> AWS <b>·</b> DATA SYSTEMS</div>
          <Eyebrow>HELLO, I&apos;M SATYANARAYANA</Eyebrow>
          <h1>Engineering data<br /><span>into direction.</span></h1>
          <p className="p3d-hero-lead">I&apos;m a Data Engineer focused on dependable ETL pipelines, financial data workflows, and Python backend systems.</p>
          <div className="p3d-hero-actions">
            <a className="p3d-button p3d-button-primary" href="#projects">Explore projects <span>↗</span></a>
            <a className="p3d-button p3d-button-ghost" href="/document/Satyanarayana.pdf" target="_blank" rel="noreferrer">View resume <span>↗</span></a>
          </div>
          <SocialLinks />
        </div>
        <div className="p3d-hero-visual">
          <div className="p3d-visual-grid" />
          <div className="p3d-visual-orbit p3d-orbit-a" />
          <div className="p3d-visual-orbit p3d-orbit-b" />
          <div className="p3d-visual-caption p3d-caption-top">BUILD / TRANSFORM / DELIVER</div>
          <div className="p3d-computer-stage">
            {!isMobile ? <ComputersCanvas isMobile={false} /> : <div className="p3d-mobile-workstation"><div className="p3d-screen"><span>&lt;/&gt;</span><i /><i /><i /></div><div className="p3d-keyboard" /></div>}
          </div>
          <div className="p3d-visual-caption p3d-caption-bottom"><i /> DATA ENGINEERING / 001</div>
        </div>
      </div>
      <div className="p3d-hero-foot"><span>BASED IN INDIA · WORKING GLOBALLY</span><a href="#about">SCROLL TO EXPLORE <b>↓</b></a></div>
    </section>
  );
}

function About() {
  const principles = [
    ["01", "Reliable by design", "Data quality, predictable workflows, and clear failure handling."],
    ["02", "Performance aware", "Set-based SQL, vectorized operations, and measured optimization."],
    ["03", "Business first", "Understand the financial meaning before implementing the calculation."],
    ["04", "Developer friendly", "Readable code, reusable components, and useful documentation."],
  ];

  return (
    <section className="p3d-container p3d-section" id="about">
      <SectionTitle index="01" eyebrow="A LITTLE ABOUT ME" title="Turning complex data into dependable systems." description="Practical engineering: understand the data, make the pipeline reliable, and keep the system maintainable." />
      <div className="p3d-about-grid">
        <div className="p3d-about-copy">
          <p>I&apos;m a backend-focused Data Engineer with a background in Python development and applied machine learning. I work primarily with Python, SQL, PostgreSQL, and AWS, building data workflows for financial and analytical use cases.</p>
          <p>I enjoy tracing data from source to output, simplifying transformations, and finding performance bottlenecks. I value clear business logic, thoughtful data modelling, and code that the next developer can understand.</p>
          <a className="p3d-inline-link" href="mailto:merlasatyanarayana123@gmail.com">Get in touch <span>↗</span></a>
        </div>
        <div className="p3d-principles">
          <div className="p3d-panel-heading"><span>WORKING PRINCIPLES</span><span>04 / 04</span></div>
          {principles.map(([no, title, text]) => (
            <div className="p3d-principle" key={no}>
              <span>{no}</span><div><h3>{title}</h3><p>{text}</p></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Focus() {
  return (
    <section className="p3d-container p3d-focus-section">
      <div className="p3d-focus-heading"><Eyebrow>WHAT I WORK ON</Eyebrow><h2>Engineering, from data to delivery.</h2></div>
      <div className="p3d-focus-grid">
        {focus.map((item) => (
          <article className="p3d-focus-card" key={item.no}>
            <div className="p3d-focus-top"><span>{item.no}</span><b>{item.icon}</b></div>
            <h3>{item.title}</h3><p>{item.body}</p>
            <span className="p3d-card-corner">↗</span>
          </article>
        ))}
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="p3d-container p3d-section" id="experience">
      <SectionTitle index="02" eyebrow="THE JOURNEY" title="Experience built through real work." description="A progression across Python development, data science, and backend data engineering." />
      <div className="p3d-experience-list">
        {experience.map((item, index) => (
          <article className="p3d-experience-item" key={item.company}>
            <div className="p3d-experience-rail"><span>{String(index + 1).padStart(2, "0")}</span><i /></div>
            <div className="p3d-experience-body">
              <div className="p3d-experience-head">
                <div><p>{item.company}</p><h3>{item.role}</h3></div>
                <div className="p3d-experience-meta"><span>{item.period}</span><small>{item.type}</small></div>
              </div>
              <p className="p3d-experience-intro">{item.intro}</p>
              <ul>{item.points.map((point) => <li key={point}>{point}</li>)}</ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="p3d-container p3d-section" id="skills">
      <SectionTitle index="03" eyebrow="TOOLS OF THE TRADE" title="A practical, focused toolkit." description="Technologies used across data engineering, cloud workflows, backend development, and applied machine learning." />
      <div className="p3d-skills-grid">
        {skillGroups.map((group) => (
          <article className={`p3d-skill-card p3d-skill-${group.style}`} key={group.id}>
            <div className="p3d-skill-card-top"><span>{group.id} / STACK</span><i /></div>
            <h3>{group.title}</h3><p>{group.summary}</p>
            <div className="p3d-skill-tags">{group.items.map((item) => <span key={item}>{item}</span>)}</div>
          </article>
        ))}
      </div>
    </section>
  );
}

function ProjectCard({ project }) {
  return (
    <article className="p3d-project-card">
      <div className={`p3d-project-art p3d-art-${project.art}`}>
        <span className="p3d-project-art-label">{project.label}</span>
        <div className="p3d-art-graphic" aria-hidden="true">
          {project.art === "loan" ? <><i /><i /><i /><b>∑</b></> : project.art === "crop" ? <><i /><i /><b>⌁</b></> : project.art === "ultrasound" ? <><i /><i /><i /><b>⌖</b></> : <><i /><i /><b>◎</b></>}
        </div>
        <span className="p3d-art-bottom">{project.category}</span>
      </div>
      <div className="p3d-project-content">
        <p className="p3d-project-category">{project.category}</p>
        <h3>{project.title}</h3>
        <p className="p3d-project-description">{project.description}</p>
        <div className="p3d-project-tags">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div>
        <a className="p3d-project-link" href={project.url} target="_blank" rel="noreferrer">Explore repository <span>↗</span></a>
      </div>
    </article>
  );
}

function Projects() {
  return (
    <section className="p3d-container p3d-section" id="projects">
      <SectionTitle index="04" eyebrow="SELECTED WORK" title="Projects that show how I think." description="A selection of public projects across financial data, machine learning, and computer vision." />
      <div className="p3d-projects-grid">{projects.map((project) => <ProjectCard project={project} key={project.id} />)}</div>
      <div className="p3d-projects-more"><span>MORE CODE & EXPERIMENTS</span><a href="https://github.com/Satyanaryana-Merla?tab=repositories" target="_blank" rel="noreferrer">Browse all repositories ↗</a></div>
    </section>
  );
}

function Contact() {
  return (
    <section className="p3d-container p3d-section p3d-contact-section" id="contact">
      <div className="p3d-contact-panel">
        <div className="p3d-contact-main">
          <Eyebrow>HAVE A PROJECT OR OPPORTUNITY?</Eyebrow>
          <h2>Let&apos;s make<br /><span>data useful.</span></h2>
          <p>For professional enquiries, collaboration, or a conversation about data engineering and Python, feel free to reach out.</p>
          <a className="p3d-button p3d-button-primary" href="mailto:merlasatyanarayana123@gmail.com">Email me <span>↗</span></a>
        </div>
        <div className="p3d-contact-side">
          <span className="p3d-contact-label">DIRECT CONTACT</span>
          <a className="p3d-email" href="mailto:merlasatyanarayana123@gmail.com">merlasatyanarayana123@gmail.com</a>
          <div className="p3d-contact-rule" />
          <span className="p3d-contact-label">ELSEWHERE</span>
          <SocialLinks />
          <div className="p3d-contact-orbit"><span>SM<span>.</span></span></div>
        </div>
      </div>
    </section>
  );
}

export default function Portfolio() {
  return (
    <div className="p3d-shell">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Focus />
        <Experience />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <footer className="p3d-footer p3d-container">
        <a className="p3d-brand" href="#home"><span className="p3d-brand-mark">SM<span>.</span></span><span className="p3d-brand-copy">SATYANARAYANA MERLA<small>DATA ENGINEER</small></span></a>
        <p>© {new Date().getFullYear()} Satyanarayana Merla. Built with care.</p>
        <a href="#home">Back to top ↑</a>
      </footer>
    </div>
  );
}
