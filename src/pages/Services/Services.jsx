import React from 'react'
import { Link } from 'react-router-dom'
import './Services.css'

const Services = () => {
  const services = [
    {
      id: 1,
      icon: '🌐',
      title: 'Web Development',
      description: 'Custom websites built with modern technologies. From simple landing pages to complex web applications.',
      features: ['React & Next.js', 'Responsive Design', 'Performance Optimized', 'SEO Friendly']
    },
    {
      id: 2,
      icon: '🎨',
      title: 'UI/UX Design',
      description: 'Beautiful, intuitive designs that enhance user experience and drive engagement.',
      features: ['User Research', 'Wireframing', 'Prototyping', 'Design Systems']
    },
    {
      id: 3,
      icon: '📱',
      title: 'Mobile Development',
      description: 'Native and cross-platform mobile applications for iOS and Android.',
      features: ['React Native', 'iOS & Android', 'App Store Launch', 'Push Notifications']
    },
    {
      id: 4,
      icon: '☁️',
      title: 'Cloud Solutions',
      description: 'Scalable cloud infrastructure and deployment solutions for your applications.',
      features: ['AWS & Azure', 'CI/CD Pipelines', 'Auto Scaling', 'Security']
    },
    {
      id: 5,
      icon: '🛒',
      title: 'E-Commerce',
      description: 'Complete online store solutions with payment integration and inventory management.',
      features: ['Shopping Cart', 'Payment Gateway', 'Inventory System', 'Analytics']
    },
    {
      id: 6,
      icon: '🔧',
      title: 'Maintenance & Support',
      description: 'Ongoing support and maintenance to keep your digital products running smoothly.',
      features: ['24/7 Monitoring', 'Bug Fixes', 'Updates', 'Performance Tuning']
    }
  ]

  const process = [
    { step: '01', title: 'Discovery', description: 'Understanding your goals and requirements' },
    { step: '02', title: 'Strategy', description: 'Creating a roadmap for success' },
    { step: '03', title: 'Design', description: 'Crafting beautiful user experiences' },
    { step: '04', title: 'Development', description: 'Building with modern technologies' },
    { step: '05', title: 'Testing', description: 'Ensuring quality and performance' },
    { step: '06', title: 'Launch', description: 'Deploying and supporting your project' }
  ]

  return (
    <div className="services-page">
      {/* Hero */}
      <section className="services-hero">
        <div className="container">
          <span className="section-label">Our Services</span>
          <h1>Solutions That Drive Results</h1>
          <p>Comprehensive digital services to transform your business</p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="services-list section">
        <div className="container">
          <div className="services-grid">
            {services.map((service, index) => (
              <div 
                key={service.id} 
                className={`service-card animate-fade-in-up delay-${(index % 3 + 1) * 100}`}
              >
                <div className="service-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <ul className="service-features">
                  {service.features.map((feature, i) => (
                    <li key={i}>
                      <span className="check">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="process section">
        <div className="container">
          <div className="section-header">
            <span className="section-label">Our Process</span>
            <h2 className="section-title">How We Work</h2>
            <p className="section-description">
              A proven methodology that delivers exceptional results
            </p>
          </div>
          <div className="process-grid">
            {process.map((item, index) => (
              <div key={index} className="process-item">
                <div className="process-step">{item.step}</div>
                <h4>{item.title}</h4>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="services-cta section">
        <div className="container">
          <div className="cta-box">
            <h2>Ready to Get Started?</h2>
            <p>Let's discuss how we can help your business grow</p>
            <Link to="/contact" className="btn btn-primary">
              Contact Us
              <span className="btn-arrow">→</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Services



