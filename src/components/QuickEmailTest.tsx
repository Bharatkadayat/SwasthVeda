import { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, CheckCircle, XCircle, AlertCircle, Zap } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { supabase } from '../utils/supabase/client';
import { validateEmail, testEmailWithSupabase, generateEmailSuggestions } from '../utils/emailValidator';

type QuickEmailTestProps = {
  onNavigate: (page: string) => void;
};

export function QuickEmailTest({ onNavigate }: QuickEmailTestProps) {
  const [results, setResults] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [customEmail, setCustomEmail] = useState('');
  const [customEmailResult, setCustomEmailResult] = useState<any>(null);

  // Comprehensive test emails to try (covers all major patterns)
  const testEmails = [
    // Standard formats with trusted domains
    'testuser@gmail.com',
    'demo@yahoo.com',
    'sample@outlook.com',
    'user@hotmail.com',
    
    // Plus addressing
    'testuser+swasthvedha@gmail.com',
    'demo+signup@yahoo.com',
    'sample+test@outlook.com',
    'user+app@hotmail.com',
    
    // Dot notation
    'test.user@gmail.com',
    'demo.account@yahoo.com',
    'first.last@outlook.com',
    'sample.email@icloud.com',
    
    // International domains
    'user@domain.co.uk',
    'test@company.com.au',
    'demo@business.co.in',
    'sample@site.org.uk',
    
    // Subdomain emails
    'user@mail.company.com',
    'test@support.business.org',
    'demo@help.service.net',
    
    // Less common but valid real domains
    'user123@protonmail.com',
    'test_user@zoho.com',
    'demo-user@yandex.com',
    'sample@aol.com',
    
    // Edge cases with real domains
    'a@live.com',
    'very.long.email.address@mail.com',
    'user+very+long+tag@msn.com'
  ];

  const testEmail = async (email: string) => {
    return await testEmailWithSupabase(email, supabase);
  };

  const runTests = async () => {
    setIsLoading(true);
    setResults([]);
    
    const testResults = [];
    
    for (const email of testEmails) {
      console.log(`Testing ${email}...`);
      const result = await testEmail(email);
      testResults.push(result);
      setResults([...testResults]); // Update UI after each test
      
      // Small delay between tests to avoid rate limiting
      await new Promise(resolve => setTimeout(resolve, 500));
    }
    
    setIsLoading(false);
    console.log('All tests completed:', testResults);
  };

  const testCustomEmail = async () => {
    if (!customEmail.trim()) return;
    
    setCustomEmailResult({ loading: true });
    const result = await testEmail(customEmail.trim());
    setCustomEmailResult(result);
  };

  return (
    <div className="min-h-screen ayur-gradient p-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              Quick Email Test
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Test multiple email formats against Supabase authentication
            </p>
          </div>
          <Button
            variant="outline"
            onClick={() => onNavigate('settings')}
            className="ayur-glass border-green-200"
          >
            ← Back to Settings
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Custom Email Test */}
          <Card className="ayur-glass-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-yellow-500" />
                Test Your Email
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Test your specific email address to see if it works with Supabase.
                </p>
                <div className="flex gap-2">
                  <Input
                    type="email"
                    placeholder="Enter your email..."
                    value={customEmail}
                    onChange={(e) => setCustomEmail(e.target.value)}
                    className="flex-1"
                  />
                  <Button 
                    onClick={testCustomEmail}
                    disabled={!customEmail.trim() || customEmailResult?.loading}
                    className="bg-yellow-600 hover:bg-yellow-700"
                  >
                    {customEmailResult?.loading ? 'Testing...' : 'Test'}
                  </Button>
                </div>
                
                {customEmailResult && !customEmailResult.loading && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`p-3 rounded-lg border ${
                      customEmailResult.success 
                        ? 'border-green-200 bg-green-50 dark:bg-green-900/20' 
                        : 'border-red-200 bg-red-50 dark:bg-red-900/20'
                    }`}
                  >
                    <div className="flex items-start gap-2">
                      {customEmailResult.success ? (
                        <CheckCircle className="w-4 h-4 text-green-600 mt-0.5" />
                      ) : (
                        <XCircle className="w-4 h-4 text-red-600 mt-0.5" />
                      )}
                      <div className="flex-1">
                        <p className={`text-sm font-medium ${
                          customEmailResult.success ? 'text-green-800 dark:text-green-200' : 'text-red-800 dark:text-red-200'
                        }`}>
                          {customEmailResult.success ? '✅ Email Accepted!' : '❌ Email Rejected'}
                        </p>
                        {customEmailResult.error && (
                          <p className="text-xs text-red-600 dark:text-red-400 mt-1">
                            {customEmailResult.error}
                          </p>
                        )}
                        {customEmailResult.suggestions?.length > 0 && (
                          <div className="mt-2">
                            <p className="text-xs font-medium text-gray-700 dark:text-gray-300">Suggestions:</p>
                            {customEmailResult.suggestions.map((suggestion: string, i: number) => (
                              <p key={i} className="text-xs text-gray-600 dark:text-gray-400">• {suggestion}</p>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Batch Email Testing */}
          <Card className="ayur-glass-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Mail className="w-5 h-5" />
                Comprehensive Test
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Test {testEmails.length} different email formats to find patterns that work.
                </p>
                <div className="text-xs text-gray-500 dark:text-gray-500">
                  <p>✓ Standard formats (user@domain.com)</p>
                  <p>✓ Plus addressing (user+tag@domain.com)</p>
                  <p>✓ International domains (.co.uk, .com.au)</p>
                  <p>✓ Subdomain emails (user@mail.domain.com)</p>
                </div>
                <Button 
                  onClick={runTests} 
                  disabled={isLoading}
                  className="w-full bg-green-600 hover:bg-green-700"
                >
                  {isLoading ? `Testing... (${results.length}/${testEmails.length})` : 'Run Comprehensive Test'}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {results.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              Test Results ({results.length}/{testEmails.length})
            </h2>
            
            {results.map((result, index) => (
              <motion.div
                key={result.email}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className={`ayur-glass-card border-l-4 ${
                  result.success 
                    ? 'border-l-green-500' 
                    : 'border-l-red-500'
                }`}>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        {result.success ? (
                          <CheckCircle className="w-5 h-5 text-green-600" />
                        ) : (
                          <XCircle className="w-5 h-5 text-red-600" />
                        )}
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">
                            {result.email}
                          </p>
                          {result.success ? (
                            <p className="text-sm text-green-600">
                              ✅ Accepted by Supabase
                              {result.userId && (
                                <span className="ml-2 text-xs text-gray-500">
                                  ID: {result.userId.substring(0, 8)}...
                                </span>
                              )}
                            </p>
                          ) : (
                            <p className="text-sm text-red-600">
                              ❌ {result.error}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
            
            {!isLoading && results.length === testEmails.length && (
              <Card className="ayur-glass-card border-blue-200">
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5" />
                    <div>
                      <h3 className="font-medium text-blue-900 dark:text-blue-100 mb-2">
                        Test Summary
                      </h3>
                      <div className="space-y-1 text-sm text-blue-800 dark:text-blue-200">
                        <p>✅ Successful: {results.filter(r => r.success).length}</p>
                        <p>❌ Failed: {results.filter(r => !r.success).length}</p>
                        {results.filter(r => r.success).length > 0 && (
                          <p className="mt-2 font-medium">
                            👍 Try using one of the successful email formats for signup!
                          </p>
                        )}
                        {results.filter(r => r.success).length === 0 && (
                          <p className="mt-2 font-medium text-red-600">
                            ⚠️ No emails worked - check your Supabase project settings
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </motion.div>
        )}
      </div>
    </div>
  );
}