import React from 'react'
import './About.css'

const About = () => {
  const team = [
    { id: 1, name: 'Alex Morgan', role: 'CEO & Founder', avatar: '👨‍💼' },
    { id: 2, name: 'Sarah Chen', role: 'Design Director', avatar: '👩‍🎨' },
    { id: 3, name: 'James Wilson', role: 'Tech Lead', avatar: '👨‍💻' },
    { id: 4, name: 'Emily Brown', role: 'Project Manager', avatar: '👩‍💼' }
  ]

  const values = [
    { icon: '💡', title: 'Innovation', description: 'Pushing boundaries with creative solutions' },
    { icon: '🤝', title: 'Collaboration', description: 'Working together to achieve greatness' },
    { icon: '⭐', title: 'Excellence', description: 'Delivering quality in everything we do' },
    { icon: '🌱', title: 'Growth', description: 'Continuous learning and improvement' }
  ]

  return (
    <div className="about-page">
      {/* Hero */}
      <section className="about-hero">
        <div className="container">
          <span className="section-label">About Us</span>
          <h1>We're Nexus</h1>
          <p>A passionate team dedicated to crafting exceptional digital experiences</p>
        </div>
      </section>

      {/* Story */}
      <section className="about-story section">
        <div className="container">
          <div className="story-grid">
            <div className="story-content">
              <h2>Our Story</h2>
              <p>
                Founded in 2012, Nexus began with a simple mission: to help businesses 
                thrive in the digital age. What started as a small team of passionate 
                developers has grown into a full-service digital agency.
              </p>
              <p>
                Today, we work with clients worldwide, from startups to Fortune 500 
                companies, delivering innovative solutions that drive real results.
              </p>
            </div>
            <div className="story-stats">
              <div className="stat-box">
                <span className="stat-number">12+</span>
                <span className="stat-text">Years Experience</span>
              </div>
              <div className="stat-box">
                <span className="stat-number">500+</span>
                <span className="stat-text">Projects Delivered</span>
              </div>
              <div className="stat-box">
                <span className="stat-number">50+</span>
                <span className="stat-text">Team Members</span>
              </div>
              <div className="stat-box">
                <span className="stat-number">30+</span>
                <span className="stat-text">Countries Served</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="about-values section">
        <div className="container">
          <div className="section-header">
            <span className="section-label">Our Values</span>
            <h2 className="section-title">What Drives Us</h2>
          </div>
          <div className="values-grid">
            {values.map((value, index) => (
              <div key={index} className="value-card">
                <span className="value-icon">{value.icon}</span>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="about-team section">
        <div className="container">
          <div className="section-header">
            <span className="section-label">Our Team</span>
            <h2 className="section-title">Meet the Experts</h2>
          </div>
          <div className="team-grid">
            {team.map(member => (
              <div key={member.id} className="team-card">
                <div className="team-avatar">{member.avatar}</div>
                <h3>{member.name}</h3>
                <p>{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default About



