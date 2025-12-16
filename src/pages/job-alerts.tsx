import { useState } from 'react'
import Layout from '@/components/Layout'
import Head from 'next/head'

export default function JobAlerts() {
  const [showModal, setShowModal] = useState(false)

  const handleSubmit = (e: any) => {
    e.preventDefault()
    alert('Job alert created successfully!')
    setShowModal(false)
  }

  return (
    <>
      <Head>
        <title>Job Alerts - AhhChip</title>
      </Head>
      <Layout>
        <div className="info-page">
          <div className="info-container">
            <h1>Job Alerts</h1>
            <p className="info-subtitle">Get notified when new jobs matching your preferences are posted</p>
            
            <div className="alerts-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '2rem', marginBottom: '2rem' }}>
              <p style={{ maxWidth: '600px' }}>Set up personalized job alerts and never miss an opportunity. We&apos;ll send you email notifications when new jobs matching your criteria are posted.</p>
              <button className="btn-primary" onClick={() => setShowModal(true)}>
                <i className="fas fa-plus"></i> Create New Alert
              </button>
            </div>
            
            <div className="alerts-list" style={{ marginTop: '2rem' }}>
              <h2>Your Active Alerts</h2>
              
              <div className="alert-card" style={{ background: 'white', padding: '1.5rem', borderRadius: '12px', marginTop: '1rem' }}>
                <div className="alert-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                  <div>
                    <h3 style={{ margin: '0 0 0.5rem 0' }}>Software Engineer - Remote</h3>
                    <p className="alert-meta" style={{ margin: 0, color: 'var(--light-text)', fontSize: '0.9rem' }}>
                      <i className="fas fa-bell"></i> Daily notifications • 
                      <i className="fas fa-calendar"></i> Created 2 days ago
                    </p>
                  </div>
                  <div className="alert-actions">
                    <button className="btn-icon" title="Edit"><i className="fas fa-edit"></i></button>
                    <button className="btn-icon btn-delete" title="Delete"><i className="fas fa-trash"></i></button>
                  </div>
                </div>
                <div className="alert-criteria" style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
                  <span className="criteria-tag" style={{ padding: '0.5rem 1rem', background: 'var(--light-bg)', borderRadius: '20px', fontSize: '0.85rem' }}>
                    <i className="fas fa-briefcase"></i> Technology
                  </span>
                  <span className="criteria-tag" style={{ padding: '0.5rem 1rem', background: 'var(--light-bg)', borderRadius: '20px', fontSize: '0.85rem' }}>
                    <i className="fas fa-map-marker-alt"></i> Remote
                  </span>
                  <span className="criteria-tag" style={{ padding: '0.5rem 1rem', background: 'var(--light-bg)', borderRadius: '20px', fontSize: '0.85rem' }}>
                    <i className="fas fa-dollar-sign"></i> $100k+
                  </span>
                  <span className="criteria-tag" style={{ padding: '0.5rem 1rem', background: 'var(--light-bg)', borderRadius: '20px', fontSize: '0.85rem' }}>
                    <i className="fas fa-clock"></i> Full-time
                  </span>
                </div>
                <div className="alert-stats">
                  <span className="stat-badge" style={{ padding: '0.5rem 1rem', background: 'var(--primary-orange)', color: 'white', borderRadius: '20px', fontSize: '0.85rem', fontWeight: 600 }}>
                    12 new jobs this week
                  </span>
                </div>
              </div>
            </div>
            
            <div className="info-section" style={{ marginTop: '3rem' }}>
              <h2>How Job Alerts Work</h2>
              <div className="step-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '2rem', marginTop: '2rem' }}>
                <div className="step-item" style={{ textAlign: 'center' }}>
                  <div className="step-number" style={{ width: '60px', height: '60px', background: 'var(--primary-orange)', color: 'white', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', fontWeight: 'bold', margin: '0 auto 1rem' }}>1</div>
                  <h3>Set Your Criteria</h3>
                  <p style={{ color: 'var(--light-text)' }}>Choose job title, location, salary range, job type, and other preferences</p>
                </div>
                <div className="step-item" style={{ textAlign: 'center' }}>
                  <div className="step-number" style={{ width: '60px', height: '60px', background: 'var(--primary-orange)', color: 'white', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', fontWeight: 'bold', margin: '0 auto 1rem' }}>2</div>
                  <h3>Choose Frequency</h3>
                  <p style={{ color: 'var(--light-text)' }}>Decide how often you want to receive notifications: daily, weekly, or instant</p>
                </div>
                <div className="step-item" style={{ textAlign: 'center' }}>
                  <div className="step-number" style={{ width: '60px', height: '60px', background: 'var(--primary-orange)', color: 'white', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', fontWeight: 'bold', margin: '0 auto 1rem' }}>3</div>
                  <h3>Get Notified</h3>
                  <p style={{ color: 'var(--light-text)' }}>Receive email notifications when new jobs match your criteria</p>
                </div>
                <div className="step-item" style={{ textAlign: 'center' }}>
                  <div className="step-number" style={{ width: '60px', height: '60px', background: 'var(--primary-orange)', color: 'white', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', fontWeight: 'bold', margin: '0 auto 1rem' }}>4</div>
                  <h3>Apply Quickly</h3>
                  <p style={{ color: 'var(--light-text)' }}>Click through to view and apply to jobs directly from the notification</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {showModal && (
          <div className="modal" style={{ display: 'flex' }}>
            <div className="modal-content admin-modal-content">
              <div className="modal-header">
                <h2>Create Job Alert</h2>
                <button className="close-btn" onClick={() => setShowModal(false)}>&times;</button>
              </div>
              
              <form className="admin-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="alertTitle">Alert Name *</label>
                  <input type="text" id="alertTitle" placeholder="e.g., Software Engineer - Remote" required />
                </div>
                
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="alertKeywords">Keywords</label>
                    <input type="text" id="alertKeywords" placeholder="e.g., JavaScript, React" />
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="alertLocation">Location</label>
                    <input type="text" id="alertLocation" placeholder="e.g., San Francisco, Remote" />
                  </div>
                </div>
                
                <div className="form-group">
                  <label htmlFor="alertFrequency">Notification Frequency *</label>
                  <select id="alertFrequency" required>
                    <option value="instant">Instant (as jobs are posted)</option>
                    <option value="daily">Daily Digest</option>
                    <option value="weekly">Weekly Summary</option>
                  </select>
                </div>
                
                <div className="modal-actions">
                  <button type="button" className="btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                  <button type="submit" className="btn-primary">
                    <i className="fas fa-bell"></i> Create Alert
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </Layout>
    </>
  )
}
