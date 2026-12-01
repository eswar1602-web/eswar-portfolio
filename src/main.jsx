import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  Home, User, Code2, FolderOpen, GraduationCap, Mail, FileDown, Sun, Moon,
  Github, Linkedin, ArrowUpRight, Briefcase, Sparkles,
} from 'lucide-react';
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

const ROLES = ['AI/ML Engineer', 'Deep Learning Enthusiast', 'Problem Solver'];

const projects = [
  {
    number: '01', name: 'GraphSentinel', category: 'AI and cybersecurity',
    description: 'A graph-based network threat detection project exploring how device relationships and communication patterns can help identify suspicious activity.',
    stack: ['Python', 'PyTorch Geometric', 'GraphSAGE', 'Network Security'],
    href: '', status: 'Details coming soon', visual: 'graph'
  },
  {
    number: '02', name: 'Seekora', category: 'NLP and semantic search',
    description: 'An intelligent document discovery system that extracts content, creates semantic embeddings, and helps users retrieve relevant information from their files.',
    stack: ['Python', 'FastAPI', 'Sentence Transformers', 'PyMuPDF', 'Tesseract OCR'],
    href: 'https://github.com/diveshreddy-ece/Seekora', status: 'Source repository', visual: 'seekora'
  },
  {
    number: '03', name: 'Building Damage Classifier', category: 'Deep learning and computer vision',
    description: 'A deep learning image-classification model using PyTorch and ResNet to classify building damage severity and support post-disaster assessment.',
    stack: ['Python', 'PyTorch', 'ResNet', 'Image Classification'],
    href: '', status: 'Details coming soon', visual: 'building'
  },
  {
    number: '04', name: 'Customer Segmentation and LTV', category: 'Machine learning and analytics',
    description: 'A machine learning workflow that studies customer purchasing behavior, identifies valuable customer segments, and predicts Lifetime Value.',
    stack: ['Python', 'Pandas', 'NumPy', 'Scikit-learn'],
    href: '', status: 'Details coming soon', visual: 'customers'
  },
];

const skills = [
  { title: 'Programming', items: ['Python', 'Java', 'C'] },
  { title: 'AI and machine learning', items: ['Machine Learning', 'Deep Learning', 'Computer Vision', 'Artificial Neural Networks', 'Data Analytics'] },
  { title: 'Libraries and frameworks', items: ['NumPy', 'Pandas', 'Scikit-learn', 'PyTorch', 'TensorFlow / Keras', 'OpenCV'] },
  { title: 'Core CS and tools', items: ['Data Structures & Algorithms', 'OOP', 'DBMS', 'Git', 'GitHub', 'VS Code'] },
];
const ALL_SKILLS = skills.flatMap((s) => s.items);

const journey = [
  { date: 'Jun 2026 to Jul 2026', type: 'Internship', title: 'Data Science Virtual Internship', org: 'Decode Labs', detail: 'A virtual internship programme in the data science domain.', icon: Briefcase },
  { date: PROFILE.period, type: 'Education', title: PROFILE.university, org: PROFILE.degree, detail: 'Faridabad, Haryana, India', icon: GraduationCap },
  { date: 'Jul 2022 to May 2024', type: 'Senior secondary', title: 'Tirumala Junior College', org: 'Class XII, 95.8%', detail: 'Bhimavaram, Andhra Pradesh', icon: GraduationCap },
];

const DOCK = [
  ['home', 'Home', Home], ['about', 'About', User], ['skills', 'Tech stack', Code2],
  ['projects', 'Projects', FolderOpen], ['experience', 'Journey', GraduationCap], ['contact', 'Contact', Mail],
];

const prefersReducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/* ---------- small pieces ---------- */

function SectionTitle({ icon: Icon, children, aside }) {
  return (
    <div className="sec-head">
      <h2 className="sec-title"><Icon size={20} strokeWidth={1.8} aria-hidden="true" />{children}</h2>
      {aside && <span className="sec-aside">{aside}</span>}
    </div>
  );
}

function RoleBox() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const t = setInterval(() => setI((n) => (n + 1) % ROLES.length), 2600);
    return () => clearInterval(t);
  }, []);
  return (
    <span className="role-box" aria-live="polite">
      <span key={i} className="role-word">{ROLES[i]}</span>
      <i /><i /><i /><i />
    </span>
  );
}

function Banner() {
  const nodes = [[60,150],[150,70],[250,120],[360,55],[200,185],[320,170],[450,110],[540,60],[600,160],[470,30]];
  const edges = [[0,1],[1,2],[2,3],[1,4],[4,5],[2,5],[3,6],[5,6],[6,7],[6,8],[8,9],[5,9],[7,8],[0,4]];
  return (
    <div className="banner" aria-hidden="true">
      <svg viewBox="0 0 660 230" preserveAspectRatio="xMidYMid slice">
        <g className="b-edges">{edges.map(([a, b], k) => <line key={k} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} />)}</g>
        {nodes.map(([x, y], k) => <circle key={k} cx={x} cy={y} r={k === 6 ? 7 : 4} className={k === 6 ? 'b-hot' : 'b-node'} />)}
      </svg>
      <span className="banner-text">Curious mind. Builder by nature.</span>
    </div>
  );
}

