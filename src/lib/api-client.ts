// API Configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

// API Client
export class APIClient {
  private baseURL: string;
  private token: string | null = null;

  constructor(baseURL: string = API_BASE_URL) {
    this.baseURL = baseURL;
    // Load token from localStorage if available
    if (typeof window !== 'undefined') {
      this.token = localStorage.getItem('token');
    }
  }

  setToken(token: string) {
    this.token = token;
    if (typeof window !== 'undefined') {
      localStorage.setItem('token', token);
    }
  }

  clearToken() {
    this.token = null;
    if (typeof window !== 'undefined') {
      localStorage.removeItem('token');
    }
  }

  private getHeaders(): HeadersInit {
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    };

    if (this.token) {
      headers['Authorization'] = `Bearer ${this.token}`;
    }

    return headers;
  }

  async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${this.baseURL}${endpoint}`;
    const config: RequestInit = {
      ...options,
      headers: {
        ...this.getHeaders(),
        ...options.headers,
      },
    };

    try {
      const response = await fetch(url, config);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'API request failed');
      }

      return data as T;
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  }

  // Auth endpoints
  async login(email: string, password: string) {
    const data = await this.request<{
      token: string;
      user: { id: number; email: string; role: string; isVerified: boolean };
    }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    this.setToken(data.token);
    return data;
  }

  async signup(email: string, password: string, role: string = 'seeker') {
    const data = await this.request<{
      token: string;
      user: { id: number; email: string; role: string; isVerified: boolean };
    }>('/auth/signup', {
      method: 'POST',
      body: JSON.stringify({ email, password, role }),
    });
    this.setToken(data.token);
    return data;
  }

  // Jobs endpoints
  async getJobs(params?: {
    category?: string;
    location?: string;
    employment_type?: string;
    status?: string;
  }) {
    const queryParams = new URLSearchParams(
      params as Record<string, string>
    ).toString();
    return this.request<any[]>(`/jobs?${queryParams}`);
  }

  async getJob(id: string | number) {
    return this.request<any>(`/jobs/${id}`);
  }

  async createJob(jobData: any) {
    return this.request<any>('/jobs', {
      method: 'POST',
      body: JSON.stringify(jobData),
    });
  }

  async updateJob(id: string | number, jobData: any) {
    return this.request<any>(`/jobs/${id}`, {
      method: 'PUT',
      body: JSON.stringify(jobData),
    });
  }

  async deleteJob(id: string | number) {
    return this.request<{ message: string }>(`/jobs/${id}`, {
      method: 'DELETE',
    });
  }

  // Profile endpoints
  async getMyProfile() {
    return this.request<any>('/profiles/me');
  }

  async updateMyProfile(profileData: any) {
    return this.request<any>('/profiles/me', {
      method: 'PUT',
      body: JSON.stringify(profileData),
    });
  }

  // Applications endpoints
  async applyForJob(jobId: number, coverLetter?: string) {
    return this.request<any>('/applications', {
      method: 'POST',
      body: JSON.stringify({ job_id: jobId, cover_letter: coverLetter }),
    });
  }

  async getMyApplications() {
    return this.request<any[]>('/applications/my-applications');
  }

  async getJobApplications(jobId: string | number) {
    return this.request<any[]>(`/applications/job/${jobId}`);
  }

  async updateApplicationStatus(id: string | number, status: string) {
    return this.request<any>(`/applications/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    });
  }
}

// Export singleton instance
export const apiClient = new APIClient();
