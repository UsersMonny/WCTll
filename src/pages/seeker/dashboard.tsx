import { useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import Layout from '@/components/Layout'
import Head from 'next/head'
import Link from 'next/link'
import { apiClient } from '@/lib/api-client'

interface Application {
  id: number
  job_id: number
  status: string
  cover_letter: string
  applied_at: string
  title: string
  category: string
  location: string
  salary_range: string
}

export default function SeekerDashboard() {
  const router = useRouter()
  const [applications, setApplications] = useState<Application[]>([])
  const [loading, setLoading] = useState(true)
  const [currentUser, setCurrentUser] = useState<any>(null)
  const [activeTab, setActiveTab] = useState<'all' | 'pending' | 'reviewed' | 'accepted' | 'rejected'>('all')

  useEffect(() => {
    // Check if user is logged in and is a seeker
    const user = localStorage.getItem('currentUser')
    if (!user) {
      router.push('/login')
      return
    }
    
    const userData = JSON.parse(user)
    setCurrentUser(userData)
    
    if (userData.role !== 'seeker') {
      router.push('/')
      return
    }

    fetchMyApplications()
  }, [router])

  const fetchMyApplications = async () => {
    try {
      const data = await apiClient.getMyApplications()
      setApplications(data)
    } catch (error) {
      console.error('Error fetching applications:', error)
    } finally {
      setLoading(false)
    }
  }

  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case 'pending': return 'badge-warning'
      case 'reviewed': return 'badge-info'
      case 'accepted': return 'badge-success'
      case 'rejected': return 'badge-danger'
      default: return 'badge-secondary'
    }
  }

  const filteredApplications = applications.filter(app => 
    activeTab === 'all' ? true : app.status === activeTab
  )

  return (
    <>
      <Head>
        <title>My Applications - AhhChip</title>
      </Head>
      <Layout>
        <div className="seeker-dashboard">
          <div className="dashboard-header">
            <div>
              <h1>My Job Applications</h1>
              <p>Track and manage your job applications</p>
            </div>
            <Link href="/#jobs">
              <button className="btn-browse-jobs">
                <i className="fas fa-search"></i> Browse Jobs
              </button>
            </Link>
          </div>

          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
                <i className="fas fa-paper-plane"></i>
              </div>
              <div className="stat-info">
                <h3>{applications.length}</h3>
                <p>Total Applications</p>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' }}>
                <i className="fas fa-clock"></i>
              </div>
              <div className="stat-info">
                <h3>{applications.filter(a => a.status === 'pending').length}</h3>
                <p>Pending</p>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' }}>
                <i className="fas fa-eye"></i>
              </div>
              <div className="stat-info">
                <h3>{applications.filter(a => a.status === 'reviewed').length}</h3>
                <p>Under Review</p>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)' }}>
                <i className="fas fa-check-circle"></i>
              </div>
              <div className="stat-info">
                <h3>{applications.filter(a => a.status === 'accepted').length}</h3>
                <p>Accepted</p>
              </div>
            </div>
          </div>

          <div className="applications-container">
            <div className="tabs">
              <button 
                className={`tab-btn ${activeTab === 'all' ? 'active' : ''}`}
                onClick={() => setActiveTab('all')}
              >
                All ({applications.length})
              </button>
              <button 
                className={`tab-btn ${activeTab === 'pending' ? 'active' : ''}`}
                onClick={() => setActiveTab('pending')}
              >
                Pending ({applications.filter(a => a.status === 'pending').length})
              </button>
              <button 
                className={`tab-btn ${activeTab === 'reviewed' ? 'active' : ''}`}
                onClick={() => setActiveTab('reviewed')}
              >
                Reviewed ({applications.filter(a => a.status === 'reviewed').length})
              </button>
              <button 
                className={`tab-btn ${activeTab === 'accepted' ? 'active' : ''}`}
                onClick={() => setActiveTab('accepted')}
              >
                Accepted ({applications.filter(a => a.status === 'accepted').length})
              </button>
              <button 
                className={`tab-btn ${activeTab === 'rejected' ? 'active' : ''}`}
                onClick={() => setActiveTab('rejected')}
              >
                Rejected ({applications.filter(a => a.status === 'rejected').length})
              </button>
            </div>

            {loading ? (
              <div style={{ textAlign: 'center', padding: '3rem' }}>
                <i className="fas fa-spinner fa-spin" style={{ fontSize: '2rem', color: 'var(--primary-orange)' }}></i>
                <p>Loading applications...</p>
              </div>
            ) : filteredApplications.length === 0 ? (
              <div className="empty-state">
                <i className="fas fa-briefcase" style={{ fontSize: '4rem', color: 'var(--border-color)', marginBottom: '1rem' }}></i>
                <h3>No applications yet</h3>
                <p>Start applying to jobs to see them here</p>
                <Link href="/#jobs">
                  <button className="btn-primary" style={{ marginTop: '1rem' }}>
                    <i className="fas fa-search"></i> Browse Jobs
                  </button>
                </Link>
              </div>
            ) : (
              <div className="applications-list">
                {filteredApplications.map((app) => (
                  <div key={app.id} className="application-card">
                    <div className="app-header">
                      <div className="app-icon">
                        <i className="fas fa-building"></i>
                      </div>
                      <div className="app-details">
                        <h3>{app.title}</h3>
                        <div className="app-meta">
                          <span><i className="fas fa-briefcase"></i> {app.category}</span>
                          <span><i className="fas fa-map-marker-alt"></i> {app.location}</span>
                          {app.salary_range && (
                            <span><i className="fas fa-dollar-sign"></i> {app.salary_range}</span>
                          )}
                        </div>
                      </div>
                      <div className="app-status">
                        <span className={`badge ${getStatusBadgeClass(app.status)}`}>
                          {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                        </span>
                      </div>
                    </div>
                    
                    {app.cover_letter && (
                      <div className="app-cover-letter">
                        <strong>Cover Letter:</strong>
                        <p>{app.cover_letter}</p>
                      </div>
                    )}
                    
                    <div className="app-footer">
                      <span className="app-date">
                        <i className="fas fa-calendar"></i> Applied {new Date(app.applied_at).toLocaleDateString('en-US', { 
                          month: 'short', 
                          day: 'numeric', 
                          year: 'numeric' 
                        })}
                      </span>
                      <div className="app-actions">
                        <Link href={`/jobs/${app.job_id}`}>
                          <button className="btn-view">
                            <i className="fas fa-eye"></i> View Job
                          </button>
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </Layout>

      <style jsx>{`
        .seeker-dashboard {
          max-width: 1400px;
          margin: 0 auto;
          padding: 2rem;
        }

        .dashboard-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 2rem;
          flex-wrap: wrap;
          gap: 1rem;
        }

        .dashboard-header h1 {
          font-size: 2rem;
          color: var(--dark-text);
          margin-bottom: 0.5rem;
        }

        .dashboard-header p {
          color: var(--light-text);
        }

        .btn-browse-jobs {
          background: linear-gradient(135deg, var(--primary-orange), #ff6b35);
          color: white;
          border: none;
          padding: 1rem 2rem;
          border-radius: 12px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          transition: transform 0.2s, box-shadow 0.2s;
        }

        .btn-browse-jobs:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(255, 140, 66, 0.3);
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1.5rem;
          margin-bottom: 3rem;
        }

        .stat-card {
          background: white;
          border-radius: 16px;
          padding: 1.5rem;
          display: flex;
          align-items: center;
          gap: 1rem;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
          transition: transform 0.2s, box-shadow 0.2s;
        }

        .stat-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
        }

        .stat-icon {
          width: 60px;
          height: 60px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 1.5rem;
        }

        .stat-info h3 {
          font-size: 2rem;
          color: var(--dark-text);
          margin-bottom: 0.25rem;
        }

        .stat-info p {
          color: var(--light-text);
          font-size: 0.9rem;
        }

        .applications-container {
          background: white;
          border-radius: 16px;
          padding: 2rem;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
        }

        .tabs {
          display: flex;
          gap: 0.5rem;
          margin-bottom: 2rem;
          border-bottom: 2px solid var(--border-color);
          overflow-x: auto;
          flex-wrap: wrap;
        }

        .tab-btn {
          background: none;
          border: none;
          padding: 1rem 1.5rem;
          font-size: 0.95rem;
          font-weight: 600;
          color: var(--light-text);
          cursor: pointer;
          border-bottom: 3px solid transparent;
          transition: all 0.2s;
          white-space: nowrap;
        }

        .tab-btn:hover {
          color: var(--primary-orange);
        }

        .tab-btn.active {
          color: var(--primary-orange);
          border-bottom-color: var(--primary-orange);
        }

        .applications-list {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .application-card {
          border: 2px solid var(--border-color);
          border-radius: 12px;
          padding: 1.5rem;
          transition: all 0.2s;
        }

        .application-card:hover {
          border-color: var(--primary-orange);
          box-shadow: 0 4px 12px rgba(255, 140, 66, 0.1);
        }

        .app-header {
          display: flex;
          gap: 1rem;
          margin-bottom: 1rem;
        }

        .app-icon {
          width: 60px;
          height: 60px;
          background: var(--light-bg);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--primary-orange);
          font-size: 1.5rem;
          flex-shrink: 0;
        }

        .app-details {
          flex: 1;
        }

        .app-details h3 {
          color: var(--dark-text);
          margin-bottom: 0.5rem;
          font-size: 1.25rem;
        }

        .app-meta {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
          font-size: 0.9rem;
          color: var(--light-text);
        }

        .app-meta span {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .app-meta i {
          color: var(--primary-orange);
        }

        .app-status {
          flex-shrink: 0;
        }

        .badge {
          padding: 0.5rem 1rem;
          border-radius: 20px;
          font-size: 0.85rem;
          font-weight: 600;
          display: inline-block;
        }

        .badge-success {
          background: #d4edda;
          color: #155724;
        }

        .badge-warning {
          background: #fff3cd;
          color: #856404;
        }

        .badge-danger {
          background: #f8d7da;
          color: #721c24;
        }

        .badge-info {
          background: #d1ecf1;
          color: #0c5460;
        }

        .badge-secondary {
          background: var(--light-bg);
          color: var(--light-text);
        }

        .app-cover-letter {
          background: var(--light-bg);
          padding: 1rem;
          border-radius: 8px;
          margin-bottom: 1rem;
        }

        .app-cover-letter strong {
          color: var(--dark-text);
          display: block;
          margin-bottom: 0.5rem;
        }

        .app-cover-letter p {
          color: var(--light-text);
          line-height: 1.6;
          margin: 0;
        }

        .app-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 1rem;
          border-top: 1px solid var(--border-color);
        }

        .app-date {
          color: var(--light-text);
          font-size: 0.9rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .app-date i {
          color: var(--primary-orange);
        }

        .app-actions {
          display: flex;
          gap: 0.5rem;
        }

        .btn-view {
          background: var(--primary-orange);
          color: white;
          border: none;
          padding: 0.5rem 1rem;
          border-radius: 8px;
          font-size: 0.9rem;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          transition: all 0.2s;
        }

        .btn-view:hover {
          background: #e67a32;
        }

        .empty-state {
          text-align: center;
          padding: 4rem 2rem;
        }

        .empty-state h3 {
          color: var(--dark-text);
          margin-bottom: 0.5rem;
        }

        .empty-state p {
          color: var(--light-text);
        }

        @media (max-width: 768px) {
          .seeker-dashboard {
            padding: 1rem;
          }

          .dashboard-header {
            flex-direction: column;
            align-items: flex-start;
          }

          .stats-grid {
            grid-template-columns: 1fr;
          }

          .applications-container {
            padding: 1rem;
          }

          .tabs {
            gap: 0.25rem;
          }

          .tab-btn {
            padding: 0.75rem 1rem;
            font-size: 0.85rem;
          }

          .app-header {
            flex-direction: column;
          }

          .app-status {
            align-self: flex-start;
          }

          .app-footer {
            flex-direction: column;
            align-items: flex-start;
            gap: 1rem;
          }
        }
      `}</style>
    </>
  )
}
