import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import Layout from '@/components/Layout'
import { Job } from '@/lib/types'
import Head from 'next/head'
import Link from 'next/link'

export default function JobDetail() {
  const router = useRouter()
  const { id } = router.query
  const [job, setJob] = useState<Job | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (id) {
      fetchJob()
    }
  }, [id])

  const fetchJob = async () => {
    try {
      const response = await fetch(`/api/jobs/${id}`)
      const data = await response.json()
      
      if (data.success) {
        setJob(data.job)
      } else {
        setError('Job not found')
      }
    } catch (err) {
      setError('Error loading job details')
      console.error('Error fetching job:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleApply = () => {
    alert('Application submitted! (This is a demo)')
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
        <title>{job.title} at {job.company} - AhhChip</title>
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
                      <strong>{job.company}</strong>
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
                    {job.jobType}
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
                    {job.salary}
                  </span>
                  {job.postedDate && (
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
                      Posted {new Date(job.postedDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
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
                  {job.company} is a leading company in the {job.category} industry, committed to excellence and innovation.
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
                    <div style={{ fontWeight: 600 }}>{job.jobType}</div>
                  </div>
                  <div className="overview-item" style={{ 
                    padding: '0.75rem 0',
                    borderBottom: '1px solid var(--light-bg)'
                  }}>
                    <div style={{ color: 'var(--light-text)', fontSize: '0.85rem', marginBottom: '0.25rem' }}>
                      Salary
                    </div>
                    <div style={{ fontWeight: 600 }}>{job.salary}</div>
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
      </Layout>
    </>
  )
}
