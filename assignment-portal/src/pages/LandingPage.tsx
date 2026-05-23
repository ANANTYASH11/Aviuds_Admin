import { useState } from 'react'
import { Navigation } from '../components/Navigation'
import { MetricCard } from '../components/MetricCard'
import { SectionPanel } from '../components/SectionPanel'
import { StatusBadge } from '../components/StatusBadge'
import {
  blogPosts,
  caseStudies,
  clientLogos,
  companyIntro,
  differentiators,
  faqItems,
  footerLinks,
  pricingPlans,
  processSteps,
  proofPoints,
  services,
  statsCounter,
  supportAreas,
  teamMembers,
  techStack,
  testimonials,
} from '../data/dashboard'
import '../App.css'

export const LandingPage = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  return (
    <div className="app-shell agency-page">
      <div className="background-orb background-orb--one" aria-hidden="true" />
      <div className="background-orb background-orb--two" aria-hidden="true" />
      <div className="background-grid" aria-hidden="true" />

      <Navigation mobileMenuOpen={mobileMenuOpen} setMobileMenuOpen={setMobileMenuOpen} />

      <header className="topbar agency-topbar animate-fade-in-up" id="home">
        <div>
          <p className="eyebrow delay-100">{companyIntro.eyebrow}</p>
          <h1 className="delay-200">{companyIntro.headline}</h1>
          <p className="intro-copy delay-300">{companyIntro.summary}</p>
        </div>

        <div className="topbar-cta">
          <StatusBadge label="Website development partner" tone="info" />
          <a className="primary-cta" href="#contact">
            Start a project
          </a>
        </div>
      </header>

      <main className="agency-layout">
        <section className="hero-panel panel animate-fade-in-up delay-200">
          <div className="hero-copy">
            <p className="panel__eyebrow">Built for businesses that want clarity</p>
            <h2>Modern web development that turns complex goals into simple digital experiences.</h2>
            <p>
              We design and build websites that communicate trust, accelerate conversion,
              and give every visitor a clear path forward. The focus is always business
              value first, execution second, and visual polish throughout.
            </p>
          </div>

          <div className="hero-highlights animate-slide-right delay-300">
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

        {/* ── Trusted By Logos ── */}
        <section className="trusted-section">
          <p className="trusted-label">Trusted by industry leaders</p>
          <div className="logo-ticker">
            <div className="logo-ticker__track">
              {[...clientLogos, ...clientLogos].map((logo, i) => (
                <span key={i} className="logo-ticker__item">{logo}</span>
              ))}
            </div>
          </div>
        </section>

        {/* ── Stats Counter ── */}
        <section className="stats-section">
          {statsCounter.map((stat) => (
            <div key={stat.label} className="counter-card">
              <span className="counter-value">{stat.value}<span className="counter-suffix">{stat.suffix}</span></span>
              <span className="counter-label">{stat.label}</span>
            </div>
          ))}
        </section>

        <section className="content-stack animate-fade-in-up delay-400" id="services">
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

          <SectionPanel
            eyebrow="Proven track record"
            title="Case studies that show real impact"
            description="These projects demonstrate how we turn challenges into measurable wins."
            className="case-studies-section"
          >
            <div className="case-study-grid" id="case-studies">
              {caseStudies.map((study) => (
                <article key={study.title} className="case-study-card">
                  <div className="case-study-card__icon">{study.icon}</div>
                  <div>
                    <StatusBadge label={study.category} tone="info" />
                    <h3>{study.title}</h3>
                  </div>
                  <div className="case-study-grid-content">
                    <div>
                      <p className="case-study-label">Challenge</p>
                      <p>{study.challenge}</p>
                    </div>
                    <div>
                      <p className="case-study-label">Solution</p>
                      <p>{study.solution}</p>
                    </div>
                    <div>
                      <p className="case-study-label">Result</p>
                      <p className="case-study-result">{study.result}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </SectionPanel>

          <SectionPanel
            eyebrow="Client trust"
            title="What customers say about working with Avidus Interactive"
            description="The outcomes speak louder than marketing claims."
          >
            <div className="testimonial-grid">
              {testimonials.map((testimonial) => (
                <article key={testimonial.author} className="testimonial-card">
                  <p className="testimonial-quote">\"{testimonial.quote}\"</p>
                  <div className="testimonial-author">
                    <strong>{testimonial.author}</strong>
                    <span>{testimonial.role}</span>
                    <span className="testimonial-company">{testimonial.company}</span>
                  </div>
                </article>
              ))}
            </div>
          </SectionPanel>

          <SectionPanel
            eyebrow="Our team"
            title="Meet the people behind every project"
            description="Experience, clarity, and genuine care for customer outcomes."
            className="team-section"
          >
            <div className="team-grid" id="about">
              {teamMembers.map((member) => (
                <article key={member.name} className="team-card">
                  <div className="team-card__avatar">{member.name.charAt(0)}</div>
                  <h3>{member.name}</h3>
                  <p className="team-card__role">{member.role}</p>
                  <p className="team-card__bio">{member.bio}</p>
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

          {/* ── Tech Stack ── */}
          <SectionPanel
            eyebrow="Technology"
            title="Built with modern, battle-tested tools"
            description="We use an industry-leading stack to deliver fast, scalable, and maintainable solutions."
          >
            <div className="tech-grid" id="tech">
              {techStack.map((tech) => (
                <div key={tech.name} className="tech-chip">
                  <span className="tech-chip__name">{tech.name}</span>
                  <span className="tech-chip__category">{tech.category}</span>
                </div>
              ))}
            </div>
          </SectionPanel>

          {/* ── Pricing ── */}
          <SectionPanel
            eyebrow="Pricing"
            title="Transparent pricing. No hidden fees."
            description="Choose a plan that fits your needs. Every project includes strategy, design, development, and launch."
          >
            <div className="pricing-grid" id="pricing">
              {pricingPlans.map((plan) => (
                <article key={plan.name} className={`pricing-card ${plan.highlighted ? 'pricing-card--highlighted' : ''}`}>
                  {plan.highlighted && <span className="pricing-badge">Most Popular</span>}
                  <h3>{plan.name}</h3>
                  <div className="pricing-price">
                    <span className="pricing-amount">{plan.price}</span>
                    <span className="pricing-period">{plan.period}</span>
                  </div>
                  <p className="pricing-description">{plan.description}</p>
                  <ul className="pricing-features">
                    {plan.features.map((f) => (
                      <li key={f}>✓ {f}</li>
                    ))}
                  </ul>
                  <a href="#contact" className={plan.highlighted ? 'primary-cta pricing-cta' : 'secondary-cta pricing-cta'}>{plan.cta}</a>
                </article>
              ))}
            </div>
          </SectionPanel>

          {/* ── Blog / Insights ── */}
          <SectionPanel
            eyebrow="Insights"
            title="Latest from the Avidus blog"
            description="Practical thinking on web development, automation, and digital strategy."
          >
            <div className="blog-grid" id="blog">
              {blogPosts.map((post) => (
                <article key={post.title} className="blog-card">
                  <div className="blog-card__meta">
                    <StatusBadge label={post.category} tone="info" />
                    <span className="blog-card__date">{post.date}</span>
                  </div>
                  <h3>{post.title}</h3>
                  <p>{post.excerpt}</p>
                  <div className="blog-card__footer">
                    <span>{post.author}</span>
                    <span className="blog-card__readtime">{post.readTime}</span>
                  </div>
                </article>
              ))}
            </div>
          </SectionPanel>

          {/* ── FAQ ── */}
          <SectionPanel
            eyebrow="FAQ"
            title="Frequently asked questions"
            description="Everything you need to know about working with us."
          >
            <div className="faq-list" id="faq">
              {faqItems.map((item, i) => (
                <div key={i} className={`faq-item ${openFaq === i ? 'faq-item--open' : ''}`}>
                  <button className="faq-question" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                    <span>{item.question}</span>
                    <span className="faq-icon">{openFaq === i ? '−' : '+'}</span>
                  </button>
                  <div className="faq-answer">
                    <p>{item.answer}</p>
                  </div>
                </div>
              ))}
            </div>
          </SectionPanel>

          {/* ── Newsletter ── */}
          <section className="newsletter-section">
            <div className="newsletter-content">
              <h2>Stay ahead of the curve</h2>
              <p>Get monthly insights on web development trends, automation strategies, and digital growth. No spam, unsubscribe anytime.</p>
              <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
                <input type="email" placeholder="Enter your email address" className="newsletter-input" />
                <button type="submit" className="primary-cta newsletter-btn">Subscribe</button>
              </form>
              <p className="newsletter-note">Join 2,400+ founders and technical leaders.</p>
            </div>
          </section>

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
                <p className="contact-cta__label">Let's build something clear, modern, and useful.</p>
                <h3>Send the brief, define the scope, and move toward a fast first version.</h3>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', alignItems: 'flex-start' }}>
                <a className="secondary-cta" href="mailto:info@avidusinteractive.com">
                  info@avidusinteractive.com
                </a>
                <a className="secondary-cta" href="tel:+918867803291" style={{ opacity: 0.85 }}>
                  +91 8867803291
                </a>
              </div>
            </div>
          </SectionPanel>
        </section>
      </main>

      <footer className="footer">
        <div className="footer__top">
          <div className="footer__content">
            <div className="footer__brand">
              <h3>Avidus Interactive</h3>
              <p>We help customers achieve Digital Transformation and establish AI workbench for internal and external business operations.</p>
            </div>

            <nav className="footer__nav">
              <div>
                <p className="footer__nav-title">Services</p>
                <ul>
                  {footerLinks.services.map((link) => (
                    <li key={link.label}>
                      <a href={link.href}>{link.label}</a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="footer__nav-title">Company</p>
                <ul>
                  {footerLinks.company.map((link) => (
                    <li key={link.label}>
                      <a href={link.href}>{link.label}</a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="footer__nav-title">Legal</p>
                <ul>
                  {footerLinks.legal.map((link) => (
                    <li key={link.label}>
                      <a href={link.href}>{link.label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            </nav>
          </div>
        </div>

        <div className="footer__bottom">
          <p>&copy; 2026 Avidus Interactive. All rights reserved.</p>
          <div className="footer__socials">
            <a href="#" aria-label="LinkedIn">LinkedIn</a>
            <a href="#" aria-label="Twitter">Twitter</a>
            <a href="#" aria-label="GitHub">GitHub</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default LandingPage