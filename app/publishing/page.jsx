import {catalog} from '../catalog';
import { PublishingLibrary, InquiryForm } from '../site-interactions';
import { contactEmail } from '../content';

export const metadata = {
  title: 'UBIX Publishing — Articles and technical resources',
  description: 'Read UBIX articles about software engineering, digital safety, and product development. Explore publications and propose new collaborations.',
};
export const dynamic='force-dynamic';
export default async function PublishingPage() {
  const {articles,team}=await catalog();
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="site-header"><div className="wrap header-inner"><a className="wordmark" href="/" aria-label="UBIX Studio home"><span className="brand-mark" aria-hidden="true" />UBIX</a><nav aria-label="Publishing navigation"><a href="/">Studio</a><a href="#articles">Articles</a><a href="#contribute">Contribute</a></nav><a className="header-contact" href="/#contact">Contact</a></div></header>
    <main id="main" className="wrap publication-page">
      <div className="publishing-hero"><p className="eyebrow">UBIX Publishing</p><h1>The engineering journal.</h1><p>Short reads on architecture, digital safety and the decisions behind UBIX products.</p><div className="actions"><a className="button primary" href={"#"+articles[0].slug}>Read the latest article ↘</a><a className="button quiet" href="#contribute">Propose an article</a></div></div>
      <section id="articles" aria-label="Publications"><PublishingLibrary publications={articles} /></section>
      <section className="contribute-panel" id="contribute" aria-labelledby="contribute-title"><div><p className="eyebrow">Collaborate with UBIX</p><h2 id="contribute-title">Have something to publish?</h2><p>Tell us about your article or original educational resource, intended audience and preferred format. We’ll discuss your proposal and publication requirements.</p><p><a href={`mailto:${contactEmail}?subject=UBIX%20publishing%20proposal`}>Email UBIX directly</a></p></div><InquiryForm leadership={team} initialType="publishing" /></section>
    </main><footer><div className="wrap footer-inner"><a className="wordmark" href="/"><span className="brand-mark" aria-hidden="true" />UBIX</a><span>Unified Business Integration eXpress</span><a href="/">Back to Studio</a></div></footer>
  </>;
}
