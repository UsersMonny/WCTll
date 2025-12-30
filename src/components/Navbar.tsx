import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import Image from 'next/image'

export default function Navbar() {
  const router = useRouter()
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [user, setUser] = useState<any>(null)
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    // Check auth state
    const currentUser = localStorage.getItem('currentUser')
    if (currentUser) {
      const userData = JSON.parse(currentUser)
      setUser(userData)
      setIsLoggedIn(true)
    }

    // Scroll effect
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('currentUser')
    localStorage.removeItem('token')
    setIsLoggedIn(false)
    setUser(null)
    setMobileMenuOpen(false)
    router.push('/')
  }

  const closeMobileMenu = () => {
    setMobileMenuOpen(false)
  }

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        {/* Logo */}
        <div className="nav-logo">
          <Link href="/">
            <Image 
              src="/ahchip.png" 
              alt="AhhChip Logo" 
              width={50} 
              height={50} 
              className="logo-img"
              style={{ width: 'auto', height: '50px' }}
            />
          </Link>
        </div>

        {/* Main Navigation Links */}
        <ul className={`nav-menu ${mobileMenuOpen ? 'active' : ''}`}>
          <li className="nav-item dropdown">
            <Link href="/#jobs" className="nav-link" onClick={closeMobileMenu}>
              <i className="fas fa-briefcase"></i>
              <span>Jobs</span>
              <i className="fas fa-chevron-down dropdown-icon"></i>
            </Link>
            <ul className="dropdown-menu">
              <li><Link href="/#jobs" onClick={closeMobileMenu}>All Jobs</Link></li>
              <li><Link href="/#my-jobs" onClick={closeMobileMenu}>My Jobs</Link></li>
            </ul>
          </li>
          <li className="nav-item">
            <Link href="/#my-jobs" className="nav-link" onClick={closeMobileMenu}>
              <i className="fas fa-tasks"></i>
              <span>My Jobs</span>
            </Link>
          </li>
          <li className="nav-item">
            <Link href="/#cv" className="nav-link" onClick={closeMobileMenu}>
              <i className="fas fa-file-alt"></i>
              <span>CV</span>
            </Link>
          </li>
          
          {/* Mobile-only auth buttons */}
          {!isLoggedIn && (
            <li className="nav-item mobile-auth">
              <button className="btn-login-mobile" onClick={() => { router.push('/login'); closeMobileMenu(); }}>Login</button>
              <button className="btn-signup-mobile" onClick={() => { router.push('/signup'); closeMobileMenu(); }}>Sign Up</button>
            </li>
          )}
          
          {/* Mobile-only user menu */}
          {isLoggedIn && (
            <>
              <li className="nav-item mobile-only">
                <Link href="/#cv" className="nav-link" onClick={closeMobileMenu}>
                  <i className="fas fa-user"></i>
                  <span>Profile</span>
                </Link>
              </li>
              <li className="nav-item mobile-only">
                <Link href="/settings" className="nav-link" onClick={closeMobileMenu}>
                  <i className="fas fa-cog"></i>
                  <span>Settings</span>
                </Link>
              </li>
              <li className="nav-item mobile-only">
                <a href="#" className="nav-link" onClick={(e) => { e.preventDefault(); handleLogout(); }}>
                  <i className="fas fa-sign-out-alt"></i>
                  <span>Logout</span>
                </a>
              </li>
            </>
          )}
        </ul>

        {/* Auth Buttons */}
        {!isLoggedIn ? (
          <div className="nav-auth" id="authButtons">
            <button className="btn-login" onClick={() => router.push('/login')}>Login</button>
            <button className="btn-signup" onClick={() => router.push('/signup')}>Sign Up</button>
          </div>
        ) : (
          <div className="nav-user dropdown" id="userProfile">
            <div className="user-avatar">
              <Image src="https://via.placeholder.com/40" alt="User Avatar" width={40} height={40} />
            </div>
            <ul className="dropdown-menu user-dropdown-menu">
              <li><Link href="/#cv"><i className="fas fa-user"></i> Profile</Link></li>
              <li><Link href="/settings"><i className="fas fa-cog"></i> Settings</Link></li>
              <li><Link href="/job-alerts"><i className="fas fa-bell"></i> Job Alerts</Link></li>
              <li className="divider"></li>
              <li><a href="#" onClick={handleLogout}><i className="fas fa-sign-out-alt"></i> Logout</a></li>
            </ul>
          </div>
        )}

        {/* Mobile Menu Toggle */}
        <button 
          className="mobile-menu-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <i className={`fas ${mobileMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
        </button>
      </div>
    </nav>
  )
}
