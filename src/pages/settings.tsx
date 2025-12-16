import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import Layout from '@/components/Layout'
import Head from 'next/head'

export default function Settings() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [activeTab, setActiveTab] = useState('profile')

  useEffect(() => {
    const currentUser = localStorage.getItem('currentUser')
    if (!currentUser) {
      router.push('/login')
      return
    }
    setUser(JSON.parse(currentUser))
  }, [router])

  if (!user) return null

  return (
    <>
      <Head>
        <title>Settings - AhhChip</title>
      </Head>
      <Layout>
        <div className="info-page">
          <div className="info-container">
            <h1>Settings</h1>
            <p className="info-subtitle">Manage your account preferences</p>
            
            <div className="tabs">
              <button 
                className={`tab-btn ${activeTab === 'profile' ? 'active' : ''}`}
                onClick={() => setActiveTab('profile')}
              >
                <i className="fas fa-user"></i> Profile
              </button>
              <button 
                className={`tab-btn ${activeTab === 'account' ? 'active' : ''}`}
                onClick={() => setActiveTab('account')}
              >
                <i className="fas fa-cog"></i> Account
              </button>
              <button 
                className={`tab-btn ${activeTab === 'notifications' ? 'active' : ''}`}
                onClick={() => setActiveTab('notifications')}
              >
                <i className="fas fa-bell"></i> Notifications
              </button>
              <button 
                className={`tab-btn ${activeTab === 'privacy' ? 'active' : ''}`}
                onClick={() => setActiveTab('privacy')}
              >
                <i className="fas fa-shield-alt"></i> Privacy
              </button>
            </div>

            {activeTab === 'profile' && (
              <div className="tab-content active" style={{ background: 'white', padding: '2rem', borderRadius: '12px', marginTop: '2rem' }}>
                <h2>Profile Information</h2>
                <form className="settings-form">
                  <div className="form-group-auth">
                    <label htmlFor="fullname">Full Name</label>
                    <input type="text" id="fullname" defaultValue={user.fullname} />
                  </div>
                  
                  <div className="form-group-auth">
                    <label htmlFor="email">Email</label>
                    <input type="email" id="email" defaultValue={user.email} disabled />
                  </div>
                  
                  <div className="form-group-auth">
                    <label htmlFor="phone">Phone</label>
                    <input type="tel" id="phone" placeholder="+855 12 345 678" />
                  </div>
                  
                  <div className="form-group-auth">
                    <label htmlFor="location">Location</label>
                    <input type="text" id="location" placeholder="Phnom Penh, Cambodia" />
                  </div>
                  
                  <button type="submit" className="btn-primary">
                    <i className="fas fa-save"></i> Save Changes
                  </button>
                </form>
              </div>
            )}

            {activeTab === 'account' && (
              <div className="tab-content active" style={{ background: 'white', padding: '2rem', borderRadius: '12px', marginTop: '2rem' }}>
                <h2>Account Settings</h2>
                <form className="settings-form">
                  <div className="form-group-auth">
                    <label htmlFor="currentPassword">Current Password</label>
                    <input type="password" id="currentPassword" />
                  </div>
                  
                  <div className="form-group-auth">
                    <label htmlFor="newPassword">New Password</label>
                    <input type="password" id="newPassword" />
                  </div>
                  
                  <div className="form-group-auth">
                    <label htmlFor="confirmPassword">Confirm New Password</label>
                    <input type="password" id="confirmPassword" />
                  </div>
                  
                  <button type="submit" className="btn-primary">
                    <i className="fas fa-lock"></i> Update Password
                  </button>
                </form>

                <div style={{ marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid var(--border-color)' }}>
                  <h3 style={{ color: 'var(--danger)', marginBottom: '1rem' }}>Danger Zone</h3>
                  <p style={{ marginBottom: '1rem' }}>Once you delete your account, there is no going back. Please be certain.</p>
                  <button className="btn-danger">
                    <i className="fas fa-trash"></i> Delete Account
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'notifications' && (
              <div className="tab-content active" style={{ background: 'white', padding: '2rem', borderRadius: '12px', marginTop: '2rem' }}>
                <h2>Notification Preferences</h2>
                
                <div className="setting-item" style={{ padding: '1.5rem 0', borderBottom: '1px solid var(--border-color)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <h4>Email Notifications</h4>
                      <p style={{ color: 'var(--light-text)', fontSize: '0.9rem' }}>Receive email updates about job matches</p>
                    </div>
                    <label className="switch">
                      <input type="checkbox" defaultChecked />
                      <span className="slider"></span>
                    </label>
                  </div>
                </div>

                <div className="setting-item" style={{ padding: '1.5rem 0', borderBottom: '1px solid var(--border-color)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <h4>Job Alert Emails</h4>
                      <p style={{ color: 'var(--light-text)', fontSize: '0.9rem' }}>Get notified when new jobs match your alerts</p>
                    </div>
                    <label className="switch">
                      <input type="checkbox" defaultChecked />
                      <span className="slider"></span>
                    </label>
                  </div>
                </div>

                <div className="setting-item" style={{ padding: '1.5rem 0', borderBottom: '1px solid var(--border-color)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <h4>Application Updates</h4>
                      <p style={{ color: 'var(--light-text)', fontSize: '0.9rem' }}>Receive updates on your job applications</p>
                    </div>
                    <label className="switch">
                      <input type="checkbox" defaultChecked />
                      <span className="slider"></span>
                    </label>
                  </div>
                </div>

                <div className="setting-item" style={{ padding: '1.5rem 0' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <h4>Marketing Emails</h4>
                      <p style={{ color: 'var(--light-text)', fontSize: '0.9rem' }}>Receive tips and news from AhhChip</p>
                    </div>
                    <label className="switch">
                      <input type="checkbox" />
                      <span className="slider"></span>
                    </label>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'privacy' && (
              <div className="tab-content active" style={{ background: 'white', padding: '2rem', borderRadius: '12px', marginTop: '2rem' }}>
                <h2>Privacy Settings</h2>
                
                <div className="setting-item" style={{ padding: '1.5rem 0', borderBottom: '1px solid var(--border-color)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <h4>Profile Visibility</h4>
                      <p style={{ color: 'var(--light-text)', fontSize: '0.9rem' }}>Make your profile visible to employers</p>
                    </div>
                    <label className="switch">
                      <input type="checkbox" defaultChecked />
                      <span className="slider"></span>
                    </label>
                  </div>
                </div>

                <div className="setting-item" style={{ padding: '1.5rem 0', borderBottom: '1px solid var(--border-color)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <h4>Show Activity Status</h4>
                      <p style={{ color: 'var(--light-text)', fontSize: '0.9rem' }}>Let employers see when you&apos;re active</p>
                    </div>
                    <label className="switch">
                      <input type="checkbox" defaultChecked />
                      <span className="slider"></span>
                    </label>
                  </div>
                </div>

                <div className="setting-item" style={{ padding: '1.5rem 0' }}>
                  <h4>Data Export</h4>
                  <p style={{ color: 'var(--light-text)', fontSize: '0.9rem', marginBottom: '1rem' }}>Download a copy of your data</p>
                  <button className="btn-secondary">
                    <i className="fas fa-download"></i> Export My Data
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </Layout>
    </>
  )
}