/* ---------- project illustrations (decorative) ---------- */

const GRAPH_NODES = [[75,135],[155,55],[235,105],[335,45],[180,180],[280,185],[385,150]];
const SEARCH_RESULTS = [
  ['P', 'Project architecture overview.pdf', 'Relevant passage, page 4', '98'],
  ['W', 'Research notes, neural networks.docx', 'Relevant passage, section 2.1', '94'],
  ['P', 'Dataset documentation.pdf', 'Relevant passage, page 11', '89'],
];
const rand = (i, s) => { const x = Math.sin(i * 12.9898 + s * 78.233) * 43758.5453; return x - Math.floor(x); };

function ProjectVisual({ type }) {
  if (type === 'graph') return (
    <div className="visual visual-graph" aria-hidden="true">
      <svg viewBox="0 0 440 230">
        <g className="edges"><path d="M75 135 L155 55 L235 105 L335 45 M155 55 L180 180 L280 185 L335 45 M75 135 L180 180 L235 105 L385 150 M235 105 L280 185" /></g>
        {GRAPH_NODES.map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r="18" className="node-halo" /><circle cx={x} cy={y} r={i === 2 ? 12 : 7} className={i === 2 ? 'node-hot' : 'node'} /></g>)}
      </svg>
    </div>
  );
  if (type === 'seekora') return (
    <div className="visual visual-seekora" aria-hidden="true">
      <div className="search-card">
        <div className="search-field">Find information across your documents</div>
        {SEARCH_RESULTS.map(([icon, file, where, score]) => (
          <div className="search-result" key={file}>
            <span className="file-icon">{icon}</span>
            <div><b>{file}</b><small>{where}</small></div>
            <span className="match">{score}%</span>
          </div>
        ))}
      </div>
    </div>
  );
  if (type === 'building') return (
    <div className="visual visual-building" aria-hidden="true">
      <div className="skyline"><i className="t1" /><i className="t2" /><i className="t3" /><i className="t4" /></div>
      <div className="scan-box"><span>Damage: moderate</span></div>
    </div>
  );
  return (
    <div className="visual visual-customers" aria-hidden="true">
      <div className="chart-card">
        <div className="chart-head"><span>Customer value map</span><span>RFM and LTV</span></div>
        <div className="scatter">{Array.from({ length: 36 }, (_, i) => <i key={i} className={`dot dot-${i % 3}`} style={{ left: `${4 + rand(i, 1) * 90}%`, top: `${6 + rand(i, 2) * 84}%` }} />)}</div>
      </div>
    </div>
  );
}

/* ---------- sections ---------- */

function Profile() {
  return (
    <header className="profile" id="home">
      <Banner />
      <div className="profile-row">
        <div className="avatar"><img src="/images/eswar-profile.jpg" width="719" height="1600" alt="Portrait of Eswar Sai Teja" fetchpriority="high" /></div>
        <span className="status"><i aria-hidden="true" />Open to internships</span>
      </div>
      <h1 className="name">{PROFILE.name}</h1>
      <p className="role">I’m a <RoleBox /> <span className="amp">&amp;</span> Software Developer</p>
      <p className="bio">Third-year B.Tech CSE (AI &amp; ML) student at {PROFILE.university}. I like understanding how things work, then finding ways to make them work better.</p>
      <div className="socials">
        <a href={PROFILE.github} target="_blank" rel="noreferrer" aria-label="GitHub" data-tip="GitHub"><Github size={20} /></a>
        <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" data-tip="LinkedIn"><Linkedin size={20} /></a>
        <a href={`mailto:${PROFILE.email}`} aria-label="Email" data-tip="Email"><Mail size={20} /></a>
        <a href={PROFILE.resume} download aria-label="Download resume" data-tip="Resume"><FileDown size={20} /></a>
      </div>
      <div className="cta-row">
        <a className="btn btn-solid" href="#projects">Explore my work</a>
        <a className="btn btn-ghost" href="#contact">Let’s connect</a>
      </div>
    </header>
  );
}

function About() {
  return (
    <section className="section" id="about" data-reveal>
      <SectionTitle icon={User}>About</SectionTitle>
      <div className="prose">
        <p>I’m a third-year B.Tech student at {PROFILE.university}, studying Computer Science and Engineering with a specialisation in AI and ML.</p>
        <p>My interests span machine learning, deep learning, computer vision, and software development. I enjoy learning by building, experimenting with ideas, and turning technical concepts into practical projects.</p>
      </div>
      <dl className="facts">
        <div><dt>Education</dt><dd>{PROFILE.university}</dd></div>
        <div><dt>Focus</dt><dd>AI + Software</dd></div>
        <div><dt>Approach</dt><dd>Build, test, improve</dd></div>
      </dl>
    </section>
  );
}

