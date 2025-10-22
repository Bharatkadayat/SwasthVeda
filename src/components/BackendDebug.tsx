import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  CheckCircle, 
  XCircle, 
  Loader, 
  AlertTriangle,
  Database,
  Server,
  User,
  Wifi,
  Brain,
  Sparkles
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { toast } from 'sonner@2.0.3';
import { AyurvedaAI } from '../utils/ai';
import { supabase } from '../utils/supabase/client';
import { projectId } from '../utils/supabase/info';

type TestResult = {
  name: string;
  status: 'pending' | 'success' | 'error';
  message?: string;
  details?: any;
};

export function BackendDebug() {
  const [tests, setTests] = useState<TestResult[]>([
    { name: 'Local Storage Check', status: 'pending' },
    { name: 'User Session Status', status: 'pending' },
    { name: 'Backend Health Check', status: 'pending' },
    { name: 'Backend AI Endpoint Test', status: 'pending' },
    { name: 'OpenAI API Connection', status: 'pending' },
    { name: 'Health Data Storage', status: 'pending' },
    { name: 'AI Analysis Test', status: 'pending' }
  ]);
  const [loading, setLoading] = useState(false);

  const updateTest = (index: number, status: 'success' | 'error', message?: string, details?: any) => {
    setTests(prev => prev.map((test, i) => 
      i === index ? { ...test, status, message, details } : test
    ));
  };

  const runDiagnostics = async () => {
    setLoading(true);
    
    try {
      // Test 1: Local Storage Check
      console.log('🔍 Testing local storage...');
      try {
        const testKey = 'swasthvedha_test';
        const testValue = { test: true, timestamp: Date.now() };
        localStorage.setItem(testKey, JSON.stringify(testValue));
        const retrieved = JSON.parse(localStorage.getItem(testKey) || '{}');
        localStorage.removeItem(testKey);
        
        if (retrieved.test) {
          updateTest(0, 'success', 'Local storage working properly', { capacity: 'Available' });
        } else {
          updateTest(0, 'error', 'Local storage test failed');
        }
      } catch (storageError) {
        updateTest(0, 'error', `Local storage unavailable: ${storageError}`);
      }

      // Test 2: User Session Status
      console.log('🔍 Testing user session...');
      try {
        const { data: { session } } = await supabase.auth.getSession();
        if (session?.user) {
          updateTest(1, 'success', `Logged in as: ${session.user.email}`, {
            userId: session.user.id,
            email: session.user.email,
            provider: session.user.app_metadata?.provider || 'email',
            accessToken: session.access_token ? 'Present' : 'Missing'
          });
        } else {
          updateTest(1, 'error', 'No active Supabase session');
        }
      } catch (sessionError) {
        updateTest(1, 'error', `Session check failed: ${sessionError.message}`);
      }

      // Test 3: Backend Health Check
      console.log('🔍 Testing backend health...');
      try {
        const healthStatus = await AyurvedaAI.getAPIStatus();
        if (healthStatus.status === 'healthy') {
          updateTest(2, 'success', 'Backend is healthy', healthStatus);
        } else {
          updateTest(2, 'error', `Backend health check failed: ${healthStatus.lastError}`);
        }
      } catch (healthError) {
        updateTest(2, 'error', `Backend health test failed: ${healthError.message}`);
      }

      // Test 4: Backend AI Endpoint Test
      console.log('🔍 Testing backend AI endpoint...');
      try {
        const testAnalysis = await AyurvedaAI.getAyurvedicAdvice('What is a simple breathing exercise?');
        updateTest(3, 'success', 'Backend AI endpoint working', { 
          testResponse: testAnalysis.substring(0, 100) + '...',
          responseLength: testAnalysis.length
        });
      } catch (aiEndpointError) {
        updateTest(3, 'error', `Backend AI endpoint failed: ${aiEndpointError.message}`);
      }

      // Test 5: OpenAI API Connection (via backend)
      console.log('🔍 Testing OpenAI API via backend...');
      try {
        const testResponse = await AyurvedaAI.getAyurvedicAdvice('What is pranayama?');
        updateTest(4, 'success', 'OpenAI API working through backend', { 
          testResponse: testResponse.substring(0, 100) + '...',
          status: 'Connected via backend',
          responseLength: testResponse.length
        });
      } catch (apiError) {
        updateTest(4, 'error', `OpenAI API test failed: ${apiError.message}`);
      }

      // Test 6: Health Data Storage
      console.log('🔍 Testing health data storage...');
      try {
        const healthData = {
          scans: JSON.parse(localStorage.getItem('swasthvedha_scans') || '[]'),
          profile: JSON.parse(localStorage.getItem('swasthvedha_profile') || '{}'),
          bookmarks: JSON.parse(localStorage.getItem('swasthvedha_bookmarks') || '[]')
        };
        
        updateTest(5, 'success', 'Health data accessible', {
          scansCount: healthData.scans.length,
          profileComplete: Object.keys(healthData.profile).length > 0,
          bookmarksCount: healthData.bookmarks.length
        });
      } catch (dataError) {
        updateTest(5, 'error', `Health data error: ${dataError}`);
      }

      // Test 7: AI Symptom Analysis Test
      console.log('🔍 Testing AI symptom analysis...');
      try {
        const testSymptoms = ['mild headache', 'fatigue'];
        const analysisResult = await AyurvedaAI.analyzeSymptoms({ 
          symptoms: testSymptoms,
          userProfile: { constitution: 'Vata', age: 30 }
        });
        
        updateTest(6, 'success', 'AI symptom analysis working', { 
          condition: analysisResult.condition,
          confidence: analysisResult.confidence,
          recommendationsCount: analysisResult.recommendations.length
        });
      } catch (aiError) {
        updateTest(6, 'error', `AI symptom analysis failed: ${aiError.message}`);
      }

    } catch (error) {
      console.error('Diagnostics error:', error);
      toast.error('Diagnostics failed');
    } finally {
      setLoading(false);
    }
  };

  const createTestUser = async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session?.user) {
        toast.error('Please log in first');
        return;
      }

      toast.loading('Creating/updating user profile via backend...');
      
      const profileData = {
        name: session.user.user_metadata?.full_name || 'Test User',
        profile_completed: true,
        ayurveda_profile: {
          constitution: 'Vata',
          health_goals: ['stress_relief', 'better_sleep'],
          height: '170',
          weight: '65',
          bloodGroup: 'O+',
          dietaryPreferences: 'vegetarian',
          exerciseFrequency: 'moderate'
        }
      };

      // Update profile via backend API
      const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-f52ee635/auth/profile`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${session.access_token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(profileData)
      });

      if (response.ok) {
        toast.success('User profile created/updated successfully via backend!');
        runDiagnostics(); // Refresh diagnostics
      } else {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Backend update failed');
      }
    } catch (error) {
      toast.error(`Profile creation failed: ${error}`);
    }
  };

  const testScanSave = async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session?.user) {
        toast.error('Please log in first');
        return;
      }

      toast.loading('Testing scan save via backend...');
      
      const scanData = {
        scanType: 'skin_analysis',
        results: {
          condition: 'healthy',
          confidence: 0.95,
          recommendations: [
            'Stay hydrated by drinking 8-10 glasses of water daily',
            'Use natural sunscreen with SPF 30+ when going outdoors',
            'Apply neem-based face pack twice a week for healthy skin',
            'Practice pranayama for 10 minutes daily to improve circulation'
          ]
        },
        symptoms: ['none'],
        imageUrl: 'test_image.jpg'
      };

      // Save scan via backend API
      const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-f52ee635/health/scan`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${session.access_token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(scanData)
      });

      if (response.ok) {
        const result = await response.json();
        toast.success('Scan data saved successfully via backend!');
        runDiagnostics();
      } else {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Backend scan save failed');
      }
    } catch (error) {
      toast.error(`Scan test failed: ${error}`);
    }
  };

  useEffect(() => {
    runDiagnostics();
  }, []);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'success':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'error':
        return <XCircle className="h-5 w-5 text-red-500" />;
      default:
        return <Loader className="h-5 w-5 text-blue-500 animate-spin" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'success':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
      case 'error':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300';
      default:
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 dark:from-gray-900 dark:via-green-900/20 dark:to-emerald-900/20 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="flex items-center justify-center mb-4">
              <div className="p-3 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl">
                <Server className="h-8 w-8 text-white" />
              </div>
            </div>
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
              System Diagnostics
            </h1>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Check the health of your SwasthVedha app's local storage, AI features, and data persistence.
            </p>
          </motion.div>
        </div>

        {/* Diagnostic Tests */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Database className="h-5 w-5 text-blue-600" />
              Connection Tests
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {tests.map((test, index) => (
                <motion.div
                  key={test.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * index }}
                  className="flex items-start gap-3 p-4 rounded-lg border border-gray-200 dark:border-gray-700"
                >
                  <div className="flex-shrink-0 mt-0.5">
                    {getStatusIcon(test.status)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-semibold text-gray-900 dark:text-white">
                        {test.name}
                      </h3>
                      <Badge className={getStatusColor(test.status)}>
                        {test.status}
                      </Badge>
                    </div>
                    {test.message && (
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                        {test.message}
                      </p>
                    )}
                    {test.details && (
                      <details className="text-xs text-gray-500 dark:text-gray-500">
                        <summary className="cursor-pointer hover:text-gray-700 dark:hover:text-gray-300">
                          View Details
                        </summary>
                        <pre className="mt-2 p-2 bg-gray-100 dark:bg-gray-800 rounded overflow-auto">
                          {JSON.stringify(test.details, null, 2)}
                        </pre>
                      </details>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Wifi className="h-5 w-5 text-green-600" />
                Refresh Tests
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Button 
                onClick={runDiagnostics} 
                disabled={loading}
                className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white"
              >
                {loading ? <Loader className="h-4 w-4 animate-spin mr-2" /> : null}
                Run Diagnostics
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <User className="h-5 w-5 text-purple-600" />
                Fix Profile
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Button 
                onClick={createTestUser}
                className="w-full bg-gradient-to-r from-purple-500 to-indigo-500 hover:from-purple-600 hover:to-indigo-600 text-white"
              >
                Create/Update Profile
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Brain className="h-5 w-5 text-emerald-600" />
                Test AI Features
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Button 
                onClick={testScanSave}
                className="w-full bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-600 hover:to-green-600 text-white"
              >
                <Sparkles className="h-4 w-4 mr-2" />
                Test AI Scan
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Quick Status Summary */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Quick Fix Recommendations</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {tests.some(t => t.status === 'error') ? (
                <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                  <h4 className="font-semibold text-red-800 dark:text-red-300 mb-2">Issues Found:</h4>
                  <ul className="text-sm text-red-700 dark:text-red-400 space-y-1">
                    {tests.filter(t => t.status === 'error').map(test => (
                      <li key={test.name}>• {test.name}: {test.message}</li>
                    ))}
                  </ul>
                </div>
              ) : tests.every(t => t.status === 'success') ? (
                <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <h4 className="font-semibold text-green-800 dark:text-green-300">✅ All Systems Operational!</h4>
                  <p className="text-sm text-green-700 dark:text-green-400 mt-1">
                    Your backend is working properly. Data should be persisting correctly now.
                  </p>
                </div>
              ) : (
                <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                  <h4 className="font-semibold text-yellow-800 dark:text-yellow-300">⏳ Tests Running...</h4>
                  <p className="text-sm text-yellow-700 dark:text-yellow-400 mt-1">
                    Please wait for all tests to complete.
                  </p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}