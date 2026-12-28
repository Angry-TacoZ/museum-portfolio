// The same three illustrated projects appear on the wall and in the accessible preview.
export const featuredProjects = [
  {
    title: 'Verified Cruise Control',
    category: 'Automotive AI',
    image: 'cruise',
    description: 'Does the car have the features the seller claims? I compare listing photos with vehicle documentation and show reviewers the evidence behind each finding.',
    url: 'https://github.com/Angry-TacoZ/verified-cruise-control',
  },
  {
    title: 'CogFit Jobs',
    category: 'Career tools',
    image: 'cogfit',
    description: 'What would a typical workday feel like? I built CogFit to compare a job posting with how someone works, what they’ve done and what they need to succeed.',
    url: 'https://github.com/Angry-TacoZ/cogfit-jobs',
  },
  {
    title: 'Conquestlands',
    category: 'Multiplayer game design',
    image: 'conquestlands',
    description: 'Spend your resources on better tools or claim territory before your opponent does? In this Godot survival prototype, even a captured outpost can change hands.',
    url: 'https://github.com/Angry-TacoZ/Conquestlands',
  },
].map(project => ({ ...project, image: `${import.meta.env.BASE_URL}projects/${project.image}.webp` }))

// Public repository READMEs reviewed 2026-09-06. No client outcomes are implied.
export const projects = [
  {
    title: 'Blue', category: 'INTERACTION DESIGN / FRONTEND',
    description: 'An assistant that accompanies a shopping decision instead of interrupting it.',
    decision: 'Inspectable, editable local memory shapes three distinct laptop shortlists. A saved snapshot keeps each generated page tied to the preferences that produced it.',
    boundary: 'Independent retail concept. Fictional products, local scoring, no purchases.',
    stack: 'React · TypeScript · Framer Motion',
    url: 'https://github.com/Angry-TacoZ/best-buy-blue-concept',
    demo: 'https://angry-tacoz.github.io/best-buy-blue-concept/',
  },
  {
    title: 'Delivery Composer', category: 'WORKFLOW DESIGN / FULL STACK',
    description: 'Making the reasoning behind a team recommendation visible.',
    decision: 'Eligibility gates stay separate from ranking. Reviewers can inspect score contributions, compare candidates, and request a revision with a before-and-after delta.',
    boundary: 'Portfolio demonstration using synthetic briefs and fictional people.',
    stack: 'React · FastAPI · Deterministic scoring',
    url: 'https://github.com/Angry-TacoZ/delivery-composer',
    demo: 'https://composer.jamesai.space/',
  },
  {
    title: 'James AI', category: 'INFORMATION DESIGN / AI INTERFACES',
    description: 'A living résumé that lets the reader inspect the evidence.',
    decision: 'Retrieval and generation have different jobs. Approved source excerpts ground the answer, and readable retrieved evidence remains available when synthesis cannot run.',
    boundary: 'Bounded portfolio assistant, not a general-purpose chatbot.',
    stack: 'JavaScript · Firebase · Source-grounded retrieval',
    url: 'https://github.com/Angry-TacoZ/james-lane-assistant',
    demo: 'https://james-lane-web-resume.web.app/',
  },
]
