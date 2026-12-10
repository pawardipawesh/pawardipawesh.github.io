import { useState } from "react";

const timeline = [
  { period: "Oct 2026 — Present", company: "Oracle", role: "Senior Principal Data Scientist · Fusion Data Intelligence" },
  { period: "May 2024 — Oct 2026", company: "Oracle", role: "Principal Data Scientist · Fusion Data Intelligence" },
  { period: "2024 · 3 months", company: "ServiceNow", role: "Senior Applied Scientist" },
  { period: "Sep 2022 — 2024", company: "Oracle", role: "Principal Data Scientist" },
  { period: "Mar 2020 — Aug 2022", company: "Oracle", role: "Senior Data Scientist" },
  { period: "May 2018 — Mar 2020", company: "Springer Nature", role: "Data Scientist" },
  { period: "Oct 2016 — Apr 2018", company: "Rage Frameworks · Genpact", role: "NLP Consultant" },
];

const projects = [
  { number: "01", title: "Oracle AI Concierge for Fusion Data Intelligence", summary: "Led the architecture and production launch of a zero-downtime enterprise AI assistant. It gives business users source-cited answers grounded in product documentation and warehouse metadata.", link: "https://www.ateam-oracle.com/introducing-the-fusion-ai-data-platform-meet-your-ai-concierge", linkLabel: "Read Oracle’s introduction" },
  { number: "02", title: "Enterprise RAG quality and inference speed", summary: "Improved contextual retrieval with parent-child chunking, reranking, and synthetic evaluation. Semantic caching cut repeat-query latency by 70%; model and serving optimizations reduced end-to-end RAG latency by 50%." },
  { number: "03", title: "Incremental vector knowledge-base creation", summary: "Reduced knowledge-base build time from 50+ hours to about 1 hour with change-driven indexing, and built cleanup pipelines that reclaimed 150 GB." },
  { number: "04", title: "Oracle Fusion HCM profile matching", summary: "Parallelized distributed text-encoder matching across jobs, reducing runtime from 20 hours to 3–4 hours over 1 billion data points; deployed across 24 customers." },
  { number: "05", title: "Oracle Fusion ERP payment prediction", summary: "Built a Spark ML pipeline that cut distributed feature-computation time from 1 hour to 1–2 minutes, supporting 36 customers." },
  { number: "06", title: "Natural-language access to ERP data", summary: "Built a retrieval-based interface that maps natural-language questions to ERP tables and columns, with metadata enrichment, reranking, and precision/recall evaluation." },
  { number: "07", title: "ServiceNow ATF test-step generation", summary: "Applied generative AI to automate test-step creation for ServiceNow Automated Test Framework.", link: "https://www.servicenow.com/products/automated-test-framework.html", linkLabel: "About ServiceNow ATF" },
  { number: "08", title: "Research and applied NLP", summary: "At Springer Nature, improved author–email matching accuracy from 35–40% to 90% on a 2,500-sample test set. Earlier, built medical-trial entity extraction achieving 85–90% accuracy." },
];

