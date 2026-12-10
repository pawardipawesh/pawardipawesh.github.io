import { useState } from "react";

const timeline = [
  { period: "Mar 2020 — Present", company: "Oracle", positions: [
    { period: "Oct 2026 — Present", role: "Senior Principal Data Scientist · Fusion Data Intelligence", detail: "Lead product-facing data science; led the 0-to-1 architecture and production launch of AI Concierge." },
    { period: "May 2024 — Oct 2026", role: "Principal Data Scientist · Fusion Data Intelligence", detail: "Built retrieval, semantic caching, inference, and data-assistance capabilities for the enterprise AI Concierge." },
    { period: "Sep 2022 — 2024", role: "Principal Data Scientist · Fusion Data Intelligence", detail: "Developed Fusion HCM profile matching and natural-language access to ERP data." },
    { period: "Mar 2020 — Aug 2022", role: "Senior Data Scientist · Fusion Data Intelligence", detail: "Built distributed machine-learning systems, including ERP payment prediction." },
  ] },
  { period: "2024 · 3 months", company: "ServiceNow", role: "Senior Applied Scientist", detail: "Applied generative AI to automate test-step creation for Automated Test Framework." },
  { period: "May 2018 — Mar 2020", company: "Springer Nature", role: "Data Scientist", detail: "Applied NLP to author–email matching, editorial workflows, and manuscript discovery." },
  { period: "Oct 2016 — Apr 2018", company: "Rage Frameworks, a Genpact company", role: "NLP Consultant", detail: "Built clinical-trial information extraction and semantic text-processing systems." },
];

const projects = [
  { number: "01", title: "Oracle AI Concierge", summary: "Led the architecture and production launch of a zero-downtime enterprise assistant that gives business users source-cited answers grounded in product documentation and warehouse metadata.", outcomes: ["70% lower repeat-query latency through semantic caching", "50% lower end-to-end RAG latency through retrieval and inference improvements", "Knowledge-base build time reduced from 50+ hours to about 1 hour; cleanup reclaimed 150 GB"], link: "https://www.ateam-oracle.com/introducing-the-fusion-ai-data-platform-meet-your-ai-concierge", linkLabel: "Read Oracle’s introduction" },
  { number: "02", title: "Oracle Fusion HCM profile matching", summary: "Parallelized distributed text-encoder matching across jobs, reducing runtime from 20 hours to 3–4 hours over 1 billion data points; deployed across 24 customers." },
  { number: "03", title: "Oracle Fusion ERP payment prediction", summary: "Built a Spark ML pipeline that cut distributed feature-computation time from 1 hour to 1–2 minutes, supporting 36 customers." },
  { number: "04", title: "Natural-language access to ERP data", summary: "Built a retrieval-based interface that maps natural-language questions to ERP tables and columns, with metadata enrichment, reranking, and precision/recall evaluation." },
  { number: "05", title: "ServiceNow ATF test-step generation", summary: "Applied generative AI to automate test-step creation for ServiceNow Automated Test Framework.", link: "https://www.servicenow.com/products/automated-test-framework.html", linkLabel: "About ServiceNow ATF" },
  { number: "06", title: "Applied NLP in research and publishing", summary: "At Springer Nature, improved author–email matching accuracy from 35–40% to 90% on a 2,500-sample test set. Earlier, built medical-trial entity extraction achieving 85–90% accuracy." },
];

