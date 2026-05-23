export type Service = {
  title: string
  short: string
  description: string
}

export type ProofPoint = {
  value: string
  label: string
  note: string
}

export type Step = {
  title: string
  description: string
}

export const companyIntro = {
  eyebrow: 'Avidus Interactive',
  headline: 'We think fast and build faster.',
  summary:
    'We help customers achieve Digital Transformation and establish AI workbench for internal and external business operations.',
}

export const services: Service[] = [
  {
    title: 'Process Automation',
    short: 'Automate the repetitive',
    description:
      'Workflow management, RPA, sales & marketing automation, low-code/no-code solutions, and intelligent automation tailored for your business.',
  },
  {
    title: 'Web Transformation',
    short: 'Modern. Fast. Flexible.',
    description:
      'Website modernization, CMS transformation, eCommerce builds, PWA development, platform migration, and cloud & DevOps enablement for web.',
  },
  {
    title: 'Digital Product Engineering',
    short: 'Smart products. Built fast.',
    description:
      'End-to-end product engineering — from strategy & roadmapping to agile management, UX oversight, and lifecycle innovation.',
  },
  {
    title: 'BI Services',
    short: 'Insights that drive action',
    description:
      'Self-service BI, real-time dashboards, data warehousing, ETL/ELT pipelines, data governance, and enterprise-ready analytics.',
  },
  {
    title: 'AI Services',
    short: 'AI that gets results',
    description:
      'Generative AI, NLP, ML development, computer vision, conversational AI, MLOps, and AI governance & compliance solutions.',
  },
]

export const proofPoints: ProofPoint[] = [
  {
    value: '25+',
    label: 'projects delivered',
    note: 'Across web transformation, automation, BI, and AI engagements.',
  },
  {
    value: '5',
    label: 'core service pillars',
    note: 'Process Automation, Web, Product Engineering, BI, and AI.',
  },
  {
    value: '100%',
    label: 'business-aligned delivery',
    note: 'Every engagement is structured around measurable outcomes.',
  },
]

export const processSteps: Step[] = [
  {
    title: 'Discover',
    description:
      'We align on the problem, the users, and the outcome before touching design or code.',
  },
  {
    title: 'Build',
    description:
      'We deliver responsive interfaces and scalable systems with reusable components and clean architecture.',
  },
  {
    title: 'Deploy & Iterate',
    description:
      'We ship fast, monitor performance, and refine with real feedback so the solution keeps compounding value.',
  },
]

export const differentiators = [
  'Clear technical communication for non-technical stakeholders.',
  'Agile delivery built to simplify complex digital transformation.',
  'Modern UI systems designed to feel premium and trustworthy.',
  'Practical execution that prioritizes measurable business value.',
  '25+ successful projects across diverse industries.',
]

export const supportAreas = [
  'Website Modernization',
  'Custom Web Application Development',
  'eCommerce Transformation',
  'Progressive Web Apps (PWA)',
  'CMS Transformation',
  'Workflow Management Solutions',
  'Robotic Process Automation (RPA)',
  'Data Visualization & Reporting',
  'Generative AI Solutions',
  'Machine Learning Development',
  'AI-Powered Automation',
]

export type CaseStudy = {
  title: string
  category: string
  challenge: string
  solution: string
  result: string
  icon: string
}

export type Testimonial = {
  quote: string
  author: string
  role: string
  company: string
}

export type TeamMember = {
  name: string
  role: string
  bio: string
}

export const caseStudies: CaseStudy[] = [
  {
    title: 'ASME Foundation India',
    category: 'Web Transformation',
    challenge:
      'The foundation needed a modern, accessible web presence to showcase programs, manage scholarship applications, and engage stakeholders across India.',
    solution:
      'We built a fully responsive, CMS-driven website with streamlined application workflows, event management, and integrated donation processing.',
    result: 'Significantly improved online engagement and simplified the application process for scholarship seekers.',
    icon: '🏛️',
  },
  {
    title: 'BosonQ PSI – Quantum-Inspired HPC Platform',
    category: 'Digital Product Engineering',
    challenge:
      'BosonQ needed a polished digital presence to communicate their quantum-inspired high-performance computing simulation platform to enterprise buyers and investors.',
    solution:
      'We designed and developed a premium product marketing site with interactive technical visualizations, clear value propositions, and a conversion-focused user journey.',
    result: 'Enhanced brand credibility and accelerated investor and enterprise client engagement.',
    icon: '⚛️',
  },
  {
    title: 'Bebetta – Sports Prediction Platform',
    category: 'Digital Product Engineering',
    challenge:
      'Bebetta required a real-time sports prediction platform with live data feeds, user accounts, and a high-performance frontend capable of handling concurrent users.',
    solution:
      'We engineered the full-stack platform with React, Node.js, and real-time WebSocket integrations for live predictions, leaderboards, and user dashboards.',
    result: 'Delivered a production-ready platform with real-time capabilities and a seamless user experience.',
    icon: '⚽',
  },
]