const courses = [
  "Agentic AI · DeepLearning.AI (Oct 2026)",
  "Agentic AI with LangChain and LangGraph · IBM (Sep 2026)",
  "Reinforcement Learning · IISc (Aug 2025)",
];
const navLinks = [
  ["About", "/"], ["Work", "/work.html"], ["Projects", "/projects.html"],
  ["Learning", "/learning.html"], ["Technical Papers", "/technical-papers.html"],
  ["Blogs", "/blogs.html"], ["Achievements", "/achievements.html"],
];
const pages = {
  "/": { title: "About", description: "Dipawesh Pawar is a Senior Principal Data Scientist at Oracle, building enterprise Generative AI, RAG, NLP, and distributed machine-learning systems." },
  "/index.html": { title: "About", description: "Dipawesh Pawar is a Senior Principal Data Scientist at Oracle, building enterprise Generative AI, RAG, NLP, and distributed machine-learning systems." },
  "/work.html": { title: "Work", description: "Explore Dipawesh Pawar’s data science and applied AI experience at Oracle, ServiceNow, Springer Nature, and Genpact." },
  "/projects.html": { title: "Projects", description: "Selected enterprise AI and data science projects by Dipawesh Pawar, including Oracle AI Concierge, retrieval-augmented generation, and distributed ML." },
  "/learning.html": { title: "Learning", description: "Courses and ongoing learning in agentic AI, LangChain, LangGraph, reinforcement learning, and applied machine learning." },
  "/technical-papers.html": { title: "Technical Papers", description: "Research by Dipawesh Pawar, including the LREC 2016 paper on Tempo-HindiWordNet and temporal information access in Hindi." },
  "/blogs.html": { title: "Blogs", description: "Applied AI and data science reading notes, including relational deep learning, graph learning, and learning from structured data." },
  "/achievements.html": { title: "Achievements", description: "Dipawesh Pawar’s patents, Oracle recognition, research, and academic achievements in data science and natural-language processing." },
  "/contact.html": { title: "Contact", description: "Contact Dipawesh Pawar about applied AI, enterprise data science, Generative AI, and collaboration." },
};

function ExternalLink({ href, children, className = "" }) {
  return <a className={className} href={href} target="_blank" rel="noreferrer">{children}<span aria-hidden="true"> ↗</span></a>;
}

function Section({ number, title, children, className = "" }) {
  return <section className={`section page-width ${className}`}><div className="section-label"><span>{number}</span><p>{title}</p></div><div className="section-main">{children}</div></section>;
}

function AboutPage() {
  return <>
    <section className="hero page-width" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow">Senior Principal Data Scientist · Generative AI · enterprise data</p>
        <h1 id="hero-title">Hey, I’m<br /><em>Dipawesh Pawar</em></h1>
        <p className="hero-lede">I build AI systems that make complex data products easier to use.</p>
        <p className="hero-role">Senior Principal Data Scientist <span>at</span> <a href="https://www.oracle.com/" target="_blank" rel="noreferrer">Oracle Fusion Data Intelligence</a> <span>· Bengaluru, India</span></p>
        <p className="hero-intro">For 10+ years, I’ve worked across machine learning, natural-language processing, and enterprise AI. Today I lead product-facing work in retrieval-augmented generation (RAG), LLM inference, and grounded AI experiences for business users.</p>
        <div className="hero-links"><ExternalLink href="https://www.linkedin.com/in/dipaweshpawar">LinkedIn</ExternalLink><ExternalLink href="https://github.com/pawardipawesh">GitHub</ExternalLink><a href="/contact.html">Get in touch <span aria-hidden="true">↗</span></a></div>
      </div>
      <aside className="hero-note" aria-label="Areas of work"><span className="note-kicker">A simple way to put it</span><p>Applied AI<br /><span>for</span> useful products.</p><span className="note-rule" aria-hidden="true" /><span className="note-small">Retrieval · inference · product impact</span></aside>
    </section>
    <Section number="01" title="About" className="about-section">
      <div className="about-grid"><div><h2>From machine learning<br />to useful AI products.</h2><p className="section-intro">A decade of turning research and data science into production systems people can use.</p></div><div className="body-copy"><p>At Oracle Fusion Data Intelligence, I led the 0-to-1 architecture and production launch of AI Concierge, an enterprise assistant that returns grounded, source-cited answers about analytics products and warehouse metadata.</p><p>My work spans contextual retrieval, LLM evaluation, semantic caching, inference optimization, and distributed ML. Recent outcomes include 70% lower repeat-query latency, 50% lower end-to-end RAG latency, and reducing vector knowledge-base creation from 50+ hours to about one hour.</p><p>I’m also an inventor on nine U.S. patent filings (two granted), a two-time Oracle MVP, and a co-author of research published at LREC 2016.</p></div></div>
    </Section>
    <div className="home-next page-width"><p className="eyebrow accent">Explore</p><p>Take a closer look at my <a href="/work.html">work</a>, <a href="/projects.html">projects</a>, and <a href="/learning.html">learning</a>.</p></div>
  </>;
}

