import { SiteBehavior } from "./components/SiteBehavior";

const roles = [
  {
    period: "Sep 2023 — Present",
    index: "03",
    title: "Agentic AI Engineer",
    company: "Hong Kong Branch of Digital Heroes",
    place: "Full Remote · Hong Kong",
    points: [
      "Designed and shipped agentic AI workflows — planning, tool use, and retrieval — embedded in scalable full-stack applications, improving system performance by **20–40%** and increasing user engagement.",
      "Built backend services, APIs, and data processing pipelines supporting **15+** successful production deployments.",
      "Implemented LLM-driven automation and intelligent decision-support features across internal systems, lifting operational efficiency.",
      "Partnered with product, design, and engineering teams to deliver production-grade solutions, cutting delivery timelines by **15–30%**.",
      "Improved scalability and maintainability through optimised cloud architecture and modular service design.",
    ],
    tags: ["LLM Agents", "RAG", "Python", "Next.js", "LangGraph", "Cloud"],
  },
  {
    period: "Feb 2022 — Aug 2023",
    index: "02",
    title: "AI & Data Engineer",
    company: "DataArt",
    place: "Kyiv, Ukraine",
    points: [
      "Built and deployed end-to-end machine learning pipelines, increasing processing efficiency by **35–60%**.",
      "Integrated LLM-based enterprise solutions that improved workflow automation and business efficiency by up to **70%**.",
      "Developed robust data workflows for training, inference, and analytics pipelines.",
      "Optimised AI system architecture and scalable processing environments, improving platform performance by **25–50%**.",
    ],
    tags: ["Python", "PyTorch", "ETL", "LangGraph", "Databricks"],
  },
  {
    period: "Apr 2019 — Jan 2022",
    index: "01",
    title: "Frontend Engineer",
    company: "Digital Heroes",
    place: "Postbauer-Heng, Germany",
    points: [
      "Developed high-performance frontend applications using React, Next.js, and TypeScript.",
      "Integrated backend APIs and dynamic data features into responsive user interfaces.",
      "Improved usability, page performance, and user experience for complex web platforms.",
      "Contributed to frontend architecture decisions that improved maintainability and scalability.",
    ],
    tags: ["React", "Next.js", "TypeScript", "REST APIs"],
  },
];

const projects = [
  {
    kind: "Agent systems",
    index: "01",
    title: "Agentic Ops Copilot",
    description:
      "A tool-using copilot that turns operational runbooks into multi-step automations, with retrieval over internal docs and human approval before anything irreversible runs.",
    outcome: "Up to 70% of routine workflows automated",
    tags: ["Python", "LangGraph", "LLM", "FastAPI", "PostgreSQL"],
    image: "/images/project-ops-copilot.jpg",
    alt: "Operations copilot console with a runbook checklist and an approval step",
  },
  {
    kind: "RAG",
    index: "02",
    title: "Grounded Knowledge Assistant",
    description:
      "An internal knowledge assistant that answers from company documents, cites every source, and hands off to a human when confidence drops below threshold.",
    outcome: "Every answer traced to a source",
    tags: ["Next.js", "Python", "RAG", "PostgreSQL", "LLM"],
    image: "/images/project-knowledge-assistant.jpg",
    alt: "Knowledge assistant showing an answer with cited source chips",
  },
  {
    kind: "ML platform",
    index: "03",
    title: "Training-to-Inference Pipeline",
    description:
      "End-to-end pipelines for training, evaluation, and batch inference, with reproducible data workflows and monitoring at every stage.",
    outcome: "35–60% faster processing",
    tags: ["Python", "PyTorch", "Databricks", "GCP", "ETL"],
    image: "/images/project-ml-pipeline.jpg",
    alt: "Pipeline board with extract, train, evaluate, and serve stages",
  },
  {
    kind: "Full stack",
    index: "04",
    title: "Realtime Product Analytics",
    description:
      "A React and Next.js console over high-volume event APIs — fast filters, saved views, and charts that stay responsive at scale.",
    outcome: "20–40% performance improvement",
    tags: ["React", "Next.js", "TypeScript", "Node.js", "PostgreSQL"],
    image: "/images/project-analytics.jpg",
    alt: "Analytics console with a line chart and metric tiles",
  },
  {
    kind: "Backend",
    index: "05",
    title: "Multi-tenant API Platform",
    description:
      "Service layer and API gateway powering multiple products: auth, rate limits, background jobs, and CI/CD across 15+ deployments.",
    outcome: "15+ production deployments",
    tags: ["FastAPI", "Django", "Node.js", "PostgreSQL", "GCP", "CI/CD"],
    image: "/images/project-api-platform.jpg",
    alt: "API platform service map with linked nodes and a deployment status",
  },
  {
    kind: "Web3",
    index: "06",
    title: "On-chain Asset Explorer",
    description:
      "A block explorer for wallets, contracts, and NFT collections, reading directly from Ethereum with cached on-chain data.",
    outcome: "Live mainnet data, cached for speed",
    tags: ["Ethereum", "Web3.js", "Smart Contracts", "Next.js", "Node.js"],
    image: "/images/project-asset-explorer.jpg",
    alt: "On-chain explorer with a wallet header and a list of token rows",
  },
];

