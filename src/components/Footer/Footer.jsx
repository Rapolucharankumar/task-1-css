import React from 'react'
import { Link } from 'react-router-dom'
import './Footer.css'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    company: [
      { name: 'About Us', path: '/about' },
      { name: 'Services', path: '/services' },
      { name: 'Portfolio', path: '/portfolio' },
      { name: 'Contact', path: '/contact' }
    ],
    services: [
      { name: 'Web Development', path: '/services' },
      { name: 'UI/UX Design', path: '/services' },
      { name: 'Mobile Apps', path: '/services' },
      { name: 'Consulting', path: '/services' }
    ],
    social: [
      { name: 'Twitter', url: '#', icon: '𝕏' },
      { name: 'LinkedIn', url: '#', icon: 'in' },
      { name: 'GitHub', url: '#', icon: '⌘' },
      { name: 'Dribbble', url: '#', icon: '◉' }
    ]
  }

  return (
    <footer className="footer" role="contentinfo">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <span className="logo-icon">N</span>
              <span className="logo-text">Nexus</span>
            </Link>
            <p className="footer-description">
              Building exceptional digital experiences with modern technology and creative design.
            </p>
          </div>

          <div className="footer-links">
            <h4>Company</h4>
            <ul>
              {footerLinks.company.map(link => (
                <li key={link.name}>
                  <Link to={link.path}>{link.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-links">
            <h4>Services</h4>
            <ul>
              {footerLinks.services.map(link => (
                <li key={link.name}>
                  <Link to={link.path}>{link.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-links">
            <h4>Connect</h4>
            <div className="social-links">
              {footerLinks.social.map(link => (
                <a 
                  key={link.name} 
                  href={link.url} 
                  aria-label={link.name}
                  className="social-link"
                >
                  {link.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {currentYear} Nexus. All rights reserved.</p>
          <div className="footer-legal">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer



