import Image from "next/image";

import { CountUpStat } from "./components/CountUpStat";
import { Icon, type IconName } from "./components/icons";
import { SiteHeader } from "./components/SiteHeader";

const roles: {
  icon: IconName;
  tone: string;
  dates: string;
  place: string;
  title: string;
  company: string;
  points: string[];
}[] = [
  {
    icon: "layers",
    tone: "role-icon--ai",
    dates: "Sep 2023 - Present",
    place: "Hong Kong · Remote",
    title: "Senior Software Engineer (AI & Full Stack)",
    company: "Hong Kong Branch of Digital Heroes",
    points: [
      "Architected full-stack applications with integrated AI, improving performance by 20-40% and increasing engagement.",
      "Designed backend APIs and pipelines supporting 40+ production deployments.",
      "Implemented LLM-based automation and decision-support features to improve internal operations.",
      "Delivered 5-12 production solutions with cross-functional teams, reducing delivery timelines by 15-30%.",
    ],
  },
  {
    icon: "chart",
    tone: "role-icon--data",
    dates: "Feb 2022 - Aug 2023",
    place: "Kyiv, Ukraine",
    title: "AI & Data Engineer",
    company: "DataArt",
    points: [
      "Built end-to-end ML pipelines, improving processing efficiency by 35-60%.",
      "Integrated enterprise LLM workflows that improved business efficiency by up to 70%.",
      "Developed robust data workflows for training, inference, and analytics pipelines.",
      "Optimized scalable processing architecture, improving platform performance by 25-50%.",
    ],
  },
  {
    icon: "monitor",
    tone: "role-icon--frontend",
    dates: "Apr 2019 - Jan 2022",
    place: "Postbauer-Heng, Germany",
    title: "Frontend Engineer",
    company: "Digital Heroes",
    points: [
      "Built high-performance apps with React, Next.js, and TypeScript.",
      "Integrated backend APIs and dynamic features into responsive interfaces.",
      "Improved usability, page speed, and frontend maintainability at scale.",
      "Contributed to architecture decisions that improved long-term scalability.",
    ],
  },
];

const projects: {
  icon: IconName;
  period: string;
  category: string;
  title: string;
  summary: string;
  outcomes: string[];
  tags: string[];
  image: string;
  alt: string;
}[] = [
  {
    icon: "workflow",
    period: "2024 - Present",
    category: "AI Platform",
    title: "LLM Workflow Orchestration Platform",
    summary:
      "Prompt orchestration, API workflows, and human-in-the-loop approval for operations teams.",
    outcomes: [
      "Reduced manual effort and response latency across operations teams.",
      "Introduced modular services for faster releases and safer iterations.",
    ],
    tags: ["LLM integration", "Python", "Node.js"],
    image: "/images/project-llm-dashboard.jpg",
    alt: "LLM workflow console with ingest, prompt, review, and publish steps",
  },
  {
    icon: "search",
    period: "2023 - 2024",
    category: "Enterprise Search",
    title: "Enterprise RAG Knowledge Portal",
    summary:
      "Secure internal portal for retrieval across documents, tickets, and structured sources.",
    outcomes: [
      "Connected internal docs, tickets, and structured sources into one experience.",
      "Improved retrieval quality and answer confidence with tuned indexing.",
    ],
    tags: ["RAG", "FastAPI", "PostgreSQL"],
    image: "/images/project-rag-portal.jpg",
    alt: "Enterprise knowledge search showing a deployment runbook answer and cited sources",
  },
  {
    icon: "pipeline",
    period: "2022 - 2023",
    category: "Data Engineering",
    title: "Data and ML Pipeline Platform",
    summary: "End-to-end training, inference, and analytics workflows for production ML delivery.",
    outcomes: [
      "Increased processing efficiency by 35-60% through pipeline redesign.",
      "Added reliability checks and scalable orchestration for production use.",
    ],
    tags: ["PyTorch", "Databricks", "GCP"],
    image: "/images/project-ml-pipeline.jpg",
    alt: "Pipeline console with extract, train, evaluate, and serve stages plus job status",
  },
  {
    icon: "layout",
    period: "2019 - 2022",
    category: "Frontend Platform",
    title: "High-Performance Web Application Suite",
    summary: "React and Next.js product interfaces built for speed on data-heavy platforms.",
    outcomes: [
      "Improved usability and page performance on complex, data-heavy web platforms.",
      "Strengthened maintainability with reusable patterns and typed components.",
    ],
    tags: ["React", "Next.js", "TypeScript"],
    image: "/images/project-web-suite.jpg",
    alt: "Analytics web application with revenue, active users, and page speed",
  },
  {
    icon: "cloud",
    period: "Cross-role",
    category: "Cloud and APIs",
    title: "Cloud-Native API and Service Architecture",
    summary: "Backend services and deployment architecture built for scale and reliability.",
    outcomes: [
      "Designed modular APIs and service boundaries for faster feature delivery.",
      "Improved maintainability through observability and cleaner release flows.",
    ],
    tags: ["Node.js", "GCP", "CI/CD"],
    image: "/images/project-cloud-api.jpg",
    alt: "API observability console with a service map, latency, and deployment status",
  },
];

