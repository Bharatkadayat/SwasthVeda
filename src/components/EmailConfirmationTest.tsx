import { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, CheckCircle, AlertCircle, ArrowLeft } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { supabase } from '../utils/supabase/client';
import { toast } from 'sonner@2.0.3';

type EmailConfirmationTestProps = {
  onNavigate: (page: string) => void;
};

export function EmailConfirmationTest({ onNavigate }: EmailConfirmationTestProps) {
  const [email, setEmail] = useState('demo@gmail.com');
  const [password, setPassword] = useState('TestPass123!');
  const [name, setName] = useState('Test User');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const testSignup = async () => {
    if (!email || !password) {
      toast.error('Please fill in email and password');
      return;
    }

    setIsLoading(true);
    setResult(null);

    try {
      console.log('🧪 Testing signup with email confirmation...');
      
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: name,
            name: name
          }
        }
      });

      console.log('📧 Signup response:', { data, error });

      if (error) {
        setResult({
          success: false,
          error: error.message,
          details: error
        });
        return;
      }

      if (!data.user) {
        setResult({
          success: false,
          error: 'No user data returned',
          details: data
        });
        return;
      }

      // Check the confirmation status
      const confirmationRequired = !data.session && data.user && !data.user.email_confirmed_at;
      
      setResult({
        success: true,
        user: data.user,
        session: data.session,
        emailConfirmationRequired: confirmationRequired,
        message: confirmationRequired 
          ? 'Email confirmation required - check your inbox!'
          : 'Account created and ready to use!'
      });

      console.log('✅ Test completed:', {
        userId: data.user.id,
        hasSession: !!data.session,
        emailConfirmed: !!data.user.email_confirmed_at,
        confirmationRequired
      });

    } catch (error: any) {
      console.error('❌ Test failed:', error);
      setResult({
        success: false,
        error: error.message,
        details: error
      });
    } finally {
      setIsLoading(false);
    }
  };

  const resendConfirmation = async () => {
    if (!email) return;
    
    try {
      await supabase.auth.resend({
        type: 'signup',
        email: email
      });
      toast.success('Confirmation email resent!');
    } catch (error: any) {
      toast.error('Failed to resend: ' + error.message);
    }
  };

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

      {/* Test Card */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-2xl"
      >
        <Card className="ayur-glass-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Mail className="w-6 h-6 text-green-600" />
              Email Confirmation Test
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="testEmail">Email</Label>
                  <Input
                    id="testEmail"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="demo@gmail.com"
                  />
                </div>
                <div>
                  <Label htmlFor="testPassword">Password</Label>
                  <Input
                    id="testPassword"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="test123"
                  />
                </div>
              </div>

              <Button
                onClick={testSignup}
                disabled={isLoading}
                className="w-full bg-green-600 hover:bg-green-700"
              >
                {isLoading ? 'Testing...' : 'Test Signup Flow'}
              </Button>

              {result && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`p-4 rounded-lg border ${
                    result.success 
                      ? 'border-green-200 bg-green-50 dark:bg-green-900/20' 
                      : 'border-red-200 bg-red-50 dark:bg-red-900/20'
                  }`}
                >
                  <div className="flex items-start gap-2">
                    {result.success ? (
                      <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                    ) : (
                      <AlertCircle className="w-5 h-5 text-red-600 mt-0.5" />
                    )}
                    <div className="flex-1">
                      <h3 className={`font-medium ${
                        result.success ? 'text-green-800 dark:text-green-200' : 'text-red-800 dark:text-red-200'
                      }`}>
                        {result.success ? 'Signup Test Successful!' : 'Signup Test Failed'}
                      </h3>
                      
                      {result.success && (
                        <div className="mt-2 space-y-2 text-sm">
                          <p><strong>User ID:</strong> {result.user?.id}</p>
                          <p><strong>Email:</strong> {result.user?.email}</p>
                          <p><strong>Has Session:</strong> {result.session ? '✅ Yes' : '❌ No'}</p>
                          <p><strong>Email Confirmed:</strong> {result.user?.email_confirmed_at ? '✅ Yes' : '❌ No'}</p>
                          <p><strong>Confirmation Required:</strong> {result.emailConfirmationRequired ? '⏳ Yes' : '✅ No'}</p>
                          
                          {result.emailConfirmationRequired && (
                            <div className="mt-3 p-3 bg-yellow-100 dark:bg-yellow-900/30 rounded border border-yellow-200 dark:border-yellow-800">
                              <p className="text-yellow-800 dark:text-yellow-200 font-medium">
                                📧 {result.message}
                              </p>
                              <Button
                                onClick={resendConfirmation}
                                size="sm"
                                variant="outline"
                                className="mt-2"
                              >
                                Resend Confirmation Email
                              </Button>
                            </div>
                          )}
                        </div>
                      )}
                      
                      {result.error && (
                        <div className="mt-2 text-sm text-red-600 dark:text-red-400">
                          <p><strong>Error:</strong> {result.error}</p>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}

              <div className="text-sm text-gray-600 dark:text-gray-400 space-y-2">
                <p><strong>What this test does:</strong></p>
                <ul className="list-disc list-inside space-y-1 text-xs">
                  <li>Creates a new Supabase user account</li>
                  <li>Checks if email confirmation is required</li>
                  <li>Shows the proper flow for handling confirmation</li>
                  <li>Tests the resend confirmation functionality</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}