function WorkPage() {
  return <Section number="01" title="Work" className="content-section"><div className="section-heading-row"><div><p className="eyebrow accent">A brief timeline</p><h2>A career spent making data useful.</h2></div><p className="heading-aside">Data science, applied AI, and product work across enterprise software and research.</p></div><ol className="timeline">{timeline.map((item) => <li className="timeline-row" key={`${item.company}-${item.period}`}><time>{item.period}</time><div><strong>{item.company}</strong><span>{item.role}</span></div></li>)}</ol></Section>;
}

function ProjectsPage() {
  return <Section number="01" title="Projects" className="content-section"><div className="section-heading-row"><div><p className="eyebrow accent">Selected work &amp; impact</p><h2>A few things I’ve worked on.</h2></div><p className="heading-aside">Each one starts with a practical problem and ends with something people can use.</p></div><ol className="project-list">{projects.map((project) => <li className="project-row" key={project.number}><span className="project-number">{project.number}</span><div className="project-copy"><h3>{project.title}</h3><p>{project.summary}</p>{project.link && <ExternalLink href={project.link} className="project-link">{project.linkLabel}</ExternalLink>}</div>{project.link && <span className="project-arrow" aria-hidden="true">↗</span>}</li>)}</ol></Section>;
}

function LearningPage() {
  return <Section number="01" title="Learning" className="content-section"><div className="learning-grid"><div><p className="eyebrow accent">Always learning</p><h2>Keeping the fundamentals close.</h2><p className="learning-intro">Recent study focuses on agentic AI, modern LLM frameworks, retrieval quality, and the foundations of reinforcement learning.</p></div><div className="learning-details"><div className="topic-list" aria-label="Learning topics"><span>Agentic AI</span><span>LangChain &amp; LangGraph</span><span>RAG evaluation</span><span>Reinforcement learning</span></div><h3>Courses &amp; study</h3><ul className="course-list">{courses.map((course) => <li key={course}>{course}</li>)}</ul></div></div></Section>;
}

function AchievementsPage() {
  return <Section number="01" title="Achievements" className="content-section"><div className="more-grid"><div><p className="eyebrow accent">Recognition &amp; research</p><h2>Curiosity, craft, and recognition.</h2><p className="learning-intro">A record of applied work, invention, and research across data science and NLP.</p></div><div className="more-list"><p><strong>U.S. patents</strong><span>Nine filings: two granted, four published, and three pending publication. The work includes profile matching and upskilling recommendations.</span></p><p><strong>Oracle Most Valued Player</strong><span>Recognized twice, in March 2021 and December 2024.</span></p><p><strong>LREC 2016 research</strong><span>Co-authored research on temporal information access in Hindi and the Tempo-HindiWordNet resource.</span></p><p><strong>Academic milestones</strong><span>Selected for PhD study in NLP at IIT Bombay; 99.05 percentile in GATE 2014; qualified UGC NET 2017; first place at the GIAN NLP Workshop, IIT Patna.</span></p></div></div></Section>;
}

function PapersPage() {
  return <Section number="01" title="Technical Papers" className="content-section"><div className="section-heading-row"><div><p className="eyebrow accent">Research &amp; writing</p><h2>Ideas made useful through research.</h2></div></div><ol className="project-list"><li className="project-row"><span className="project-number">01</span><div className="project-copy"><h3>Building Tempo-HindiWordNet: A resource for effective temporal information access in Hindi</h3><p>Dipawesh Pawar, Mohammed Hasanuzzaman, and Asif Ekbal · LREC 2016. The paper describes a Hindi WordNet resource that annotates word senses by temporal dimensions to support temporal information access.</p><ExternalLink href="https://aclanthology.org/L16-1595/" className="project-link">Read the paper in ACL Anthology</ExternalLink></div><span className="project-arrow" aria-hidden="true">↗</span></li></ol></Section>;
}