const skillGroups: { icon: IconName; label: string; items: string[] }[] = [
  { icon: "code", label: "Languages", items: ["Python", "JavaScript", "TypeScript", "SQL"] },
  { icon: "monitor", label: "Frontend", items: ["React", "Next.js", "Vue.js", "Responsive UI"] },
  {
    icon: "server",
    label: "Backend",
    items: ["Node.js", "Express", "Django", "FastAPI", "Flask", "REST APIs"],
  },
  {
    icon: "spark",
    label: "AI / ML",
    items: ["LLM integration", "Prompt engineering", "RAG", "LangGraph", "PyTorch"],
  },
  {
    icon: "pipeline",
    label: "Data engineering",
    items: ["ETL pipelines", "Model training", "Analytics pipelines"],
  },
  {
    icon: "cloud",
    label: "Cloud and DevOps",
    items: ["GCP", "Databricks", "CI/CD", "Git", "Cloud architecture"],
  },
  { icon: "database", label: "Databases", items: ["PostgreSQL", "MongoDB", "MySQL"] },
  {
    icon: "blocks",
    label: "Blockchain",
    items: ["Ethereum", "Web3.js", "Smart contracts", "NFT", "DeFi"],
  },
];

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#top">
        Skip to content
      </a>
      <SiteHeader />

      <main id="top">
        <section className="hero section-band">
          <div className="hero-copy">
            <p className="eyebrow">Senior Software Engineer</p>
            <h1 className="hero-name">Viktor Lin</h1>
            <h2>Scalable AI and full-stack products for modern teams.</h2>
            <p className="hero-text">
              7+ years designing and shipping production-grade web applications, AI platforms, and
              data systems with React, Next.js, Python, Node.js, LLM integration, and cloud-native
              architectures.
            </p>
            <div className="hero-actions" aria-label="Primary actions">
              <a className="button primary" href="mailto:olaf3915@gmail.com">
                <Icon name="mail" />
                Contact Viktor
              </a>
              <a className="button secondary" href="#projects">
                <Icon name="briefcase" />
                View projects
              </a>
              <a className="button secondary" href="/Viktor_Lin.pdf" download="Viktor_Lin_Resume.pdf">
                <Icon name="download" />
                Download resume
              </a>
            </div>
            <ul className="hero-highlights">
              <li>
                <Icon name="check" />
                20-40% system performance improvements
              </li>
              <li>
                <Icon name="check" />
                40+ successful production deployments
              </li>
              <li>
                <Icon name="check" />
                Up to 70% workflow automation gains
              </li>
            </ul>
          </div>

          <aside className="hero-panel" aria-label="Professional snapshot">
            <Image
              className="hero-image"
              src="/images/hero-workspace.jpg"
              alt="Senior engineer's desk with a services dashboard on a laptop and a code editor on an external monitor"
              width={1280}
              height={720}
              priority
            />
            <div className="hero-panel-body">
              <div className="availability">
                <span className="status-dot"></span>
                <Icon name="pin" />
                Prague, Czech Republic · Full remote
              </div>
              <div className="metric-grid">
                <div>
                  <CountUpStat end={7} suffix="+" />
                  <span>Years engineering</span>
                </div>
                <div>
                  <CountUpStat end={40} suffix="+" delayMs={110} />
                  <span>Production deployments</span>
                </div>
                <div>
                  <CountUpStat end={70} suffix="%" delayMs={220} />
                  <span>Workflow efficiency gains</span>
                </div>
                <div>
                  <CountUpStat end={40} suffix="%" delayMs={330} />
                  <span>System performance gains</span>
                </div>
              </div>
            </div>
          </aside>
        </section>

        <section className="summary section-band" aria-labelledby="profile-heading">
          <div className="summary-layout">
            <p className="section-label">Profile</p>
            <h2 id="profile-heading">Engineering across product, frontend, backend, and AI infrastructure.</h2>
            <p>
              Strong background in system architecture, performance optimization, API development,
              and scalable cloud deployments. Focused on delivering measurable outcomes in
              reliability, efficiency, and product velocity.
            </p>
            <ul className="focus-pills" aria-label="Focus areas">
              <li>Product engineering</li>
              <li>AI integration</li>
              <li>RAG systems</li>
              <li>Data pipelines</li>
              <li>System design</li>
              <li>Performance optimization</li>
            </ul>
          </div>
        </section>

        <section className="section-band" id="work" aria-labelledby="work-heading">
          <div className="section-heading">
            <p className="section-label">Experience</p>
            <div>
              <h2 id="work-heading">Roles and impact across 7+ years</h2>
              <p className="section-intro">
                Product engineering, data systems, and frontend platforms shipped with cross-functional teams.
              </p>
            </div>
          </div>
          <div className="timeline">
            {roles.map((role) => (
              <article className="role" key={role.title}>
                <div className="role-meta">
                  <span className={`role-icon ${role.tone}`}>
                    <Icon name={role.icon} />
                  </span>
                  <span>{role.dates}</span>
                  <span>{role.place}</span>
                </div>
                <div className="role-body">
                  <h3>{role.title}</h3>
                  <p className="company">{role.company}</p>
                  <ul>
                    {role.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section-band" id="projects" aria-labelledby="projects-heading">
          <div className="section-heading">
            <p className="section-label">Selected projects</p>
            <div>
              <h2 id="projects-heading">Production systems for AI, data, and the web</h2>
              <p className="section-intro">
                Representative work from a senior engineer&apos;s typical scope: orchestration, retrieval,
                pipelines, product UI, and cloud services.
              </p>
            </div>
          </div>
          <div className="case-list">
            {projects.map((project) => (
              <article className="case" key={project.title}>
                <div className="case-media">
                  <Image
                    src={project.image}
                    alt={project.alt}
                    fill
                    sizes="(max-width: 920px) 100vw, 520px"
                  />
                </div>
                <div className="case-body">
                  <div className="case-kicker">
                    <span className="case-icon">
                      <Icon name={project.icon} />
                    </span>
                    <span>{project.period}</span>
                    <span>{project.category}</span>
                  </div>
                  <h3>{project.title}</h3>
                  <p>{project.summary}</p>
                  <ul>
                    {project.outcomes.map((outcome) => (
                      <li key={outcome}>{outcome}</li>
                    ))}
                  </ul>
                  <ul className="case-tags" aria-label="Technologies">
                    {project.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section-band" id="skills" aria-labelledby="skills-heading">
          <div className="section-heading">
            <p className="section-label">Skills</p>
            <div>
              <h2 id="skills-heading">Tools used in production</h2>
              <p className="section-intro">Grouped by the layer of the stack they belong to.</p>
            </div>
          </div>
          <div className="skill-matrix" aria-label="Skills by category">
            {skillGroups.map((group) => (
              <div className="skill-category" key={group.label}>
                <h3 className="skill-category-label">
                  <Icon name={group.icon} />
                  {group.label}
                </h3>
                <ul className="skill-capsules">
                  {group.items.map((item) => (
                    <li key={item}>
                      <span className="skill-capsule">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="section-band" id="education" aria-labelledby="education-heading">
          <div className="section-heading">
            <p className="section-label">Education</p>
            <div>
              <h2 id="education-heading">Academic foundation and continued study</h2>
              <p className="section-intro">Formal computer science training plus applied coursework.</p>
            </div>
          </div>
          <div className="education-board">
            <div className="education-board__col">
              <p className="education-board__title">
                <Icon name="graduation" />
                Degree
              </p>
              <article className="education-card education-card--plain">
                <span>2013 - 2017</span>
                <h3>Bachelor of Science in Computer Science</h3>
                <p>
                  National Technical University of Ukraine &apos;Igor Sikorsky Kyiv Polytechnic
                  Institute&apos;
                </p>
              </article>
            </div>
            <div className="education-board__col">
              <p className="education-board__title">
                <Icon name="badge" />
                Qualifications
              </p>
              <div className="education-board__cards">
                <article className="education-card">
                  <div className="education-card__media">
                    <Image
                      src="/images/education-analytics.jpg"
                      alt="Laptop showing a Python data analysis notebook and a monthly sales chart"
                      fill
                      sizes="(max-width: 680px) 100vw, 40vw"
                    />
                  </div>
                  <div className="education-card__body">
                    <span>2021</span>
                    <h3>Data Science and AI in Practice</h3>
                    <p>Udemy — Applied ML, data pipelines, and enterprise AI integration.</p>
                  </div>
                </article>
                <article className="education-card">
                  <div className="education-card__media">
                    <Image
                      src="/images/education-developer.jpg"
                      alt="Laptop with a TypeScript editor beside a web application dashboard"
                      fill
                      sizes="(max-width: 680px) 100vw, 40vw"
                    />
                  </div>
                  <div className="education-card__body">
                    <span>2018</span>
                    <h3>Full Stack Web Development</h3>
                    <p>freeCodeCamp — Scalable frontend and backend development practices.</p>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </section>

        <section className="section-band" id="resume" aria-labelledby="resume-heading">
          <div className="resume-cta-inner">
            <div className="resume-cta-copy">
              <p className="section-label">Resume</p>
              <h2 id="resume-heading">Download the CV</h2>
              <p className="hero-text">
                A PDF overview of experience, impact, and technical skills. The same file shared with
                hiring teams.
              </p>
            </div>
            <div className="resume-cta-actions">
              <a className="button primary" href="/Viktor_Lin.pdf" download="Viktor_Lin_Resume.pdf">
                <Icon name="download" />
                Download PDF
              </a>
              <a className="resume-open" href="/Viktor_Lin.pdf" target="_blank" rel="noreferrer">
                <Icon name="external" />
                Open in a new tab
              </a>
            </div>
          </div>
        </section>

        <section className="contact section-band" id="contact" aria-labelledby="contact-heading">
          <div className="contact-intro">
            <p className="section-label">Contact</p>
            <h2 id="contact-heading">Available for senior engineering roles and product collaborations.</h2>
            <p className="contact-details">
              <span>Viktor Lin</span>
              <span aria-hidden="true"> · </span>
              <span>Prague, Czech Republic</span>
              <span aria-hidden="true"> · </span>
              <span>Full remote</span>
            </p>
          </div>
          <div className="contact-methods">
            <p className="contact-methods-heading">Ways to reach Viktor</p>
            <ul className="contact-links">
              <li>
                <a className="contact-tile contact-tile--accent" href="mailto:olaf3915@gmail.com">
                  <span className="contact-tile__iconWrap" aria-hidden="true">
                    <Icon name="mail" />
                  </span>
                  <span className="contact-tile__copy">
                    <span className="contact-tile__label">Email</span>
                    <span className="contact-tile__detail">olaf3915@gmail.com</span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  className="contact-tile contact-tile--surface"
                  href="/Viktor_Lin.pdf"
                  download="Viktor_Lin_Resume.pdf"
                >
                  <span className="contact-tile__iconWrap" aria-hidden="true">
                    <Icon name="download" />
                  </span>
                  <span className="contact-tile__copy">
                    <span className="contact-tile__label">Resume</span>
                    <span className="contact-tile__detail">Viktor_Lin_Resume.pdf</span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  className="contact-tile contact-tile--surface"
                  href="https://t.me/icebit_94"
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  <span className="contact-tile__iconWrap contact-tile__iconWrap--telegram" aria-hidden="true">
                    <Icon name="telegram" />
                  </span>
                  <span className="contact-tile__copy">
                    <span className="contact-tile__label">Telegram</span>
                    <span className="contact-tile__detail">@icebit_94</span>
                  </span>
                </a>
              </li>
              <li>
                <a className="contact-tile contact-tile--surface" href="discord://-/users/ice39bit15">
                  <span className="contact-tile__iconWrap contact-tile__iconWrap--discord" aria-hidden="true">
                    <Icon name="discord" />
                  </span>
                  <span className="contact-tile__copy">
                    <span className="contact-tile__label">Discord</span>
                    <span className="contact-tile__detail">ice39bit15</span>
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <span>Viktor Lin · Senior Software Engineer</span>
        <a href="mailto:olaf3915@gmail.com">olaf3915@gmail.com</a>
      </footer>
    </>
  );
}
