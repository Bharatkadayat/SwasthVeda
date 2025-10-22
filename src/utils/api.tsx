import { projectId, publicAnonKey } from './supabase/info';

const BASE_URL = `https://${projectId}.supabase.co/functions/v1/make-server-f52ee635`;

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
}

export class ApiClient {
  private static getHeaders(accessToken?: string): Record<string, string> {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${accessToken || publicAnonKey}`,
    };
    return headers;
  }

  static async request<T = any>(
    endpoint: string,
    options: {
      method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
      body?: any;
      accessToken?: string;
    } = {}
  ): Promise<ApiResponse<T>> {
    const { method = 'GET', body, accessToken } = options;
    
    try {
      const url = `${BASE_URL}${endpoint}`;
      const config: RequestInit = {
        method,
        headers: this.getHeaders(accessToken),
      };

      if (body && method !== 'GET') {
        config.body = JSON.stringify(body);
      }

      console.log(`API Request: ${method} ${url}`);
      
      const response = await fetch(url, config);
      
      if (!response.ok) {
        const errorText = await response.text();
        console.error(`API Error ${response.status}:`, errorText);
        return {
          success: false,
          error: `HTTP ${response.status}: ${errorText}`,
        };
      }

      const data = await response.json();
      console.log(`API Success:`, data);
      
      return {
        success: true,
        data,
      };
    } catch (error) {
      console.error('API Request failed:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  }

  // Convenience methods
  static async get<T>(endpoint: string, accessToken?: string): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { method: 'GET', accessToken });
  }

  static async post<T>(endpoint: string, body: any, accessToken?: string): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { method: 'POST', body, accessToken });
  }

  static async put<T>(endpoint: string, body: any, accessToken?: string): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { method: 'PUT', body, accessToken });
  }

  static async delete<T>(endpoint: string, accessToken?: string): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { method: 'DELETE', accessToken });
  }
}

// Health check utility
export const checkBackendHealth = async (): Promise<boolean> => {
  const response = await ApiClient.get('/health');
  return response.success;
};