const courses = [
  "Agentic AI · DeepLearning.AI (Oct 2026)",
  "Agentic AI with LangChain and LangGraph · IBM (Sep 2026)",
  "Reinforcement Learning · IISc (Aug 2025)",
];
const navLinks = [
  ["About", "/"], ["Projects", "/projects.html"], ["Work", "/work.html"],
  ["Learning", "/learning.html"], ["Technical Papers", "/technical-papers.html"],
  ["Blogs", "/blogs.html"], ["Achievements", "/achievements.html"], ["Testimonials", "/testimonials.html"],
];
const pages = {
  "/": { title: "About", description: "Dipawesh Pawar is a Senior Principal Data Scientist at Oracle, building enterprise Generative AI, RAG, NLP, and distributed machine-learning systems." },
  "/index.html": { title: "About", description: "Dipawesh Pawar is a Senior Principal Data Scientist at Oracle, building enterprise Generative AI, RAG, NLP, and distributed machine-learning systems." },
  "/work.html": { title: "Work", description: "Explore Dipawesh Pawar’s data science and applied AI experience at Oracle, ServiceNow, Springer Nature, and Genpact." },
  "/testimonials.html": { title: "Testimonials", description: "Full colleague recommendations for Dipawesh Pawar, reproduced as written on LinkedIn." },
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
        <h1 id="hero-title">Hey, I’m<br /><em>Dipawesh Pawar</em></h1>
        <p className="hero-role"><a href="https://www.oracle.com/" target="_blank" rel="noreferrer">Oracle Fusion Data Intelligence</a> <span>· Bengaluru, India</span></p>
        <p className="hero-intro">For 10+ years, I’ve worked across machine learning, natural-language processing, and enterprise AI. Today I lead product-facing work in retrieval-augmented generation (RAG) and grounded AI experiences at Oracle.</p>
        <div className="hero-links"><ExternalLink href="https://www.linkedin.com/in/dipaweshpawar">LinkedIn</ExternalLink><ExternalLink href="https://github.com/pawardipawesh">GitHub</ExternalLink><a href="/contact.html">Get in touch <span aria-hidden="true">↗</span></a></div>
      </div>
      <figure className="hero-photo"><img src="/assets/dipawesh-pawar-profile.png" alt="Portrait of Dipawesh Pawar" /></figure>
    </section>
    <section className="section page-width about-section">
      <div className="body-copy"><p>At Oracle Fusion Data Intelligence, I lead product-facing data science for enterprise AI. I led the 0-to-1 architecture and production launch of AI Concierge, a retrieval-augmented generation (RAG) assistant that delivers traceable, source-cited answers from Oracle product documentation and warehouse metadata. I focused on production reliability, including zero-downtime knowledge-base switching, and improved system efficiency—cutting repeat-query latency by 70% and knowledge-base build time from 50+ hours to about one hour.</p><p>Over 10+ years, I’ve taken machine learning and NLP from research to production across Oracle Fusion HCM and ERP, ServiceNow, Springer Nature, and Genpact. My work includes distributed matching and prediction at billion-point scale, natural-language access to enterprise data, and NLP for publishing and clinical-trial workflows. I’m an inventor on nine US patent filings, a two-time Oracle MVP, and a co-author of LREC research on temporal information access in Hindi.</p><p>I enjoy learning new things and putting them to work. Recent courses include Agentic AI (DeepLearning.AI), Agentic AI with LangChain and LangGraph (IBM), and Reinforcement Learning (IISc).</p></div>
    </section>
  </>;
}

function WorkPage() {
  return <Section number="01" title="Work" className="content-section"><ol className="timeline">{timeline.map((item) => <li className="timeline-row" key={`${item.company}-${item.period}`}><time>{item.period}</time><div><strong>{item.company}</strong>{item.positions ? <ol className="timeline-positions">{item.positions.map((position) => <li className="timeline-position" key={`${position.role}-${position.period}`}><div className="timeline-position-heading"><time>{position.period}</time><span>{position.role}</span></div><p className="timeline-detail">{position.detail}</p></li>)}</ol> : <><span>{item.role}</span><p className="timeline-detail">{item.detail}</p></>}</div></li>)}</ol></Section>;
}

