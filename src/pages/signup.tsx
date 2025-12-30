import { useState, FormEvent } from 'react'
import { useRouter } from 'next/router'
import Image from 'next/image'
import Link from 'next/link'
import Head from 'next/head'
import { apiClient } from '@/lib/api-client'

export default function Signup() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    role: 'seeker' // default role
  })
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [showModal, setShowModal] = useState(false)
  const [modalMessage, setModalMessage] = useState({ title: '', text: '', icon: '' })

  const showMessageModal = (title: string, text: string, icon: string) => {
    setModalMessage({ title, text, icon })
    setShowModal(true)
  }

  const handleChange = (e: any) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()

    if (formData.password !== formData.confirmPassword) {
      showMessageModal('Password Mismatch', 'Passwords do not match!', 'fa-exclamation-triangle')
      return
    }

    if (formData.password.length < 6) {
      showMessageModal('Weak Password', 'Password must be at least 6 characters long!', 'fa-exclamation-triangle')
      return
    }

    try {
      const data = await apiClient.signup(formData.email, formData.password, formData.role)
      
      // Store user data and token
      localStorage.setItem('currentUser', JSON.stringify(data.user))
      localStorage.setItem('token', data.token)
      
      showMessageModal('Success', 'Account created successfully! Redirecting...', 'fa-check-circle')
      
      setTimeout(() => {
        if (data.user.role === 'employer') {
          router.push('/employer/dashboard')
        } else {
          router.push('/')
        }
      }, 1500)
    } catch (err: any) {
      showMessageModal('Error', err.message || 'An error occurred. Please try again.', 'fa-exclamation-triangle')
    }
  }

  return (
    <>
      <Head>
        <title>Sign Up - AhhChip</title>
      </Head>
      <div className="auth-page">
        <button className="btn-back-auth" onClick={() => router.back()}>
          <i className="fas fa-arrow-left"></i>
        </button>
        
        <div className="auth-container auth-container-single">
          <div className="auth-right auth-right-full">
            <div className="auth-image-top">
              <Image src="/signup.jpg" alt="Start Dream Career Today" width={600} height={300} />
            </div>

            <div className="auth-header">
              <h1>Start Your Dream Career Today!</h1>
              <p>Create your account and unlock endless opportunities</p>
            </div>

            <form className="auth-form" onSubmit={handleSubmit}>
              <div className="form-grid">
                <div className="form-group-auth">
                  <label htmlFor="email">Email Address</label>
                  <input 
                    type="email" 
                    id="email" 
                    name="email" 
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group-auth">
                  <label htmlFor="role">I am a...</label>
                  <select
                    id="role"
                    name="role"
                    value={formData.role}
                    onChange={handleChange}
                    required
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      borderRadius: '8px',
                      border: '2px solid var(--border-color)',
                      fontSize: '1rem',
                      fontFamily: 'inherit'
                    }}
                  >
                    <option value="seeker">Job Seeker</option>
                    <option value="employer">Employer</option>
                  </select>
                </div>

                <div className="form-group-auth">
                  <label htmlFor="password">Password</label>
                  <div className="password-input">
                    <input 
                      type={showPassword ? 'text' : 'password'}
                      id="password" 
                      name="password" 
                      placeholder="Create a strong password"
                      value={formData.password}
                      onChange={handleChange}
                      required
                      minLength={6}
                    />
                    <button type="button" className="password-toggle" onClick={() => setShowPassword(!showPassword)}>
                      <i className={`fas ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                    </button>
                  </div>
                </div>

                <div className="form-group-auth">
                  <label htmlFor="confirmPassword">Confirm Password</label>
                  <div className="password-input">
                    <input 
                      type={showConfirmPassword ? 'text' : 'password'}
                      id="confirmPassword" 
                      name="confirmPassword" 
                      placeholder="Re-enter your password"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      required
                      minLength={6}
                      style={{
                        borderColor: formData.confirmPassword && formData.password !== formData.confirmPassword ? 'var(--danger)' : 'var(--border-color)'
                      }}
                    />
                    <button type="button" className="password-toggle" onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
                      <i className={`fas ${showConfirmPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                    </button>
                  </div>
                </div>
              </div>

              <div className="remember-forgot">
                <label className="remember-me">
                  <input type="checkbox" name="terms" required />
                  <span>I agree to the <Link href="/terms-of-service" style={{ color: 'var(--primary-orange)' }}>Terms & Conditions</Link></span>
                </label>
              </div>

              <button type="submit" className="btn-auth">
                Create Account
              </button>

              <div className="divider">
                <span>Or sign up with</span>
              </div>

              <div className="social-auth social-auth-icons">
                <button type="button" className="btn-social-icon btn-social-google" title="Sign up with Google">
                  <i className="fab fa-google"></i>
                </button>
                <button type="button" className="btn-social-icon btn-social-facebook" title="Sign up with Facebook">
                  <i className="fab fa-facebook-f"></i>
                </button>
                <button type="button" className="btn-social-icon btn-social-linkedin" title="Sign up with LinkedIn">
                  <i className="fab fa-linkedin-in"></i>
                </button>
              </div>

              <div className="auth-footer">
                Already have an account? <Link href="/login">Sign In</Link>
              </div>
            </form>
          </div>
        </div>
      </div>

      {showModal && (
        <div className="message-modal-overlay">
          <div className="message-modal">
            <div className="message-modal-icon">
              <i className={`fas ${modalMessage.icon}`}></i>
            </div>
            <div className="message-modal-content">
              <h3>{modalMessage.title}</h3>
              <p>{modalMessage.text}</p>
            </div>
            <button className="message-modal-btn" onClick={() => setShowModal(false)}>OK</button>
          </div>
        </div>
      )}
    </>
  )
}
