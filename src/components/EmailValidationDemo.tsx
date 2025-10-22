import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Mail, CheckCircle, XCircle, AlertTriangle, ArrowLeft } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { validateEmail, generateEmailSuggestions } from '../utils/emailValidator';

type EmailValidationDemoProps = {
  onNavigate: (page: string) => void;
};

export function EmailValidationDemo({ onNavigate }: EmailValidationDemoProps) {
  const [email, setEmail] = useState('test@example.com');
  const [validationResult, setValidationResult] = useState<any>(null);
  const [suggestions, setSuggestions] = useState<string[]>([]);

  // Test emails with different validation results
  const testCases = [
    { email: 'user@gmail.com', description: '✅ Valid Gmail address' },
    { email: 'test@example.com', description: '❌ Blocked domain (example.com)' },
    { email: 'user+tag@yahoo.com', description: '✅ Plus addressing' },
    { email: 'invalid-email', description: '❌ Missing @ symbol' },
    { email: 'user@10minutemail.com', description: '⚠️ Disposable email' },
    { email: 'user..name@gmail.com', description: '❌ Consecutive dots' },
    { email: 'user@domain.co.uk', description: '✅ International domain' },
    { email: 'user@localhost', description: '❌ Localhost domain' }
  ];

  useEffect(() => {
    if (email.trim()) {
      const result = validateEmail(email);
      setValidationResult(result);
      
      if (!result.isValid) {
        const emailSuggestions = generateEmailSuggestions(email);
        setSuggestions(emailSuggestions);
      } else {
        setSuggestions([]);
      }
    } else {
      setValidationResult(null);
      setSuggestions([]);
    }
  }, [email]);

  return (
    <div className="min-h-screen relative overflow-hidden flex items-center justify-center p-4">
      {/* Background */}
      <div className="fixed inset-0 z-0 ayur-gradient" />

      {/* Back Button */}
      <Button
        onClick={() => onNavigate('settings')}
        variant="ghost"
        className="absolute top-6 left-6 z-20"
      >
        <ArrowLeft className="h-5 w-5 mr-2" />
        Back to Settings
      </Button>

      {/* Demo Card */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-4xl"
      >
        <Card className="ayur-glass-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Mail className="w-6 h-6 text-green-600" />
              Email Validation Demo
            </CardTitle>
            <p className="text-gray-600 dark:text-gray-400">
              Test our enhanced email validation system that prevents Supabase signup errors
            </p>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* Email Input & Validation */}
              <div className="space-y-4">
                <div>
                  <Label htmlFor="testEmail">Test Email Address</Label>
                  <Input
                    id="testEmail"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter any email to test..."
                    className="mt-2"
                  />
                </div>

                {/* Validation Results */}
                {validationResult && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`p-4 rounded-lg border ${
                      validationResult.isValid
                        ? 'border-green-200 bg-green-50 dark:bg-green-900/20'
                        : 'border-red-200 bg-red-50 dark:bg-red-900/20'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      {validationResult.isValid ? (
                        <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                      ) : (
                        <XCircle className="w-5 h-5 text-red-600 mt-0.5" />
                      )}
                      <div className="flex-1">
                        <h3 className={`font-medium ${
                          validationResult.isValid 
                            ? 'text-green-800 dark:text-green-200' 
                            : 'text-red-800 dark:text-red-200'
                        }`}>
                          {validationResult.isValid ? 'Email is Valid!' : 'Email has Issues'}
                        </h3>
                        
                        <div className="mt-2 space-y-2 text-sm">
                          <p><strong>Format:</strong> {validationResult.format}</p>
                          <p><strong>Normalized:</strong> {validationResult.normalizedEmail}</p>
                          
                          {validationResult.issues.length > 0 && (
                            <div>
                              <p className="font-medium text-red-700 dark:text-red-300">Issues Found:</p>
                              <ul className="list-disc list-inside text-red-600 dark:text-red-400">
                                {validationResult.issues.map((issue: string, i: number) => (
                                  <li key={i}>{issue}</li>
                                ))}
                              </ul>
                            </div>
                          )}
                          
                          {validationResult.suggestions.length > 0 && (
                            <div>
                              <p className="font-medium text-blue-700 dark:text-blue-300">Recommendations:</p>
                              <ul className="list-disc list-inside text-blue-600 dark:text-blue-400">
                                {validationResult.suggestions.map((suggestion: string, i: number) => (
                                  <li key={i}>{suggestion}</li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Alternative Suggestions */}
                {suggestions.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 rounded-lg border border-blue-200 bg-blue-50 dark:bg-blue-900/20"
                  >
                    <div className="flex items-start gap-3">
                      <AlertTriangle className="w-5 h-5 text-blue-600 mt-0.5" />
                      <div>
                        <h3 className="font-medium text-blue-800 dark:text-blue-200">
                          Suggested Alternatives
                        </h3>
                        <p className="text-sm text-blue-600 dark:text-blue-400 mt-1">
                          Try these email addresses instead:
                        </p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {suggestions.map((suggestion, index) => (
                            <button
                              key={index}
                              onClick={() => setEmail(suggestion)}
                              className="px-3 py-1 text-sm bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 rounded-full hover:bg-blue-200 dark:hover:bg-blue-900/60 transition-colors"
                            >
                              {suggestion}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Test Cases */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Quick Test Cases</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Click any test case to see how our validation handles different email patterns:
                </p>
                <div className="space-y-2">
                  {testCases.map((testCase, index) => (
                    <button
                      key={index}
                      onClick={() => setEmail(testCase.email)}
                      className={`w-full p-3 text-left rounded-lg border transition-colors ${
                        email === testCase.email
                          ? 'border-green-400 bg-green-50 dark:bg-green-900/20'
                          : 'border-gray-200 dark:border-gray-700 hover:border-green-300 hover:bg-green-50/50 dark:hover:bg-green-900/10'
                      }`}
                    >
                      <div className="flex justify-between items-center">
                        <code className="text-sm font-mono">{testCase.email}</code>
                        <span className="text-xs text-gray-500">{testCase.description}</span>
                      </div>
                    </button>
                  ))}
                </div>
                
                <div className="mt-6 p-4 rounded-lg bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800">
                  <h4 className="font-medium text-yellow-800 dark:text-yellow-200">
                    💡 Why This Matters
                  </h4>
                  <ul className="text-sm text-yellow-700 dark:text-yellow-300 mt-2 space-y-1">
                    <li>• Prevents signup failures due to blocked domains</li>
                    <li>• Detects disposable/temporary email services</li>
                    <li>• Suggests working alternatives automatically</li>
                    <li>• Improves user experience with real-time feedback</li>
                  </ul>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}