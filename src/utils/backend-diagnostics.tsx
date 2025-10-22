import { projectId } from './supabase/info';

export interface DiagnosticResult {
  step: string;
  status: 'success' | 'error' | 'warning';
  message: string;
  details?: any;
}

export class BackendDiagnostics {
  private static API_BASE_URL = `https://${projectId}.supabase.co/functions/v1/make-server-f52ee635`;

  static async runFullDiagnostics(): Promise<DiagnosticResult[]> {
    const results: DiagnosticResult[] = [];

    // Step 1: Verify project configuration
    try {
      if (!projectId || projectId.length === 0) {
        results.push({
          step: 'Project Configuration',
          status: 'error',
          message: 'Project ID is missing or invalid',
          details: { projectId }
        });
      } else {
        results.push({
          step: 'Project Configuration',
          status: 'success',
          message: `Project ID configured: ${projectId}`,
          details: { projectId, apiUrl: this.API_BASE_URL }
        });
      }
    } catch (error) {
      results.push({
        step: 'Project Configuration',
        status: 'error',
        message: 'Failed to verify project configuration',
        details: { error: error.message }
      });
    }

    // Step 2: Test basic network connectivity
    try {
      const basicUrl = `https://${projectId}.supabase.co`;
      const response = await fetch(basicUrl, {
        method: 'HEAD',
        signal: AbortSignal.timeout(5000)
      });
      
      results.push({
        step: 'Network Connectivity',
        status: 'success',
        message: `Can reach Supabase domain (${response.status})`,
        details: { url: basicUrl, status: response.status }
      });
    } catch (error) {
      results.push({
        step: 'Network Connectivity',
        status: 'error',
        message: 'Cannot reach Supabase domain',
        details: { error: error.message }
      });
    }

    // Step 3: Test edge functions endpoint
    try {
      const functionsUrl = `https://${projectId}.supabase.co/functions/v1`;
      const response = await fetch(functionsUrl, {
        method: 'HEAD',
        signal: AbortSignal.timeout(5000)
      });
      
      if (response.status < 500) {
        results.push({
          step: 'Edge Functions Endpoint',
          status: 'success',
          message: 'Edge functions endpoint is reachable',
          details: { url: functionsUrl, status: response.status }
        });
      } else {
        results.push({
          step: 'Edge Functions Endpoint',
          status: 'warning',
          message: `Edge functions endpoint returned ${response.status}`,
          details: { url: functionsUrl, status: response.status }
        });
      }
    } catch (error) {
      results.push({
        step: 'Edge Functions Endpoint',
        status: 'error',
        message: 'Edge functions endpoint unreachable',
        details: { error: error.message }
      });
    }

    // Step 4: Test root endpoint first
    try {
      const rootUrl = `${this.API_BASE_URL}`;
      console.log('Testing root endpoint:', rootUrl);
      
      const response = await fetch(rootUrl, {
        method: 'GET',
        signal: AbortSignal.timeout(8000)
      });
      
      console.log('Root endpoint response:', {
        status: response.status,
        statusText: response.statusText,
        ok: response.ok
      });
      
      if (response.ok) {
        const data = await response.json();
        results.push({
          step: 'Backend Root Endpoint',
          status: 'success',
          message: `Root endpoint accessible (${data.version || 'unknown'})`,
          details: { url: rootUrl, response: data }
        });
      } else {
        const errorText = await response.text();
        results.push({
          step: 'Backend Root Endpoint',
          status: 'error',
          message: `Root endpoint returned ${response.status}`,
          details: { 
            url: rootUrl, 
            status: response.status, 
            error: errorText,
            suggestion: 'Edge Function may not be deployed or accessible'
          }
        });
      }
    } catch (error) {
      results.push({
        step: 'Backend Root Endpoint',
        status: 'error',
        message: error.name === 'AbortError' ? 'Root endpoint timed out' : 'Root endpoint failed',
        details: { 
          error: error.message, 
          type: error.name,
          suggestion: 'Edge Function deployment issue or network problem'
        }
      });
    }

    // Step 5: Test health endpoint
    try {
      const healthUrl = `${this.API_BASE_URL}/health`;
      console.log('Testing health endpoint:', healthUrl);
      
      const response = await fetch(healthUrl, {
        method: 'GET',
        headers: { 
          'Content-Type': 'application/json'
        },
        signal: AbortSignal.timeout(10000)
      });
      
      console.log('Health endpoint response:', {
        status: response.status,
        statusText: response.statusText,
        headers: Object.fromEntries(response.headers.entries())
      });
      
      if (response.ok) {
        const data = await response.json();
        results.push({
          step: 'Backend Health Check',
          status: 'success',
          message: `Backend is healthy (${data.version || 'unknown version'})`,
          details: { url: healthUrl, response: data }
        });
      } else {
        const errorText = await response.text();
        results.push({
          step: 'Backend Health Check',
          status: 'error',
          message: `Backend returned ${response.status}: ${response.statusText}`,
          details: { 
            url: healthUrl, 
            status: response.status, 
            error: errorText,
            suggestion: response.status === 401 ? 'Authentication required on public endpoint - deployment issue' : 'Backend health endpoint misconfigured'
          }
        });
      }
    } catch (error) {
      results.push({
        step: 'Backend Health Check',
        status: 'error',
        message: error.name === 'AbortError' ? 'Backend health check timed out' : 'Backend health check failed',
        details: { 
          error: error.message, 
          type: error.name,
          suggestion: error.name === 'AbortError' ? 'Backend may be starting up or overloaded' : 'Backend may not be deployed'
        }
      });
    }

    // Step 6: Test ping endpoint (simplest test)
    try {
      const pingUrl = `${this.API_BASE_URL}/ping`;
      const response = await fetch(pingUrl, {
        method: 'GET',
        signal: AbortSignal.timeout(5000)
      });
      
      if (response.ok) {
        const data = await response.json();
        results.push({
          step: 'Backend Ping Test',
          status: 'success',
          message: 'Ping endpoint responding correctly',
          details: { url: pingUrl, response: data }
        });
      } else {
        results.push({
          step: 'Backend Ping Test',
          status: 'error',
          message: `Ping endpoint returned ${response.status}`,
          details: { url: pingUrl, status: response.status }
        });
      }
    } catch (error) {
      results.push({
        step: 'Backend Ping Test',
        status: 'error',
        message: 'Ping endpoint failed',
        details: { error: error.message }
      });
    }

    // Step 7: Test status endpoint
    try {
      const statusUrl = `${this.API_BASE_URL}/status`;
      const response = await fetch(statusUrl, {
        method: 'GET',
        signal: AbortSignal.timeout(8000)
      });
      
      if (response.ok) {
        const data = await response.json();
        results.push({
          step: 'Backend Status Endpoint',
          status: 'success',
          message: 'Status endpoint responding correctly',
          details: { url: statusUrl, response: data }
        });
      } else {
        results.push({
          step: 'Backend Status Endpoint',
          status: 'warning',
          message: `Status endpoint returned ${response.status}`,
          details: { url: statusUrl, status: response.status }
        });
      }
    } catch (error) {
      results.push({
        step: 'Backend Status Endpoint',
        status: 'error',
        message: 'Status endpoint failed',
        details: { error: error.message }
      });
    }

    // Step 8: Test alternative test endpoint  
    try {
      const testUrl = `${this.API_BASE_URL}/test`;
      const response = await fetch(testUrl, {
        method: 'GET',
        signal: AbortSignal.timeout(8000)
      });
      
      if (response.ok) {
        const data = await response.json();
        results.push({
          step: 'Backend Test Endpoint',
          status: 'success',
          message: 'Test endpoint responding correctly',
          details: { url: testUrl, response: data }
        });
      } else {
        results.push({
          step: 'Backend Test Endpoint',
          status: 'warning', 
          message: `Test endpoint returned ${response.status}`,
          details: { url: testUrl, status: response.status }
        });
      }
    } catch (error) {
      results.push({
        step: 'Backend Test Endpoint',
        status: 'error',
        message: 'Test endpoint also failed',
        details: { error: error.message }
      });
    }

    return results;
  }