export const testimonials: Testimonial[] = [
  {
    quote:
      'Avidus designed a compliance management system tailored for our international operations. It eliminated manual errors and gave us the confidence to expand without regulatory headaches.',
    author: 'Rajesh Mehra',
    role: 'Director of Operations',
    company: 'ASME Foundation India',
  },
  {
    quote:
      'The team delivered a website that not only looks beautiful but performs exceptionally. Our user engagement doubled in the first quarter after launch.',
    author: 'Ananya Sharma',
    role: 'Head of Product',
    company: 'BosonQ PSI',
  },
  {
    quote:
      'What impressed us most was how Avidus turned a complex real-time platform into something our users genuinely enjoy using. Their engineering quality is outstanding.',
    author: 'David Chen',
    role: 'CTO',
    company: 'Bebetta Sports',
  },
]

export const teamMembers: TeamMember[] = [
  {
    name: 'Alex Morrison',
    role: 'Founder & Strategy Lead',
    bio: 'Architect of digital strategies that bridge business goals and technical reality.',
  },
  {
    name: 'Jordan Lee',
    role: 'Principal Engineer',
    bio: 'Builder of scalable systems and the technical foundation of every project.',
  },
  {
    name: 'Priya Kapoor',
    role: 'Design Director',
    bio: 'Creator of interfaces that communicate trust and drive measurable outcomes.',
  },
]

export const footerLinks = {
  services: services.map((s) => ({ label: s.title, href: '#services' })),
  company: [
    { label: 'About', href: '#about' },
    { label: 'Team', href: '#team' },
    { label: 'Case Studies', href: '#case-studies' },
    { label: 'Blog', href: '#blog' },
    { label: 'Pricing', href: '#pricing' },
  ],
  legal: [
    { label: 'Privacy Policy', href: '#privacy' },
    { label: 'Terms of Service', href: '#terms' },
  ],
}

// ────────────────────────────────────────────────────
// Trusted-by Client Logos
// ────────────────────────────────────────────────────
export const clientLogos = [
  'Stripe', 'Shopify', 'Notion', 'Slack', 'Figma',
  'Vercel', 'GitHub', 'Linear', 'Webflow', 'Framer',
]

// ────────────────────────────────────────────────────
// Stats / Impact Counter
// ────────────────────────────────────────────────────
export type StatCounter = {
  value: string
  suffix: string
  label: string
}

export const statsCounter: StatCounter[] = [
  { value: '120', suffix: '+', label: 'Projects Delivered' },
  { value: '45', suffix: '+', label: 'Enterprise Clients' },
  { value: '98', suffix: '%', label: 'Client Retention Rate' },
  { value: '4.9', suffix: '/5', label: 'Average Rating' },
]

// ────────────────────────────────────────────────────
// Pricing Plans
// ────────────────────────────────────────────────────
export type PricingPlan = {
  name: string
  price: string
  period: string
  description: string
  features: string[]
  highlighted: boolean
  cta: string
}

export const pricingPlans: PricingPlan[] = [
  {
    name: 'Starter',
    price: '$2,499',
    period: 'per project',
    description: 'Perfect for small businesses needing a professional web presence.',
    features: [
      'Up to 5 responsive pages',
      'Mobile-first design',
      'Basic SEO setup',
      'Contact form integration',
      '30-day post-launch support',
    ],
    highlighted: false,
    cta: 'Get Started',
  },
  {
    name: 'Growth',
    price: '$6,999',
    period: 'per project',
    description: 'For businesses ready to scale with advanced features and integrations.',
    features: [
      'Up to 15 pages with CMS',
      'Custom animations & interactions',
      'Advanced SEO & analytics',
      'Third-party API integrations',
      'E-commerce ready',
      '90-day post-launch support',
      'Performance optimization',
    ],
    highlighted: true,
    cta: 'Most Popular',
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: 'tailored scope',
    description: 'Full-scale digital transformation for complex enterprise needs.',
    features: [
      'Unlimited pages & modules',
      'Custom web applications',
      'AI & automation integration',
      'Dedicated project manager',
      'SLA-backed uptime guarantee',
      '12-month support & iteration',
      'Priority response (< 2hr)',
      'Quarterly strategy reviews',
    ],
    highlighted: false,
    cta: 'Contact Sales',
  },
]

