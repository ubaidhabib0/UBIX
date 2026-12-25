'use client';

import Image from 'next/image';
import { useEffect, useMemo, useState } from 'react';
import { contactEmail, services } from './content';

const inquiryTypes = [
  ['general', 'General inquiry'],
  ['software', 'Software & web development'],
  ['ai', 'AI & cybersecurity project'],
  ['publishing', 'Publishing or article proposal'],
  ['partnership', 'Partnership or collaboration'],
];

export function InquiryForm({ leadership, initialType = 'general' }) {
  const [type, setType] = useState(initialType);
  const [person, setPerson] = useState('general');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [details, setDetails] = useState('');
  const [status, setStatus] = useState('');
  const member = leadership.find(item => item.id === person);
  const subject = 'UBIX inquiry — ' + (inquiryTypes.find(item => item[0] === type)?.[1] || 'General inquiry') + (member ? ' — ' + member.name : '');
  const body = `Hello UBIX,\n\n${member ? 'For: ' + member.name + ' (' + member.shortRole + ')\n' : ''}Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${details.trim()}\n\nThank you.`;
  function openDraft(event) {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) return;
    const recipient = member?.email || contactEmail;
    window.location.href = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus('Your email draft was opened if an email app is configured. Review and send it from that app. Nothing has been submitted automatically.');
  }
  async function copyDraft(event) {
    const form = event.currentTarget.form;
    if (!form?.reportValidity()) return;
    try {
      await navigator.clipboard.writeText(`To: ${member?.email || contactEmail}\nSubject: ${subject}\n\n${body}`);
      setStatus('Inquiry copied. Paste it into your preferred email service and send it.');
    } catch { setStatus('Clipboard is unavailable. Use Open email draft or contact UBIX directly.'); }
  }
  return <form className="inquiry-form" onSubmit={openDraft}>
    <div className="form-row">
      <label>Inquiry type<select value={type} onChange={event => { setType(event.target.value); setStatus(''); }}>{inquiryTypes.map(([value,label]) => <option key={value} value={value}>{label}</option>)}</select></label>
      <label>Contact person<select value={person} onChange={event => { setPerson(event.target.value); setStatus(''); }}><option value="general">UBIX — general inquiries</option>{leadership.map(item => <option value={item.id} key={item.id}>{item.name} · {item.shortRole}</option>)}</select></label>
    </div>
    <div className="form-row">
      <label>Your name<input autoComplete="name" required maxLength={100} value={name} onChange={event => setName(event.target.value)} placeholder="Full name" /></label>
      <label>Your email<input type="email" autoComplete="email" required maxLength={150} value={email} onChange={event => setEmail(event.target.value)} placeholder="you@example.com" /></label>
    </div>
    <label>Tell us about your project<textarea required minLength={10} maxLength={1800} rows={5} value={details} onChange={event => setDetails(event.target.value)} placeholder="What would you like to build, publish, or discuss?" /></label>
    <p className="form-note">This form prepares an email; it does not store your information or send a message automatically. {member && !member.email ? `Your message will be routed through the UBIX contact for ${member.name}.` : ''}</p>
    <div className="actions"><button className="button primary" type="submit">Open email draft</button><button className="button quiet" type="button" onClick={copyDraft}>Copy inquiry</button></div>
    {status && <p role="status" className="form-status">{status}</p>}
  </form>;
}

