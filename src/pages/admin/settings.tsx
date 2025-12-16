import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import Head from 'next/head'
import Link from 'next/link'

export default function AdminSettings() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [activeTab, setActiveTab] = useState('general')

  useEffect(() => {
    const currentUser = localStorage.getItem('currentUser')
    if (!currentUser) {
      router.push('/login')
      return
    }
    const userData = JSON.parse(currentUser)
    if (userData.role !== 'admin') {
      router.push('/')
      return
    }
    setUser(userData)
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem('currentUser')
    router.push('/login')
  }

  if (!user) return null

  return (
    <>
      <Head>
        <title>Admin Settings - AhhChip</title>
      </Head>
      
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-logo">
            <Link href="/admin/dashboard">
              <img src="/ahchip.png" alt="AhhChip Logo" className="logo-img" />
            </Link>
          </div>
          
          <div className="nav-user dropdown">
            <div className="user-avatar">
              <img src="https://via.placeholder.com/40" alt="Admin" />
            </div>
            <ul className="dropdown-menu user-dropdown-menu">
              <li><a href="#"><i className="fas fa-user"></i> Profile</a></li>
              <li><a href="#" onClick={handleLogout}><i className="fas fa-sign-out-alt"></i> Logout</a></li>
            </ul>
          </div>
        </div>
      </nav>

      <div className="admin-container">
        <aside className="admin-sidebar">
          <h3>Admin Panel</h3>
          <ul className="admin-nav">
            <li>
              <Link href="/admin/dashboard">
                <i className="fas fa-briefcase"></i> Manage Jobs
              </Link>
            </li>
            <li>
              <Link href="/admin/dashboard">
                <i className="fas fa-spider"></i> Job Crawler
              </Link>
            </li>
            <li>
              <Link href="/admin/dashboard">
                <i className="fas fa-users"></i> Users
              </Link>
            </li>
            <li>
              <Link href="/admin/dashboard">
                <i className="fas fa-chart-line"></i> Analytics
              </Link>
            </li>
            <li className="active">
              <Link href="/admin/settings">
                <i className="fas fa-cog"></i> Settings
              </Link>
            </li>
          </ul>
        </aside>

        <main className="admin-main">
          <div className="admin-tab-content">
            <div className="admin-header">
              <h1>Admin Settings</h1>
            </div>

            <div className="tabs">
              <button 
                className={`tab-btn ${activeTab === 'general' ? 'active' : ''}`}
                onClick={() => setActiveTab('general')}
              >
                <i className="fas fa-cog"></i> General
              </button>
              <button 
                className={`tab-btn ${activeTab === 'email' ? 'active' : ''}`}
                onClick={() => setActiveTab('email')}
              >
                <i className="fas fa-envelope"></i> Email
              </button>
              <button 
                className={`tab-btn ${activeTab === 'security' ? 'active' : ''}`}
                onClick={() => setActiveTab('security')}
              >
                <i className="fas fa-shield-alt"></i> Security
              </button>
              <button 
                className={`tab-btn ${activeTab === 'integrations' ? 'active' : ''}`}
                onClick={() => setActiveTab('integrations')}
              >
                <i className="fas fa-plug"></i> Integrations
              </button>
            </div>

            {activeTab === 'general' && (
              <div className="tab-content active" style={{ background: 'white', padding: '2rem', borderRadius: '12px', marginTop: '2rem' }}>
                <h2>General Settings</h2>
                <form className="admin-form">
                  <div className="form-group">
                    <label htmlFor="siteName">Site Name</label>
                    <input type="text" id="siteName" defaultValue="AhhChip" />
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="siteDescription">Site Description</label>
                    <textarea id="siteDescription" rows={4} defaultValue="AI-powered job matching platform"></textarea>
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="contactEmail">Contact Email</label>
                    <input type="email" id="contactEmail" defaultValue="support@ahhchip.com" />
                  </div>
                  
                  <div className="form-group">
                    <label>
                      <input type="checkbox" defaultChecked />
                      <span style={{ marginLeft: '0.5rem' }}>Enable job recommendations</span>
                    </label>
                  </div>
                  
                  <div className="form-group">
                    <label>
                      <input type="checkbox" defaultChecked />
                      <span style={{ marginLeft: '0.5rem' }}>Allow user registration</span>
                    </label>
                  </div>
                  
                  <button type="submit" className="btn-primary">
                    <i className="fas fa-save"></i> Save Changes
                  </button>
                </form>
              </div>
            )}

            {activeTab === 'email' && (
              <div className="tab-content active" style={{ background: 'white', padding: '2rem', borderRadius: '12px', marginTop: '2rem' }}>
                <h2>Email Configuration</h2>
                <form className="admin-form">
                  <div className="form-group">
                    <label htmlFor="smtpHost">SMTP Host</label>
                    <input type="text" id="smtpHost" placeholder="smtp.gmail.com" />
                  </div>
                  
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="smtpPort">SMTP Port</label>
                      <input type="number" id="smtpPort" defaultValue="587" />
                    </div>
                    
                    <div className="form-group">
                      <label htmlFor="smtpUser">SMTP Username</label>
                      <input type="text" id="smtpUser" />
                    </div>
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="smtpPassword">SMTP Password</label>
                    <input type="password" id="smtpPassword" />
                  </div>
                  
                  <div className="form-group">
                    <label>
                      <input type="checkbox" />
                      <span style={{ marginLeft: '0.5rem' }}>Enable email notifications</span>
                    </label>
                  </div>
                  
                  <button type="submit" className="btn-primary">
                    <i className="fas fa-save"></i> Save Email Settings
                  </button>
                </form>
              </div>
            )}

            {activeTab === 'security' && (
              <div className="tab-content active" style={{ background: 'white', padding: '2rem', borderRadius: '12px', marginTop: '2rem' }}>
                <h2>Security Settings</h2>
                <form className="admin-form">
                  <div className="form-group">
                    <label>
                      <input type="checkbox" defaultChecked />
                      <span style={{ marginLeft: '0.5rem' }}>Require email verification</span>
                    </label>
                  </div>
                  
                  <div className="form-group">
                    <label>
                      <input type="checkbox" defaultChecked />
                      <span style={{ marginLeft: '0.5rem' }}>Enable two-factor authentication</span>
                    </label>
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="sessionTimeout">Session Timeout (minutes)</label>
                    <input type="number" id="sessionTimeout" defaultValue="30" />
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="passwordMinLength">Minimum Password Length</label>
                    <input type="number" id="passwordMinLength" defaultValue="8" />
                  </div>
                  
                  <button type="submit" className="btn-primary">
                    <i className="fas fa-save"></i> Save Security Settings
                  </button>
                </form>
              </div>
            )}

            {activeTab === 'integrations' && (
              <div className="tab-content active" style={{ background: 'white', padding: '2rem', borderRadius: '12px', marginTop: '2rem' }}>
                <h2>Third-Party Integrations</h2>
                
                <div className="integration-card" style={{ background: 'var(--light-bg)', padding: '1.5rem', borderRadius: '12px', marginBottom: '1rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <h3 style={{ margin: '0 0 0.5rem 0' }}><i className="fab fa-google"></i> Google OAuth</h3>
                      <p style={{ margin: 0, color: 'var(--light-text)' }}>Allow users to sign in with Google</p>
                    </div>
                    <label className="switch">
                      <input type="checkbox" defaultChecked />
                      <span className="slider"></span>
                    </label>
                  </div>
                </div>

                <div className="integration-card" style={{ background: 'var(--light-bg)', padding: '1.5rem', borderRadius: '12px', marginBottom: '1rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <h3 style={{ margin: '0 0 0.5rem 0' }}><i className="fab fa-linkedin"></i> LinkedIn Integration</h3>
                      <p style={{ margin: 0, color: 'var(--light-text)' }}>Import jobs from LinkedIn</p>
                    </div>
                    <label className="switch">
                      <input type="checkbox" />
                      <span className="slider"></span>
                    </label>
                  </div>
                </div>

                <div className="integration-card" style={{ background: 'var(--light-bg)', padding: '1.5rem', borderRadius: '12px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <h3 style={{ margin: '0 0 0.5rem 0' }}><i className="fas fa-robot"></i> AI Job Matching</h3>
                      <p style={{ margin: 0, color: 'var(--light-text)' }}>Enable ML-powered job recommendations</p>
                    </div>
                    <label className="switch">
                      <input type="checkbox" defaultChecked />
                      <span className="slider"></span>
                    </label>
                  </div>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </>
  )
}
