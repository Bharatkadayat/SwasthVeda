import { createClient } from '@supabase/supabase-js';
import { projectId, publicAnonKey } from './info';

const supabaseUrl = `https://${projectId}.supabase.co`;

// Create a single supabase client for interacting with your database
export const supabase = createClient(supabaseUrl, publicAnonKey);

// Server URL for API calls
export const serverUrl = `https://${projectId}.supabase.co/functions/v1/make-server-f52ee635`;

// Helper function to make authenticated API calls
export async function apiCall(endpoint: string, options: RequestInit = {}) {
  try {
    const { data: { session } } = await supabase.auth.getSession();
    
    const headers = {
      'Content-Type': 'application/json',
      ...options.headers,
    };

    if (session?.access_token) {
      headers['Authorization'] = `Bearer ${session.access_token}`;
    }

    const response = await fetch(`${serverUrl}${endpoint}`, {
      ...options,
      headers,
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({ error: 'Unknown error' }));
      throw new Error(errorData.error || `HTTP ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('API call error:', error);
    throw error;
  }
}

// Auth helper functions
export const authHelpers = {
  async signUp(email: string, password: string, name: string) {
    try {
      // Create user via our backend
      const response = await fetch(`${serverUrl}/auth/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, name }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Signup failed');
      }

      const userData = await response.json();
      
      // Then sign in the user
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) throw error;

      return { user: data.user, userData: userData.user };
    } catch (error) {
      console.error('Signup error:', error);
      throw error;
    }
  },

  async signIn(email: string, password: string) {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) throw error;
    return data;
  },

  async signOut() {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  },

  async getProfile() {
    return await apiCall('/auth/profile');
  },

  async updateProfile(updates: any) {
    return await apiCall('/auth/profile', {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  },
};

// Health data helpers
export const healthHelpers = {
  async saveScan(scanData: any) {
    return await apiCall('/health/scan', {
      method: 'POST',
      body: JSON.stringify(scanData),
    });
  },

  async getScans() {
    return await apiCall('/health/scans');
  },

  async saveWellnessData(data: any) {
    return await apiCall('/wellness/track', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  async getWellnessData(startDate?: string, endDate?: string) {
    const params = new URLSearchParams();
    if (startDate) params.append('start_date', startDate);
    if (endDate) params.append('end_date', endDate);
    
    return await apiCall(`/wellness/data?${params.toString()}`);
  },
};

// Forum helpers
export const forumHelpers = {
  async createPost(postData: any) {
    return await apiCall('/forum/posts', {
      method: 'POST',
      body: JSON.stringify(postData),
    });
  },

  async getPosts(category?: string, limit?: number, offset?: number) {
    const params = new URLSearchParams();
    if (category) params.append('category', category);
    if (limit) params.append('limit', limit.toString());
    if (offset) params.append('offset', offset.toString());
    
    return await apiCall(`/forum/posts?${params.toString()}`);
  },
};

// Marketplace helpers
export const marketplaceHelpers = {
  async getProducts(category?: string, search?: string, limit?: number) {
    const params = new URLSearchParams();
    if (category) params.append('category', category);
    if (search) params.append('search', search);
    if (limit) params.append('limit', limit.toString());
    
    return await apiCall(`/marketplace/products?${params.toString()}`);
  },

  async addToCart(productId: string, quantity: number = 1) {
    return await apiCall('/marketplace/cart', {
      method: 'POST',
      body: JSON.stringify({ productId, quantity }),
    });
  },

  async getCart() {
    return await apiCall('/marketplace/cart');
  },
};

// Appointment helpers
export const appointmentHelpers = {
  async bookAppointment(appointmentData: any) {
    return await apiCall('/appointments', {
      method: 'POST',
      body: JSON.stringify(appointmentData),
    });
  },

  async getAppointments() {
    return await apiCall('/appointments');
  },
};

// AI helpers
export const aiHelpers = {
  async getRecommendations() {
    return await apiCall('/ai/recommendations');
  },
};