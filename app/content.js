export const contactEmail = 'ubaidhabiib@gmail.com';
export const github = 'https://github.com/ubaidhabib0';
export const founderPortfolio = 'https://ubaid-habib.vercel.app/';

// Public business details only. Replace nulls with confirmed links/contact details;
// replace the initials with the member's own public/ image path when approved.
export const leadership = [
  { id: 'ubaid-ullah', name: 'Ubaid Ullah', bio: 'Ubaid is the founder and CEO of UBIX and studies Software Engineering at Abbottabad University of Science and Technology. His work connects responsive interfaces with backend services and databases, including DevGuard AI, his current final-year project.', alias: 'Also known as Ubaid Habib', title: 'Founder & Chief Executive Officer (CEO)', shortRole: 'CEO', photo: '/ubaid-habib-professional.webp', demoPosition: null, responsibilities: 'Leads the overall company vision, business strategy, client partnerships, and final decision-making.', email: contactEmail, portfolio: founderPortfolio, github, linkedin: 'https://www.linkedin.com/in/ubaidhabib0' },
  { id: 'ubaidurrehman', name: 'Ubaidurrehman', title: 'Co-Founder & Chief Technology Officer (CTO)', shortRole: 'CTO', photo: '/ubaidurrehman.webp', demoPosition: null, responsibilities: 'Heads all technical operations, software and product development, system architecture, and engineering teams.', email: 'ubaid.urrehman.academic@gmail.com', portfolio: 'https://ubaidurrehmanportfolio.vercel.app/', linkedin: null },
  { id: 'sher-ali', name: 'Sher Ali', title: 'Co-Founder & Chief Operating Officer (COO)', shortRole: 'COO', photo: null, demoPosition: '50% center', responsibilities: 'Manages day-to-day operations, project delivery, client timelines, and internal team workflows.', email: null, portfolio: null, linkedin: null },
  { id: 'samam-ahmad', name: 'Samam Ahmad', title: 'Co-Founder & Chief Marketing Officer (CMO)', shortRole: 'CMO', photo: null, demoPosition: '100% center', responsibilities: 'Drives branding, digital marketing, social media presence, lead generation, and sales growth.', email: null, portfolio: null, linkedin: null },
  { id: 'usama-mehmood', name: 'Usama Mehmood', title: 'Product Design Lead', shortRole: 'Design', photo: null, responsibilities: 'Maps user journeys, prototypes interfaces and reviews accessibility across UBIX products.', email: null, portfolio: null, linkedin: null },
  { id: 'shah-fahad', name: 'Shah Fahad', title: 'Technical Publishing Lead', shortRole: 'Editorial', photo: null, responsibilities: 'Reviews article proposals, works with engineers on practical guides and prepares tutorials for publication.', email: null, portfolio: null, linkedin: null },
];

export const services = [
  { id: 'software', title: 'Software & web development', summary: 'Responsive applications, product dashboards, APIs, integrations, and dependable delivery.', detail: 'Bring a product idea or an existing codebase. We can discuss the requirements, core user journeys, architecture and a phased implementation.' },
  { id: 'ai', title: 'AI & cybersecurity', summary: 'Practical AI-assisted workflows, security-minded architecture, and modern digital products.', detail: 'Discuss a scoped AI or security project, including your intended audience, data requirements, privacy expectations, and technical constraints.' },
  { id: 'publishing', title: 'Publishing & content', summary: 'Technical articles, project documentation, educational resources and publication collaboration.', detail: 'Share a synopsis, proposed audience, and preferred format. We will discuss the content, review requirements and next steps.' },
];

export const publications = [
  { slug: 'designing-for-retries', category: 'Software engineering', title: 'What happens when a user clicks Submit twice?', summary: 'A design and architecture walkthrough for building a submission form that survives a slow connection.', author: 'UBIX Editorial', content: [
    ['Start with the uncertainty', 'Imagine submitting an article on a train. The connection drops just as you press Submit. The server may have saved your proposal, but your phone never received the confirmation. What should the next tap do?'],
    ['Give the reader a way back', 'Keep the draft visible. While the request is running, show a progress message and prevent repeated taps. If the request times out, explain that delivery is unconfirmed and offer a retry. A timeout alone cannot tell you whether the proposal arrived.'],
    ['Give each submission an identity', 'Generate a unique request ID when a submission starts. Reuse it when retrying the same content. On the server, scope that ID to the submitting account and enforce uniqueness in the database. Save the proposal and its receipt in one transaction. A duplicate request can then return the original receipt.'],
    ['Test the missing response', 'In a test environment, let the first request commit and drop its response. Retry with the same ID. Check that both attempts point to one proposal and that the editor sees one entry. Then submit a new proposal and confirm it gets a separate receipt.'],
  ] },
  { slug: 'from-idea-to-working-product', category: 'Software engineering', title: 'From an idea to a working software product', summary: 'A practical framework for turning a concept into a buildable product without losing sight of the people who need it.', author: 'UBIX Editorial', content: [
    ['Start with the problem', 'Describe the user, the task they want to complete, and what makes that task difficult today. This gives the team a clearer goal than a list of fashionable technologies.'],
    ['Build a small vertical slice', 'Choose one useful workflow and connect its interface, server logic, and data storage. Verify that the workflow works end to end before expanding the feature set.'],
    ['Define what done means', 'Write acceptance criteria, check failure states, and test on representative devices. Document decisions and limitations so future work can build on a reliable foundation.'],
    ['Improve with feedback', 'Let real users try the product, observe friction, and prioritize improvements. A smaller product that solves a clear problem is a better starting point than a large collection of unfinished features.'],
  ] },
  { slug: 'thinking-before-you-click', category: 'Digital safety', title: 'Think before you click: a safer everyday habit', summary: 'A short, accessible introduction to identifying suspicious messages and verifying unexpected requests.', author: 'UBIX Editorial', content: [
    ['Pause before responding', 'An unexpected message can imitate a bank, a delivery service, or a familiar person. Pressure to act quickly is a reason to slow down, not a reason to follow a link.'],
    ['Verify independently', 'Open the service’s official app or a trusted address yourself. If a request concerns money or personal details, confirm it using contact information you already know is genuine.'],
    ['Protect your accounts', 'Use a different strong password for each important account and enable multifactor authentication when available. Do not share one-time verification codes in response to unexpected messages.'],
    ['Keep learning', 'Discuss suspicious messages with people you trust. Familiarity with common warning signs makes it easier to notice unusual requests without assuming that every message is genuine or every unfamiliar message is fraudulent.'],
  ] },
  { slug: 'what-ubix-is-building', category: 'Product updates', title: 'What UBIX is building: a closer look', summary: 'An introduction to our software ecosystem, including DevGuard AI and Shield AI.', author: 'UBIX Editorial', content: [
    ['A connected approach', 'Unified Business Integration eXpress brings together interfaces, APIs, and data around practical workflows. UBIX Studio is the public home for our software work and technical writing.'],
    ['DevGuard AI', 'DevGuard AI is Ubaid Ullah’s final-year project in development. Its separate frontend, backend and database repositories reflect the different responsibilities within a full-stack system.'],
    ['Shield AI', 'Shield AI is a separate cybersecurity product under UBIX. The public web application and source repository are linked from the Studio project showcase.'],
    ['Follow the work', 'Explore the project repositories to understand implementation and development progress. Reach out to UBIX with collaboration ideas, questions or publication proposals.'],
  ] },
];
