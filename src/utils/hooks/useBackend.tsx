import { useState, useEffect } from 'react';
import { 
  authHelpers, 
  healthHelpers, 
  forumHelpers, 
  marketplaceHelpers, 
  appointmentHelpers, 
  aiHelpers 
} from '../supabase/client';

// Custom hook for backend operations with loading states
export function useBackend() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const executeWithLoading = async <T,>(operation: () => Promise<T>): Promise<T | null> => {
    setLoading(true);
    setError(null);
    
    try {
      const result = await operation();
      return result;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An error occurred';
      setError(errorMessage);
      console.error('Backend operation error:', err);
      return null;
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    error,
    clearError: () => setError(null),
    
    // Auth operations
    auth: {
      signUp: (email: string, password: string, name: string) =>
        executeWithLoading(() => authHelpers.signUp(email, password, name)),
      
      signIn: (email: string, password: string) =>
        executeWithLoading(() => authHelpers.signIn(email, password)),
      
      signOut: () =>
        executeWithLoading(() => authHelpers.signOut()),
      
      getProfile: () =>
        executeWithLoading(() => authHelpers.getProfile()),
      
      updateProfile: (updates: any) =>
        executeWithLoading(() => authHelpers.updateProfile(updates)),
    },
    
    // Health operations
    health: {
      saveScan: (scanData: any) =>
        executeWithLoading(() => healthHelpers.saveScan(scanData)),
      
      getScans: () =>
        executeWithLoading(() => healthHelpers.getScans()),
      
      saveWellnessData: (data: any) =>
        executeWithLoading(() => healthHelpers.saveWellnessData(data)),
      
      getWellnessData: (startDate?: string, endDate?: string) =>
        executeWithLoading(() => healthHelpers.getWellnessData(startDate, endDate)),
    },
    
    // Forum operations
    forum: {
      createPost: (postData: any) =>
        executeWithLoading(() => forumHelpers.createPost(postData)),
      
      getPosts: (category?: string, limit?: number, offset?: number) =>
        executeWithLoading(() => forumHelpers.getPosts(category, limit, offset)),
    },
    
    // Marketplace operations
    marketplace: {
      getProducts: (category?: string, search?: string, limit?: number) =>
        executeWithLoading(() => marketplaceHelpers.getProducts(category, search, limit)),
      
      addToCart: (productId: string, quantity?: number) =>
        executeWithLoading(() => marketplaceHelpers.addToCart(productId, quantity)),
      
      getCart: () =>
        executeWithLoading(() => marketplaceHelpers.getCart()),
    },
    
    // Appointment operations
    appointments: {
      book: (appointmentData: any) =>
        executeWithLoading(() => appointmentHelpers.bookAppointment(appointmentData)),
      
      getAll: () =>
        executeWithLoading(() => appointmentHelpers.getAppointments()),
    },
    
    // AI operations
    ai: {
      getRecommendations: () =>
        executeWithLoading(() => aiHelpers.getRecommendations()),
    },
  };
}

// Hook for real-time data subscriptions
export function useRealtimeData<T>(
  fetchFunction: () => Promise<T | null>,
  dependencies: any[] = [],
  intervalMs: number = 30000 // 30 seconds default
) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let intervalId: NodeJS.Timeout;

    const fetchData = async () => {
      try {
        setError(null);
        const result = await fetchFunction();
        setData(result);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch data');
      } finally {
        setLoading(false);
      }
    };

    // Initial fetch
    fetchData();

    // Set up polling for real-time updates
    intervalId = setInterval(fetchData, intervalMs);

    return () => {
      if (intervalId) {
        clearInterval(intervalId);
      }
    };
  }, dependencies);

  return { data, loading, error, refetch: () => fetchFunction() };
}