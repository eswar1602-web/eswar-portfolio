import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Menu, X } from 'lucide-react';
import './style.css';

const PROFILE = {
  name: 'Eswar Sai Teja',
  headline: 'AI/ML Engineer & Software Developer',
  email: 'eswarg1602@gmail.com',
  github: 'https://github.com/eswar1602-web',
  linkedin: 'https://www.linkedin.com/in/eswar-sai-teja-gundumogula-b95804356',
  university: 'Manav Rachna University',
  degree: 'B.Tech in Computer Science and Engineering (AI and ML)',
  period: 'Aug 2024 to present',
  resume: '/Eswar-Resume.docx', // file lives in public/ so Vite ships it
};

const projects = [
  {
    number: '01', name: 'GraphSentinel', category: 'AI and cybersecurity',
    description: 'A graph-based network threat detection project exploring how device relationships and communication patterns can help identify suspicious activity.',
    stack: ['Python', 'PyTorch Geometric', 'GraphSAGE', 'Network Security'],
    href: '', status: 'Details coming soon'
  },
  {
    number: '02', name: 'Seekora', category: 'NLP and semantic search',
    description: 'An intelligent document discovery system that extracts content, creates semantic embeddings, and helps users retrieve relevant information from their files.',
    stack: ['Python', 'FastAPI', 'Sentence Transformers', 'PyMuPDF', 'Tesseract OCR'],
    href: 'https://github.com/diveshreddy-ece/Seekora', status: 'Source repository'
  },
  {
    number: '03', name: 'Building Damage Classifier', category: 'Deep learning and computer vision',
    description: 'A deep learning image-classification model using PyTorch and ResNet to classify building damage severity and support post-disaster assessment.',
    stack: ['Python', 'PyTorch', 'ResNet', 'Image Classification'],
    href: '', status: 'Details coming soon'
  },
  {
    number: '04', name: 'Customer Segmentation and LTV', category: 'Machine learning and analytics',
    description: 'A machine learning workflow that studies customer purchasing behavior, identifies valuable customer segments, and predicts Lifetime Value.',
    stack: ['Python', 'Pandas', 'NumPy', 'Scikit-learn'],
    href: '', status: 'Details coming soon'
  },
];

const skills = [
  { title: 'Programming', items: ['Python', 'Java', 'C'] },
  { title: 'AI and machine learning', items: ['Machine Learning', 'Deep Learning', 'Computer Vision', 'Artificial Neural Networks', 'Data Analytics'] },
  { title: 'Libraries and frameworks', items: ['NumPy', 'Pandas', 'Scikit-learn', 'PyTorch', 'TensorFlow / Keras', 'OpenCV'] },
  { title: 'Core CS and tools', items: ['Data Structures & Algorithms', 'OOP', 'DBMS', 'Git', 'GitHub', 'VS Code'] },
];

const journey = [
  { date: 'Jun 2026 to Jul 2026', type: 'Internship, virtual programme', title: 'Data Science Virtual Internship', org: 'Decode Labs', detail: 'A virtual internship programme in the data science domain.' },
  { date: PROFILE.period, type: 'Education', title: PROFILE.university, org: PROFILE.degree, detail: 'Faridabad, Haryana, India' },
  { date: 'Jul 2022 to May 2024', type: 'Senior secondary', title: 'Tirumala Junior College', org: 'Class XII, 95.8%', detail: 'Bhimavaram, Andhra Pradesh' },
];

