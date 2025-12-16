import { useState, FormEvent } from 'react'
import { useRouter } from 'next/router'
import Image from 'next/image'
import Link from 'next/link'
import Head from 'next/head'

export default function Login() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [showModal, setShowModal] = useState(false)
  const [modalMessage, setModalMessage] = useState({ title: '', text: '', icon: '' })

  const showMessageModal = (title: string, text: string, icon: string) => {
    setModalMessage({ title, text, icon })
    setShowModal(true)
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.toLowerCase(), password })
      })

      const data = await response.json()

      if (data.success) {
        localStorage.setItem('currentUser', JSON.stringify(data.user))
        showMessageModal('Login Successful', `Welcome ${data.user.role === 'admin' ? 'Admin' : 'User'}!`, 'fa-check-circle')
        
        setTimeout(() => {
          if (data.user.role === 'admin') {
            router.push('/admin/dashboard')
          } else {
            router.push('/')
          }
        }, 1500)
      } else {
        showMessageModal('Invalid Credentials', 'Demo Accounts:\nUser: user@demo.com / user123\nAdmin: admin@demo.com / admin123', 'fa-exclamation-triangle')
      }
    } catch (err) {
      showMessageModal('Error', 'An error occurred. Please try again.', 'fa-exclamation-triangle')
    }
  }

  return (
    <>
      <Head>
        <title>Login - AhhChip</title>
      </Head>
      <div className="auth-page">
        <button className="btn-back-auth" onClick={() => router.back()}>
          <i className="fas fa-arrow-left"></i>
        </button>
        
        <div className="auth-container">
          <div className="auth-left auth-left-image">
            <Image src="/signin.png" alt="Welcome Back" className="auth-bg-image" width={600} height={800} />
          </div>

          <div className="auth-right">
            <div className="auth-header">
              <h1>Welcome Back!</h1>
              <p>Sign in to continue your journey</p>
            </div>

            <form className="auth-form" onSubmit={handleSubmit}>
              <div className="form-group-auth">
                <label htmlFor="email">Email Address</label>
                <input 
                  type="email" 
                  id="email" 
                  name="email" 
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="form-group-auth">
                <label htmlFor="password">Password</label>
                <div className="password-input">
                  <input 
                    type={showPassword ? 'text' : 'password'}
                    id="password" 
                    name="password" 
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <button type="button" className="password-toggle" onClick={() => setShowPassword(!showPassword)}>
                    <i className={`fas ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                  </button>
                </div>
              </div>

              <div className="remember-forgot">
                <label className="remember-me">
                  <input type="checkbox" name="remember" />
                  <span>Remember me</span>
                </label>
                <a href="#" className="forgot-password">Forgot Password?</a>
              </div>

              <button type="submit" className="btn-auth">
                Sign In
              </button>

              <div className="divider">
                <span>Or continue with</span>
              </div>

              <div className="social-auth social-auth-icons">
                <button type="button" className="btn-social-icon btn-social-google" title="Sign in with Google">
                  <i className="fab fa-google"></i>
                </button>
                <button type="button" className="btn-social-icon btn-social-facebook" title="Sign in with Facebook">
                  <i className="fab fa-facebook-f"></i>
                </button>
                <button type="button" className="btn-social-icon btn-social-linkedin" title="Sign in with LinkedIn">
                  <i className="fab fa-linkedin-in"></i>
                </button>
              </div>

              <div className="auth-footer">
                Don&apos;t have an account? <Link href="/signup">Sign Up</Link>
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
              <p style={{ whiteSpace: 'pre-line' }}>{modalMessage.text}</p>
            </div>
            <button className="message-modal-btn" onClick={() => setShowModal(false)}>OK</button>
          </div>
        </div>
      )}
    </>
  )
}
