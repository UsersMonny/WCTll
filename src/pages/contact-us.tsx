import { useState, FormEvent } from 'react'
import Layout from '@/components/Layout'
import Head from 'next/head'

export default function ContactUs() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    // Mock submission
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({ name: '', email: '', subject: '', message: '' })
    }, 3000)
  }

  return (
    <>
      <Head>
        <title>Contact Us - AhhChip</title>
      </Head>
      <Layout>
        <div className="info-page">
          <div className="info-container">
            <h1>Contact Us</h1>
            <p className="info-subtitle">We&apos;d love to hear from you! Get in touch with our team.</p>
            
            <div className="contact-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', marginTop: '3rem' }}>
              <div>
                <h2>Get in Touch</h2>
                <p>Have a question or feedback? Fill out the form and we&apos;ll get back to you as soon as possible.</p>
                
                <div className="contact-info" style={{ marginTop: '2rem' }}>
                  <div className="contact-item" style={{ marginBottom: '1.5rem' }}>
                    <h3><i className="fas fa-envelope"></i> Email</h3>
                    <p><a href="mailto:support@ahhchip.com">support@ahhchip.com</a></p>
                  </div>
                  
                  <div className="contact-item" style={{ marginBottom: '1.5rem' }}>
                    <h3><i className="fas fa-phone"></i> Phone</h3>
                    <p>+855 (0) 23 456 789</p>
                  </div>
                  
                  <div className="contact-item" style={{ marginBottom: '1.5rem' }}>
                    <h3><i className="fas fa-map-marker-alt"></i> Address</h3>
                    <p>Phnom Penh, Cambodia</p>
                  </div>
                  
                  <div className="contact-item">
                    <h3><i className="fas fa-clock"></i> Business Hours</h3>
                    <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
                    <p>Weekend: Closed</p>
                  </div>
                </div>
              </div>
              
              <div>
                {submitted ? (
                  <div className="success-message" style={{ 
                    padding: '2rem', 
                    background: 'var(--light-bg)', 
                    borderRadius: '12px',
                    textAlign: 'center'
                  }}>
                    <i className="fas fa-check-circle" style={{ fontSize: '3rem', color: 'var(--success)', marginBottom: '1rem' }}></i>
                    <h3>Thank You!</h3>
                    <p>Your message has been sent successfully. We&apos;ll get back to you soon.</p>
                  </div>
                ) : (
                  <form className="contact-form" onSubmit={handleSubmit}>
                    <div className="form-group-auth">
                      <label htmlFor="name">Your Name *</label>
                      <input 
                        type="text" 
                        id="name" 
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        required
                      />
                    </div>
                    
                    <div className="form-group-auth">
                      <label htmlFor="email">Email Address *</label>
                      <input 
                        type="email" 
                        id="email" 
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        required
                      />
                    </div>
                    
                    <div className="form-group-auth">
                      <label htmlFor="subject">Subject *</label>
                      <input 
                        type="text" 
                        id="subject" 
                        value={formData.subject}
                        onChange={(e) => setFormData({...formData, subject: e.target.value})}
                        required
                      />
                    </div>
                    
                    <div className="form-group-auth">
                      <label htmlFor="message">Message *</label>
                      <textarea 
                        id="message" 
                        rows={6}
                        value={formData.message}
                        onChange={(e) => setFormData({...formData, message: e.target.value})}
                        style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border-color)' }}
                        required
                      />
                    </div>
                    
                    <button type="submit" className="btn-auth">
                      <i className="fas fa-paper-plane"></i> Send Message
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </Layout>
    </>
  )
}
