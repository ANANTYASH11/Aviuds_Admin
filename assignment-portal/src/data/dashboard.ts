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