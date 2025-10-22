import { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Check, X, AlertCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { supabase } from '../utils/supabase/client';

type EmailDebuggerProps = {
  onNavigate: (page: string) => void;
};

export function EmailDebugger({ onNavigate }: EmailDebuggerProps) {
  const [email, setEmail] = useState('');
  const [results, setResults] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);

  const validateEmail = (email: string) => {
    const results = {
      original: email,
      trimmed: email.trim(),
      lowercase: email.trim().toLowerCase(),
      length: email.length,
      hasSpaces: email !== email.trim(),
      basicRegex: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()),
      strictRegex: /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/.test(email.trim()),
      parts: email.trim().split('@'),
      domain: email.trim().split('@')[1] || '',
      localPart: email.trim().split('@')[0] || ''
    };
    
    return results;
  };

  const testSupabaseSignup = async (testEmail: string) => {
    try {
      console.log('🧪 Testing Supabase signup with email:', testEmail);
      
      const { data, error } = await supabase.auth.signUp({
        email: testEmail.trim().toLowerCase(),
        password: 'test123456', // Temporary password for testing
        options: {
          data: {
            full_name: 'Test User',
            name: 'Test User'
          }
        }
      });

      return {
        success: !error,
        error: error?.message || null,
        data: data?.user ? { id: data.user.id, email: data.user.email } : null
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: null
      };
    }
  };

  const handleTest = async () => {
    if (!email.trim()) {
      setResults({ error: 'Please enter an email address' });
      return;
    }

    setIsLoading(true);
    
    try {
      const validation = validateEmail(email);
      const supabaseTest = await testSupabaseSignup(email);
      
      setResults({
        validation,
        supabaseTest,
        timestamp: new Date().toISOString()
      });
    } catch (error: any) {
      setResults({
        error: error.message,
        timestamp: new Date().toISOString()
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen ayur-gradient p-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              Email Debugger
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Test email validation and Supabase signup compatibility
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

        <Card className="ayur-glass-card mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Mail className="w-5 h-5" />
              Email Test
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-2">
              <Input
                type="email"
                placeholder="Enter email to test..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1"
              />
              <Button 
                onClick={handleTest} 
                disabled={isLoading}
                className="bg-green-600 hover:bg-green-700"
              >
                {isLoading ? 'Testing...' : 'Test Email'}
              </Button>
            </div>
          </CardContent>
        </Card>

        {results && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            {results.error ? (
              <Card className="ayur-glass-card border-red-200">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-red-600">
                    <X className="w-5 h-5" />
                    Error
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-red-600">{results.error}</p>
                </CardContent>
              </Card>
            ) : (
              <>
                {/* Validation Results */}
                <Card className="ayur-glass-card">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Check className="w-5 h-5" />
                      Validation Results
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Original:</p>
                        <p className="font-mono text-sm">{results.validation.original}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Normalized:</p>
                        <p className="font-mono text-sm">{results.validation.lowercase}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Domain:</p>
                        <p className="font-mono text-sm">{results.validation.domain}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Local Part:</p>
                        <p className="font-mono text-sm">{results.validation.localPart}</p>
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-2 mt-4">
                      <Badge variant={results.validation.basicRegex ? "default" : "destructive"}>
                        {results.validation.basicRegex ? '✓' : '✗'} Basic Regex
                      </Badge>
                      <Badge variant={results.validation.strictRegex ? "default" : "destructive"}>
                        {results.validation.strictRegex ? '✓' : '✗'} Strict Regex
                      </Badge>
                      <Badge variant={results.validation.hasSpaces ? "destructive" : "default"}>
                        {results.validation.hasSpaces ? '⚠' : '✓'} No Extra Spaces
                      </Badge>
                    </div>
                  </CardContent>
                </Card>

                {/* Supabase Test Results */}
                <Card className="ayur-glass-card">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      {results.supabaseTest.success ? (
                        <Check className="w-5 h-5 text-green-600" />
                      ) : (
                        <X className="w-5 h-5 text-red-600" />
                      )}
                      Supabase Test Results
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {results.supabaseTest.success ? (
                      <div className="space-y-2">
                        <p className="text-green-600 font-medium">✅ Email accepted by Supabase!</p>
                        {results.supabaseTest.data && (
                          <div className="text-sm text-gray-600 dark:text-gray-400">
                            <p>User ID: {results.supabaseTest.data.id}</p>
                            <p>Email: {results.supabaseTest.data.email}</p>
                          </div>
                        )}
                        <div className="mt-4 p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg border border-yellow-200 dark:border-yellow-800">
                          <div className="flex items-start gap-2">
                            <AlertCircle className="w-4 h-4 text-yellow-600 mt-0.5" />
                            <div className="text-sm text-yellow-800 dark:text-yellow-200">
                              <p className="font-medium">Note:</p>
                              <p>This test created a real user account. You may want to delete it from your Supabase dashboard if it was just for testing.</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        <p className="text-red-600 font-medium">❌ Email rejected by Supabase</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          Error: {results.supabaseTest.error}
                        </p>
                        
                        <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                          <div className="text-sm text-blue-800 dark:text-blue-200">
                            <p className="font-medium mb-2">Possible Solutions:</p>
                            <ul className="space-y-1 list-disc list-inside">
                              <li>Try a different email address</li>
                              <li>Check your Supabase project settings</li>
                              <li>Ensure email confirmation is properly configured</li>
                              <li>Check if the domain is blocked in your project</li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </>
            )}
          </motion.div>
        )}
      </div>
    </div>
  );
}