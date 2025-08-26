interface Event {
  id: string;
  title: string;
  date: string;
  startTime: string;
  endTime: string;
  location?: string;
  description?: string;
  color: string;
  reminder: number;
  userId?: string;
  createdAt?: string;
  updatedAt?: string;
}

interface User {
  id: string;
  name: string;
  email: string;
  createdAt?: string;
  updatedAt?: string;
}

interface AuthResponse {
  message: string;
  user: User;
  accessToken: string;
  refreshToken: string;
}

interface ApiError {
  error: string;
  message?: string;
  statusCode?: number;
}

class ApiService {
  private baseURL: string;
  private accessToken: string | null;
  private refreshToken: string | null;

  constructor(baseURL: string = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api') {
    this.baseURL = baseURL;
    this.accessToken = this.getStorageItem('accessToken');
    this.refreshToken = this.getStorageItem('refreshToken');
  }

  // Safe localStorage access for SSR compatibility
  private getStorageItem(key: string): string | null {
    if (typeof window === 'undefined') return null;
    try {
      return localStorage.getItem(key);
    } catch (error) {
      console.warn(`Failed to access localStorage for key: ${key}`, error);
      return null;
    }
  }

  private setStorageItem(key: string, value: string): void {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem(key, value);
    } catch (error) {
      console.warn(`Failed to set localStorage for key: ${key}`, error);
    }
  }

  private removeStorageItem(key: string): void {
    if (typeof window === 'undefined') return;
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.warn(`Failed to remove localStorage for key: ${key}`, error);
    }
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${this.baseURL}${endpoint}`;
    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    // Add authorization header if token exists
    if (this.accessToken) {
      config.headers = {
        ...config.headers,
        Authorization: `Bearer ${this.accessToken}`,
      };
    }

    try {
      const response = await fetch(url, config);
      
      // Handle token refresh on 401
      if (response.status === 401 && this.refreshToken && !endpoint.includes('/auth/')) {
        const newToken = await this.refreshAccessToken();
        if (newToken) {
          // Retry original request with new token
          config.headers = {
            ...config.headers,
            Authorization: `Bearer ${newToken}`,
          };
          const retryResponse = await fetch(url, config);
          return await this.handleResponse<T>(retryResponse);
        }
      }

      return await this.handleResponse<T>(response);
    } catch (error) {
      console.error('API Request failed:', error);
      if (error instanceof TypeError && error.message.includes('fetch')) {
        throw new Error('Network error: Unable to connect to server. Please check your internet connection.');
      }
      throw new Error('An unexpected error occurred. Please try again.');
    }
  }

  private async handleResponse<T>(response: Response): Promise<T> {
    let errorData: ApiError;
    
    try {
      const contentType = response.headers.get('content-type');
      if (contentType && contentType.includes('application/json')) {
        errorData = await response.json();
      } else {
        errorData = {
          error: `HTTP ${response.status}: ${response.statusText}`,
        };
      }
    } catch {
      errorData = {
        error: `HTTP ${response.status}: ${response.statusText}`,
      };
    }

    if (!response.ok) {
      const message = errorData.message || errorData.error || `HTTP ${response.status}`;
      throw new Error(message);
    }

    return errorData as T;
  }

  private async refreshAccessToken(): Promise<string | null> {
    if (!this.refreshToken) {
      this.logout();
      return null;
    }

    try {
      const response = await fetch(`${this.baseURL}/auth/refresh`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ refreshToken: this.refreshToken }),
      });

      if (response.ok) {
        const data = await response.json();
        this.setAccessToken(data.accessToken);
        return data.accessToken;
      }
      
      // Refresh token is invalid, logout user
      this.logout();
      return null;
    } catch (error) {
      console.error('Token refresh failed:', error);
      this.logout();
      return null;
    }
  }

  // Auth methods
  async register(userData: {
    name: string;
    email: string;
    password: string;
  }): Promise<AuthResponse> {
    try {
      const response = await this.request<AuthResponse>('/auth/register', {
        method: 'POST',
        body: JSON.stringify(userData),
      });
      
      this.setTokens(response.accessToken, response.refreshToken);
      this.setCurrentUser(response.user);
      return response;
    } catch (error) {
      console.error('Registration failed:', error);
      throw error;
    }
  }

  async login(credentials: {
    email: string;
    password: string;
  }): Promise<AuthResponse> {
    try {
      const response = await this.request<AuthResponse>('/auth/login', {
        method: 'POST',
        body: JSON.stringify(credentials),
      });
      
      this.setTokens(response.accessToken, response.refreshToken);
      this.setCurrentUser(response.user);
      return response;
    } catch (error) {
      console.error('Login failed:', error);
      throw error;
    }
  }

  logout(): void {
    this.accessToken = null;
    this.refreshToken = null;
    this.removeStorageItem('accessToken');
    this.removeStorageItem('refreshToken');
    this.removeStorageItem('user');
    
    // Optional: Notify server about logout
    if (this.accessToken) {
      fetch(`${this.baseURL}/auth/logout`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.accessToken}`,
          'Content-Type': 'application/json',
        },
      }).catch(() => {
        // Ignore errors on logout
      });
    }
  }

  private setTokens(accessToken: string, refreshToken: string): void {
    this.accessToken = accessToken;
    this.refreshToken = refreshToken;
    this.setStorageItem('accessToken', accessToken);
    this.setStorageItem('refreshToken', refreshToken);
  }

  private setAccessToken(accessToken: string): void {
    this.accessToken = accessToken;
    this.setStorageItem('accessToken', accessToken);
  }

  // Event methods
  async getEvents(startDate?: string, endDate?: string): Promise<Event[]> {
    try {
      let endpoint = '/events';
      const params = new URLSearchParams();
      
      if (startDate) params.append('startDate', startDate);
      if (endDate) params.append('endDate', endDate);
      
      if (params.toString()) {
        endpoint += `?${params.toString()}`;
      }

      const response = await this.request<{ events: Event[] } | Event[]>(endpoint);
      
      // Handle both array and object responses
      return Array.isArray(response) ? response : response.events || [];
    } catch (error) {
      console.error('Failed to fetch events:', error);
      throw error;
    }
  }

  async getEvent(id: string): Promise<Event> {
    try {
      if (!id) throw new Error('Event ID is required');
      
      const response = await this.request<{ event: Event } | Event>(`/events/${id}`);
      return 'event' in response ? response.event : response;
    } catch (error) {
      console.error(`Failed to fetch event ${id}:`, error);
      throw error;
    }
  }

  async createEvent(eventData: Omit<Event, 'id' | 'createdAt' | 'updatedAt' | 'userId'>): Promise<Event> {
    try {
      // Validate required fields
      if (!eventData.title?.trim()) throw new Error('Event title is required');
      if (!eventData.date) throw new Error('Event date is required');
      if (!eventData.startTime) throw new Error('Start time is required');
      if (!eventData.endTime) throw new Error('End time is required');

      // Validate time logic
      if (eventData.startTime >= eventData.endTime) {
        throw new Error('End time must be after start time');
      }

      const response = await this.request<{ event: Event } | Event>('/events', {
        method: 'POST',
        body: JSON.stringify(eventData),
      });
      
      return 'event' in response ? response.event : response;
    } catch (error) {
      console.error('Failed to create event:', error);
      throw error;
    }
  }

  async updateEvent(id: string, eventData: Partial<Omit<Event, 'id' | 'createdAt' | 'updatedAt' | 'userId'>>): Promise<Event> {
    try {
      if (!id) throw new Error('Event ID is required');
      
      // Validate time logic if both times are provided
      if (eventData.startTime && eventData.endTime && eventData.startTime >= eventData.endTime) {
        throw new Error('End time must be after start time');
      }

      const response = await this.request<{ event: Event } | Event>(`/events/${id}`, {
        method: 'PUT',
        body: JSON.stringify(eventData),
      });
      
      return 'event' in response ? response.event : response;
    } catch (error) {
      console.error(`Failed to update event ${id}:`, error);
      throw error;
    }
  }

  async deleteEvent(id: string): Promise<{ message: string; event?: Event }> {
    try {
      if (!id) throw new Error('Event ID is required');
      
      return await this.request<{ message: string; event?: Event }>(`/events/${id}`, {
        method: 'DELETE',
      });
    } catch (error) {
      console.error(`Failed to delete event ${id}:`, error);
      throw error;
    }
  }

  // User methods
  async getProfile(): Promise<User> {
    try {
      const response = await this.request<{ user: User } | User>('/user/profile');
      return 'user' in response ? response.user : response;
    } catch (error) {
      console.error('Failed to fetch user profile:', error);
      throw error;
    }
  }

  async updateProfile(userData: { name: string; email: string }): Promise<User> {
    try {
      if (!userData.name?.trim()) throw new Error('Name is required');
      if (!userData.email?.trim()) throw new Error('Email is required');
      if (!this.isValidEmail(userData.email)) throw new Error('Invalid email format');

      const response = await this.request<{ user: User } | User>('/user/profile', {
        method: 'PUT',
        body: JSON.stringify(userData),
      });
      
      const user = 'user' in response ? response.user : response;
      this.setCurrentUser(user);
      return user;
    } catch (error) {
      console.error('Failed to update profile:', error);
      throw error;
    }
  }

  // Statistics
  async getEventStats(): Promise<{
    total: number;
    today: number;
    thisMonth: number;
    upcoming: number;
    colorDistribution: Record<string, number>;
  }> {
    try {
      return await this.request('/events/stats');
    } catch (error) {
      console.error('Failed to fetch event statistics:', error);
      throw error;
    }
  }

  // Utility methods
  isAuthenticated(): boolean {
    return !!this.accessToken && !this.isTokenExpired();
  }

  private isTokenExpired(): boolean {
    if (!this.accessToken) return true;
    
    try {
      const payload = JSON.parse(atob(this.accessToken.split('.')[1]));
      return payload.exp * 1000 < Date.now();
    } catch {
      return true;
    }
  }

  getCurrentUser(): User | null {
    const userData = this.getStorageItem('user');
    if (!userData) return null;
    
    try {
      return JSON.parse(userData);
    } catch {
      this.removeStorageItem('user');
      return null;
    }
  }

  setCurrentUser(user: User): void {
    this.setStorageItem('user', JSON.stringify(user));
  }

  private isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  // Health check
  async healthCheck(): Promise<{ status: string; timestamp: string }> {
    try {
      return await this.request('/health');
    } catch (error) {
      console.error('Health check failed:', error);
      throw new Error('Server is not responding');
    }
  }
}

// Create singleton instance
export const apiService = new ApiService();
export default ApiService;

// Hook for React components
export const useApi = () => {
  return apiService;
};

// Export types for better TypeScript support
export type { Event, User, AuthResponse, ApiError };