import { Sculpture } from './sculpture';
import Image from 'next/image';
import { ProjectWorkflow } from './project-workflow';
import { UbixChat } from './ubix-chat';
import { leadership, services, publications, contactEmail } from './content';
import { InquiryForm } from './site-interactions';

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
            <Wordmark />
          </a>
          <nav aria-label="Main navigation">
            <a href="#projects">Projects</a><a href="#about">About</a><a href="#studio">Studio</a><a href="#leadership">Team</a><a href="/publishing">Publishing</a>
          </nav>
          <a className="header-contact" href="#contact">Contact <span aria-hidden="true">↗</span></a>
        </div>
      </header>

      <main id="main">
        <section className="hero wrap" id="home" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow">UBIX Software Studio</p>
            <h1 id="hero-title">Developer tools <em>&amp; security.</em></h1>
            <p className="hero-summary">We build software to explore codebases, assess projects and spot suspicious links. Read the source or try the tools yourself.</p>
            <div className="actions">
              <a className="button primary" href="#projects">Explore projects <span aria-hidden="true">↘</span></a>
              <a className="button quiet" href="#contact">Discuss a project</a>
            </div>
          </div>
          <Sculpture />
        </section>

        <section className="wrap projects" id="projects" aria-labelledby="projects-title">
          <div className="section-heading">
            <p className="eyebrow">Product portfolio</p>
            <h2 id="projects-title">Selected work</h2>
          </div>
          <article className="flagship repo" id="repomind">
            <div>
              <div className="project-labels"><span className="status">Completed</span>Developer tools</div>
              <h3>RepoMind AI</h3>
              <p>Explore a public GitHub repository and ask questions about its code. Follow each citation to the exact revision that informed the answer.</p>
              <div className="source-links">
                <a href="https://ubix-repomind-ai.vercel.app/">Try RepoMind ↗</a>
                <a href={github + '/ubix-repomind-ai'}>Source code ↗</a>
                <a href="https://ubix-repomind-ai.onrender.com/docs">API docs ↗</a>
              </div>
            </div>
            <div className="stack">
              <h4>How answers stay traceable</h4>
              <dl>
                <div><dt>Repository snapshot</dt><dd>Cache summaries in PostgreSQL and pin file links to a commit.</dd></div>
                <div><dt>Source selection</dt><dd>Retrieve a limited set of excerpts. This keeps the context small but can miss code elsewhere.</dd></div>
                <div><dt>Fallback</dt><dd>Show the matching source directly if generation is unavailable.</dd></div>
              </dl>
            </div>
          </article>
          <article className="flagship" id="devguard">
            <div>
              <div className="project-labels"><span className="status">In development</span><span>Final-year project</span></div>
              <h3>DevGuard AI</h3>
              <p>Submit a project and return to the dashboard to review its findings. A background worker processes queued assessments so the browser can leave the submission page.</p>
              <div className="source-links" aria-label="DevGuard AI repositories">
                <a href="https://devguard-ai-frontend-seven.vercel.app/">Try DevGuard ↗</a>
                {repositories.map(([label, name]) => (
                  <a key={name} href={github + '/' + name}>{label} <span aria-hidden="true">↗</span></a>
                ))}
              </div>
            </div>
            <ProjectWorkflow />
          </article>

          <article className="flagship second-project"><div><div className="project-labels"><span className="status">Development release</span><span>Cybersecurity</span></div><h3>UBIX Shield AI</h3><p>Screen links and messages locally before opening them. Shield AI explains risk signals and lets you decide whether to keep a history.</p><div className="source-links"><a href="https://ubix-shield-web.onrender.com/">Launch Shield AI</a><a href={github + '/shield-ai'}>Source code ↗</a><a href="https://ubix-shield-api-h2b6.onrender.com/docs">API docs ↗</a></div></div><div className="stack"><h4>Privacy by design</h4><dl><div><dt>Offline screening</dt><dd>The scanner checks text without opening the destination.</dd></div><div><dt>Optional history</dt><dd>Store up to 50 URL reports locally with only the origin and risk metadata.</dd></div><div><dt>Limits</dt><dd>A clean result cannot guarantee a link is safe.</dd></div></dl></div></article>

        </section>

        <section className="about-block" id="about" aria-labelledby="about-title">
          <div className="wrap split">
            <div>
              <p className="eyebrow">About UBIX</p>
              <h2 id="about-title">From an idea to a working system.</h2>
            </div>
            <div>
              <p>UBIX stands for <strong>Unified Business Integration eXpress</strong>. Our leadership team develops practical software, connects the pieces of digital products, and shares the thinking behind them through UBIX Publishing.</p>
              <dl className="principles">
                <div><dt>Interfaces</dt><dd>Dashboards and web experiences built around the user’s workflow.</dd></div>
                <div><dt>Integration</dt><dd>APIs and background services that connect the parts of an application.</dd></div>
                <div><dt>Data</dt><dd>Storage and reporting that keep records accessible and meaningful.</dd></div>
              </dl>
            </div>
          </div>
        </section>

        <section className="wrap services-section" id="studio" aria-labelledby="studio-title">
          <div className="section-heading"><p className="eyebrow">UBIX Studio</p><h2 id="studio-title">Work with UBIX</h2><p className="section-intro">Choose a service to see what to include in a project brief.</p></div>
          <div className="service-grid">{services.map(service => <article className="service-card" key={service.id}><h3>{service.title}</h3><p>{service.summary}</p><details><summary>Explore this service</summary><p>{service.detail}</p></details><a className="button quiet" href={service.id === 'publishing' ? '/publishing#contribute' : '#contact'}>{service.id === 'publishing' ? 'Propose a publication' : 'Discuss a project'}</a></article>)}</div>
        </section>

        <section className="leadership-block" id="leadership" aria-labelledby="leadership-title">
          <div className="wrap leadership-inner">
            <div className="section-heading"><p className="eyebrow">Our people</p><h2 id="leadership-title">The UBIX team</h2></div>
            <div className="team-grid">{leadership.map(member => <article className="team-card" key={member.id} id={member.id}>
              <div className="team-portrait">{member.photo ? <Image unoptimized loading="eager" src={member.photo} alt={`${member.name}, ${member.shortRole}`} width={900} height={900} sizes="160px" /> : <span className="initials" aria-hidden="true">{member.name.split(' ').map(word => word[0]).join('')}</span>}</div>
              <div className="team-copy"><span className="role-tag">{member.shortRole}</span><h3>{member.name}</h3>{member.alias && <p className="member-alias">{member.alias}</p>}<p className="member-title">{member.title}</p><p>{member.responsibilities}</p><div className="team-links"><a href={`mailto:${member.email || contactEmail}?subject=${encodeURIComponent(`UBIX inquiry — ${member.name} (${member.shortRole})`)}`}>{member.email ? 'Contact' : 'Contact via UBIX'}</a>{member.portfolio ? <a href={member.portfolio}>Portfolio</a> : null}{member.linkedin && <a href={member.linkedin}>LinkedIn</a>}
                {member.github && <a href={member.github}>GitHub</a>}</div></div>
            </article>)}</div>
          </div>
        </section>

        <section className="wrap publications-preview" id="publishing" aria-labelledby="publishing-title"><div className="section-heading"><p className="eyebrow">UBIX Publishing</p><h2 id="publishing-title">Engineering journal</h2><p className="section-intro">Design decisions, product notes and practical guides.</p></div><div className="publication-grid">{publications.slice(0,3).map(item => <article className="publication-preview-card" key={item.slug}><p className="eyebrow">{item.category}</p><h3>{item.title}</h3><p>{item.summary}</p><a href={`/publishing#${item.slug}`}>Read article</a></article>)}</div><div className="actions publication-actions"><a className="button primary" href="/publishing">Browse all publications</a><a className="button quiet" href="/publishing#contribute">Submit a proposal</a></div></section>

        <section className="founder-block" id="founder" aria-labelledby="founder-title">
          <div className="wrap founder-layout">
            <div className="founder-photo">
              <Image src="/ubaid-habib-professional.webp" width={900} height={1125} alt="Ubaid Habib, founder of UBIX" sizes="(max-width: 740px) 92vw, 34vw" />
            </div>
            <div>
              <p className="eyebrow">Founder &amp; CEO</p>
              <h2 id="founder-title">Ubaid Ullah</h2>
              <p className="founder-alias">Also known as Ubaid Habib</p>
              <p>Ubaid is the founder and CEO of UBIX and studies Software Engineering at Abbottabad University of Science and Technology. His work connects responsive interfaces with backend services and databases, including DevGuard AI, his current final-year project.</p>
              <div className="inline-links founder-links">
                <a href={founderPortfolio}>Portfolio ↗</a>
                <a href={linkedin}>LinkedIn ↗</a>
                <a href={github}>GitHub ↗</a>
              </div>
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
            <h2 id="contact-title">Let’s talk.</h2>
            <p>Tell us about your project, publication, or collaboration. Choose a member of our team and prepare an inquiry.</p>
          </div>
          <div className="contact-side"><InquiryForm /><div className="actions contact-direct"><a className="button quiet" href={`mailto:${contactEmail}?subject=UBIX%20inquiry`}>Email UBIX directly</a><a className="button quiet" href={linkedin}>Founder on LinkedIn</a></div></div>
        </section>
      </main>

      <footer>
        <div className="wrap footer-inner">
          <a href="#home" className="wordmark" aria-label="UBIX home"><Wordmark /></a>
          <span>Unified Business Integration eXpress</span>
          <a href="/publishing">Publishing</a><a href="#leadership">Team</a><a href={github}>GitHub</a>
        </div>
      </footer>
      <UbixChat />
    </>
  );
}
