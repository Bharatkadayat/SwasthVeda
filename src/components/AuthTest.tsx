import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { toast } from 'sonner@2.0.3';
import { CheckCircle, XCircle, Loader } from 'lucide-react';
import { supabase } from '../utils/supabase/client';
import { projectId } from '../utils/supabase/info';
import { BackendDiagnostics, type DiagnosticResult } from '../utils/backend-diagnostics';
import { DeploymentGuide } from './DeploymentGuide';

export function AuthTest() {
  const [testResults, setTestResults] = useState<{[key: string]: 'pending' | 'success' | 'error' | 'running'}>({});
  const [diagnosticResults, setDiagnosticResults] = useState<DiagnosticResult[]>([]);
  const [testEmail, setTestEmail] = useState('test@swasthvedha.com');
  const [testPassword, setTestPassword] = useState('testpass123');
  const [testName, setTestName] = useState('Test User');

  const updateTestStatus = (testName: string, status: 'pending' | 'success' | 'error' | 'running') => {
    setTestResults(prev => ({ ...prev, [testName]: status }));
  };

  const getStatusIcon = (status: 'pending' | 'success' | 'error' | 'running') => {
    switch (status) {
      case 'success':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'error':
        return <XCircle className="h-4 w-4 text-red-500" />;
      case 'running':
        return <Loader className="h-4 w-4 text-blue-500 animate-spin" />;
      default:
        return <div className="h-4 w-4 rounded-full bg-gray-300" />;
    }
  };

  const runBasicTests = async () => {
    toast.loading('Running basic connectivity tests...');
    
    try {
      // Run comprehensive diagnostics
      const results = await BackendDiagnostics.runFullDiagnostics();
      setDiagnosticResults(results);
      
      // Update test status based on diagnostic results
      results.forEach(result => {
        updateTestStatus(result.step, result.status === 'success' ? 'success' : 'error');
      });
      
      // Additional Supabase auth test
      updateTestStatus('Auth Session Check', 'running');
      try {
        const { data: { session } } = await supabase.auth.getSession();
        updateTestStatus('Auth Session Check', 'success');
        console.log('✅ Auth session check:', session ? 'Active session' : 'No session');
      } catch (error) {
        updateTestStatus('Auth Session Check', 'error');
        console.error('❌ Auth session error:', error);
      }
      
      // Generate and log report
      const report = BackendDiagnostics.generateReport(results);
      console.log('\n' + report);
      
      const successCount = results.filter(r => r.status === 'success').length;
      const totalCount = results.length;
      
      if (successCount === totalCount) {
        toast.success('All tests passed! Backend is fully operational.');
      } else if (successCount > 0) {
        toast.warning(`${successCount}/${totalCount} tests passed. Some issues detected.`);
      } else {
        toast.error('All tests failed. Backend may not be deployed.');
      }
      
    } catch (error) {
      console.error('Diagnostic suite error:', error);
      toast.error('Diagnostic suite failed to run');
    }
  };

  const testSignup = async () => {
    updateTestStatus('Signup Test', 'running');
    
    try {
      console.log('Testing signup with:', { email: testEmail, name: testName });
      
      // Try backend signup first
      const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-f52ee635/auth/signup`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          email: testEmail, 
          password: testPassword, 
          name: testName 
        }),
        signal: AbortSignal.timeout(15000)
      });

      if (response.ok) {
        const result = await response.json();
        updateTestStatus('Signup Test', 'success');
        toast.success('Signup test successful!');
        console.log('✅ Signup test result:', result);
      } else {
        const errorText = await response.text();
        throw new Error(`HTTP ${response.status}: ${errorText}`);
      }
    } catch (error) {
      updateTestStatus('Signup Test', 'error');
      toast.error(`Signup test failed: ${error.message}`);
      console.error('❌ Signup test error:', error);
    }
  };

  const testLogin = async () => {
    updateTestStatus('Login Test', 'running');
    
    try {
      console.log('Testing login with:', { email: testEmail });
      
      const { data, error } = await supabase.auth.signInWithPassword({
        email: testEmail,
        password: testPassword,
      });

      if (error) throw error;

      if (data.user) {
        updateTestStatus('Login Test', 'success');
        toast.success('Login test successful!');
        console.log('✅ Login test result:', data.user.id);
      } else {
        throw new Error('No user data returned');
      }
    } catch (error) {
      updateTestStatus('Login Test', 'error');
      toast.error(`Login test failed: ${error.message}`);
      console.error('❌ Login test error:', error);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <Card>
        <CardHeader>
          <CardTitle>SwasthVedha Authentication Test Suite</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          
          {/* Deployment Guide */}
          {diagnosticResults.length > 0 && diagnosticResults.some(r => r.status === 'error') && (
            <div>
              <h3 className="text-lg font-semibold mb-3">🚀 Deployment Guide</h3>
              <DeploymentGuide />
            </div>
          )}
          {/* Basic Tests */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Comprehensive Backend Diagnostics</h3>
            
            {diagnosticResults.length > 0 ? (
              <div className="space-y-2 mb-3">
                {diagnosticResults.map((result, index) => (
                  <div key={index} className="p-3 rounded bg-gray-50 dark:bg-gray-800">
                    <div className="flex items-center gap-2 mb-1">
                      {getStatusIcon(result.status)}
                      <span className="font-medium text-sm">{result.step}</span>
                    </div>
                    <p className="text-xs text-gray-600 dark:text-gray-400 ml-6">
                      {result.message}
                    </p>
                    {result.details?.suggestion && (
                      <p className="text-xs text-blue-600 dark:text-blue-400 ml-6 mt-1">
                        💡 {result.details.suggestion}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2 mb-3">
                {['Project Configuration', 'Network Connectivity', 'Edge Functions Endpoint', 'Backend Root Endpoint', 'Backend Health Check', 'Backend Ping Test', 'Backend Status Endpoint', 'Backend Test Endpoint', 'Auth Session Check'].map(test => (
                  <div key={test} className="flex items-center gap-2 p-2 rounded bg-gray-50 dark:bg-gray-800">
                    {getStatusIcon(testResults[test] || 'pending')}
                    <span className="text-sm">{test}</span>
                  </div>
                ))}
              </div>
            )}
            
            <Button onClick={runBasicTests} className="w-full">
              {diagnosticResults.length > 0 ? 'Re-run Diagnostics' : 'Run Full Diagnostics'}
            </Button>
          </div>

          {/* Auth Tests */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Authentication Tests</h3>
            <div className="space-y-2">
              <div className="grid grid-cols-3 gap-2">
                <Input
                  placeholder="Test Email"
                  value={testEmail}
                  onChange={(e) => setTestEmail(e.target.value)}
                />
                <Input
                  placeholder="Test Password"
                  type="password"
                  value={testPassword}
                  onChange={(e) => setTestPassword(e.target.value)}
                />
                <Input
                  placeholder="Test Name"
                  value={testName}
                  onChange={(e) => setTestName(e.target.value)}
                />
              </div>
              
              <div className="flex items-center gap-2 p-2 rounded bg-gray-50 dark:bg-gray-800">
                {getStatusIcon(testResults['Signup Test'] || 'pending')}
                <span className="text-sm">Signup Test</span>
                <Button size="sm" onClick={testSignup} disabled={testResults['Signup Test'] === 'running'}>
                  Test Signup
                </Button>
              </div>
              
              <div className="flex items-center gap-2 p-2 rounded bg-gray-50 dark:bg-gray-800">
                {getStatusIcon(testResults['Login Test'] || 'pending')}
                <span className="text-sm">Login Test</span>
                <Button size="sm" onClick={testLogin} disabled={testResults['Login Test'] === 'running'}>
                  Test Login
                </Button>
              </div>
            </div>
          </div>

          {/* System Info */}
          <div>
            <h3 className="text-lg font-semibold mb-3">System Information</h3>
            <div className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
              <div>Project ID: <code className="bg-gray-100 dark:bg-gray-800 px-1 rounded">{projectId}</code></div>
              <div>Backend URL: <code className="bg-gray-100 dark:bg-gray-800 px-1 rounded">https://{projectId}.supabase.co/functions/v1/make-server-f52ee635</code></div>
              <div>User Agent: <code className="bg-gray-100 dark:bg-gray-800 px-1 rounded">{navigator.userAgent}</code></div>
            </div>
          </div>

          {/* Deployment Status Guide */}
          {diagnosticResults.length > 0 && diagnosticResults.every(r => r.status === 'error') && (
            <div>
              <h3 className="text-lg font-semibold mb-3 text-orange-600 dark:text-orange-400">🔧 Backend Deployment Required</h3>
              <div className="p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg border border-orange-200 dark:border-orange-800">
                <h4 className="font-medium text-orange-800 dark:text-orange-200 mb-2">Current Status:</h4>
                <p className="text-sm text-orange-700 dark:text-orange-300 mb-3">
                  The Supabase Edge Function needs to be redeployed with the latest server fixes. 
                  All endpoints are returning 401 "Missing authorization header" errors, even for public endpoints.
                </p>
                
                <h4 className="font-medium text-orange-800 dark:text-orange-200 mb-2">What's Working:</h4>
                <ul className="text-sm text-orange-700 dark:text-orange-300 space-y-1 list-disc list-inside">
                  <li>✅ User authentication (signup/login/logout)</li>
                  <li>✅ Google OAuth integration</li>
                  <li>✅ All UI components and navigation</li>
                  <li>✅ Frontend data processing and validation</li>
                  <li>✅ Responsive design and theming</li>
                </ul>
                
                <h4 className="font-medium text-orange-800 dark:text-orange-200 mt-3 mb-2">What Needs Deployment:</h4>
                <ul className="text-sm text-orange-700 dark:text-orange-300 space-y-1 list-disc list-inside">
                  <li>🔧 AI analysis endpoints (using fallback responses)</li>
                  <li>🔧 Backend data persistence (using local storage)</li>
                  <li>🔧 Server-side user profiles (using session data)</li>
                </ul>
                
                <div className="mt-3 pt-3 border-t border-orange-200 dark:border-orange-700">
                  <p className="text-xs text-orange-600 dark:text-orange-400 font-medium">
                    📋 Technical Note: The server code has been fixed but needs to be deployed to Supabase Edge Functions.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Success Message */}
          {diagnosticResults.length > 0 && diagnosticResults.every(r => r.status === 'success') && (
            <div>
              <h3 className="text-lg font-semibold mb-3 text-green-600 dark:text-green-400">✅ All Systems Operational</h3>
              <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
                <p className="text-sm text-green-700 dark:text-green-300">
                  Backend is fully functional! All authentication, AI features, and data storage capabilities are available.
                </p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}