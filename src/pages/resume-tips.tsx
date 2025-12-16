import Layout from '@/components/Layout'
import Head from 'next/head'

export default function ResumeTips() {
  return (
    <>
      <Head>
        <title>Resume Tips - AhhChip</title>
      </Head>
      <Layout>
        <div className="info-page">
          <div className="info-container">
            <h1>Resume Writing Tips</h1>
            <p className="info-subtitle">Create a winning resume that gets you noticed by employers</p>
            
            <div className="info-section">
              <h2>📝 Essential Resume Sections</h2>
              <div className="tips-grid" style={{ display: 'grid', gap: '2rem' }}>
                <div className="tip-card">
                  <h3><i className="fas fa-user"></i> Contact Information</h3>
                  <ul className="feature-list">
                    <li><i className="fas fa-check-circle"></i> Full name (professional, no nicknames)</li>
                    <li><i className="fas fa-check-circle"></i> Phone number (mobile preferred)</li>
                    <li><i className="fas fa-check-circle"></i> Professional email address</li>
                    <li><i className="fas fa-check-circle"></i> LinkedIn profile (optional but recommended)</li>
                    <li><i className="fas fa-check-circle"></i> Location (city and country)</li>
                  </ul>
                </div>

                <div className="tip-card">
                  <h3><i className="fas fa-briefcase"></i> Work Experience</h3>
                  <ul className="feature-list">
                    <li><i className="fas fa-check-circle"></i> List in reverse chronological order</li>
                    <li><i className="fas fa-check-circle"></i> Include job title, company, dates</li>
                    <li><i className="fas fa-check-circle"></i> Use action verbs (Led, Managed, Developed)</li>
                    <li><i className="fas fa-check-circle"></i> Quantify achievements with numbers</li>
                    <li><i className="fas fa-check-circle"></i> Focus on results and impact</li>
                  </ul>
                </div>

                <div className="tip-card">
                  <h3><i className="fas fa-graduation-cap"></i> Education</h3>
                  <ul className="feature-list">
                    <li><i className="fas fa-check-circle"></i> Degree and major</li>
                    <li><i className="fas fa-check-circle"></i> University name and location</li>
                    <li><i className="fas fa-check-circle"></i> Graduation year</li>
                    <li><i className="fas fa-check-circle"></i> Relevant coursework (if recent graduate)</li>
                    <li><i className="fas fa-check-circle"></i> GPA (if impressive)</li>
                  </ul>
                </div>

                <div className="tip-card">
                  <h3><i className="fas fa-cogs"></i> Skills</h3>
                  <ul className="feature-list">
                    <li><i className="fas fa-check-circle"></i> List relevant technical skills</li>
                    <li><i className="fas fa-check-circle"></i> Include software and tools</li>
                    <li><i className="fas fa-check-circle"></i> Add language proficiency</li>
                    <li><i className="fas fa-check-circle"></i> Highlight certifications</li>
                    <li><i className="fas fa-check-circle"></i> Organize by category</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="info-section">
              <h2>✨ Best Practices</h2>
              <ul className="feature-list">
                <li><i className="fas fa-check-circle"></i> <strong>Keep it concise:</strong> 1-2 pages maximum</li>
                <li><i className="fas fa-check-circle"></i> <strong>Use clear formatting:</strong> Easy to scan and read</li>
                <li><i className="fas fa-check-circle"></i> <strong>Tailor for each job:</strong> Customize based on job description</li>
                <li><i className="fas fa-check-circle"></i> <strong>Proofread carefully:</strong> No typos or grammar errors</li>
                <li><i className="fas fa-check-circle"></i> <strong>Use keywords:</strong> Include terms from job posting</li>
                <li><i className="fas fa-check-circle"></i> <strong>Save as PDF:</strong> Maintains formatting across devices</li>
              </ul>
            </div>

            <div className="info-section">
              <h2>❌ Common Mistakes to Avoid</h2>
              <ul className="feature-list">
                <li><i className="fas fa-times-circle" style={{ color: 'var(--danger)' }}></i> Using an unprofessional email address</li>
                <li><i className="fas fa-times-circle" style={{ color: 'var(--danger)' }}></i> Including irrelevant work experience</li>
                <li><i className="fas fa-times-circle" style={{ color: 'var(--danger)' }}></i> Using generic objective statements</li>
                <li><i className="fas fa-times-circle" style={{ color: 'var(--danger)' }}></i> Listing duties instead of achievements</li>
                <li><i className="fas fa-times-circle" style={{ color: 'var(--danger)' }}></i> Having gaps without explanation</li>
                <li><i className="fas fa-times-circle" style={{ color: 'var(--danger)' }}></i> Using too many fonts or colors</li>
              </ul>
            </div>

            <div className="info-section">
              <h2>🚀 Action Verbs to Use</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem', marginTop: '1rem' }}>
                <div>
                  <h4>Leadership</h4>
                  <p>Led, Managed, Directed, Coordinated, Supervised</p>
                </div>
                <div>
                  <h4>Achievement</h4>
                  <p>Achieved, Improved, Increased, Exceeded, Delivered</p>
                </div>
                <div>
                  <h4>Creation</h4>
                  <p>Developed, Created, Designed, Built, Established</p>
                </div>
                <div>
                  <h4>Communication</h4>
                  <p>Presented, Negotiated, Collaborated, Communicated</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Layout>
    </>
  )
}
