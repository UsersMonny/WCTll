import { RowDataPacket, ResultSetHeader } from 'mysql2';

// User Types
export interface User extends RowDataPacket {
  id: number;
  email: string;
  password: string;
  role: 'admin' | 'employer' | 'seeker';
  isVerified: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// Profile Types
export interface Profile extends RowDataPacket {
  id: number;
  user_id: number;
  full_name: string | null;
  skills: string | null;
  location: string | null;
  cv_url: string | null;
  bio: string | null;
  years_of_experience: number;
  phone: string | null;
  createdAt: Date;
  updatedAt: Date;
}

// Job Types
export interface Job extends RowDataPacket {
  id: number;
  employer_id: number;
  title: string;
  category: string;
  salary_range: string | null;
  requirements: string | null;
  location: string;
  description: string | null;
  employment_type: 'Full-Time' | 'Part-Time' | 'Contract' | 'Internship';
  experience_required: number;
  status: 'active' | 'closed' | 'draft';
  createdAt: Date;
  updatedAt: Date;
}

// Application Types
export interface Application extends RowDataPacket {
  id: number;
  job_id: number;
  seeker_id: number;
  status: 'pending' | 'reviewed' | 'accepted' | 'rejected';
  cover_letter: string | null;
  applied_at: Date;
  createdAt: Date;
  updatedAt: Date;
}

// User Activity Types
export interface UserActivity extends RowDataPacket {
  id: number;
  seeker_id: number;
  job_category_viewed: string;
  job_id: number | null;
  timestamp: Date;
}

// Request Types
export interface CreateUserRequest {
  email: string;
  password: string;
  role?: 'admin' | 'employer' | 'seeker';
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface CreateJobRequest {
  title: string;
  category: string;
  salary_range?: string;
  requirements?: string;
  location: string;
  description?: string;
  employment_type?: 'Full-Time' | 'Part-Time' | 'Contract' | 'Internship';
  experience_required?: number;
  status?: 'active' | 'closed' | 'draft';
}

export interface UpdateProfileRequest {
  full_name?: string;
  skills?: string;
  location?: string;
  cv_url?: string;
  bio?: string;
  years_of_experience?: number;
  phone?: string;
}

export interface CreateApplicationRequest {
  job_id: number;
  cover_letter?: string;
}

// Response Types
export interface AuthResponse {
  token: string;
  user: {
    id: number;
    email: string;
    role: string;
    isVerified: boolean;
  };
}
