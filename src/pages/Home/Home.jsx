import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import './Home.css'

const Home = () => {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const features = [
    { id: 1, title: 'Responsive Design', icon: '📱', description: 'Perfectly optimized for all devices and screen sizes' },
    { id: 2, title: 'Fast Performance', icon: '⚡', description: 'Lightning-fast load times and smooth interactions' },
    { id: 3, title: 'SEO Optimized', icon: '🔍', description: 'Built with search engine visibility in mind' },
    { id: 4, title: 'Accessibility', icon: '♿', description: 'WCAG compliant for inclusive user experience' }
  ]

  const stats = [
    { value: '500+', label: 'Projects Completed' },
    { value: '98%', label: 'Client Satisfaction' },
    { value: '50+', label: 'Team Members' },
    { value: '12+', label: 'Years Experience' }
  ]

  const testimonials = [
    {
      id: 1,
      name: 'Sarah Johnson',
      role: 'CEO, TechStart',
      content: 'Nexus transformed our digital presence. Their attention to detail and innovative approach exceeded our expectations.',
      avatar: '👩‍💼'
    },
    {
      id: 2,
      name: 'Michael Chen',
      role: 'Founder, GrowthLab',
      content: 'Working with Nexus was a game-changer. They delivered a stunning website that truly represents our brand.',
      avatar: '👨‍💻'
    },
    {
      id: 3,
      name: 'Emily Roberts',
      role: 'Marketing Director',
      content: 'The team at Nexus is incredibly talented. They brought our vision to life with creativity and precision.',
      avatar: '👩‍🎨'
    }
  ]

  return (
    <div className={`home ${isVisible ? 'visible' : ''}`}>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-bg">
          <div className="hero-gradient"></div>
          <div className="hero-pattern"></div>
        </div>
        <div className="container hero-content">
          <div className="hero-text">
            <span className="hero-label animate-fade-in-up">Welcome to Nexus</span>
            <h1 className="hero-title animate-fade-in-up delay-100">
              We Build <span className="text-gradient">Digital Experiences</span> That Matter
            </h1>
            <p className="hero-description animate-fade-in-up delay-200">
              Transform your business with cutting-edge web solutions. We create beautiful, 
              functional, and accessible websites that drive results.
            </p>
            <div className="hero-cta animate-fade-in-up delay-300">
              <Link to="/contact" className="btn btn-primary">
                Get Started
                <span className="btn-arrow">→</span>
              </Link>
              <Link to="/portfolio" className="btn btn-secondary">
                View Our Work
              </Link>
            </div>
          </div>
          <div className="hero-visual animate-fade-in-right delay-400">
            <div className="hero-card">
              <div className="hero-card-header">
                <span className="dot red"></span>
                <span className="dot yellow"></span>
                <span className="dot green"></span>
              </div>
              <div className="hero-card-content">
                <div className="code-line"><span className="keyword">const</span> nexus = {'{'}</div>
                <div className="code-line indent"><span className="property">innovation</span>: <span className="string">"unlimited"</span>,</div>
                <div className="code-line indent"><span className="property">quality</span>: <span className="string">"exceptional"</span>,</div>
                <div className="code-line indent"><span className="property">results</span>: <span className="string">"guaranteed"</span></div>
                <div className="code-line">{'}'}</div>
              </div>
            </div>
          </div>
        </div>
        <div className="hero-scroll">
          <span>Scroll to explore</span>
          <div className="scroll-indicator"></div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features section">
        <div className="container">
          <div className="section-header">
            <span className="section-label">What We Offer</span>
            <h2 className="section-title">Features That Set Us Apart</h2>
            <p className="section-description">
              We combine creativity with technical excellence to deliver outstanding results
            </p>
          </div>
          <div className="features-grid">
            {features.map((feature, index) => (
              <div 
                key={feature.id} 
                className={`feature-card animate-fade-in-up delay-${(index + 1) * 100}`}
              >
                <div className="feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats section">
        <div className="container">
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="stat-item">
                <div className="stat-value">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials section">
        <div className="container">
          <div className="section-header">
            <span className="section-label">Testimonials</span>
            <h2 className="section-title">What Our Clients Say</h2>
          </div>
          <div className="testimonials-grid">
            {testimonials.map((testimonial, index) => (
              <div 
                key={testimonial.id} 
                className={`testimonial-card animate-fade-in-up delay-${(index + 1) * 100}`}
              >
                <div className="testimonial-content">
                  <p>"{testimonial.content}"</p>
                </div>
                <div className="testimonial-author">
                  <div className="author-avatar">{testimonial.avatar}</div>
                  <div className="author-info">
                    <div className="author-name">{testimonial.name}</div>
                    <div className="author-role">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta section">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Start Your Project?</h2>
            <p>Let's create something amazing together</p>
            <Link to="/contact" className="btn btn-primary">
              Contact Us Today
              <span className="btn-arrow">→</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home



