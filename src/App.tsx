import { useEffect, useState, type MouseEvent } from 'react';
import Buddy from './components/Buddy';
import CaseStudy from './components/CaseStudy';
import { GitHubIcon, LinkedInIcon, MailIcon, ResumeIcon } from './components/LinkIcons';
import Desktop from './components/Desktop';
import Presence from './components/Presence';
import SpringyName from './components/SpringyName';
import { Experience, Projects } from './components/Timeline';
import { LINKS, PROJECTS, type Project } from './data';
import { say } from './say';

const HI = ['hi! hire usman?', 'he builds AI teammates', 'try dragging the M', 'ok bye 👋'];

// Follows the system theme; the button overrides it for this visit only.
function ThemeButton() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'));
  useEffect(() => {
    const os = matchMedia('(prefers-color-scheme: dark)');
    const sync = () => setDark(os.matches);
    os.addEventListener('change', sync);
    return () => os.removeEventListener('change', sync);
  }, []);
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
  }, [dark]);
  const toggle = () => setDark((d) => !d);
  return (
    <button type="button" role="switch" aria-checked={dark} aria-label="Dark mode" onClick={toggle}>
      <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
        {dark ? <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" /></> : <path d="M20.6 14A9 9 0 0 1 10 3.4 9 9 0 1 0 20.6 14Z" />}
      </svg>
    </button>
  );
}

export default function App() {
  // Shared links like /#clarityhero open that case study.
  const [open, setOpen] = useState<Project | null>(() => PROJECTS.find((p) => `#${p.id}` === location.hash) ?? null);
  const show = (p: Project) => {
    setOpen(p);
    say('main', p.say);
    history.replaceState(null, '', `#${p.id}`);
  };
  const close = () => {
    setOpen(null);
    history.replaceState(null, '', location.pathname + location.search);
  };
  const caseLink = (id: string) => ({
    href: `#${id}`,
    onClick: (e: MouseEvent) => {
      e.preventDefault();
      show(PROJECTS.find((p) => p.id === id)!);
    },
  });

  return (
    <main data-living id="top">
      <nav className="bar" aria-label="Main">
        <a className="brand" href="#top" aria-label="Usman"><Buddy id="mark" /><span>Usman</span></a>
        <a href="#projects">Projects</a>
        <a href="#experience">Experience</a>
        <a className="resume" href={LINKS.resume}><ResumeIcon />Résumé ↗</a>
        <ThemeButton />
      </nav>
      <header className="hero">
        <div data-keep>
          <p className="meta availability"><span />Open to work</p>
          <SpringyName />
          <p className="tagline">Software &amp; AI Engineer</p>
          <p className="bio">
            I build <a {...caseLink('ai-teammates')}>agents with their own computers</a>,{' '}
            <a {...caseLink('clarityhero')}>AI briefing pipelines</a> and full-stack products. Currently at{' '}
            <a href="https://ripeseed.io">RipeSeed</a> in Lahore.
          </p>
          <nav className="links" aria-label="Links">
            <a className="action" href={`mailto:${LINKS.email}`}><MailIcon />Get in touch</a>
            <a href={LINKS.github} aria-label="GitHub"><GitHubIcon /><span>GitHub</span></a>
            <a href={LINKS.linkedin} aria-label="LinkedIn"><LinkedInIcon /><span>LinkedIn</span></a>
          </nav>
        </div>
        <Desktop lines={HI} />
      </header>

      <Projects onOpen={show} />
      <Experience />
      <section className="contact">
        <h2>Let’s talk.<Buddy id="bye" /></h2>
        <a className="action" href={`mailto:${LINKS.email}`}><MailIcon />Get in touch</a>
        <Presence />
      </section>
      <footer className="meta">
        <span>© {new Date().getFullYear()} Muhammad Usman</span>
        <a href="#top">Back to top ↑</a>
      </footer>

      <CaseStudy project={open} onClose={close} />
    </main>
  );
}
