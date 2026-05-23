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
  headline: 'Technology should be a catalyst, not a complication.',
  summary:
    'We help forward-thinking businesses simplify and accelerate digital transformation with modern web platforms, automation, data clarity, and practical AI.',
}

export const services: Service[] = [
  {
    title: 'Web Transformation',
    short: 'Modern, scalable web platforms',
    description:
      'We redesign and rebuild websites and portals that feel fast, elegant, and ready to grow with the business.',
  },
  {
    title: 'Process Automation',
    short: 'Streamlined workflows',
    description:
      'We remove repetitive manual work with smart automations that save time and reduce operational friction.',
  },
  {
    title: 'Digital Product Engineering',
    short: 'From concept to launch',
    description:
      'We shape products from discovery through delivery, with reusable architecture and launch-ready implementation.',
  },
  {
    title: 'Business Intelligence',
    short: 'Actionable insights from data',
    description:
      'We turn raw information into dashboards and decision tools that make the next move clearer.',
  },
  {
    title: 'AI Transformation',
    short: 'Practical, powerful AI',
    description:
      'We introduce AI where it genuinely helps, focusing on measurable value instead of hype.',
  },
]

export const proofPoints: ProofPoint[] = [
  {
    value: '5',
    label: 'core services',
    note: 'A focused offering that covers strategy, build, and scale.',
  },
  {
    value: '1',
    label: 'clear delivery lane',
    note: 'One partner for platform, workflow, product, data, and AI outcomes.',
  },
  {
    value: '100%',
    label: 'business-aligned design',
    note: 'Everything on the page is structured around clarity and conversion.',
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
      'We deliver responsive interfaces and scalable systems with reusable components and clean structure.',
  },
  {
    title: 'Improve',
    description:
      'We refine with real feedback, data, and iteration so the solution keeps compounding value.',
  },
]

export const differentiators = [
  'Clear technical communication for non-technical stakeholders.',
  'A delivery style built to simplify complex digital work.',
  'Modern UI systems designed to feel premium and trustworthy.',
  'Practical execution that prioritizes measurable business value.',
]

export const supportAreas = [
  'Responsive website development',
  'Internal portals and dashboards',
  'Workflow automation and integrations',
  'Data visualization and BI reporting',
  'AI-enabled product experiences',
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
    title: 'E-commerce Platform Redesign',
    category: 'Web Transformation',
    challenge:
      "The client's legacy e-commerce site was slow, hard to update, and losing customers at checkout.",
    solution:
      'We rebuilt the entire platform with React, modern payment integration, and a mobile-first design that converts visitors into buyers.',
    result: '34% increase in conversion rate, 60% faster load times.',
    icon: '🛒',
  },
  {
    title: 'Internal Workflow Automation',
    category: 'Process Automation',
    challenge:
      'Manual data entry and approval chains were slowing down the business by 2-3 days per transaction.',
    solution:
      'We built a custom automation layer that captures form data, triggers approvals, and syncs with their accounting system in real time.',
    result: '95% reduction in manual work, 3-day cycle time cut to same-day.',
    icon: '⚙️',
  },
  {
    title: 'AI-Powered Customer Support Dashboard',
    category: 'AI Transformation',
    challenge:
      "Support tickets were backed up and response times were unpredictable, frustrating both customers and the team.",
    solution:
      'We deployed an AI system that categorizes, routes, and suggests responses for common issues while humans remain in control of complex cases.',
    result: 'Ticket resolution time cut by 50%, customer satisfaction up 25%.',
    icon: '🤖',
  },
]

export const testimonials: Testimonial[] = [
  {
    quote:
      'Avidus Interactive understood our business constraints before jumping into solutions. The clarity they brought to our requirements saved us months of rework.',
    author: 'Sarah Chen',
    role: 'VP of Product',
    company: 'TechForward Inc.',
  },
  {
    quote:
      'The team delivered a website that not only looks beautiful but performs. Our bounce rate dropped 40% in the first month.',
    author: 'Marcus Rodriguez',
    role: 'CEO',
    company: 'Growth Digital',
  },
  {
    quote:
      'What impressed us most was how they turned a complex automation project into something our team could actually maintain and expand on.',
    author: 'Emily Watson',
    role: 'Operations Director',
    company: 'Logistics Pro',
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