/**
 * Technical skills organized into 6 categories for the non-card ruled directory.
 */

export const SKILL_GROUPS = [
  {
    id: 'languages',
    number: '01',
    title: 'Languages',
    subtitle: 'Core languages for web, backend systems, and DSA',
    skills: [
      { name: 'JavaScript', note: 'ES6+, async browser & server APIs' },
      { name: 'TypeScript', note: 'Type-safe React, Next.js & Node services' },
      { name: 'Java', note: 'OOP, DSA & Spring Boot' },
      { name: 'Python', note: 'APIs, scripting & ML pipelines' },
      { name: 'C++', note: 'Data structures & competitive programming' },
    ],
  },
  {
    id: 'frontend',
    number: '02',
    title: 'Frontend',
    subtitle: 'Component architecture, routing & styling',
    skills: [
      { name: 'React.js', note: 'SPA architecture, hooks & testing' },
      { name: 'Next.js', note: 'App Router & full-stack React' },
      { name: 'Tailwind CSS', note: 'Design tokens & responsive grids' },
      { name: 'HTML5 & CSS3', note: 'Semantic markup & accessible UI' },
    ],
  },
  {
    id: 'backend',
    number: '03',
    title: 'Backend',
    subtitle: 'APIs, authentication & payment workflows',
    skills: [
      { name: 'Node.js', note: 'Event-driven JavaScript runtime' },
      { name: 'Express.js', note: 'REST APIs & middleware' },
      { name: 'GraphQL', note: 'Typed schemas & query resolvers' },
      { name: 'Spring Boot', note: 'Java REST services' },
      { name: 'Django & FastAPI', note: 'Python web & ML backends' },
      { name: 'JWT & Razorpay', note: 'Role-based auth & payments' },
    ],
  },
  {
    id: 'databases',
    number: '04',
    title: 'Databases',
    subtitle: 'Relational & document stores',
    skills: [
      { name: 'PostgreSQL', note: 'Relational modeling & SQL' },
      { name: 'MySQL', note: 'Transactional schemas' },
      { name: 'MongoDB', note: 'Document collections & aggregation' },
      { name: 'SQLite', note: 'Embedded local storage' },
    ],
  },
  {
    id: 'tools',
    number: '05',
    title: 'Tools & Cloud',
    subtitle: 'Cloud, containers, version control & design',
    skills: [
      { name: 'AWS', note: 'Certified Cloud Practitioner (CLF-C02)' },
      { name: 'Docker', note: 'Containerized local & prod builds' },
      { name: 'Git & GitHub', note: 'Branching, PRs & CI workflows' },
      { name: 'Figma', note: 'Wireframes & UI specs' },
      { name: 'Vitest & Postman', note: 'Testing & API verification' },
    ],
  },
  {
    id: 'aiml',
    number: '06',
    title: 'AI / ML',
    subtitle: 'Predictive models & LLM tooling',
    skills: [
      { name: 'Scikit-learn', note: 'Classification & predictive modeling' },
      { name: 'Pandas', note: 'Data cleaning & feature prep' },
      { name: 'Streamlit', note: 'Interactive ML interfaces' },
      { name: 'Groq AI', note: 'Fast LLM inference integration' },
    ],
  },
];

export const SKILLS_LEARNING_NOTE =
  'Currently deepening knowledge in Data Structures & Algorithms, System Design, and Cloud Architecture.';