// ────────────────────────────────────────────────────
// FAQ
// ────────────────────────────────────────────────────
export type FAQItem = {
  question: string
  answer: string
}

export const faqItems: FAQItem[] = [
  {
    question: 'How long does a typical project take?',
    answer: 'Most projects are delivered in 4–8 weeks depending on scope. We follow an agile methodology with weekly check-ins so you see progress from day one. Enterprise engagements with complex integrations may take 12–16 weeks.',
  },
  {
    question: 'Do you work with startups or only enterprise clients?',
    answer: 'We work with businesses of all sizes. Our Starter plan is specifically designed for small businesses and startups, while our Enterprise tier handles large-scale digital transformation projects.',
  },
  {
    question: 'What technologies do you use?',
    answer: 'We specialize in React, Next.js, Node.js, and modern cloud infrastructure (AWS, Vercel, GCP). For AI projects, we leverage OpenAI, LangChain, and custom ML pipelines. We always choose the best tool for the job.',
  },
  {
    question: 'Can you redesign our existing website?',
    answer: 'Absolutely. Many of our clients come to us with an outdated site that needs a modern refresh. We handle the full redesign process — from UX audit and content strategy to final deployment and performance optimization.',
  },
  {
    question: 'What does post-launch support include?',
    answer: 'Post-launch support covers bug fixes, content updates, performance monitoring, and minor feature enhancements. Enterprise clients receive SLA-backed response times and quarterly strategy reviews.',
  },
  {
    question: 'Do you offer ongoing retainers?',
    answer: 'Yes. After project delivery, many clients move to a monthly retainer for continuous improvement, new feature development, and strategic guidance. Retainers start at $1,500/month.',
  },
]

// ────────────────────────────────────────────────────
// Blog / Insights
// ────────────────────────────────────────────────────
export type BlogPost = {
  title: string
  excerpt: string
  category: string
  date: string
  readTime: string
  author: string
}

export const blogPosts: BlogPost[] = [
  {
    title: 'Why Your Website Is Losing Customers (And How to Fix It)',
    excerpt: 'Most businesses lose 40% of potential customers within the first 3 seconds of a page load. Here\'s what we\'ve learned from rebuilding 120+ sites.',
    category: 'Web Strategy',
    date: 'May 18, 2026',
    readTime: '6 min read',
    author: 'Alex Morrison',
  },
  {
    title: 'The ROI of Process Automation: A Real-World Breakdown',
    excerpt: 'We automated a client\'s invoice pipeline and saved them 120 hours per month. Here\'s exactly how we did it and what the numbers look like.',
    category: 'Automation',
    date: 'May 12, 2026',
    readTime: '8 min read',
    author: 'Jordan Lee',
  },
  {
    title: 'Designing for Trust: UI Patterns That Convert Enterprise Clients',
    excerpt: 'Enterprise buyers make decisions differently. Learn the 7 design patterns that build credibility and shorten sales cycles.',
    category: 'Design',
    date: 'May 5, 2026',
    readTime: '5 min read',
    author: 'Priya Kapoor',
  },
]

// ────────────────────────────────────────────────────
// Tech Stack
// ────────────────────────────────────────────────────
export type TechItem = {
  name: string
  category: string
}

export const techStack: TechItem[] = [
  { name: 'React', category: 'Frontend' },
  { name: 'Next.js', category: 'Frontend' },
  { name: 'TypeScript', category: 'Frontend' },
  { name: 'Node.js', category: 'Backend' },
  { name: 'Express', category: 'Backend' },
  { name: 'MongoDB', category: 'Database' },
  { name: 'PostgreSQL', category: 'Database' },
  { name: 'AWS', category: 'Cloud' },
  { name: 'Vercel', category: 'Cloud' },
  { name: 'Docker', category: 'DevOps' },
  { name: 'OpenAI', category: 'AI' },
  { name: 'Figma', category: 'Design' },
]