import React, { useState } from 'react'
import './Portfolio.css'

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState('all')

  const categories = ['all', 'web', 'mobile', 'design', 'branding']

  const projects = [
    {
      id: 1,
      title: 'TechFlow Dashboard',
      category: 'web',
      description: 'Analytics dashboard for SaaS platform',
      image: '📊',
      color: '#6366f1'
    },
    {
      id: 2,
      title: 'FitLife App',
      category: 'mobile',
      description: 'Fitness tracking mobile application',
      image: '💪',
      color: '#10b981'
    },
    {
      id: 3,
      title: 'Luxe Brand Identity',
      category: 'branding',
      description: 'Complete brand identity for luxury fashion',
      image: '✨',
      color: '#f59e0b'
    },
    {
      id: 4,
      title: 'EcoShop E-commerce',
      category: 'web',
      description: 'Sustainable products marketplace',
      image: '🌱',
      color: '#22c55e'
    },
    {
      id: 5,
      title: 'FinTrack Mobile',
      category: 'mobile',
      description: 'Personal finance management app',
      image: '💰',
      color: '#3b82f6'
    },
    {
      id: 6,
      title: 'Artisan UI Kit',
      category: 'design',
      description: 'Comprehensive design system',
      image: '🎨',
      color: '#ec4899'
    },
    {
      id: 7,
      title: 'CloudSync Platform',
      category: 'web',
      description: 'Enterprise cloud storage solution',
      image: '☁️',
      color: '#8b5cf6'
    },
    {
      id: 8,
      title: 'Nomad Brand',
      category: 'branding',
      description: 'Travel company branding',
      image: '✈️',
      color: '#06b6d4'
    }
  ]

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(p => p.category === activeFilter)

  return (
    <div className="portfolio-page">
      {/* Hero */}
      <section className="portfolio-hero">
        <div className="container">
          <span className="section-label">Our Work</span>
          <h1>Portfolio</h1>
          <p>Explore our latest projects and creative solutions</p>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="portfolio-content section">
        <div className="container">
          {/* Filters */}
          <div className="portfolio-filters">
            {categories.map(cat => (
              <button
                key={cat}
                className={`filter-btn ${activeFilter === cat ? 'active' : ''}`}
                onClick={() => setActiveFilter(cat)}
              >
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </button>
            ))}
          </div>

          {/* Projects Grid */}
          <div className="portfolio-grid">
            {filteredProjects.map((project, index) => (
              <div 
                key={project.id} 
                className="portfolio-card"
                style={{ '--card-color': project.color }}
              >
                <div className="portfolio-image">
                  <span className="project-icon">{project.image}</span>
                </div>
                <div className="portfolio-info">
                  <span className="project-category">{project.category}</span>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <button className="view-project">
                    View Project
                    <span>→</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Portfolio



