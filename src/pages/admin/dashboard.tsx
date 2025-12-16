import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import Head from 'next/head'
import Link from 'next/link'

export default function AdminDashboard() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [activeTab, setActiveTab] = useState('jobs')
  const [showModal, setShowModal] = useState(false)
  const [jobs, setJobs] = useState<any[]>([])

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
    fetchJobs()
  }, [router])

  const fetchJobs = async () => {
    try {
      const response = await fetch('/api/jobs')
      const data = await response.json()
      if (data.success) {
        setJobs(data.jobs)
      }
    } catch (error) {
      console.error('Error fetching jobs:', error)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('currentUser')
    router.push('/login')
  }

  if (!user) return null

  return (
    <>
      <Head>
        <title>Admin Dashboard - AhhChip</title>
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
            <li className={activeTab === 'jobs' ? 'active' : ''}>
              <a onClick={() => setActiveTab('jobs')}>
                <i className="fas fa-briefcase"></i> Manage Jobs
              </a>
            </li>
            <li className={activeTab === 'crawler' ? 'active' : ''}>
              <a onClick={() => setActiveTab('crawler')}>
                <i className="fas fa-spider"></i> Job Crawler
              </a>
            </li>
            <li className={activeTab === 'tickets' ? 'active' : ''}>
              <a onClick={() => setActiveTab('tickets')}>
                <i className="fas fa-ticket-alt"></i> Support Tickets
              </a>
            </li>
            <li className={activeTab === 'users' ? 'active' : ''}>
              <a onClick={() => setActiveTab('users')}>
                <i className="fas fa-users"></i> Users
              </a>
            </li>
            <li className={activeTab === 'analytics' ? 'active' : ''}>
              <a onClick={() => setActiveTab('analytics')}>
                <i className="fas fa-chart-line"></i> Analytics
              </a>
            </li>
            <li>
              <Link href="/admin/settings">
                <i className="fas fa-cog"></i> Settings
              </Link>
            </li>
          </ul>
        </aside>

        <main className="admin-main">
          {activeTab === 'jobs' && (
            <div className="admin-tab-content">
              <div className="admin-header">
                <h1>Manage Jobs</h1>
                <button className="btn-primary" onClick={() => setShowModal(true)}>
                  <i className="fas fa-plus"></i> Add New Job
                </button>
              </div>

              <div className="stats-grid">
                <div className="stat-card">
                  <div className="stat-icon" style={{ background: '#e3f2fd' }}>
                    <i className="fas fa-briefcase" style={{ color: '#1976d2' }}></i>
                  </div>
                  <div className="stat-info">
                    <h3>{jobs.length}</h3>
                    <p>Total Jobs</p>
                  </div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon" style={{ background: '#e8f5e9' }}>
                    <i className="fas fa-check-circle" style={{ color: '#388e3c' }}></i>
                  </div>
                  <div className="stat-info">
                    <h3>{jobs.filter(j => j.status === 'active').length}</h3>
                    <p>Active Jobs</p>
                  </div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon" style={{ background: '#fff3e0' }}>
                    <i className="fas fa-paper-plane" style={{ color: '#f57c00' }}></i>
                  </div>
                  <div className="stat-info">
                    <h3>156</h3>
                    <p>Applications</p>
                  </div>
                </div>
              </div>

              <div className="admin-table-container">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Job Title</th>
                      <th>Company</th>
                      <th>Location</th>
                      <th>Type</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {jobs.map((job) => (
                      <tr key={job.id}>
                        <td><strong>{job.title}</strong></td>
                        <td>{job.company}</td>
                        <td>{job.location}</td>
                        <td>{job.jobType}</td>
                        <td>
                          <span className={`status-badge ${job.status === 'active' ? 'status-active' : 'status-inactive'}`}>
                            {job.status}
                          </span>
                        </td>
                        <td>
                          <button className="btn-icon" title="Edit"><i className="fas fa-edit"></i></button>
                          <button className="btn-icon btn-delete" title="Delete"><i className="fas fa-trash"></i></button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'crawler' && (
            <div className="admin-tab-content">
              <div className="admin-header">
                <h1>Job Crawler</h1>
              </div>
              <p>Configure the job crawler to automatically fetch jobs from external websites.</p>
              <div className="crawler-config" style={{ background: 'white', padding: '2rem', borderRadius: '12px', marginTop: '2rem' }}>
                <h3>Crawler Configuration</h3>
                <form className="admin-form">
                  <div className="form-group">
                    <label>Target Website URL</label>
                    <input type="url" placeholder="https://example.com/jobs" />
                  </div>
                  <div className="form-group">
                    <label>Keywords</label>
                    <input type="text" placeholder="software engineer, developer" />
                  </div>
                  <button type="submit" className="btn-primary">
                    <i className="fas fa-play"></i> Start Crawler
                  </button>
                </form>
              </div>
            </div>
          )}

          {activeTab === 'users' && (
            <div className="admin-tab-content">
              <div className="admin-header">
                <h1>User Management</h1>
              </div>
              <div className="admin-table-container">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Role</th>
                      <th>Joined</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Demo User</strong></td>
                      <td>user@demo.com</td>
                      <td><span className="status-badge status-active">User</span></td>
                      <td>Dec 1, 2024</td>
                      <td>
                        <button className="btn-icon" title="View"><i className="fas fa-eye"></i></button>
                        <button className="btn-icon btn-delete" title="Delete"><i className="fas fa-trash"></i></button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'analytics' && (
            <div className="admin-tab-content">
              <div className="admin-header">
                <h1>Analytics</h1>
              </div>
              <div className="stats-grid">
                <div className="stat-card">
                  <div className="stat-icon" style={{ background: '#e3f2fd' }}>
                    <i className="fas fa-users" style={{ color: '#1976d2' }}></i>
                  </div>
                  <div className="stat-info">
                    <h3>1,234</h3>
                    <p>Total Users</p>
                  </div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon" style={{ background: '#f3e5f5' }}>
                    <i className="fas fa-eye" style={{ color: '#7b1fa2' }}></i>
                  </div>
                  <div className="stat-info">
                    <h3>5,678</h3>
                    <p>Page Views</p>
                  </div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon" style={{ background: '#e8f5e9' }}>
                    <i className="fas fa-mouse-pointer" style={{ color: '#388e3c' }}></i>
                  </div>
                  <div className="stat-info">
                    <h3>42%</h3>
                    <p>Click Rate</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {showModal && (
        <div className="modal" style={{ display: 'flex' }}>
          <div className="modal-content admin-modal-content">
            <div className="modal-header">
              <h2>Add New Job</h2>
              <button className="close-btn" onClick={() => setShowModal(false)}>&times;</button>
            </div>
            <form className="admin-form">
              <div className="form-group">
                <label>Job Title *</label>
                <input type="text" required />
              </div>
              <div className="form-group">
                <label>Company *</label>
                <input type="text" required />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Location *</label>
                  <input type="text" required />
                </div>
                <div className="form-group">
                  <label>Salary *</label>
                  <input type="text" placeholder="$1000 - $1500" required />
                </div>
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea rows={4}></textarea>
              </div>
              <div className="modal-actions">
                <button type="button" className="btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn-primary">Save Job</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  )
}
