import { useEffect, useState } from 'react'
import Layout from '@/components/Layout'
import { Job } from '@/lib/types'
import Head from 'next/head'
import Link from 'next/link'
import { apiClient } from '@/lib/api-client'

export default function Home() {
  const [activeSection, setActiveSection] = useState('jobs')
  const [jobs, setJobs] = useState<Job[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchJobs()

    // Handle hash navigation
    const hash = window.location.hash.substring(1)
    if (hash) {
      setActiveSection(hash)
      const element = document.getElementById(hash)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
      }
    }

    const handleHashChange = () => {
      const newHash = window.location.hash.substring(1)
      if (newHash) {
        setActiveSection(newHash)
        const element = document.getElementById(newHash)
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' })
        }
      }
    }

    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  const fetchJobs = async () => {
    try {
      const data = await apiClient.getJobs({ status: 'active' })
      setJobs(data)
    } catch (error) {
      console.error('Error fetching jobs:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Head>
        <title>AhhChip - Smart Resume Tracker</title>
      </Head>
      <Layout>
        {/* CV Section */}
        <section id="cv" className={`section ${activeSection === 'cv' ? 'active' : ''}`} style={{ display: activeSection === 'cv' ? 'block' : 'none' }}>
          <div className="section-container">
            <CVSection />
          </div>
        </section>

        {/* Jobs Section */}
        <section id="jobs" className={`section ${activeSection === 'jobs' ? 'active' : ''}`} style={{ display: activeSection === 'jobs' ? 'block' : 'none' }}>
          <JobsSection jobs={jobs} loading={loading} />
        </section>

        {/* My Jobs Section */}
        <section id="my-jobs" className={`section ${activeSection === 'my-jobs' ? 'active' : ''}`} style={{ display: activeSection === 'my-jobs' ? 'block' : 'none' }}>
          <MyJobsSection />
        </section>
      </Layout>
    </>
  )
}

// CV Section Component
function CVSection() {
  return (
    <>
      <aside className="cv-sidebar">
        <h3>Past CVs</h3>
        <div className="cv-list">
          <div className="cv-item active">
            <div className="cv-icon"><i className="fas fa-file-pdf"></i></div>
            <div className="cv-info">
              <h4>Resume_2024.pdf</h4>
              <span className="cv-date">Dec 1, 2024</span>
            </div>
          </div>
          <div className="cv-item">
            <div className="cv-icon"><i className="fas fa-file-pdf"></i></div>
            <div className="cv-info">
              <h4>Resume_2023.pdf</h4>
              <span className="cv-date">Nov 15, 2023</span>
            </div>
          </div>
        </div>
      </aside>

      <div className="cv-main">
        <div className="cv-hero">
          <div className="cv-header">
            <div className="cv-title-section">
              <h2>Current Active CV</h2>
              <div className="cv-meta">
                <span className="cv-name">Resume_2024.pdf</span>
                <span className="cv-upload-date">Uploaded: Dec 1, 2024</span>
                <span className="cv-status completed">Completed</span>
              </div>
            </div>
            <div className="cv-actions">
              <button className="btn-action"><i className="fas fa-edit"></i> Edit Profile</button>
              <button className="btn-action"><i className="fas fa-eye"></i> View Full CV</button>
              <button className="btn-action primary"><i className="fas fa-robot"></i> Apply ML Model</button>
            </div>
          </div>
        </div>

        <div className="profile-fields">
          <h3>Profile Information</h3>
          
          <div className="profile-header-section">
            <div className="profile-image-container">
              <img src="/noprofile.png" alt="Profile" className="profile-image" />
              <button className="btn-edit-image">
                <i className="fas fa-camera"></i>
              </button>
            </div>
          </div>

          <div className="field-group">
            <div className="field-header">
              <h4><i className="fas fa-user"></i> Personal Details</h4>
              <button className="btn-edit-field">
                <i className="fas fa-edit"></i>
              </button>
            </div>
            <div className="field-content">
              <div className="info-display">
                <div className="info-row">
                  <span className="info-label">Full Name:</span>
                  <span className="info-value">Not provided</span>
                </div>
                <div className="info-row">
                  <span className="info-label">Email:</span>
                  <span className="info-value">Not provided</span>
                </div>
                <div className="info-row">
                  <span className="info-label">Phone:</span>
                  <span className="info-value">Not provided</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <button className="btn-add-cv" title="Add New CV">
        <i className="fas fa-plus"></i>
      </button>
    </>
  )
}

// Jobs Section Component
function JobsSection({ jobs, loading }: { jobs: Job[], loading: boolean }) {
  return (
    <div className="jobs-container">
      <div className="jobs-hero-banner">
        <div className="hero-overlay"></div>
        <div className="hero-banner-content">
          <h1>Find Your Perfect Job</h1>
          
          <div className="hero-search-box">
            <div className="search-input-wrapper">
              <i className="fas fa-search"></i>
              <input type="text" placeholder="Job title, keywords, or company..." />
            </div>
            <button className="btn-hero-search">
              <i className="fas fa-search"></i>
              Search
            </button>
          </div>

          <div className="filter-bar-container">
            <div className="filter-chips">
              <button className="filter-chip">
                <i className="fas fa-briefcase"></i>
                <span>Career Category</span>
                <i className="fas fa-chevron-down"></i>
              </button>
              <button className="filter-chip">
                <i className="fas fa-map-marker-alt"></i>
                <span>Location</span>
                <i className="fas fa-chevron-down"></i>
              </button>
              <button className="filter-chip">
                <i className="fas fa-dollar-sign"></i>
                <span>Salary Range</span>
                <i className="fas fa-chevron-down"></i>
              </button>
              <button className="filter-chip">
                <i className="fas fa-clock"></i>
                <span>Job Type</span>
                <i className="fas fa-chevron-down"></i>
              </button>
            </div>
            <button className="btn-filter-icon">
              <i className="fas fa-sliders-h"></i>
              <span>All Filters</span>
            </button>
          </div>

          <div className="quick-filters"></div>
        </div>
      </div>

      <div className="jobs-list">
        {loading ? (
          <p>Loading jobs...</p>
        ) : (
          jobs.map((job) => (
            <Link key={job.id} href={`/jobs/${job.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
              <div className="job-card" style={{ cursor: 'pointer', transition: 'transform 0.2s, box-shadow 0.2s' }} 
                   onMouseEnter={(e) => {
                     e.currentTarget.style.transform = 'translateY(-4px)'
                     e.currentTarget.style.boxShadow = '0 8px 16px rgba(0,0,0,0.1)'
                   }}
                   onMouseLeave={(e) => {
                     e.currentTarget.style.transform = 'translateY(0)'
                     e.currentTarget.style.boxShadow = ''
                   }}>
                <div className="job-header">
                  <div className="job-company-logo">
                    {job.logo ? (
                      <img src={job.logo} alt={job.company} />
                    ) : (
                      <i className="fas fa-building"></i>
                    )}
                  </div>
                  <div className="job-header-content">
                    <div className="job-header-top">
                      <p className="company-name">{(job as any).employer_email || 'Company'}</p>
                      <button className="btn-save-job" onClick={(e) => {
                        e.preventDefault()
                        e.stopPropagation()
                        alert('Job saved!')
                      }}>
                        <i className="far fa-heart"></i>
                      </button>
                    </div>
                  </div>
                </div>
                <div className="job-title-salary">
                  <h3>{job.title}</h3>
                  <p className="job-salary">{(job as any).salary_range || 'Salary not specified'}</p>
                </div>
                <div className="job-meta" style={{ display: 'flex', gap: '0.75rem', marginBottom: '0.75rem', flexWrap: 'wrap' }}>
                  <span style={{ fontSize: '0.85rem', color: 'var(--light-text)' }}>
                    <i className="fas fa-briefcase"></i> {job.category}
                  </span>
                  {(job as any).createdAt && (
                    <span style={{ fontSize: '0.85rem', color: 'var(--light-text)' }}>
                      <i className="fas fa-calendar"></i> Posted {new Date((job as any).createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    </span>
                  )}
                </div>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-color)', marginBottom: '1rem', lineHeight: '1.5' }}>
                  {(job as any).description && (job as any).description.length > 120 ? (job as any).description.substring(0, 120) + '...' : ((job as any).description || 'No description available')}
                </p>
                <div className="job-details">
                  <div className="job-detail-item">
                    <div className="job-detail-value">
                      <i className="fas fa-map-marker-alt"></i>
                      {job.location}
                    </div>
                  </div>
                  <div className="job-detail-item">
                    <div className="job-detail-value">
                      <i className="fas fa-clock"></i>
                      {(job as any).employment_type || 'Full-Time'}
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))
        )}
      </div>
    </div>
  )
}

// My Jobs Section Component with Working Tabs
function MyJobsSection() {
  const [activeTab, setActiveTab] = useState('recommended')

  return (
    <div className="my-jobs-container">
      <h1>My Jobs</h1>
      
      <div className="tabs">
        <button 
          className={`tab-btn ${activeTab === 'recommended' ? 'active' : ''}`}
          onClick={() => setActiveTab('recommended')}
        >
          <i className="fas fa-star"></i> Recommended
        </button>
        <button 
          className={`tab-btn ${activeTab === 'saved' ? 'active' : ''}`}
          onClick={() => setActiveTab('saved')}
        >
          <i className="fas fa-heart"></i> Saved Jobs
        </button>
        <button 
          className={`tab-btn ${activeTab === 'applications' ? 'active' : ''}`}
          onClick={() => setActiveTab('applications')}
        >
          <i className="fas fa-paper-plane"></i> Applications
        </button>
      </div>

      {activeTab === 'recommended' && (
        <div className="tab-content active">
          <div className="tab-header">
            <h2>Recommended Jobs</h2>
            <button className="btn-refresh">
              <i className="fas fa-sync"></i> Refresh
            </button>
          </div>
          
          <div className="jobs-list">
            <p>AI-powered job recommendations will appear here. Connect your CV to get personalized suggestions!</p>
          </div>
        </div>
      )}

      {activeTab === 'saved' && (
        <div className="tab-content active">
          <div className="tab-header">
            <h2>Saved Jobs</h2>
            <button className="btn-refresh">
              <i className="fas fa-sync"></i> Refresh
            </button>
          </div>
          
          <div className="jobs-list">
            <p>Your saved jobs will appear here. Click the heart icon on any job to save it for later!</p>
          </div>
        </div>
      )}

      {activeTab === 'applications' && (
        <div className="tab-content active">
          <div className="tab-header">
            <h2>My Applications</h2>
            <button className="btn-refresh">
              <i className="fas fa-sync"></i> Refresh
            </button>
          </div>
          
          <div className="application-list">
            <div className="application-item">
              <div className="application-info">
                <div className="app-company-logo">
                  <i className="fas fa-building"></i>
                </div>
                <div className="app-details">
                  <h3>Senior Software Engineer</h3>
                  <p className="app-company">Tech Corp Inc.</p>
                  <p className="app-date"><i className="fas fa-calendar"></i> Applied 5 days ago</p>
                </div>
              </div>
              <div className="application-status">
                <span className="status-badge status-interview">Interview</span>
                <i className="fas fa-chevron-right"></i>
              </div>
            </div>

            <div className="application-item">
              <div className="application-info">
                <div className="app-company-logo">
                  <i className="fas fa-building"></i>
                </div>
                <div className="app-details">
                  <h3>Marketing Manager</h3>
                  <p className="app-company">Digital Marketing Pro</p>
                  <p className="app-date"><i className="fas fa-calendar"></i> Applied 1 week ago</p>
                </div>
              </div>
              <div className="application-status">
                <span className="status-badge status-applied">Applied</span>
                <i className="fas fa-chevron-right"></i>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