const skillGroups = [
  { key: "01", label: "Languages", items: ["Python", "JavaScript", "TypeScript", "SQL"] },
  { key: "02", label: "Frontend", items: ["React", "Next.js", "Vue.js"] },
  { key: "03", label: "Backend", items: ["Node.js", "Express", "Django", "FastAPI", "Flask", "REST APIs"] },
  {
    key: "04",
    label: "AI / ML",
    items: ["LLM Integration", "Prompt Engineering", "RAG Systems", "LangGraph", "Machine Learning", "PyTorch"],
  },
  {
    key: "05",
    label: "Data Engineering",
    items: ["ETL Pipelines", "Data Processing", "Model Training Workflows", "PostgreSQL", "MongoDB", "MySQL"],
  },
  { key: "06", label: "Cloud & DevOps", items: ["GCP", "Databricks", "CI/CD", "Git"] },
  { key: "07", label: "Architecture", items: ["System Design", "Performance Optimisation", "Scalable Architectures"] },
  { key: "08", label: "Blockchain", items: ["Ethereum", "Web3.js", "Smart Contracts", "NFT", "DeFi"] },
];

function RichText({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, index) =>
    part.startsWith("**") ? <strong key={index}>{part.slice(2, -2)}</strong> : <span key={index}>{part}</span>,
  );
}