function Skills() {
  const row = [...ALL_SKILLS, ...ALL_SKILLS];
  return (
    <section className="section" id="skills" data-reveal>
      <SectionTitle icon={Code2}>Tech Stack</SectionTitle>
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">{row.map((s, k) => <span className="chip" key={k}><i />{s}</span>)}</div>
      </div>
      <div className="skill-grid">
        {skills.map(({ title, items }) => (
          <div className="skill-card" key={title}>
            <h3>{title}</h3>
            <ul>{items.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section className="section" id="projects" data-reveal>
      <SectionTitle icon={FolderOpen} aside="Selected work">Projects</SectionTitle>
      <ol className="project-grid">
        {projects.map((p) => (
          <li className="project-card" key={p.number}>
            <ProjectVisual type={p.visual} />
            <div className="project-body">
              <span className="project-cat">{p.category}</span>
              <h3>{p.name}</h3>
              <p>{p.description}</p>
              <ul className="tags">{p.stack.map((t) => <li key={t}>{t}</li>)}</ul>
              <div className="project-foot">
                {p.href
                  ? <a className="link" href={p.href} target="_blank" rel="noreferrer" aria-label={`Open ${p.name} source repository`}>View repository <ArrowUpRight size={15} aria-hidden="true" /></a>
                  : <span className="soon">{p.status}</span>}
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Experience() {
  return (
    <section className="section" id="experience" data-reveal>
      <SectionTitle icon={GraduationCap}>Journey</SectionTitle>
      <ol className="timeline">
        {journey.map(({ icon: Icon, ...j }) => (
          <li key={j.title}>
            <span className="t-dot"><Icon size={15} aria-hidden="true" /></span>
            <div className="t-body">
              <div className="t-top"><h3>{j.title}</h3><span className="t-date">{j.date}</span></div>
              <p className="t-org">{j.org}</p>
              <p className="t-detail">{j.type}. {j.detail}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Contact() {
  const explore = [['About', '#about'], ['Tech stack', '#skills'], ['Projects', '#projects'], ['Journey', '#experience']];
  return (
    <footer className="contact" id="contact">
      <div className="wrap">
        <div className="talk">
          <div>
            <span className="talk-label">Have a project in mind?</span>
            <a className="talk-big" href={`mailto:${PROFILE.email}`}>Let’s talk <ArrowUpRight aria-hidden="true" /></a>
            <a className="talk-mail" href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
          </div>
          <p className="talk-note">Based in India and open to internship opportunities in AI, ML and software development.</p>
        </div>
        <div className="foot-cols">
          <nav aria-label="Explore">
            <span className="foot-label">Explore</span>
            <div className="foot-links">
              {explore.map(([l, h]) => <a key={h} href={h}>{l}</a>)}
              <a href={PROFILE.resume} download>Resume</a>
            </div>
          </nav>
          <div>
            <span className="foot-label">Elsewhere</span>
            <div className="foot-icons">
              <a href={PROFILE.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18} /></a>
              <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a>
              <a href={`mailto:${PROFILE.email}`} aria-label="Email"><Mail size={18} /></a>
            </div>
          </div>
        </div>
        <div className="foot-bottom">
          <span>© 2026 {PROFILE.name}</span>
          <a href="#home">Back to top</a>
        </div>
      </div>
    </footer>
  );
}

function Dock({ active, theme, onTheme }) {
  return (
    <nav className="dock" aria-label="Sections">
      {DOCK.map(([id, label, Icon]) => (
        <a key={id} href={`#${id}`} className={active === id ? 'is-active' : ''} aria-label={label} data-tip={label} aria-current={active === id ? 'true' : undefined}>
          <Icon size={19} strokeWidth={1.8} />
        </a>
      ))}
      <span className="dock-sep" aria-hidden="true" />
      <a href={PROFILE.resume} download aria-label="Download resume" data-tip="Resume"><FileDown size={19} strokeWidth={1.8} /></a>
      <button type="button" onClick={onTheme} aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'} data-tip={theme === 'dark' ? 'Light mode' : 'Dark mode'}>
        {theme === 'dark' ? <Sun size={19} strokeWidth={1.8} /> : <Moon size={19} strokeWidth={1.8} />}
      </button>
    </nav>
  );
}

function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark');
  const [active, setActive] = useState('home');

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    const reveal = document.querySelectorAll('[data-reveal]');
    const spy = DOCK.map(([id]) => document.getElementById(id)).filter(Boolean);
    if (!('IntersectionObserver' in window)) { reveal.forEach((el) => el.classList.add('is-in')); return; }
    const ro = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); ro.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    reveal.forEach((el) => ro.observe(el));
    const so = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); }), { rootMargin: '-45% 0px -50% 0px' });
    spy.forEach((el) => so.observe(el));
    return () => { ro.disconnect(); so.disconnect(); };
  }, []);

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <a className="monogram" href="#home" aria-label="Eswar Sai Teja, home">EST</a>
      <main id="main" className="wrap">
        <Profile />
        <About />
        <Skills />
        <Projects />
        <Experience />
      </main>
      <Contact />
      <Dock active={active} theme={theme} onTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))} />
    </>
  );
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
