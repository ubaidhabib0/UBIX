'use client';

import { useEffect, useRef, useState } from 'react';

const about = { label: 'About UBIX', href: '#about' };
const projects = { label: 'Explore projects', href: '#projects' };
const founder = { label: 'Meet the founder', href: '#founder' };
const team = { label: 'Meet the leadership team', href: '#leadership' };
const publishing = { label: 'Explore publishing', href: '/publishing' };
const studio = { label: 'Explore UBIX Studio', href: '#studio' };
const contact = { label: 'Contact UBIX', href: '#contact' };

const replies = {
  brand: {
    title: 'About UBIX',
    text: 'UBIX stands for Unified Business Integration eXpress. UBIX Studio connects user interfaces, APIs, and data around practical software products, and UBIX Publishing shares technical knowledge.',
    links: [about, studio, publishing],
  },
  team: { title: 'UBIX team', text: 'Ubaid Ullah (Ubaid Habib) is the Founder & CEO, Ubaidurrehman is the Co-Founder & CTO, Sher Ali is the Co-Founder & COO, and Samam Ahmad is the Co-Founder & CMO. Usama Mehmood leads product design and Shah Fahad leads technical publishing. Their responsibilities and available contacts are shown in the team section.', links: [team, contact] },
  publishing: { title: 'UBIX Publishing', text: 'Browse educational articles about engineering, digital safety and UBIX products. You can search, filter, read and share articles, or prepare a publication proposal.', links: [publishing, { label: 'Propose an article', href: '/publishing#contribute' }] },
  studio: { title: 'UBIX Studio', text: 'Explore software and web development, AI and cybersecurity, and content and publishing collaboration. Use the inquiry form to prepare a project proposal.', links: [studio, contact] },
  repo: { title: 'RepoMind AI', text: 'Explore a public GitHub repository and ask questions with links to the relevant source files at a specific commit.', links: [{ label: 'Open RepoMind', href: 'https://ubix-repomind-ai.vercel.app/' }, { label: 'View source', href: 'https://github.com/ubaidhabib0/ubix-repomind-ai' }] },
  shield: { title: 'UBIX Shield AI', text: 'Shield AI is a cybersecurity product developed under UBIX. Explore the public web application and source repository.', links: [{ label: 'Launch Shield AI', href: 'https://ubix-shield-web.onrender.com/' }, { label: 'Shield AI source', href: 'https://github.com/ubaidhabib0/shield-ai' }, projects] },
  devguard: {
    title: 'DevGuard AI',
    text: 'DevGuard AI is Ubaid’s final-year project, currently in development under UBIX. The dashboard is designed for submitting projects, reviewing assessment reports, and returning to earlier results.',
    links: [projects],
  },
  architecture: {
    title: 'DevGuard AI architecture',
    text: 'A Next.js dashboard lets users submit projects and review reports. A FastAPI service hands assessments to a background worker. PostgreSQL stores account, assessment, and finding records.',
    links: [projects],
  },
  code: {
    title: 'DevGuard AI source code',
    text: 'DevGuard AI’s frontend, backend, and database are in separate GitHub repositories.',
    links: [
      { label: 'Frontend source', href: 'https://github.com/ubaidhabib0/devguard-ai-frontend' },
      { label: 'Backend source', href: 'https://github.com/ubaidhabib0/devguard-ai-backend' },
      { label: 'Database source', href: 'https://github.com/ubaidhabib0/devguard-ai-database' },
    ],
  },
  timeline: {
    title: 'Project status',
    text: 'RepoMind AI is complete. DevGuard AI and Shield AI are available as development releases.',
    links: [projects, contact],
  },
  founder: {
    title: 'Ubaid Habib',
    text: 'Ubaid Habib, also known as Ubaid Ullah, is the founder and CEO of UBIX. He studies Software Engineering at Abbottabad University of Science and Technology.',
    links: [founder],
  },
  campus: {
    title: 'University campus',
    text: 'Abbottabad University of Science and Technology is in Havelian, Abbottabad District, Khyber Pakhtunkhwa, Pakistan. The founder section has the campus address and map link.',
    links: [founder],
  },
  contact: {
    title: 'Get in touch',
    text: 'Use the contact form to prepare a project, publishing or collaboration inquiry. You may select a leader or contact UBIX directly. Direct contacts and portfolios are shown where available.',
    links: [contact, team],
  },
};

const promptGroups = {
  general: ['What is UBIX?', 'Who is on the team?', 'Tell me about Shield AI', 'Explore publishing', 'How can I contact UBIX?'],
  project: ['How is it built?', 'Where is the source code?', 'When will it launch?'],
  founder: ['Who is on the team?', 'Where is the university?', 'How can I contact UBIX?'],
};

const greeting = { text: 'Hi! Ask me about UBIX Studio, our leadership, products, publications, or how to contact us.' };