export default function Home() {
  const year = new Date().getFullYear();

  return (
    <>
      <a className="skip-link" href="#top">
        Skip to content
      </a>
      <SiteBehavior />
      <div className="progress" aria-hidden="true">
        <span id="progressBar" />
      </div>

      <header className="site-header" id="siteHeader">
        <div className="shell header-inner">
          <a href="#top" className="brand" aria-label="Viktor Lín — home">
            <span className="brand-mark">VL</span>
            <span className="brand-name">Viktor Lín</span>
          </a>

          <nav className="nav" id="primaryNav" aria-label="Primary">
            <a href="#about">About</a>
            <a href="#experience">Experience</a>
            <a href="#projects">Projects</a>
            <a href="#skills">Skills</a>
            <a href="#education">Education</a>
            <a href="#contact" className="nav-cta">
              Get in touch
            </a>
          </nav>

          <button
            className="menu-toggle"
            id="menuToggle"
            aria-expanded="false"
            aria-controls="primaryNav"
            aria-label="Toggle menu"
            type="button"
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero" aria-labelledby="heroTitle">
          <div className="hero-glow" aria-hidden="true" />
          <div className="hero-grid-lines" aria-hidden="true" />

          <div className="shell hero-inner">
            <div className="hero-copy">
              <p className="eyebrow reveal">
                <span className="dot" /> Agentic AI Engineer · LLM Systems &amp; Full Stack
              </p>

              <h1 className="hero-title reveal" id="heroTitle" style={{ ["--d" as string]: "60ms" }}>
                Viktor <em>Lín</em>
              </h1>

              <p className="hero-lede reveal" style={{ ["--d" as string]: "120ms" }}>
                I design AI agents that do real work — planning, tool use, and retrieval — and the full-stack
                products around them, from the API layer to the interface people actually enjoy using.
              </p>

              <div className="hero-actions reveal" style={{ ["--d" as string]: "180ms" }}>
                <a className="btn btn-primary" href="#projects">
                  Explore projects
                  <svg viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M3 8h9M8.5 3.5 13 8l-4.5 4.5" />
                  </svg>
                </a>
                <a className="btn btn-ghost" href="mailto:olaf3915@gmail.com">
                  Email me
                </a>
                <a className="btn btn-ghost" href="/Viktor_Lin.pdf" download="Viktor_Lin_Resume.pdf">
                  Download resume
                </a>
              </div>

              <p className="hero-location reveal" style={{ ["--d" as string]: "240ms" }}>
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M8 14s5-4.3 5-8A5 5 0 0 0 3 6c0 3.7 5 8 5 8Z" />
                  <circle cx="8" cy="6" r="1.8" />
                </svg>
                Prague, Czech Republic · Open to remote
              </p>
            </div>

            <aside className="hero-panel reveal" style={{ ["--d" as string]: "160ms" }} aria-label="Profile at a glance">
              <div className="panel-head">
                <span className="panel-status">
                  <span className="pulse" /> Open to opportunities
                </span>
                <span className="mono muted">~/profile</span>
              </div>

              <dl className="panel-facts">
                <div>
                  <dt>Now</dt>
                  <dd>
                    Agentic AI Engineer
                    <br />
                    <span className="muted">Digital Heroes · Hong Kong</span>
                  </dd>
                </div>
                <div>
                  <dt>Focus</dt>
                  <dd>
                    Agentic systems · RAG
                    <br />
                    <span className="muted">Full stack &amp; data platforms</span>
                  </dd>
                </div>
              </dl>

              <div className="terminal" aria-hidden="true">
                <div className="terminal-bar">
                  <i />
                  <i />
                  <i />
                  <span>zsh — viktor</span>
                </div>
                <pre>
                  <code>
                    <span className="t-prompt">$</span> whoami{"\n"}
                    <span className="t-out">agentic_ai_engineer</span>
                    {"\n"}
                    <span className="t-prompt">$</span> stack --core{"\n"}
                    <span className="t-out">langgraph · rag · python · typescript</span>
                    {"\n"}
                    <span className="t-out">react · next.js · postgresql · gcp</span>
                    {"\n"}
                    <span className="t-prompt">$</span> <span className="caret" />
                  </code>
                </pre>
              </div>
            </aside>
          </div>

          <div className="shell">
            <ul className="stats reveal" style={{ ["--d" as string]: "300ms" }} aria-label="Career highlights">
              <li>
                <strong>7+</strong>
                <span>years engineering</span>
              </li>
              <li>
                <strong>15+</strong>
                <span>production deployments</span>
              </li>
              <li>
                <strong>20–40%</strong>
                <span>performance gains</span>
              </li>
              <li>
                <strong>70%</strong>
                <span>workflow automation</span>
              </li>
            </ul>
          </div>
        </section>

        <section className="section" id="about" aria-labelledby="aboutTitle">
          <div className="shell">
            <div className="section-head reveal">
              <p className="eyebrow">
                <span className="num">01</span> About
              </p>
              <h2 id="aboutTitle">
                Agents that do
                <br />
                <em>real work.</em>
              </h2>
            </div>

            <div className="about-grid">
              <div className="about-copy reveal">
                <p className="lead">
                  Agentic AI engineer with 7+ years of experience designing LLM systems, scalable full-stack
                  applications, and production-grade data platforms.
                </p>
                <p>
                  I specialise in end-to-end solutions that combine modern web technologies with agentic workflows,
                  retrieval, and automation — driving measurable improvements in system performance, operational
                  efficiency, and user engagement.
                </p>
                <p>
                  My background spans system architecture, performance optimisation, API development, and scalable
                  cloud deployments, built across teams in Germany, Ukraine, and Hong Kong.
                </p>
              </div>

              <ul className="focus-list">
                <li className="reveal" style={{ ["--d" as string]: "60ms" }}>
                  <span className="focus-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                      <path d="M5 12h4M15 12h4M12 5v3M12 16v3" />
                      <circle cx="12" cy="12" r="3.4" />
                    </svg>
                  </span>
                  <div>
                    <h3>Agentic workflows</h3>
                    <p>Tool-using agents, planning loops, and human-in-the-loop review.</p>
                  </div>
                </li>
                <li className="reveal" style={{ ["--d" as string]: "120ms" }}>
                  <span className="focus-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                      <circle cx="10.5" cy="10.5" r="5.6" />
                      <path d="m15 15 4.5 4.5M8.4 10.5h4.2M10.5 8.4v4.2" />
                    </svg>
                  </span>
                  <div>
                    <h3>Grounded retrieval</h3>
                    <p>RAG pipelines, evaluation, and guardrails that keep answers factual.</p>
                  </div>
                </li>
                <li className="reveal" style={{ ["--d" as string]: "180ms" }}>
                  <span className="focus-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                      <path d="m8 6-5 6 5 6M16 6l5 6-5 6M13.5 4l-3 16" />
                    </svg>
                  </span>
                  <div>
                    <h3>Full-stack delivery</h3>
                    <p>React &amp; Next.js front ends over Python, Node, and API-first services.</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className="section section-alt" id="experience" aria-labelledby="expTitle">
          <div className="shell">
            <div className="section-head reveal">
              <p className="eyebrow">
                <span className="num">02</span> Experience
              </p>
              <h2 id="expTitle">
                Where I&apos;ve <em>built things.</em>
              </h2>
            </div>

            <ol className="timeline">
              {roles.map((role) => (
                <li className="job reveal" key={role.index}>
                  <div className="job-aside">
                    <span className="job-period">{role.period}</span>
                    <span className="job-index">{role.index}</span>
                  </div>
                  <div className="job-main">
                    <header className="job-head">
                      <h3>{role.title}</h3>
                      <p className="job-company">
                        {role.company} <span className="sep">·</span> {role.place}
                      </p>
                    </header>
                    <ul className="job-list">
                      {role.points.map((point) => (
                        <li key={point}>
                          <RichText text={point} />
                        </li>
                      ))}
                    </ul>
                    <ul className="tags" aria-label="Technologies">
                      {role.tags.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section" id="projects" aria-labelledby="projectsTitle">
          <div className="shell">
            <div className="section-head reveal">
              <p className="eyebrow">
                <span className="num">03</span> Projects
              </p>
              <h2 id="projectsTitle">
                Selected <em>builds.</em>
              </h2>
              <p className="section-sub">
                Representative systems across agents, retrieval, data, and product engineering — each one built for
                production, not a demo.
              </p>
            </div>

            <div className="project-grid">
              {projects.map((project, index) => (
                <article
                  className="project-card reveal"
                  key={project.title}
                  style={index % 2 === 1 ? { ["--d" as string]: "60ms" } : undefined}
                >
                  <div className="project-media">
                    <img src={project.image} alt={project.alt} width={960} height={540} />
                  </div>
                  <div className="project-body">
                  <div className="project-top">
                    <span className="project-kind">{project.kind}</span>
                    <span className="project-index">{project.index}</span>
                  </div>
                  <h3>{project.title}</h3>
                  <p className="project-desc">{project.description}</p>
                  <p className="project-outcome">{project.outcome}</p>
                  <ul className="tags" aria-label="Technologies">
                    {project.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-alt" id="skills" aria-labelledby="skillsTitle">
          <div className="shell">
            <div className="section-head reveal">
              <p className="eyebrow">
                <span className="num">04</span> Toolkit
              </p>
              <h2 id="skillsTitle">
                The tools I reach <em>for.</em>
              </h2>
            </div>

            <div className="skills-list">
              {skillGroups.map((group) => (
                <article className="skill-row reveal" key={group.key}>
                  <div className="skill-label">
                    <span className="skill-key">{group.key}</span>
                    <h3>{group.label}</h3>
                  </div>
                  <ul className="chips">
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="education" aria-labelledby="eduTitle">
          <div className="shell">
            <div className="section-head reveal">
              <p className="eyebrow">
                <span className="num">05</span> Education
              </p>
              <h2 id="eduTitle">
                Foundations &amp; <em>continuous learning.</em>
              </h2>
            </div>

            <div className="edu-grid">
              <article className="edu-card reveal">
                <span className="edu-badge">Degree</span>
                <h3>B.Sc. in Computer Science</h3>
                <p className="edu-school">
                  National Technical University of Ukraine
                  <br />
                  “Igor Sikorsky Kyiv Polytechnic Institute”
                </p>
                <p className="edu-year">2013 — 2017</p>
              </article>

              <article className="edu-card reveal" style={{ ["--d" as string]: "80ms" }}>
                <span className="edu-badge">Certification</span>
                <h3>Data Science and AI in Practice</h3>
                <p className="edu-school">Udemy — applied machine learning, data pipelines, and enterprise AI integration</p>
                <p className="edu-year">2021</p>
              </article>

              <article className="edu-card reveal" style={{ ["--d" as string]: "160ms" }}>
                <span className="edu-badge">Certification</span>
                <h3>Full Stack Web Development</h3>
                <p className="edu-school">freeCodeCamp — scalable frontend and backend development practices</p>
                <p className="edu-year">2018</p>
              </article>
            </div>
          </div>
        </section>

        <section className="section contact" id="contact" aria-labelledby="contactTitle">
          <div className="contact-glow" aria-hidden="true" />
          <div className="shell contact-inner">
            <p className="eyebrow reveal">
              <span className="num">06</span> Contact
            </p>
            <h2 className="contact-title reveal" id="contactTitle" style={{ ["--d" as string]: "60ms" }}>
              Let&apos;s build
              <br />
              <em>something good.</em>
            </h2>
            <p className="contact-lede reveal" style={{ ["--d" as string]: "120ms" }}>
              Open to agentic AI and full-stack engineering roles, remote or based in Prague. If you have something
              interesting in mind, my inbox is open.
            </p>

            <div className="contact-actions reveal" style={{ ["--d" as string]: "180ms" }}>
              <a className="btn btn-primary btn-lg" href="mailto:olaf3915@gmail.com">
                olaf3915@gmail.com
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M3 8h9M8.5 3.5 13 8l-4.5 4.5" />
                </svg>
              </a>
              <button className="btn btn-ghost btn-lg" id="copyEmail" data-email="olaf3915@gmail.com" type="button">
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <rect x="5.5" y="5.5" width="8" height="8" rx="1.6" />
                  <path d="M10.5 5.5v-1a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h1" />
                </svg>
                <span>Copy email</span>
              </button>
              <a className="btn btn-ghost btn-lg" href="/Viktor_Lin.pdf" download="Viktor_Lin_Resume.pdf">
                Download resume
              </a>
            </div>

            <ul className="contact-meta reveal" style={{ ["--d" as string]: "240ms" }}>
              <li>
                <span className="meta-label">Location</span>Prague, Czech Republic
              </li>
              <li>
                <span className="meta-label">Remote</span>Available worldwide
              </li>
              <li>
                <span className="meta-label">Reply time</span>Within 24 hours
              </li>
              <li>
                <span className="meta-label">Telegram</span>
                <a href="https://t.me/icebit_94" target="_blank" rel="noreferrer noopener">
                  @icebit_94
                </a>
              </li>
              <li>
                <span className="meta-label">Discord</span>
                <a href="discord://-/users/ice39bit15">ice39bit15</a>
              </li>
            </ul>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="shell footer-inner">
          <p>© {year} Viktor Lín · Agentic AI Engineer</p>
          <a href="#top" className="back-top">
            Back to top{" "}
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M8 13V3M3.5 7.5 8 3l4.5 4.5" />
            </svg>
          </a>
        </div>
      </footer>
    </>
  );
}
