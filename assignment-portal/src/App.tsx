import { MetricCard } from './components/MetricCard'
import { SectionPanel } from './components/SectionPanel'
import { StatusBadge } from './components/StatusBadge'
import {
  companyIntro,
  differentiators,
  processSteps,
  proofPoints,
  services,
  supportAreas,
} from './data/dashboard'
import './App.css'

function App() {
  return (
    <div className="app-shell agency-page">
      <div className="background-orb background-orb--one" aria-hidden="true" />
      <div className="background-orb background-orb--two" aria-hidden="true" />
      <div className="background-grid" aria-hidden="true" />

      <header className="topbar agency-topbar">
        <div>
          <p className="eyebrow">{companyIntro.eyebrow}</p>
          <h1>{companyIntro.headline}</h1>
          <p className="intro-copy">{companyIntro.summary}</p>
        </div>

        <div className="topbar-cta">
          <StatusBadge label="Website development partner" tone="info" />
          <a className="primary-cta" href="#contact">
            Start a project
          </a>
        </div>
      </header>

      <main className="agency-layout">
        <section className="hero-panel panel">
          <div className="hero-copy">
            <p className="panel__eyebrow">Built for businesses that want clarity</p>
            <h2>Modern web development that turns complex goals into simple digital experiences.</h2>
            <p>
              We design and build websites that communicate trust, accelerate conversion,
              and give every visitor a clear path forward. The focus is always business
              value first, execution second, and visual polish throughout.
            </p>
          </div>

          <div className="hero-highlights">
            {proofPoints.map((point) => (
              <MetricCard
                key={point.label}
                label={point.label}
                value={point.value}
                delta=""
                description={point.note}
                tone={point.value === '100%' ? 'lime' : point.value === '1' ? 'cyan' : 'gold'}
              />
            ))}
          </div>
        </section>

        <section className="content-stack">
          <SectionPanel
            eyebrow="Core services"
            title="Five ways Avidus Interactive helps customers move faster"
            description="A concise service mix that covers websites, workflows, products, data, and AI."
          >
            <div className="service-grid">
              {services.map((service) => (
                <article key={service.title} className="service-card">
                  <span className="service-card__short">{service.short}</span>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </article>
              ))}
            </div>
          </SectionPanel>

          <div className="split-grid">
            <SectionPanel
              eyebrow="Why us"
              title="We simplify the complicated"
              description="Avidus Interactive positions technology as a catalyst, not a distraction."
              className="split-panel"
            >
              <ul className="feature-list">
                {differentiators.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </SectionPanel>

            <SectionPanel
              eyebrow="What we build"
              title="Support areas for customer-facing and internal solutions"
              description="From modern websites to AI-assisted workflows, the page reflects practical delivery breadth."
              className="split-panel"
            >
              <div className="chip-cloud">
                {supportAreas.map((area) => (
                  <span key={area} className="chip">
                    {area}
                  </span>
                ))}
              </div>
            </SectionPanel>
          </div>

          <SectionPanel
            eyebrow="Delivery approach"
            title="A simple process with visible momentum"
            description="The site presents a low-friction journey from discovery to iteration."
          >
            <div className="process-grid">
              {processSteps.map((step, index) => (
                <article key={step.title} className="process-card">
                  <span className="process-card__index">0{index + 1}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              ))}
            </div>
          </SectionPanel>

          <SectionPanel
            eyebrow="Project fit"
            title="Who this website is for"
            description="The page is tailored for customers asking for website development, product delivery, or digital transformation support."
          >
            <div className="fit-grid">
              <article className="fit-card fit-card--accent">
                <h3>Businesses needing a stronger web presence</h3>
                <p>
                  If the current site is dated or unclear, this kind of build creates a
                  cleaner narrative and a better first impression.
                </p>
              </article>
              <article className="fit-card">
                <h3>Teams looking for systems that save time</h3>
                <p>
                  Automation and internal tooling reduce repetitive work without forcing a
                  heavy operational burden on the team.
                </p>
              </article>
              <article className="fit-card">
                <h3>Customers who want measurable outcomes</h3>
                <p>
                  BI and AI initiatives are framed around outcomes, not buzzwords, so the
                  solution stays grounded in business value.
                </p>
              </article>
            </div>
          </SectionPanel>

          <SectionPanel
            eyebrow="Next step"
            title="Ready to start a website project?"
            description="Use this page as the customer-facing front end for an Avidus Interactive website build."
            className="contact-panel"
          >
            <div id="contact" className="contact-cta">
              <div>
                <p className="contact-cta__label">Let’s build something clear, modern, and useful.</p>
                <h3>Send the brief, define the scope, and move toward a fast first version.</h3>
              </div>
              <a className="secondary-cta" href="mailto:hello@avidusinteractive.com">
                hello@avidusinteractive.com
              </a>
            </div>
          </SectionPanel>
        </section>
      </main>
    </div>
  )
}

export default App