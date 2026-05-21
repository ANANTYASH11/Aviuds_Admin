type NavigationProps = {
  mobileMenuOpen: boolean
  setMobileMenuOpen: (open: boolean) => void
}

export function Navigation({ mobileMenuOpen, setMobileMenuOpen }: NavigationProps) {
  return (
    <>
      <nav className="navbar">
        <div className="navbar__content">
          <div className="navbar__brand">
            <span className="navbar__logo">Avidus Interactive</span>
          </div>

          <button
            type="button"
            className="navbar__hamburger"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <span className="hamburger__line" />
            <span className="hamburger__line" />
            <span className="hamburger__line" />
          </button>

          <div className={`navbar__menu ${mobileMenuOpen ? 'navbar__menu--open' : ''}`}>
            <a href="#home" className="navbar__link" onClick={() => setMobileMenuOpen(false)}>
              Home
            </a>
            <a href="#services" className="navbar__link" onClick={() => setMobileMenuOpen(false)}>
              Services
            </a>
            <a href="#case-studies" className="navbar__link" onClick={() => setMobileMenuOpen(false)}>
              Case Studies
            </a>
            <a href="#about" className="navbar__link" onClick={() => setMobileMenuOpen(false)}>
              About
            </a>
            <a href="/login" className="navbar__link navbar__link--login" onClick={() => setMobileMenuOpen(false)}>
              Log In
            </a>
            <a href="#contact" className="navbar__link navbar__link--cta" onClick={() => setMobileMenuOpen(false)}>
              Get Started
            </a>
          </div>
        </div>
      </nav>
      {mobileMenuOpen && <div className="mobile-menu-overlay" onClick={() => setMobileMenuOpen(false)} />}
    </>
  )
}
