import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import Layout from '@/components/Layout'
import { Job } from '@/lib/types'
import Head from 'next/head'
import Link from 'next/link'
import { apiClient } from '@/lib/api-client'

export default function JobDetail() {
  const router = useRouter()
  const { id } = router.query
  const [job, setJob] = useState<any | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [showApplyModal, setShowApplyModal] = useState(false)
  const [coverLetter, setCoverLetter] = useState('')
  const [applying, setApplying] = useState(false)
  const [currentUser, setCurrentUser] = useState<any>(null)

  useEffect(() => {
    // Check user authentication
    const user = localStorage.getItem('currentUser')
    if (user) {
      setCurrentUser(JSON.parse(user))
    }
    
    if (id) {
      fetchJob()
    }
  }, [id])

  const fetchJob = async () => {
    try {
      const data = await apiClient.getJob(id as string)
      setJob(data)
    } catch (err: any) {
      setError(err.message || 'Error loading job details')
      console.error('Error fetching job:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleApply = async () => {
    if (!currentUser) {
      alert('Please login to apply for jobs')
      router.push('/login')
      return
    }

    if (currentUser.role !== 'seeker') {
      alert('Only job seekers can apply for jobs')
      return
    }

    setShowApplyModal(true)
  }

  const submitApplication = async () => {
    if (!job) return

    setApplying(true)
    try {
      await apiClient.applyForJob(job.id, coverLetter)
      alert('Application submitted successfully!')
      setShowApplyModal(false)
      setCoverLetter('')
    } catch (error: any) {
      alert(error.message || 'Failed to submit application')
    } finally {
      setApplying(false)
    }
  }

  const handleSaveJob = () => {
    alert('Job saved! (This is a demo)')
  }

  if (loading) {
    return (
      <Layout>
        <div style={{ padding: '4rem 2rem', textAlign: 'center' }}>
          <p>Loading job details...</p>
        </div>
      </Layout>
    )
  }

  if (error || !job) {
    return (
      <Layout>
        <div style={{ padding: '4rem 2rem', textAlign: 'center' }}>
          <h1>Job Not Found</h1>
          <p>{error}</p>
          <Link href="/#jobs">
            <button className="btn-primary" style={{ marginTop: '1rem' }}>
              Back to Jobs
            </button>
          </Link>
        </div>
      </Layout>
    )
  }

  return (
    <>
      <Head>
        <title>{job.title} - AhhChip</title>
      </Head>
      <Layout>
        <div className="job-detail-page" style={{ 
          maxWidth: '1200px', 
          margin: '0 auto', 
          padding: '2rem' 
        }}>
          {/* Breadcrumb */}
          <div className="breadcrumb" style={{ 
            marginBottom: '2rem', 
            fontSize: '0.9rem',
            color: 'var(--light-text)' 
          }}>
            <Link href="/#jobs" style={{ color: 'var(--primary-orange)', textDecoration: 'none' }}>
              Jobs
            </Link>
            <span style={{ margin: '0 0.5rem' }}>/</span>
            <span>{job.title}</span>
          </div>

          {/* Job Header */}
          <div className="job-detail-header" style={{ 
            background: 'white', 
            padding: '2rem', 
            borderRadius: '12px',
            marginBottom: '2rem',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '2rem' }}>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '1rem' }}>
                  <div className="job-company-logo" style={{
                    width: '80px',
                    height: '80px',
                    borderRadius: '12px',
                    background: 'var(--light-bg)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}>
                    {job.logo ? (
                      <img src={job.logo} alt={job.company} style={{ maxWidth: '100%', maxHeight: '100%', borderRadius: '12px' }} />
                    ) : (
                      <i className="fas fa-building" style={{ fontSize: '2rem', color: 'var(--light-text)' }}></i>
                    )}
                  </div>
                  <div>
                    <h1 style={{ margin: '0 0 0.5rem 0', fontSize: '2rem' }}>{job.title}</h1>
                    <p style={{ margin: 0, fontSize: '1.1rem', color: 'var(--text-color)' }}>
                      <strong>{job.employer_email || 'Company'}</strong>
                    </p>
                  </div>
                </div>

                <div className="job-meta-tags" style={{ 
                  display: 'flex', 
                  gap: '1rem', 
                  flexWrap: 'wrap',
                  marginTop: '1.5rem' 
                }}>
                  <span className="meta-tag" style={{
                    padding: '0.5rem 1rem',
                    background: 'var(--light-bg)',
                    borderRadius: '20px',
                    fontSize: '0.9rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}>
                    <i className="fas fa-map-marker-alt" style={{ color: 'var(--primary-orange)' }}></i>
                    {job.location}
                  </span>
                  <span className="meta-tag" style={{
                    padding: '0.5rem 1rem',
                    background: 'var(--light-bg)',
                    borderRadius: '20px',
                    fontSize: '0.9rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}>
                    <i className="fas fa-clock" style={{ color: 'var(--primary-orange)' }}></i>
                    {job.employment_type || 'Full-Time'}
                  </span>
                  <span className="meta-tag" style={{
                    padding: '0.5rem 1rem',
                    background: 'var(--light-bg)',
                    borderRadius: '20px',
                    fontSize: '0.9rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}>
                    <i className="fas fa-briefcase" style={{ color: 'var(--primary-orange)' }}></i>
                    {job.category}
                  </span>
                  <span className="meta-tag" style={{
                    padding: '0.5rem 1rem',
                    background: 'var(--light-bg)',
                    borderRadius: '20px',
                    fontSize: '0.9rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}>
                    <i className="fas fa-dollar-sign" style={{ color: 'var(--primary-orange)' }}></i>
                    {job.salary_range || 'Not specified'}
                  </span>
                  {job.createdAt && (
                    <span className="meta-tag" style={{
                      padding: '0.5rem 1rem',
                      background: 'var(--light-bg)',
                      borderRadius: '20px',
                      fontSize: '0.9rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem'
                    }}>
                      <i className="fas fa-calendar" style={{ color: 'var(--primary-orange)' }}></i>
                      Posted {new Date(job.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                    </span>
                  )}
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', minWidth: '200px' }}>
                <button 
                  className="btn-primary" 
                  onClick={handleApply}
                  style={{ 
                    width: '100%',
                    padding: '1rem 1.5rem',
                    fontSize: '1rem',
                    fontWeight: 600
                  }}>
                  <i className="fas fa-paper-plane"></i> Apply Now
                </button>
                <button 
                  className="btn-secondary" 
                  onClick={handleSaveJob}
                  style={{ 
                    width: '100%',
                    padding: '1rem 1.5rem',
                    fontSize: '1rem'
                  }}>
                  <i className="far fa-heart"></i> Save Job
                </button>
              </div>
            </div>
          </div>

          {/* Job Content */}
          <div className="job-detail-content" style={{
            display: 'grid',
            gridTemplateColumns: '2fr 1fr',
            gap: '2rem'
          }}>
            {/* Main Content */}
            <div>
              {/* Job Description */}
              <div className="detail-section" style={{
                background: 'white',
                padding: '2rem',
                borderRadius: '12px',
                marginBottom: '2rem',
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
              }}>
                <h2 style={{ 
                  marginBottom: '1rem',
                  fontSize: '1.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}>
                  <i className="fas fa-file-alt" style={{ color: 'var(--primary-orange)' }}></i>
                  Job Description
                </h2>
                <p style={{ lineHeight: '1.8', color: 'var(--text-color)' }}>
                  {job.description}
                </p>
              </div>

              {/* Requirements */}
              <div className="detail-section" style={{
                background: 'white',
                padding: '2rem',
                borderRadius: '12px',
                marginBottom: '2rem',
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
              }}>
                <h2 style={{ 
                  marginBottom: '1rem',
                  fontSize: '1.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}>
                  <i className="fas fa-list-check" style={{ color: 'var(--primary-orange)' }}></i>
                  Requirements
                </h2>
                <p style={{ lineHeight: '1.8', color: 'var(--text-color)' }}>
                  {job.requirements}
                </p>
              </div>

              {/* Responsibilities Section (Optional) */}
              <div className="detail-section" style={{
                background: 'white',
                padding: '2rem',
                borderRadius: '12px',
                marginBottom: '2rem',
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
              }}>
                <h2 style={{ 
                  marginBottom: '1rem',
                  fontSize: '1.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}>
                  <i className="fas fa-tasks" style={{ color: 'var(--primary-orange)' }}></i>
                  Responsibilities
                </h2>
                <ul style={{ lineHeight: '1.8', color: 'var(--text-color)', paddingLeft: '1.5rem' }}>
                  <li>Collaborate with team members on projects</li>
                  <li>Deliver high-quality work on time</li>
                  <li>Participate in team meetings and discussions</li>
                  <li>Contribute to continuous improvement initiatives</li>
                </ul>
              </div>
            </div>

            {/* Sidebar */}
            <div>
              {/* Company Info */}
              <div className="detail-section" style={{
                background: 'white',
                padding: '1.5rem',
                borderRadius: '12px',
                marginBottom: '2rem',
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
              }}>
                <h3 style={{ 
                  marginBottom: '1rem',
                  fontSize: '1.2rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}>
                  <i className="fas fa-building" style={{ color: 'var(--primary-orange)' }}></i>
                  About Company
                </h3>
                <p style={{ color: 'var(--text-color)', lineHeight: '1.6', marginBottom: '1rem' }}>
                  {job.employer_email || 'Company'} is a leading company in the {job.category} industry, committed to excellence and innovation.
                </p>
              </div>

              {/* Job Overview */}
              <div className="detail-section" style={{
                background: 'white',
                padding: '1.5rem',
                borderRadius: '12px',
                marginBottom: '2rem',
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
              }}>
                <h3 style={{ 
                  marginBottom: '1rem',
                  fontSize: '1.2rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}>
                  <i className="fas fa-info-circle" style={{ color: 'var(--primary-orange)' }}></i>
                  Job Overview
                </h3>
                <div className="overview-items">
                  <div className="overview-item" style={{ 
                    padding: '0.75rem 0',
                    borderBottom: '1px solid var(--light-bg)'
                  }}>
                    <div style={{ color: 'var(--light-text)', fontSize: '0.85rem', marginBottom: '0.25rem' }}>
                      Job ID
                    </div>
                    <div style={{ fontWeight: 600 }}>{job.id}</div>
                  </div>
                  <div className="overview-item" style={{ 
                    padding: '0.75rem 0',
                    borderBottom: '1px solid var(--light-bg)'
                  }}>
                    <div style={{ color: 'var(--light-text)', fontSize: '0.85rem', marginBottom: '0.25rem' }}>
                      Location
                    </div>
                    <div style={{ fontWeight: 600 }}>{job.location}</div>
                  </div>
                  <div className="overview-item" style={{ 
                    padding: '0.75rem 0',
                    borderBottom: '1px solid var(--light-bg)'
                  }}>
                    <div style={{ color: 'var(--light-text)', fontSize: '0.85rem', marginBottom: '0.25rem' }}>
                      Job Type
                    </div>
                    <div style={{ fontWeight: 600 }}>{job.employment_type || 'Full-Time'}</div>
                  </div>
                  <div className="overview-item" style={{ 
                    padding: '0.75rem 0',
                    borderBottom: '1px solid var(--light-bg)'
                  }}>
                    <div style={{ color: 'var(--light-text)', fontSize: '0.85rem', marginBottom: '0.25rem' }}>
                      Salary
                    </div>
                    <div style={{ fontWeight: 600 }}>{job.salary_range || 'Not specified'}</div>
                  </div>
                  <div className="overview-item" style={{ 
                    padding: '0.75rem 0'
                  }}>
                    <div style={{ color: 'var(--light-text)', fontSize: '0.85rem', marginBottom: '0.25rem' }}>
                      Status
                    </div>
                    <div>
                      <span style={{
                        padding: '0.25rem 0.75rem',
                        background: '#dcfce7',
                        color: '#166534',
                        borderRadius: '12px',
                        fontSize: '0.85rem',
                        fontWeight: 600
                      }}>
                        {job.status === 'active' ? 'Active' : 'Inactive'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Share Job */}
              <div className="detail-section" style={{
                background: 'white',
                padding: '1.5rem',
                borderRadius: '12px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
              }}>
                <h3 style={{ 
                  marginBottom: '1rem',
                  fontSize: '1.2rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}>
                  <i className="fas fa-share-alt" style={{ color: 'var(--primary-orange)' }}></i>
                  Share Job
                </h3>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <button style={{
                    padding: '0.75rem 1rem',
                    background: '#1877f2',
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontSize: '0.9rem',
                    flex: 1
                  }}>
                    <i className="fab fa-facebook-f"></i>
                  </button>
                  <button style={{
                    padding: '0.75rem 1rem',
                    background: '#1da1f2',
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontSize: '0.9rem',
                    flex: 1
                  }}>
                    <i className="fab fa-twitter"></i>
                  </button>
                  <button style={{
                    padding: '0.75rem 1rem',
                    background: '#0077b5',
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontSize: '0.9rem',
                    flex: 1
                  }}>
                    <i className="fab fa-linkedin-in"></i>
                  </button>
                  <button style={{
                    padding: '0.75rem 1rem',
                    background: 'var(--light-bg)',
                    color: 'var(--text-color)',
                    border: 'none',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontSize: '0.9rem',
                    flex: 1
                  }}>
                    <i className="fas fa-link"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Similar Jobs */}
          <div className="similar-jobs" style={{ marginTop: '3rem' }}>
            <h2 style={{ marginBottom: '1.5rem', fontSize: '1.75rem' }}>Similar Jobs</h2>
            <p style={{ color: 'var(--light-text)' }}>Check out other opportunities in {job.category}</p>
            <Link href="/#jobs">
              <button className="btn-secondary" style={{ marginTop: '1rem' }}>
                Browse More Jobs
              </button>
            </Link>
          </div>
        </div>

        {/* Application Modal */}
        {showApplyModal && (
          <div className="modal-overlay" onClick={() => setShowApplyModal(false)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h2>Apply for {job.title}</h2>
                <button className="btn-close" onClick={() => setShowApplyModal(false)}>
                  <i className="fas fa-times"></i>
                </button>
              </div>
              
              <div className="modal-body">
                <p style={{ marginBottom: '1rem', color: 'var(--light-text)' }}>
                  You are applying for <strong>{job.title}</strong> at <strong>{job.employer_email || 'Company'}</strong>
                </p>
                
                <div className="form-group">
                  <label>Cover Letter (Optional)</label>
                  <textarea
                    value={coverLetter}
                    onChange={(e) => setCoverLetter(e.target.value)}
                    rows={6}
                    placeholder="Tell us why you're a great fit for this role..."
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      border: '2px solid var(--border-color)',
                      borderRadius: '8px',
                      fontSize: '1rem',
                      fontFamily: 'inherit',
                      resize: 'vertical'
                    }}
                  />
                </div>
              </div>
              
              <div className="modal-footer">
                <button 
                  onClick={() => setShowApplyModal(false)}
                  className="btn-secondary"
                  style={{ marginRight: '1rem' }}
                >
                  Cancel
                </button>
                <button 
                  onClick={submitApplication}
                  className="btn-primary"
                  disabled={applying}
                >
                  {applying ? 'Submitting...' : 'Submit Application'}
                </button>
              </div>
            </div>
          </div>
        )}
      </Layout>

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
          max-width: 600px;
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
          margin: 0;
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

        .modal-body {
          padding: 2rem;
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

        .modal-footer {
          padding: 1.5rem 2rem;
          border-top: 1px solid var(--border-color);
          display: flex;
          justify-content: flex-end;
        }

        @media (max-width: 768px) {
          .modal-content {
            margin: 1rem;
          }

          .modal-header,
          .modal-body,
          .modal-footer {
            padding: 1.5rem;
          }
        }
      `}</style>
    </>
  )
}
