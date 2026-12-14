import Image from 'next/image';
import { ProjectWorkflow } from './project-workflow';
import { UbixChat } from './ubix-chat';

const github = 'https://github.com/ubaidhabib0';
const founderPortfolio = 'https://ubaid-habib.vercel.app/';
const linkedin = 'https://www.linkedin.com/in/ubaidhabib0';
const university = 'https://aust.edu.pk/';
const maps = 'https://www.google.com/maps/search/?api=1&query=Abbottabad+University+of+Science+and+Technology%2C+Havelian%2C+Pakistan';

const repositories = [
  ['Frontend', 'devguard-ai-frontend'],
  ['Backend', 'devguard-ai-backend'],
  ['Database', 'devguard-ai-database'],
];

function Wordmark() {
  return <><span className="brand-mark" aria-hidden="true" /><span>UBIX</span></>;
}

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="wrap header-inner">
          <a href="#home" className="wordmark" aria-label="UBIX home">
            <Image src="/ubaid-habib-professional.webp" width={36} height={36} alt="" className="brand-portrait" />
            <span>UBIX</span>
          </a>
          <nav aria-label="Main navigation">
            <a href="#about">About</a><a href="#projects">Projects</a><a href="#founder">Founder</a>
          </nav>
          <a className="header-contact" href="#contact">Contact <span aria-hidden="true">↗</span></a>
        </div>
      </header>

      <main id="main">
        <section className="hero wrap" id="home" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow">Unified Business Integration eXpress</p>
            <h1 id="hero-title">Software that connects <em>the pieces.</em></h1>
            <p className="hero-summary">UBIX is a software brand founded by Ubaid Habib. We build full-stack applications that connect interfaces, APIs, and data around practical workflows.</p>
            <div className="actions">
              <a className="button primary" href="#projects">Explore our projects <span aria-hidden="true">↘</span></a>
              <a className="button quiet" href="#about">What is UBIX?</a>
            </div>
          </div>
          <ProjectWorkflow />
        </section>

        <section className="about-block" id="about" aria-labelledby="about-title">
          <div className="wrap split">
            <div>
              <p className="eyebrow">About UBIX</p>
              <h2 id="about-title">From an idea to a working system.</h2>
            </div>
            <div>
              <p>UBIX stands for <strong>Unified Business Integration eXpress</strong>. It’s the brand under which Ubaid Habib develops software and shares the thinking behind it.</p>
              <dl className="principles">
                <div><dt>Interfaces</dt><dd>Dashboards and web experiences built around the user’s workflow.</dd></div>
                <div><dt>Integration</dt><dd>APIs and background services that connect the parts of an application.</dd></div>
                <div><dt>Data</dt><dd>Storage and reporting that keep records accessible and meaningful.</dd></div>
              </dl>
            </div>
          </div>
        </section>

        <section className="wrap projects" id="projects" aria-labelledby="projects-title">
          <div className="section-heading">
            <p className="eyebrow">Projects</p>
            <h2 id="projects-title">What UBIX is building</h2>
          </div>
          <article className="flagship">
            <div>
              <div className="project-labels"><span className="status">In development</span><span>Final-year project</span></div>
              <h3>DevGuard AI</h3>
              <p>DevGuard AI is being built under UBIX as Ubaid’s final-year project (FYP). It brings project submission, code assessment, and report review into one dashboard, with a history of previous assessments.</p>
              <div className="source-links" aria-label="DevGuard AI repositories">
                {repositories.map(([label, name]) => (
                  <a key={name} href={github + '/' + name}>{label} <span aria-hidden="true">↗</span></a>
                ))}
              </div>
            </div>
            <div className="stack">
              <h4>Project architecture</h4>
              <dl>
                <div><dt>Next.js</dt><dd>Dashboard and reports</dd></div>
                <div><dt>FastAPI</dt><dd>API and assessment workflow</dd></div>
                <div><dt>PostgreSQL</dt><dd>Accounts, assessments, and findings</dd></div>
              </dl>
            </div>
          </article>

          <aside className="pipeline" aria-labelledby="pipeline-title">
            <div>
              <h3 id="pipeline-title">More projects are underway</h3>
              <p>UBIX is also developing other software projects for future completion. Project details and progress updates will be shared as the work matures.</p>
            </div>
            <a href={founderPortfolio + '#projects'}>See the founder’s project portfolio <span aria-hidden="true">↗</span></a>
          </aside>
        </section>

        <section className="founder-block" id="founder" aria-labelledby="founder-title">
          <div className="wrap founder-layout">
            <div className="founder-photo">
              <Image src="/ubaid-habib-professional.webp" width={900} height={1125} alt="Ubaid Habib, founder of UBIX" sizes="(max-width: 740px) 92vw, 34vw" />
            </div>
            <div>
              <p className="eyebrow">Founder &amp; CEO</p>
              <h2 id="founder-title">Ubaid Habib</h2>
              <p className="founder-alias">Also known as Ubaid Ullah</p>
              <p>Ubaid is the founder and CEO of UBIX and studies Software Engineering at Abbottabad University of Science and Technology. His work connects responsive interfaces with backend services and databases, including DevGuard AI, his current final-year project.</p>
              <div className="campus">
                <strong>Abbottabad University of Science and Technology</strong>
                <address>Captain Akaash Rabbani Shaheed Road, Havelian, Abbottabad District, Khyber Pakhtunkhwa, Pakistan</address>
                <div className="inline-links"><a href={maps}>Open campus map ↗</a><a href={university}>University website ↗</a></div>
              </div>
            </div>
          </div>
        </section>

        <section className="wrap contact" id="contact" aria-labelledby="contact-title">
          <div>
            <p className="eyebrow">Contact UBIX</p>
            <h2 id="contact-title">Talk to the founder.</h2>
            <p>Reach out to discuss a project, collaborate, or ask about DevGuard AI.</p>
          </div>
          <div className="actions">
            <a className="button primary" href="mailto:ubaidhabiib@gmail.com?subject=UBIX%20inquiry">Email Ubaid <span aria-hidden="true">↗</span></a>
            <a className="button quiet" href={linkedin}>LinkedIn <span aria-hidden="true">↗</span></a>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap footer-inner">
          <a href="#home" className="wordmark" aria-label="UBIX home"><Wordmark /></a>
          <span>Unified Business Integration eXpress</span>
          <a href={github}>GitHub ↗</a>
        </div>
      </footer>
      <UbixChat />
    </>
  );
}
