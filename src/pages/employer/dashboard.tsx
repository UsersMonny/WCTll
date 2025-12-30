import { useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import Layout from '@/components/Layout'
import Head from 'next/head'
import { apiClient } from '@/lib/api-client'

interface Job {
  id: number
  title: string
  category: string
  location: string
  salary_range: string
  employment_type: string
  status: string
  createdAt: string
}

export default function EmployerDashboard() {
  const router = useRouter()
  const [jobs, setJobs] = useState<Job[]>([])
  const [loading, setLoading] = useState(true)
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [currentUser, setCurrentUser] = useState<any>(null)

  useEffect(() => {
    // Check if user is logged in and is an employer
    const user = localStorage.getItem('currentUser')
    if (!user) {
      router.push('/login')
      return
    }
    
    const userData = JSON.parse(user)
    setCurrentUser(userData)
    
    if (userData.role !== 'employer' && userData.role !== 'admin') {
      router.push('/')
      return
    }

    fetchMyJobs()
  }, [router])

  const fetchMyJobs = async () => {
    try {
      const data = await apiClient.getJobs()
      setJobs(data)
    } catch (error) {
      console.error('Error fetching jobs:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteJob = async (jobId: number) => {
    if (!confirm('Are you sure you want to delete this job posting?')) return

    try {
      await apiClient.deleteJob(jobId)
      setJobs(jobs.filter(job => job.id !== jobId))
      alert('Job deleted successfully!')
    } catch (error: any) {
      alert(error.message || 'Failed to delete job')
    }
  }

  return (
    <>
      <Head>
        <title>Employer Dashboard - AhhChip</title>
      </Head>
      <Layout>
        <div className="employer-dashboard">
          <div className="dashboard-header">
            <div>
              <h1>My Job Postings</h1>
              <p>Manage your job listings and applications</p>
            </div>
            <button 
              className="btn-create-job"
              onClick={() => setShowCreateModal(true)}
            >
              <i className="fas fa-plus"></i> Post New Job
            </button>
          </div>

          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
                <i className="fas fa-briefcase"></i>
              </div>
              <div className="stat-info">
                <h3>{jobs.filter(j => j.status === 'active').length}</h3>
                <p>Active Jobs</p>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' }}>
                <i className="fas fa-users"></i>
              </div>
              <div className="stat-info">
                <h3>0</h3>
                <p>Total Applications</p>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' }}>
                <i className="fas fa-eye"></i>
              </div>
              <div className="stat-info">
                <h3>0</h3>
                <p>Profile Views</p>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)' }}>
                <i className="fas fa-check-circle"></i>
              </div>
              <div className="stat-info">
                <h3>0</h3>
                <p>Hired</p>
              </div>
            </div>
          </div>

          <div className="jobs-table-container">
            <h2>All Job Postings</h2>
            
            {loading ? (
              <div style={{ textAlign: 'center', padding: '3rem' }}>
                <i className="fas fa-spinner fa-spin" style={{ fontSize: '2rem', color: 'var(--primary-orange)' }}></i>
                <p>Loading jobs...</p>
              </div>
            ) : jobs.length === 0 ? (
              <div className="empty-state">
                <i className="fas fa-briefcase" style={{ fontSize: '4rem', color: 'var(--border-color)', marginBottom: '1rem' }}></i>
                <h3>No job postings yet</h3>
                <p>Click "Post New Job" to create your first job listing</p>
              </div>
            ) : (
              <div className="jobs-table">
                <table>
                  <thead>
                    <tr>
                      <th>Job Title</th>
                      <th>Category</th>
                      <th>Location</th>
                      <th>Type</th>
                      <th>Salary</th>
                      <th>Status</th>
                      <th>Posted</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {jobs.map((job) => (
                      <tr key={job.id}>
                        <td>
                          <strong>{job.title}</strong>
                        </td>
                        <td>{job.category}</td>
                        <td>
                          <i className="fas fa-map-marker-alt"></i> {job.location}
                        </td>
                        <td>
                          <span className="badge badge-info">{job.employment_type}</span>
                        </td>
                        <td>{job.salary_range}</td>
                        <td>
                          <span className={`badge badge-${job.status === 'active' ? 'success' : job.status === 'closed' ? 'danger' : 'warning'}`}>
                            {job.status}
                          </span>
                        </td>
                        <td>{new Date(job.createdAt).toLocaleDateString()}</td>
                        <td>
                          <div className="action-buttons">
                            <button 
                              className="btn-action-sm btn-view"
                              onClick={() => router.push(`/jobs/${job.id}`)}
                              title="View"
                            >
                              <i className="fas fa-eye"></i>
                            </button>
                            <button 
                              className="btn-action-sm btn-edit"
                              title="Edit"
                            >
                              <i className="fas fa-edit"></i>
                            </button>
                            <button 
                              className="btn-action-sm btn-delete"
                              onClick={() => handleDeleteJob(job.id)}
                              title="Delete"
                            >
                              <i className="fas fa-trash"></i>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        {showCreateModal && <CreateJobModal onClose={() => setShowCreateModal(false)} onSuccess={fetchMyJobs} />}
      </Layout>

      <style jsx>{`
        .employer-dashboard {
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

        .btn-create-job {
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

        .btn-create-job:hover {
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

        .jobs-table-container {
          background: white;
          border-radius: 16px;
          padding: 2rem;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
        }

        .jobs-table-container h2 {
          margin-bottom: 1.5rem;
          color: var(--dark-text);
        }

        .jobs-table {
          overflow-x: auto;
        }

        table {
          width: 100%;
          border-collapse: collapse;
        }

        thead {
          background: var(--light-bg);
        }

        th {
          padding: 1rem;
          text-align: left;
          font-weight: 600;
          color: var(--dark-text);
          border-bottom: 2px solid var(--border-color);
        }

        td {
          padding: 1rem;
          border-bottom: 1px solid var(--border-color);
          color: var(--dark-text);
        }

        tbody tr:hover {
          background: var(--light-bg);
        }

        .badge {
          padding: 0.25rem 0.75rem;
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

        .action-buttons {
          display: flex;
          gap: 0.5rem;
        }

        .btn-action-sm {
          padding: 0.5rem;
          border: none;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.2s;
          width: 36px;
          height: 36px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .btn-view {
          background: #e3f2fd;
          color: #1976d2;
        }

        .btn-view:hover {
          background: #1976d2;
          color: white;
        }

        .btn-edit {
          background: #fff3e0;
          color: #f57c00;
        }

        .btn-edit:hover {
          background: #f57c00;
          color: white;
        }

        .btn-delete {
          background: #ffebee;
          color: #c62828;
        }

        .btn-delete:hover {
          background: #c62828;
          color: white;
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
          .employer-dashboard {
            padding: 1rem;
          }

          .dashboard-header {
            flex-direction: column;
            align-items: flex-start;
          }

          .stats-grid {
            grid-template-columns: 1fr;
          }

          .jobs-table-container {
            padding: 1rem;
            overflow-x: auto;
          }

          table {
            min-width: 800px;
          }
        }
      `}</style>
    </>
  )
}

// Create Job Modal Component
function CreateJobModal({ onClose, onSuccess }: { onClose: () => void; onSuccess: () => void }) {
  const [formData, setFormData] = useState({
    title: '',
    category: '',
    location: '',
    salary_range: '',
    employment_type: 'Full-Time',
    experience_required: 0,
    description: '',
    requirements: '',
    status: 'active'
  })

  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      await apiClient.createJob(formData)
      alert('Job posted successfully!')
      onSuccess()
      onClose()
    } catch (error: any) {
      alert(error.message || 'Failed to create job')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Post New Job</h2>
          <button className="btn-close" onClick={onClose}>
            <i className="fas fa-times"></i>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="job-form">
          <div className="form-grid-2">
            <div className="form-group">
              <label>Job Title *</label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
                placeholder="e.g., Senior Software Engineer"
              />
            </div>

            <div className="form-group">
              <label>Category *</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                required
              >
                <option value="">Select Category</option>
                <option value="IT & Technology">IT & Technology</option>
                <option value="Banking & Finance">Banking & Finance</option>
                <option value="Marketing & Sales">Marketing & Sales</option>
                <option value="Tourism & Hospitality">Tourism & Hospitality</option>
                <option value="Education">Education</option>
                <option value="Healthcare">Healthcare</option>
                <option value="Construction">Construction</option>
                <option value="Manufacturing">Manufacturing</option>
              </select>
            </div>

            <div className="form-group">
              <label>Location *</label>
              <input
                type="text"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                required
                placeholder="e.g., Phnom Penh"
              />
            </div>

            <div className="form-group">
              <label>Salary Range</label>
              <input
                type="text"
                value={formData.salary_range}
                onChange={(e) => setFormData({ ...formData, salary_range: e.target.value })}
                placeholder="e.g., $1000 - $2000"
              />
            </div>

            <div className="form-group">
              <label>Employment Type *</label>
              <select
                value={formData.employment_type}
                onChange={(e) => setFormData({ ...formData, employment_type: e.target.value })}
                required
              >
                <option value="Full-Time">Full-Time</option>
                <option value="Part-Time">Part-Time</option>
                <option value="Contract">Contract</option>
                <option value="Internship">Internship</option>
              </select>
            </div>

            <div className="form-group">
              <label>Years of Experience Required</label>
              <input
                type="number"
                min="0"
                value={formData.experience_required}
                onChange={(e) => setFormData({ ...formData, experience_required: parseInt(e.target.value) })}
              />
            </div>
          </div>

          <div className="form-group">
            <label>Job Description *</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              required
              rows={5}
              placeholder="Describe the role, responsibilities, and what you're looking for..."
            />
          </div>

          <div className="form-group">
            <label>Requirements</label>
            <textarea
              value={formData.requirements}
              onChange={(e) => setFormData({ ...formData, requirements: e.target.value })}
              rows={4}
              placeholder="List the required skills, qualifications, and experience..."
            />
          </div>

          <div className="form-actions">
            <button type="button" onClick={onClose} className="btn-secondary">
              Cancel
            </button>
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? 'Creating...' : 'Post Job'}
            </button>
          </div>
        </form>
      </div>

      <style jsx>{`
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.7);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 10000;
          padding: 1rem;
        }

        .modal-content {
          background: white;
          border-radius: 16px;
          width: 100%;
          max-width: 800px;
          max-height: 90vh;
          overflow-y: auto;
        }

        .modal-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 2rem;
          border-bottom: 1px solid var(--border-color);
        }

        .modal-header h2 {
          color: var(--dark-text);
        }

        .btn-close {
          background: none;
          border: none;
          font-size: 1.5rem;
          cursor: pointer;
          color: var(--light-text);
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 8px;
          transition: all 0.2s;
        }

        .btn-close:hover {
          background: var(--light-bg);
          color: var(--dark-text);
        }

        .job-form {
          padding: 2rem;
        }

        .form-grid-2 {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.5rem;
          margin-bottom: 1.5rem;
        }

        .form-group {
          margin-bottom: 1.5rem;
        }

        .form-group label {
          display: block;
          margin-bottom: 0.5rem;
          color: var(--dark-text);
          font-weight: 600;
        }

        .form-group input,
        .form-group select,
        .form-group textarea {
          width: 100%;
          padding: 0.75rem;
          border: 2px solid var(--border-color);
          border-radius: 8px;
          font-size: 1rem;
          font-family: inherit;
          transition: border-color 0.2s;
        }

        .form-group input:focus,
        .form-group select:focus,
        .form-group textarea:focus {
          outline: none;
          border-color: var(--primary-orange);
        }

        .form-actions {
          display: flex;
          gap: 1rem;
          justify-content: flex-end;
          margin-top: 2rem;
        }

        .btn-primary,
        .btn-secondary {
          padding: 0.75rem 2rem;
          border-radius: 8px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
          border: none;
        }

        .btn-primary {
          background: var(--primary-orange);
          color: white;
        }

        .btn-primary:hover:not(:disabled) {
          background: #ff6b35;
        }

        .btn-primary:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .btn-secondary {
          background: var(--light-bg);
          color: var(--dark-text);
        }

        .btn-secondary:hover {
          background: var(--border-color);
        }

        @media (max-width: 768px) {
          .form-grid-2 {
            grid-template-columns: 1fr;
          }

          .modal-header,
          .job-form {
            padding: 1.5rem;
          }

          .form-actions {
            flex-direction: column-reverse;
          }

          .btn-primary,
          .btn-secondary {
            width: 100%;
          }
        }
      `}</style>
    </div>
  )
}