export function PublishingLibrary({publications}) {
  const [query,setQuery] = useState('');
  const [category,setCategory] = useState('All');
  const [open,setOpen] = useState(null);
  const [notice,setNotice] = useState('');
  const [saved,setSaved] = useState([]);
  const [onlySaved,setOnlySaved] = useState(false);
  const [storageError,setStorageError] = useState(false);
  const key = 'ubix.saved.v1';
  useEffect(() => {
    try {
      const ids = JSON.parse(localStorage.getItem(key) || '[]');
      if (Array.isArray(ids)) setSaved(publications.map(p => p.slug).filter(id => ids.includes(id)));
    } catch { setStorageError(true); }
  },[]);
  function bookmark(id) {
    const next = saved.includes(id) ? saved.filter(value => value !== id) : [...saved,id];
    setSaved(next);
    try { localStorage.setItem(key,JSON.stringify(next)); }
    catch { setStorageError(true); }
  }
  function resetArticle() {
    setOpen(null);
    setNotice('');
    if (publications.some(p => '#' + p.slug === location.hash)) history.replaceState(null,'','#articles');
  }
  const categories = ['All', ...new Set(publications.map(item => item.category))];
  const results = useMemo(() => publications.filter(item => (!onlySaved || saved.includes(item.slug)) && (category === 'All' || item.category === category) && [item.author,item.title,item.summary,item.category,item.content.flat().join(' ')].join(' ').toLowerCase().includes(query.trim().toLowerCase())), [category,query,onlySaved,saved]);
  useEffect(() => {
    function showHash() {
      const slug = window.location.hash.slice(1);
      if (publications.some(item => item.slug === slug)) {
        setQuery(''); setCategory('All'); setOnlySaved(false); setOpen(slug);
        requestAnimationFrame(() => document.getElementById(slug)?.scrollIntoView({block:'start'}));
      }
    }
    showHash(); window.addEventListener('hashchange',showHash);
    return () => window.removeEventListener('hashchange',showHash);
  },[]);
  function chooseArticle(slug) {
    setOpen(previous => previous === slug ? null : slug);
    if (open !== slug) window.history.replaceState(null,'',`#${slug}`);
    else window.history.replaceState(null,'',window.location.pathname);
    setNotice('');
  }
  async function share(slug) {
    const url = `${window.location.origin}/publishing#${slug}`;
    try { await navigator.clipboard.writeText(url); setNotice('Article link copied.'); }
    catch { setNotice(`Article link: ${url}`); }
  }
  return <div className="publishing-library">
    <div className="shelf"><h2>Article library</h2><button type="button" className="button quiet" aria-pressed={onlySaved} onClick={() => {setOnlySaved(!onlySaved);resetArticle();}}>{onlySaved ? 'Show all articles' : 'Saved on this device (' + saved.length + ')'}</button></div>
    {storageError && <p role="status">Browser storage is unavailable. Saves last until you reload.</p>}
    <div className="library-controls"><label>Search publications<input type="search" value={query} onChange={event => { setQuery(event.target.value); resetArticle(); }} placeholder="Search articles…" /></label><label>Category<select value={category} onChange={event => { setCategory(event.target.value); resetArticle(); }}>{categories.map(value => <option key={value}>{value}</option>)}</select></label></div>
    <p className="library-count" aria-live="polite">{results.length} {results.length === 1 ? 'publication' : 'publications'}</p>
    <div className="article-list">
    {results.map(item => <article className="article-card" id={item.slug} key={item.slug}>
      <div className="article-meta"><span>{item.category}</span><span>{item.author}</span><span>{Math.ceil(item.content.flat().join(" ").split(/\s+/).length/200)} min read</span></div>
      <h2>{item.title}</h2><p>{item.summary}</p>
      <div className="actions article-actions"><button type="button" className="button primary" aria-expanded={open === item.slug} aria-controls={`article-${item.slug}`} onClick={() => chooseArticle(item.slug)}>{open === item.slug ? 'Close article' : 'Read article'}</button><button type="button" className="button quiet" onClick={() => share(item.slug)}>Copy link</button>
        <button type="button" className="button quiet" aria-pressed={saved.includes(item.slug)} onClick={() => {if(onlySaved) resetArticle();bookmark(item.slug);}}>{saved.includes(item.slug) ? 'Saved ✓' : 'Save article'}</button>
        {open === item.slug && <button type="button" className="button quiet" onClick={() => window.print()}>Print / PDF</button>}
      </div>
      {open === item.slug && <div className="article-body" id={`article-${item.slug}`}>{item.content.map(([heading,body],index) => <section key={index}>{heading && <h3>{heading}</h3>}<p style={{whiteSpace:'pre-wrap',overflowWrap:'anywhere'}}>{body}</p>
        {item.slug === 'software-design-in-practice' && index === 1 && (
          <figure style={{margin:'2rem auto',maxWidth:'36rem',breakInside:'avoid'}}>
            <a href="/publishing-images/software-design.png" aria-label="Open the software design flowchart at full size">
              <Image unoptimized src="/publishing-images/software-design.png" width={1200} height={1500}
                style={{display:'block',width:'100%',height:'auto',borderRadius:'12px'}}
                alt="A code assistant searches the selected revision for permission checks. With sufficient evidence it explains the check and links to lines of code. Otherwise it identifies the gap and asks for a file or clue." />
            </a>
            <figcaption style={{marginTop:'.7rem',fontSize:'.95rem',lineHeight:1.5}}>Figure 1. The answer depends on the evidence available in the selected revision. Open the diagram for a larger view.</figcaption>
          </figure>
        )}
      </section>)}</div>}
    </article>)}
    {!results.length && <div className="article-card"><h2>No matching articles</h2><p>{onlySaved && !saved.length ? 'Choose Save article to build a reading list on this device.' : 'Try a different search or category.'}</p><button className="button quiet" type="button" onClick={() => { setQuery('');setCategory('All');setOnlySaved(false);resetArticle(); }}>Clear filters</button></div>}
    </div>
    <p role="status" className="form-status">{notice}</p>
  </div>;
}
