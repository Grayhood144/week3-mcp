import './App.css'

function App() {
  return (
    <div className="app">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1>Transform Your Digital Presence</h1>
            <p className="hero-subtitle">
              We craft modern websites and brands that drive results for ambitious businesses.
            </p>
            <button className="btn-primary">Get Started</button>
          </div>
          <div className="hero-visual">
            <img
              src="/hero-banner.png"
              alt="Modern digital agency creative workspace"
              className="hero-image"
            />
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="services">
        <div className="container">
          <h2 className="section-title">Our Services</h2>
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">🎨</div>
              <h3>Web Design</h3>
              <p>Beautiful, user-centered designs that convert visitors into customers.</p>
              <a href="#" className="service-link">Learn More →</a>
            </div>
            <div className="service-card">
              <div className="service-icon">⚡</div>
              <h3>Development</h3>
              <p>Fast, responsive websites built with modern technologies and best practices.</p>
              <a href="#" className="service-link">Learn More →</a>
            </div>
            <div className="service-card">
              <div className="service-icon">📈</div>
              <h3>Digital Marketing</h3>
              <p>Strategic campaigns that grow your audience and increase engagement.</p>
              <a href="#" className="service-link">Learn More →</a>
            </div>
            <div className="service-card">
              <div className="service-icon">✨</div>
              <h3>Brand Strategy</h3>
              <p>Clear brand identity that resonates with your target audience.</p>
              <a href="#" className="service-link">Learn More →</a>
            </div>
          </div>
        </div>
      </section>

      {/* About/Trust Section */}
      <section className="about">
        <div className="container">
          <div className="about-content">
            <h2>Results-Driven Approach</h2>
            <p>
              We combine strategic thinking with exceptional execution to deliver digital
              experiences that achieve your business goals. Our focus is on measurable
              outcomes, not just beautiful designs.
            </p>
            <img
              src="/team-collaboration.png"
              alt="Professional team collaborating on digital projects"
              className="about-image"
            />
          </div>
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-number">150+</div>
              <div className="stat-label">Projects Completed</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">95%</div>
              <div className="stat-label">Client Satisfaction</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">50+</div>
              <div className="stat-label">Happy Clients</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">5 Years</div>
              <div className="stat-label">In Business</div>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Preview */}
      <section className="portfolio">
        <div className="container">
          <h2 className="section-title">Recent Work</h2>
          <img
            src="/portfolio-showcase.png"
            alt="Responsive web design showcase on multiple devices"
            className="portfolio-showcase-image"
          />
          <div className="portfolio-grid">
            <div className="portfolio-item">
              <div className="portfolio-image"></div>
              <h3>E-Commerce Platform</h3>
              <p>Modern shopping experience for retail brand</p>
            </div>
            <div className="portfolio-item">
              <div className="portfolio-image"></div>
              <h3>SaaS Dashboard</h3>
              <p>Analytics platform for business intelligence</p>
            </div>
            <div className="portfolio-item">
              <div className="portfolio-image"></div>
              <h3>Corporate Website</h3>
              <p>Professional presence for consulting firm</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Start Your Project?</h2>
            <p>Let's discuss how we can help transform your digital presence.</p>
            <button className="btn-primary">Contact Us</button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h4>Services</h4>
              <ul>
                <li><a href="#">Web Design</a></li>
                <li><a href="#">Development</a></li>
                <li><a href="#">Marketing</a></li>
                <li><a href="#">Branding</a></li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>Company</h4>
              <ul>
                <li><a href="#">About</a></li>
                <li><a href="#">Portfolio</a></li>
                <li><a href="#">Contact</a></li>
                <li><a href="#">Blog</a></li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>Connect</h4>
              <div className="social-links">
                <a href="#">Twitter</a>
                <a href="#">LinkedIn</a>
                <a href="#">Instagram</a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2024 Digital Agency. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