function answer(question) {
  const query = question.toLowerCase().replace(/[\u2019]/g, "'");
  if (/\brepo\s*mind\b/.test(query)) return ['repo', 'project'];
  if (/\b(ubix shield|shield ai|shield)\b/.test(query)) return ['shield', 'project'];
  if (/\b(publish\w*|article\w*|publication\w*|editorial|contribute|content)\b/.test(query)) return ['publishing', 'general'];
  if (/\b(team|leadership|co.founder\w*|cto|coo|cmo|cgo|ubaidurrehman|sher ali|samam ahmad|usama|shah fahad|fahad)\b/.test(query)) return ['team', 'founder'];
  if (/\b(studio|services|hire|development services)\b/.test(query)) return ['studio', 'general'];
  if (/\b(contact|email|linkedin|collaborat\w+|reach|message|talk to)\b|get in touch/.test(query)) return ['contact', 'founder'];
  if (/\b(where|location|campus|address|map|havelian)\b/.test(query) && /\b(university|campus|aust|location|havelian|address)\b/.test(query)) return ['campus', 'founder'];
  if (/\b(when|release|launch|upcoming|future|status|roadmap|available|finished|done)\b/.test(query)) return ['timeline', 'project'];
  if (/\b(source|github|repositor\w+|repo)\b/.test(query)) return ['code', 'project'];
  if (/\b(architecture|stack|backend|frontend|database|fastapi|postgresql|python|next\.?js|built|worker)\b|how does (it|devguard) work/.test(query)) return ['architecture', 'project'];
  if (/\b(dev\s?guard|fyp|assessments?|projects?)\b|final.year/.test(query)) return ['devguard', 'project'];
  if (/\b(found\w+|ceo|ubaid|education|student|studies|university|aust)\b/.test(query)) return ['founder', 'founder'];
  if (/\b(ubix|unified|brand|company|service\w*)\b|what do you do/.test(query)) return ['brand', 'general'];
  return [null, 'general'];
}

export function UbixChat({leadership,projects}) {
  const owner=leadership.find(m=>m.id==='ubaid-ullah');
  const current = {...replies,
    founder:{...replies.founder,title:owner.name,text:owner.bio||owner.responsibilities},
    team:{...replies.team,text:leadership.map(m=>m.name+' — '+m.title).join('. ')},
    timeline:{...replies.timeline,text:projects.map(p=>p.title+' — '+p.status).join('. ')}
  };
  const [messages, setMessages] = useState([greeting]);
  const [draft, setDraft] = useState('');
  const [group, setGroup] = useState('general');
  const dialog = useRef(null);
  const launcher = useRef(null);
  const input = useRef(null);
  const log = useRef(null);
  const destination = useRef(null);

  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [messages]);

  function send(value) {
    const text = value.trim();
    if (!text) return;
    const [topic, nextGroup] = answer(text);
    const response = topic ? current[topic] : {
      text: 'I can help with UBIX Studio, the leadership team, DevGuard AI, Shield AI, publishing, or contact details. Try one of the suggested questions below.',
      links: [about, contact],
    };
    setMessages(previous => [...previous, { text, visitor: true }, response]);
    setGroup(nextGroup);
  }

  function closeToSection(event, href) {
    if (!href.startsWith('#') || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    destination.current = href;
    dialog.current.close();
  }

  function restoreFocus() {
    const href = destination.current;
    destination.current = null;
    if (href) {
      const target = document.getElementById(href.slice(1));
      if (target) {
        if (window.location.hash !== href) window.history.pushState(null, '', href);
        target.tabIndex = -1;
        target.focus({ preventScroll: true });
        target.scrollIntoView({ block: 'start' });
        return;
      }
    }
    launcher.current?.focus({ preventScroll: true });
  }

  return (
    <>
      <button type="button" className="chat-launch" ref={launcher} aria-haspopup="dialog" aria-controls="ubix-chat"
        onClick={() => {
          dialog.current.showModal();
          if (window.matchMedia('(pointer: fine)').matches) input.current.focus({ preventScroll: true });
        }}>
        <span className="chat-icon" aria-hidden="true">···</span> Ask UBIX
      </button>

      <dialog className="chat-dialog" id="ubix-chat" ref={dialog} aria-labelledby="ubix-chat-title" onClose={restoreFocus}>
        <header className="chat-heading">
          <div>
            <h2 id="ubix-chat-title">UBIX assistant</h2>
            <p>Studio, projects, team, and publishing</p>
          </div>
          <div className="chat-controls">
            <button type="button" aria-label="Reset conversation" onClick={() => {
              setMessages([greeting]);
              setDraft('');
              setGroup('general');
            }}>Reset</button>
            <button type="button" aria-label="Close chat" onClick={() => dialog.current.close()}>×</button>
          </div>
        </header>

        <div className="chat-log" ref={log} role="log" aria-label="Conversation" tabIndex={0}>
          {messages.map(({ text, title, links, visitor }, index) => (
            <div className={'chat-bubble' + (visitor ? ' chat-visitor' : '')} key={index}>
              {title && <strong>{title}</strong>}
              <p>{visitor && <span className="chat-sr-only">You: </span>}{text}</p>
              {links && (
                <ul className="chat-links">
                  {links.map(({ href, label }) => (
                    <li key={href}><a href={href} onClick={event => closeToSection(event, href)}>{label} <span aria-hidden="true">↗</span></a></li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>

        <div className="chat-prompts" aria-label="Suggested questions">
          {promptGroups[group].map(prompt => (
            <button type="button" key={prompt} onClick={() => send(prompt)}>{prompt}</button>
          ))}
        </div>

        <form className="chat-form" onSubmit={event => {
          event.preventDefault();
          send(draft);
          setDraft('');
        }}>
          <input ref={input} aria-label="Your question" placeholder="Ask about UBIX…" autoComplete="off" maxLength={320}
            value={draft} onChange={event => setDraft(event.target.value)} required />
          <button type="submit">Send</button>
        </form>
      </dialog>
    </>
  );
}
