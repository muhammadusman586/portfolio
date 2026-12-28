import { useEffect, useState } from 'react';
import { GitHubIcon, LinkedInIcon, MailIcon, ResumeIcon } from './components/LinkIcons';
import Presence from './components/Presence';
import { Landscape } from './components/Landscape';
import SpringyName from './components/SpringyName';
import Art from './components/Art';
import { Skills } from './components/Skills';
import { About, Experience } from './components/Timeline';
import { useLivingPage } from './living';
import { LINKS, PROJECTS } from './data';

import { setSound, disposeSound } from './ambience';

function ForestSound() {
  const [enabled, setEnabled] = useState(false);
  const [failed, setFailed] = useState(false);
  useEffect(() => () => disposeSound(), []);
  useEffect(() => {
    const visibility = () => { if (enabled) void setSound(!document.hidden) };
    document.addEventListener('visibilitychange', visibility);
    return () => document.removeEventListener('visibilitychange', visibility);
  }, [enabled]);
  return <button className="sound meta" type="button" aria-label={failed ? 'Sound unavailable' : 'Forest sounds'}
    aria-pressed={enabled} disabled={failed} onClick={async () => {
      try { await setSound(!enabled); setEnabled(!enabled) }
      catch { setFailed(true) }
    }}>
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 9h4l5-4v14l-5-4H3z"/>
      <path d={enabled ? 'M16 8q4 4 0 8M19 5q7 7 0 14' : 'M16 10l5 5m0-5-5 5'}/>
    </svg>
    <span>{failed ? 'Unavailable' : enabled ? 'Sound on' : 'Sound off'}</span>
  </button>;
}

function ThemeButton() {
  const [dark, setDark] = useState(true);
  useEffect(() => {
    document.documentElement.classList.toggle('day', !dark);
  }, [dark]);
  return (
    <button type="button" role="switch" aria-checked={dark} aria-label="Dark mode" onClick={() => setDark(!dark)}>
      {dark ? 'Light mode' : 'Dark mode'}
    </button>
  );
}

function SocialLinks() {
  return (
    <nav className="meta links" aria-label="Social and contact links">
      <a href={`mailto:${LINKS.email}`}><MailIcon /><span>Email</span></a>
      <a href={LINKS.github}><GitHubIcon /><span>GitHub</span></a>
      <a href={LINKS.linkedin}><LinkedInIcon /><span>LinkedIn</span></a>
      <a href={LINKS.resume}><ResumeIcon /><span>Résumé</span></a>
    </nav>
  );
}

function Projects() {
  return (
    <section id="projects" aria-label="Projects">
      {PROJECTS.map((project, index) => (
        <article className="scene project" id={project.id} key={project.id}>
          <div className="spread">
            <div className="preview"><div className="terminal meta" aria-hidden="true">Trail station / 0{index+1}<i /></div><Art art={project.art} title={project.title} /></div>
            <div>
              <p className="meta accent">{index < 2 ? 'Lakeside' : index < 5 ? 'Lantern bridge' : 'Pine trail'} · Stop 0{index + 1}</p>
              <h2>{project.title}</h2>
              <p>{project.caption}</p>
              <div className="actions meta">
                {project.links.map(link => (
                  <a href={link.href} key={link.href} aria-label={`${project.title} ${link.label}`}>{link.label} ↗</a>
                ))}
              </div>
            </div>
          </div>
          <nav aria-label={`${project.title} navigation`} className="pager meta">
            <a href={index ? '#' + PROJECTS[index - 1].id : '#skills'}>↑ {index ? 'Previous' : 'Skills'}</a>
            <a href={PROJECTS[index+1] ? '#' + PROJECTS[index+1].id : '#about'}>{PROJECTS[index+1] ? 'Next project' : 'About me'} ↓</a>
          </nav>
        </article>
      ))}
    </section>
  );
}

export default function App() {
  const root = useLivingPage();
  const [lit, setLit] = useState(true);
  return (
    <main data-living ref={root} id="top">
      <div className="dusk" aria-hidden="true"><Landscape /></div>
      <ForestSound />
      <header className="scene hero">
        <nav aria-label="Main">
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </nav>
        <div className="identity">
          <p className="meta"><span className="dot" />Open to work</p>
          <SpringyName />
          <p>Software &amp; AI Engineer <span>·</span> Lahore, PK</p>
          <SocialLinks />
        </div>
        <a className="explore meta" href="#skills">Explore skills · Follow the trail <span>↓</span></a>
      </header>
      <Skills />
      <Projects />
      <About />
      <Experience />
      <section className="scene outro" id="contact" data-lit={lit}>
        <button className="pager meta cabin-switch" aria-pressed={lit} onClick={() => setLit(!lit)}>
          Cabin lights {lit ? 'on' : 'off'}
        </button>
        <div className="contact">
          <h2><a href={`mailto:${LINKS.email}`}>Let’s talk.</a></h2>
          <SocialLinks />
          <Presence />
          <footer className="meta">
            <span>© {new Date().getFullYear()} Muhammad Usman</span>
            <ThemeButton />
            <a href="#top">Back to top ↑</a>
          </footer>
        </div>
      </section>
    </main>
  );
}