function BlogsPage() {
  return <Section number="01" title="Blogs" className="content-section">
    <div className="editorial-empty"><p className="eyebrow accent">Notes from the work</p><h2>Ideas, explained clearly.</h2><p>Selected reading on applied AI, data science, and building useful products. Each note connects a technical idea to the systems and decisions behind it.</p><a href="https://www.linkedin.com/in/dipaweshpawar" target="_blank" rel="noreferrer">Follow along on LinkedIn <span aria-hidden="true">↗</span></a></div>
    <div className="reading-list">
      <p className="eyebrow accent">Recommended reading</p>
      <ol className="project-list">
        <li className="project-row">
          <span className="project-number">01</span>
          <div className="project-copy">
            <h3>Relational Deep Learning</h3>
            <p>A concise guide to relational deep learning: machine-learning methods that learn directly from connected tables, rather than flattening relational data into one manually engineered feature set. The overview introduces RelBench, a benchmark for evaluating models on relational prediction tasks.</p>
            <ExternalLink href="https://docs.nvidia.com/sdgm/research/concepts-models/relational-deep-learning" className="project-link">Read on NVIDIA</ExternalLink>
          </div>
          <span className="project-arrow" aria-hidden="true">↗</span>
        </li>
      </ol>
    </div>
  </Section>;
}

function ContactPage() {
  return <section className="contact-section page-width content-section"><p className="eyebrow accent">Let’s connect</p><h2>Have a problem worth making simpler?</h2><p>I’m open to thoughtful conversations, collaborations, and new challenges in applied AI and data science.</p><div className="contact-links"><a className="contact-primary" href="mailto:dipaweshpawar@gmail.com">Email me <span aria-hidden="true">↗</span></a><ExternalLink href="https://www.linkedin.com/in/dipaweshpawar">LinkedIn</ExternalLink><ExternalLink href="https://github.com/pawardipawesh">GitHub</ExternalLink></div></section>;
}

const pageComponents = { "/": AboutPage, "/index.html": AboutPage, "/work.html": WorkPage, "/projects.html": ProjectsPage, "/learning.html": LearningPage, "/technical-papers.html": PapersPage, "/blogs.html": BlogsPage, "/achievements.html": AchievementsPage, "/contact.html": ContactPage };

export function App({ pathname: routePath } = {}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const path = routePath ?? (typeof window === "undefined" ? "/" : window.location.pathname);
  const { title: pageTitle, description: pageDescription } = pages[path] ?? pages["/"];
  const Page = pageComponents[path] ?? AboutPage;

  return <div className="site-shell">
    <header className="site-header">
      <a className="brand" href="/" aria-label="Dipawesh Pawar, home">DP</a>
      <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="site-navigation" onClick={() => setMenuOpen((open) => !open)}><span>{menuOpen ? "Close" : "Menu"}</span><span className={`menu-mark ${menuOpen ? "is-open" : ""}`} aria-hidden="true"><i /><i /></span></button>
      <nav id="site-navigation" className={`site-nav ${menuOpen ? "is-open" : ""}`} aria-label="Main navigation">
        {navLinks.map(([label, href]) => <a key={href} href={href} aria-current={pageTitle === label ? "page" : undefined} onClick={() => setMenuOpen(false)}>{label}</a>)}
        <a className="nav-contact" href="/contact.html" aria-current={pageTitle === "Contact" ? "page" : undefined} onClick={() => setMenuOpen(false)}>Contact <span aria-hidden="true">↗</span></a>
      </nav>
    </header>
    <main>{path !== "/" && path !== "/index.html" && <div className="page-intro page-width"><p className="eyebrow accent">Dipawesh Pawar · {pageTitle}</p><h1>{pageTitle}</h1><p>{pageDescription}</p></div>}<Page /></main>
    <footer className="site-footer page-width"><a className="brand" href="/" aria-label="Dipawesh Pawar, home">DP</a><p>Dipawesh Pawar · Senior Principal Data Scientist</p><a href="#top" onClick={(event) => { event.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}>Back to top ↑</a></footer>
  </div>;
}