const recommendations = [
  { name: "Vikas Agrawal", url: "https://www.linkedin.com/in/vikasagrawalresearch/", role: "Director of Data Science · Oracle Health and AI", date: "February 2, 2024", paragraphs: ["I have had the pleasure and privilege of working with Dipawesh for four years in a team of data scientists working on building multiple predictive applications. The first thing that struck me about Dipawesh was his down-to-earth, cheerful, matter-of-fact helpful nature - going out of the way to ensure that the team's goals were accomplished. Whenever I approached him with a conundrum, even if he already had plenty to do (which is what happens to colleagues who are really good at what they do), Dipawesh would find a way to help. This deeper and broader approach made him create a common framework of libraries for our prediction apps that all except the few earliest apps use. Conceiving such a library and making it stable enough to work through several releases and apps, stands as a solid testimony to the quality of Dipawesh's design and coding strengths. And come to think of it, this is the icing on top of his day job of creating multiple apps in ERP, HCM, SCM, including resolving issues with Apache Spark, with scaling, and finding ML solutions to customer problems. The dependability of Dipawesh has been such that when QA finds a bug in his code, there is a high chance that it is not. Highly recommended to teams that like careful work and quiet humility!"] },
  { name: "Praneeth S.", url: "https://www.linkedin.com/in/praneethms/", role: "AI Associate Principal", date: "February 7, 2024", paragraphs: ["Dipawesh is a quick learner and had good experience in NLP and data science fields. He has demonstrated these skills(embeddings, LLMs, etc) in the NLP related apps he has developed during his work. On the engineering side as well, he has expertise in spark ecosystem which is an added advantage. He thinks of a problem in multiple dimensions and arrives at the optimal solution. He is an asset to any data science team."] },
  { name: "Karthik Bangalore Mani", url: "https://www.linkedin.com/in/karthikbangalore/", role: "Senior colleague at Oracle", date: "September 16, 2026", paragraphs: ["Dipawesh brings a rare combination of exceptional software engineering skills, deep machine learning expertise, and technical leadership, backed by a tremendous work ethic.", "At Oracle, he architected and led the orchestration of AI Concierge, a flagship Generative AI product within Oracle Fusion Data Intelligence. His contributions included critical capabilities around zero down time and database cleanup, as well as production-grade code correction and graph-based RAG systems that received strong feedback from customers and senior leadership. He also introduced Generative AI methods to improve result precision across multiple use cases.", "For customer collections risk prediction, Dipawesh introduced PySpark to the team, built Spark-based model training and scoring pipelines, and established best practices for using PySpark ML pipelines.", "His work on profile matching demonstrated both technical depth and foresight. He applied NLP and embedding-based techniques to match profiles against job descriptions, using subword embeddings when they were still relatively new. He also built a reusable, large-scale distributed vector search utility that went on to support multiple predictive applications at Oracle.", "Beyond individual products, Dipawesh made the entire team more effective. His prediction library provided well-organized, easy-to-use utilities that simplified fellow data scientists' work and shortened development cycles for predictive applications.", "What particularly stands out is the thoughtfulness he brings to every problem. Dipawesh approaches requirements with curiosity and rigor, asks insightful questions, and works collaboratively to refine the approach and arrive at the right solution. His commitment to getting things right—and helping those around him do the same—has consistently raised the bar for the team.", "If you're looking for someone you can count on to build and deploy production-grade generative AI systems, Dipawesh is your go-to person."] },
  { name: "Ritika S.", url: "https://www.linkedin.com/in/ritika001/", role: "Building at CombineHealth · ex-Oracle", date: "September 15, 2026", paragraphs: ["I had the opportunity to work closely with Dipawesh as my mentor on FDI AI Concierge. We collaborated on several important features involving LLMs, search, and vector retrieval, including integrating NetSuite as a new source into the product. Our discussions helped shape stronger, more scalable solutions for an enterprise AI product.", "Dipawesh has an exceptional ability to anticipate edge cases, translate complex ideas into scalable feature designs. He was always generous with his time – guiding me through design decisions, challenging assumptions constructively, and helping me think more deeply about both the technical and product sides of a solution. ", "I’m grateful for his mentorship and have learned a great deal from him about sound engineering practices and designing scalable systems. He also helped me understand how individual technical choices can affect the entire end-to-end pipeline. Working with Dipawesh was a genuinely valuable learning experience, and I’ll continue to carry his thoughtful approach to problem-solving in my work."] },
  { name: "Madhuri Jadhav", url: "https://www.linkedin.com/in/madhuri-jadhav-3313315a/", role: "Data Scientist", date: "July 30, 2021", paragraphs: ["Dipawesh is one of the most dedicated professionals i have worked with and awesome mind full of innovative ideas to brainstorm with. He is proficient in data science whether is it classical machine learning algorithms or the latest cutting-edge deep learning techniques. Along with his technical expertise, he has a good business acumen as well which helped in understanding and transforming the business requirements into sustainable and scalable ML/DL Solutions."] },
];

function TestimonialsPage() {
  return <Section number="01" title="Voices" className="content-section testimonials-page"><div className="recommendations-grid">{recommendations.map((item) => <article className="recommendation-card" key={item.name}><div className="recommendation-byline"><div><h3><a href={item.url} target="_blank" rel="noreferrer">{item.name} ↗</a></h3><p>{item.role}</p></div><time>{item.date}</time></div><blockquote className="recommendation-full">{item.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}</blockquote></article>)}</div></Section>;
}

function ProjectsPage() {
  return <Section number="01" title="Projects" className="content-section"><ol className="project-list">{projects.map((project) => <li className="project-row" key={project.number}><span className="project-number">{project.number}</span><div className="project-copy"><h2>{project.title}</h2><p>{project.summary}</p>{project.outcomes && <ul className="project-outcomes">{project.outcomes.map((outcome) => <li key={outcome}>{outcome}</li>)}</ul>}{project.link && <ExternalLink href={project.link} className="project-link">{project.linkLabel}</ExternalLink>}</div>{project.link && <span className="project-arrow" aria-hidden="true">↗</span>}</li>)}</ol></Section>;
}

function LearningPage() {
  return <Section number="01" title="Learning" className="content-section"><div className="learning-details"><h2>Current focus</h2><p className="learning-focus">Agentic AI · LangChain &amp; LangGraph · RAG evaluation · Reinforcement learning</p><h2>Courses</h2><ul className="course-list">{courses.map((course) => <li key={course}>{course}</li>)}</ul></div></Section>;
}