function Navbar() {
  const [open, setOpen] = useState(false);
  const links = [['About','#about'],['Skills','#skills'],['Projects','#projects'],['Experience','#experience'],['Contact','#contact']];
  return (
    <header className="nav-wrap proof">
      <nav className="navbar container" aria-label="Primary">
        <a className="wordmark" href="#home" aria-label="Eswar Sai Teja, home">{PROFILE.name}</a>
        <div id="primary-nav" className={`nav-links ${open ? 'nav-open' : ''}`}>
          {links.map(([label, href]) => <a key={href} href={href} onClick={()=>setOpen(false)}>{label}</a>)}
          <a className="btn btn--quiet nav-resume" href={PROFILE.resume} download>Resume</a>
        </div>
        <button type="button" className="menu-toggle" onClick={()=>setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="primary-nav">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero proof" id="home">
      <div className="container stage">
        <div className="intro">
          <h1>Curious mind.<br />Builder by nature.</h1>
          <p className="lead">I’m <strong>{PROFILE.name}</strong>, a third-year B.Tech student in AI and ML.</p>
          <div className="hero-actions">
            <a className="btn btn--primary" href="#projects">Explore my work</a>
            <a className="text-link" href="#contact">Let’s connect</a>
          </div>
        </div>
        <figure className="portrait crop">
          <img src="/images/eswar-profile.jpg" width="719" height="1600" alt="Portrait of Eswar Sai Teja" fetchpriority="high" />
        </figure>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="section about" id="about" data-reveal>
      <div className="container about-grid">
        <h2 className="statement">I like understanding how things work, then finding ways to make them work better.</h2>
        <div className="about-copy">
          <p>I’m a third-year B.Tech student at {PROFILE.university}, studying Computer Science and Engineering with a specialisation in AI and ML.</p>
          <p>My interests span machine learning, deep learning, computer vision, and software development. I learn by building, experimenting with ideas, and turning technical concepts into practical projects.</p>
          <a href="#contact" className="text-link">Have a project in mind? Let’s talk</a>
        </div>
        <dl className="facts">
          <div><dt>Education</dt><dd>{PROFILE.university}</dd><dd className="muted">B.Tech, CSE (AI and ML)</dd></div>
          <div><dt>Focus</dt><dd>AI and software</dd><dd className="muted">Learning through hands-on work</dd></div>
          <div><dt>Approach</dt><dd>Curiosity first</dd><dd className="muted">Build, test, improve</dd></div>
        </dl>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="section band skills" id="skills" data-reveal>
      <div className="container">
        <h2>The toolkit</h2>
        <div className="skills-grid">
          {skills.map(({ title, items }) => (
            <div className="skill" key={title}>
              <h3>{title}</h3>
              <ul>{items.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section className="section projects" id="projects" data-reveal>
      <div className="container">
        <div className="head-split">
          <h2>Things I’ve built</h2>
          <p className="lead">Four projects across AI, cybersecurity, language technology, computer vision and analytics.</p>
        </div>
        <ol className="index">
          {projects.map((p) => (
            <li className="index-row" key={p.number}>
              <span className="index-num num">{p.number}</span>
              <div className="index-name">
                <h3>{p.name}</h3>
                <small>{p.category}</small>
              </div>
              <p className="index-desc">{p.description}</p>
              <p className="index-stack">{p.stack.join(', ')}</p>
              <div className="index-link">
                {p.href
                  ? <a className="text-link" href={p.href} target="_blank" rel="noreferrer" aria-label={`Open ${p.name} source repository`}>Repository</a>
                  : <small className="muted">{p.status}</small>}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="section band experience" id="experience" data-reveal>
      <div className="container exp-grid">
        <h2>The journey so far</h2>
        <ol className="timeline">
          {journey.map((j) => (
            <li className="timeline-row" key={j.title}>
              <small className="timeline-date num">{j.date}</small>
              <div>
                <small className="muted">{j.type}</small>
                <h3>{j.title}</h3>
                <p>{j.org}</p>
                <small className="muted">{j.detail}</small>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact" id="contact" data-reveal>
      <div className="container contact-inner">
        <h2>Have an idea?<br />Let’s talk.</h2>
        <p className="lead">Based in India and open to internship opportunities.</p>
        <a className="contact-email" href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
        <div className="contact-bottom">
          <div className="contact-socials">
            <a href={PROFILE.github} target="_blank" rel="noreferrer">GitHub</a>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={`mailto:${PROFILE.email}`}>Email</a>
          </div>
          <a className="back-top" href="#home">Back to top</a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <a className="wordmark" href="#home">{PROFILE.name}</a>
        <small>Designed and built by {PROFILE.name}</small>
        <small>© 2026</small>
      </div>
    </footer>
  );
}

function App() {
  useEffect(() => {
    const els = document.querySelectorAll('[data-reveal]');
    if (!('IntersectionObserver' in window)) { els.forEach((el) => el.classList.add('is-in')); return; }
    const obs = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); obs.unobserve(e.target); } }), { rootMargin: '0px 0px -10% 0px' });
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Navbar />
      <main id="main"><Hero /><About /><Skills /><Projects /><Experience /><Contact /></main>
      <Footer />
    </>
  );
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