  static async quickHealthCheck(): Promise<boolean> {
    try {
      const response = await fetch(`${this.API_BASE_URL}/health`, {
        method: 'GET',
        signal: AbortSignal.timeout(5000)
      });
      return response.ok;
    } catch {
      return false;
    }
  }

  static generateReport(results: DiagnosticResult[]): string {
    const successCount = results.filter(r => r.status === 'success').length;
    const totalCount = results.length;
    
    let report = `SwasthVedha Backend Diagnostics Report\n`;
    report += `=========================================\n\n`;
    report += `Overall Status: ${successCount}/${totalCount} checks passed\n\n`;
    
    results.forEach((result, index) => {
      const statusIcon = result.status === 'success' ? '✅' : 
                         result.status === 'warning' ? '⚠️' : '❌';
      report += `${index + 1}. ${statusIcon} ${result.step}\n`;
      report += `   ${result.message}\n`;
      if (result.details?.suggestion) {
        report += `   Suggestion: ${result.details.suggestion}\n`;
      }
      report += `\n`;
    });

    if (successCount === 0) {
      report += `Troubleshooting:\n`;
      report += `- The backend Edge Function may not be deployed yet\n`;
      report += `- Check your internet connection\n`;
      report += `- Try accessing the app later if this is a temporary issue\n`;
      report += `- Use the app in demo mode (authentication still works)\n`;
    } else if (successCount < totalCount) {
      report += `Partial functionality available.\n`;
      report += `Some features may work while others may have limited functionality.\n`;
    } else {
      report += `All systems operational! 🎉\n`;
    }

    return report;
  }
}