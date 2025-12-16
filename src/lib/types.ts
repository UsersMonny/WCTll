// User types
export interface User {
  id: string
  email: string
  fullname: string
  role: 'user' | 'admin'
}

// Job types
export interface Job {
  id: string
  title: string
  company: string
  location: string
  salary: string
  jobType: 'Full-time' | 'Part-time' | 'Contract' | 'Internship'
  category: string
  description: string
  requirements: string
  logo?: string
  status: 'active' | 'inactive'
  postedDate?: string
}
