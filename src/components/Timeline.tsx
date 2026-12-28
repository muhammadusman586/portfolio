import { useState } from 'react';
import { ROLES } from '../data';

export function About() {
  return (
    <section className="scene" id="about">
      <div className="spread profile">
        <div className="portrait">
          <img src="/images/Usman.jpg" alt="Muhammad Usman" />
        </div>
        <div className="inscription">
          <p className="meta accent">Lahore, Pakistan</p>
          <h2>About me</h2>
          <p>I’m Usman, a software engineer at <a href="https://ripeseed.io">RipeSeed</a>. I build AI agents with their own computers and tools that turn business data into daily briefings.</p>
          <p>My work spans AI, integrations and full-stack development.</p>
        </div>
      </div>
    </section>
  );
}

export function Experience() {
  const [role, setRole] = useState(ROLES[0]);
  return (
    <section className="scene" id="experience">
      <div className="spread career">
        <div className="inscription">
          <h2>Experience</h2>
          <div role="group" aria-label="Experience milestones" className="milestones">
            {ROLES.map(item => (
              <button key={item.id} aria-pressed={role === item} onClick={() => setRole(item)}>
                <img src={item.logo} alt="" width="32" height="32" />
                {item.org}
              </button>
            ))}
          </div>
        </div>
        <div className="record" aria-live="polite">
          <div key={role.id}>
            <p className="meta accent">{role.when} · {role.where}</p>
            <h3>{role.title}</h3>
            <ul>{role.bullets.map(text => <li key={text}>{text}</li>)}</ul>
          </div>
        </div>
      </div>
    </section>
  );
}