function AchievementsPage() {
  return <Section number="01" title="Achievements" className="content-section"><div className="more-list"><p><strong>U.S. patents</strong><span>Nine filings: two granted, four published, and three pending publication. The work includes profile matching and upskilling recommendations.</span></p><p><strong>Oracle Most Valued Player</strong><span>Recognized twice, in March 2021 and December 2024.</span></p><p><strong>LREC 2016 research</strong><span>Co-authored research on temporal information access in Hindi and the Tempo-HindiWordNet resource.</span></p><div className="more-list-block"><strong>Academic milestones</strong><ul className="achievement-bullets"><li>Selected for PhD study in NLP at IIT Bombay</li><li>99.05 percentile in GATE 2014</li><li>Qualified UGC NET 2017</li><li>First place at the GIAN NLP Workshop, IIT Patna</li></ul></div></div></Section>;
}

function PapersPage() {
  return <Section number="01" title="Technical Papers" className="content-section"><ol className="project-list"><li className="project-row"><span className="project-number">01</span><div className="project-copy"><h2>Building Tempo-HindiWordNet: A resource for effective temporal information access in Hindi</h2><p>Dipawesh Pawar, Mohammed Hasanuzzaman, and Asif Ekbal · LREC 2016. The paper describes a Hindi WordNet resource that annotates word senses by temporal dimensions to support temporal information access.</p><ExternalLink href="https://aclanthology.org/L16-1595/" className="project-link">Read the paper in ACL Anthology</ExternalLink></div><span className="project-arrow" aria-hidden="true">↗</span></li></ol></Section>;
}

function BlogsPage() {
  return <Section number="01" title="Blogs" className="content-section">
    <div className="reading-list">
      <ol className="project-list">
        <li className="project-row">
          <span className="project-number">01</span>
          <div className="project-copy">
            <h2>Relational Deep Learning</h2>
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
  return <section className="contact-section page-width content-section"><h2>Have a problem worth making simpler?</h2><p>I’m open to thoughtful conversations, collaborations, and new challenges in applied AI and data science.</p><div className="contact-links"><a className="contact-primary" href="mailto:dipaweshpawar@gmail.com">Email me <span aria-hidden="true">↗</span></a><ExternalLink href="https://www.linkedin.com/in/dipaweshpawar">LinkedIn</ExternalLink><ExternalLink href="https://github.com/pawardipawesh">GitHub</ExternalLink></div></section>;
}

const pageComponents = { "/": AboutPage, "/index.html": AboutPage, "/work.html": WorkPage, "/testimonials.html": TestimonialsPage, "/projects.html": ProjectsPage, "/learning.html": LearningPage, "/technical-papers.html": PapersPage, "/blogs.html": BlogsPage, "/achievements.html": AchievementsPage, "/contact.html": ContactPage };

export function App({ pathname: routePath } = {}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const path = routePath ?? (typeof window === "undefined" ? "/" : window.location.pathname);
  const { title: pageTitle } = pages[path] ?? pages["/"];
  const Page = pageComponents[path] ?? AboutPage;

  return <div className="site-shell">
    <header className="site-header">
      <a className="brand" href="/" aria-label="Dipawesh Pawar, home">Dipawesh Pawar</a>
      <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="site-navigation" onClick={() => setMenuOpen((open) => !open)}><span>{menuOpen ? "Close" : "Menu"}</span><span className={`menu-mark ${menuOpen ? "is-open" : ""}`} aria-hidden="true"><i /><i /></span></button>
      <nav id="site-navigation" className={`site-nav ${menuOpen ? "is-open" : ""}`} aria-label="Main navigation">
        {navLinks.map(([label, href]) => <a key={href} href={href} aria-current={pageTitle === label ? "page" : undefined} onClick={() => setMenuOpen(false)}>{label}</a>)}
        <a className="nav-contact" href="/contact.html" aria-current={pageTitle === "Contact" ? "page" : undefined} onClick={() => setMenuOpen(false)}>Contact <span aria-hidden="true">↗</span></a>
      </nav>
    </header>
    <main>{path !== "/" && path !== "/index.html" && <h1 className="visually-hidden">{pageTitle}</h1>}{path === "/testimonials.html" && <div className="page-intro page-width"><a className="page-intro-link" href="https://www.linkedin.com/in/dipaweshpawar/details/recommendations/" target="_blank" rel="noreferrer">View recommendations on LinkedIn <span aria-hidden="true">↗</span></a></div>}<Page /></main>
    <footer className="site-footer page-width"><p>Dipawesh Pawar · Senior Principal Data Scientist</p><a href="#top" onClick={(event) => { event.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}>Back to top ↑</a></footer>
  </div>;
}
