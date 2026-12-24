import React from "react";
import CareerMap from "./CareerMap";
import Game from "./Game";
import { experience, links, projects } from "./data";

const External = ({ href, children, ...rest }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>
    {children}
  </a>
);

const Home = () => (
  <>
    <header className="hero">
      <div className="wrap">
        <div className="intro">
          <div className="intro-text">
            <h1>Nicholas Bindela</h1>
            <p className="lede">
              I’m an engineer in New York, putting AI into production at Ode
              with Anthropic. I recently completed my M.S. in Computer Science
              at Columbia University, concentrating in machine learning. Before
              Ode, I co-founded Silhouet and was a software engineer at Chewy.
            </p>
            <nav className="actions" aria-label="Profile links">
              <External href={links.resume} className="button">
                View resume
              </External>
              <External href={links.linkedin}>LinkedIn</External>
              <External href={links.github}>GitHub</External>
            </nav>
          </div>
          <img
            src={`${process.env.PUBLIC_URL}/headshot.jpg`}
            alt="Nicholas Bindela on a New York street at golden hour"
            width="631"
            height="660"
          />
        </div>
        <CareerMap />
      </div>
    </header>

    <main>
      <section className="wrap" aria-labelledby="experience-title">
        <h2 id="experience-title">Experience</h2>
        <ol className="roles">
          {experience.map((role) => (
            <li key={role.id} id={role.id} className={`role ${role.line}`}>
              <div>
                <h3>
                  {role.url ? (
                    <External href={role.url}>{role.org}</External>
                  ) : (
                    role.org
                  )}
                </h3>
                {role.formerly && <p className="formerly">{role.formerly}</p>}
                <p className="dates">{role.dates}</p>
              </div>
              <div>
                <p className="title">{role.role}</p>
                <p>{role.text}</p>
                {role.more && (
                  <p>
                    <External href={role.more.url}>{role.more.label}</External>
                  </p>
                )}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <Game />

      <section className="wrap" aria-labelledby="projects-title">
        <h2 id="projects-title">Projects</h2>
        <ul className="projects">
          {projects.map((project) => (
            <li key={project.title}>
              <h3>
                <External href={project.url}>{project.title}</External>
              </h3>
              <p>{project.text}</p>
              <p className="tools">{project.tools}</p>
            </li>
          ))}
        </ul>
      </section>
    </main>

    <footer>
      <div className="wrap">
        <p>Want to talk? Send me a message.</p>
        <nav className="actions" aria-label="Contact links">
          <External href={links.linkedin} className="button">
            Message me on LinkedIn
          </External>
          <External href={links.github}>GitHub</External>
          <External href={links.resume}>Resume</External>
        </nav>
      </div>
    </footer>
  </>
);

export default Home;
