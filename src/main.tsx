import { createRoot } from 'react-dom/client';
import { profile, project } from './data';
import './style.css';

const tools = [
  { name: 'Advanced Excel', mark: 'X', color: 'green' },
  { name: 'Tableau', mark: '+', color: 'rust' },
  { name: 'SQL', mark: 'SQL', color: 'blue' },
  { name: 'Python', mark: 'Py', color: 'gold' },
  { name: 'HTML', mark: 'HTML', color: 'rust' },
  { name: 'CSS', mark: 'CSS', color: 'sky' },
  { name: 'JavaScript', mark: 'JS', color: 'gold' },
  { name: 'PowerPoint', mark: 'P', color: 'rust' },
  { name: 'Word', mark: 'W', color: 'blue' },
];
const links = [
  ['about', 'About Me'],
  ['tools', 'Tools'],
  ['projects', 'My Projects'],
  ['contact', 'Contact Me'],
];

function App() {
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <header className="wrap" id="top">
      <nav aria-label="Main navigation">
        <a className="nameplate" href="#top">{profile.name}</a>
        <ul>{links.map(([id, label]) => <li key={id}><a href={'#' + id}>{label}</a></li>)}</ul>
      </nav>
    </header>

    <main id="main" tabIndex={-1}>
      <section className="hero wrap" aria-labelledby="hero-title">
        <div className="film-rings" aria-hidden="true">
          <div className="film-orbit"><span/><span/><span/><span/><span/><span/></div>
        </div>
        <h1 id="hero-title"><span className="signature">{profile.name}</span><span className="wordmark">portfolio</span></h1>
        <p>Data Analytics &amp; Business Intelligence</p>
      </section>

      <section id="about" className="about wrap" aria-labelledby="about-title">
        <figure className="portrait film-reveal">
          <img src={import.meta.env.BASE_URL + 'portrait-cutout.png'} width="1199" height="1312" alt="Akansha Sen wearing glasses and a black blazer" loading="lazy" decoding="async"/>
        </figure>
        <div className="film-reveal">
          <h2 id="about-title">About Me</h2>
          <p>{profile.about}</p>
        </div>
      </section>

      <section id="tools" className="tools wrap" aria-labelledby="tools-title">
        <h2 id="tools-title">Tools</h2>
        <ul className="film-reveal">{tools.map(tool => <li key={tool.name}>
          <span className={'tool-icon ' + tool.color} aria-hidden="true">{tool.mark}</span>
          {tool.name}
        </li>)}</ul>
      </section>

      <section id="projects" className="projects" aria-labelledby="projects-title">
        <div className="wrap">
          <h2 id="projects-title">My Projects</h2>
          <article className="project film-reveal">
            <div className="project-title">
              <p>Minor project · {project.period}</p>
              <h3>{project.title}</h3>
              <p>{project.organization}</p>
            </div>
            <div className="project-copy">
              <p>{project.description}</p>
              <p><strong>My role</strong> {project.role}</p>
              <p className="stack">{project.skills}</p>
            </div>
          </article>
        </div>
      </section>

      <section className="background wrap film-reveal" aria-label="Training and education">
        <div>
          <h2>Training &amp; Activities</h2>
          <ul className="training">
            {profile.training.map(item => <li key={item}>{item}</li>)}
            <li>International conference on interdisciplinary approaches to global challenges</li>
            <li>Inter-school badminton competition</li>
          </ul>
          <p className="detail">Interests include photography and travel.</p>
        </div>
        <div>
          <h2>Education</h2>
          <ol className="education-list">{profile.education.map(item => <li className="education" key={item.degree}>
            <h3>{item.degree}</h3>
            <p>{item.school.replace(" · RGPV", "\u00a0·\u00a0RGPV")}</p>
            <p className="detail">{item.detail}</p>
          </li>)}</ol>
        </div>
      </section>

      <section id="contact" className="contact" aria-labelledby="contact-title">
        <div className="wrap contact-inner film-reveal">
          <h2 id="contact-title">Let’s talk</h2>
          <div>
            <p>Open to entry-level Data Analyst and Business Intelligence roles.</p>
            <ul>
              <li><a href={'mailto:' + profile.email}>{profile.email}</a></li>
              <li><a href={profile.linkedin}>{profile.linkedin} <span aria-hidden="true">↗</span></a></li>
            </ul>
          </div>
        </div>
      </section>
    </main>
    <footer className="wrap"><span>© {new Date().getFullYear()} {profile.name}</span><a href="#top">Back to top ↑</a></footer>
  </>;
}

createRoot(document.getElementById('root')!).render(<App/>);

