import Layout from '@/components/Layout'
import Head from 'next/head'

export default function PrivacyPolicy() {
  return (
    <>
      <Head>
        <title>Privacy Policy - AhhChip</title>
      </Head>
      <Layout>
        <div className="info-page">
          <div className="info-container">
            <h1>Privacy Policy</h1>
            <p className="info-subtitle">Last updated: December 2024</p>
            
            <div className="info-section">
              <h2>1. Information We Collect</h2>
              <p>We collect information that you provide directly to us, including:</p>
              <ul className="feature-list">
                <li><i className="fas fa-circle" style={{ fontSize: '0.5rem' }}></i> Personal information (name, email, phone number)</li>
                <li><i className="fas fa-circle" style={{ fontSize: '0.5rem' }}></i> Professional information (CV, work experience, skills)</li>
                <li><i className="fas fa-circle" style={{ fontSize: '0.5rem' }}></i> Account credentials</li>
                <li><i className="fas fa-circle" style={{ fontSize: '0.5rem' }}></i> Communication preferences</li>
                <li><i className="fas fa-circle" style={{ fontSize: '0.5rem' }}></i> Usage data and analytics</li>
              </ul>
            </div>

            <div className="info-section">
              <h2>2. How We Use Your Information</h2>
              <p>We use the information we collect to:</p>
              <ul className="feature-list">
                <li><i className="fas fa-circle" style={{ fontSize: '0.5rem' }}></i> Provide and improve our services</li>
                <li><i className="fas fa-circle" style={{ fontSize: '0.5rem' }}></i> Match you with relevant job opportunities</li>
                <li><i className="fas fa-circle" style={{ fontSize: '0.5rem' }}></i> Send you notifications and updates</li>
                <li><i className="fas fa-circle" style={{ fontSize: '0.5rem' }}></i> Communicate with you about your account</li>
                <li><i className="fas fa-circle" style={{ fontSize: '0.5rem' }}></i> Analyze and improve our platform</li>
              </ul>
            </div>

            <div className="info-section">
              <h2>3. Information Sharing</h2>
              <p>We do not sell your personal information. We may share your information:</p>
              <ul className="feature-list">
                <li><i className="fas fa-circle" style={{ fontSize: '0.5rem' }}></i> With employers when you apply for jobs</li>
                <li><i className="fas fa-circle" style={{ fontSize: '0.5rem' }}></i> With service providers who assist our operations</li>
                <li><i className="fas fa-circle" style={{ fontSize: '0.5rem' }}></i> When required by law</li>
                <li><i className="fas fa-circle" style={{ fontSize: '0.5rem' }}></i> With your explicit consent</li>
              </ul>
            </div>

            <div className="info-section">
              <h2>4. Data Security</h2>
              <p>We implement appropriate security measures to protect your information, including:</p>
              <ul className="feature-list">
                <li><i className="fas fa-circle" style={{ fontSize: '0.5rem' }}></i> Encryption of sensitive data</li>
                <li><i className="fas fa-circle" style={{ fontSize: '0.5rem' }}></i> Secure server infrastructure</li>
                <li><i className="fas fa-circle" style={{ fontSize: '0.5rem' }}></i> Regular security audits</li>
                <li><i className="fas fa-circle" style={{ fontSize: '0.5rem' }}></i> Access controls and authentication</li>
              </ul>
            </div>

            <div className="info-section">
              <h2>5. Your Rights</h2>
              <p>You have the right to:</p>
              <ul className="feature-list">
                <li><i className="fas fa-circle" style={{ fontSize: '0.5rem' }}></i> Access your personal information</li>
                <li><i className="fas fa-circle" style={{ fontSize: '0.5rem' }}></i> Correct inaccurate information</li>
                <li><i className="fas fa-circle" style={{ fontSize: '0.5rem' }}></i> Delete your account and data</li>
                <li><i className="fas fa-circle" style={{ fontSize: '0.5rem' }}></i> Opt-out of marketing communications</li>
                <li><i className="fas fa-circle" style={{ fontSize: '0.5rem' }}></i> Export your data</li>
              </ul>
            </div>

            <div className="info-section">
              <h2>6. Cookies and Tracking</h2>
              <p>We use cookies and similar technologies to enhance your experience and analyze usage patterns. You can control cookie settings through your browser.</p>
            </div>

            <div className="info-section">
              <h2>7. Contact Us</h2>
              <p>If you have questions about this Privacy Policy, please contact us at:</p>
              <p><strong>Email:</strong> privacy@ahhchip.com</p>
            </div>
          </div>
        </div>
      </Layout>
    </>
  )
}
