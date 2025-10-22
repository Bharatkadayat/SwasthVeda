import { useState } from 'react';
import { motion } from 'motion/react';
import { Leaf, Eye, EyeOff, Mail, Lock, User, Check, AlertCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useLanguage } from '../utils/i18n/context';
import { toast } from 'sonner@2.0.3';
import { validateEmail, generateEmailSuggestions } from '../utils/emailValidator';


type SignupPageProps = {
  onNavigate: (page: string) => void;
  onSignup: (email: string, password: string, name: string) => Promise<{ 
    success: boolean; 
    emailConfirmationRequired?: boolean;
    email?: string;
    message?: string;
  }>;
};

export function SignupPage({ onNavigate, onSignup }: SignupPageProps) {
  const { t, language } = useLanguage();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [emailValidation, setEmailValidation] = useState<any>(null);
  const [emailSuggestions, setEmailSuggestions] = useState<string[]>([]);
  const [signupSuccess, setSignupSuccess] = useState<{
    success: boolean;
    emailConfirmationRequired?: boolean;
    email?: string;
    message?: string;
  } | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Real-time email validation
    if (name === 'email') {
      if (value.trim()) {
        const validation = validateEmail(value);
        setEmailValidation(validation);
        
        if (!validation.isValid) {
          const suggestions = generateEmailSuggestions(value);
          setEmailSuggestions(suggestions);
        } else {
          setEmailSuggestions([]);
        }
      } else {
        setEmailValidation(null);
        setEmailSuggestions([]);
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      if (!formData.fullName || !formData.email || !formData.password || !formData.confirmPassword) {
        toast.error(t('fillAllFields'));
        setIsLoading(false);
        return;
      }

      // Use comprehensive email validation
      const emailValidationResult = validateEmail(formData.email);
      if (!emailValidationResult.isValid) {
        toast.error(`Invalid email: ${emailValidationResult.issues.join(', ')}`);
        setIsLoading(false);
        return;
      }

      // Check for common email issues
      const trimmedEmail = formData.email.trim();
      if (trimmedEmail !== formData.email) {
        console.warn('Email had extra spaces, trimming:', formData.email, '->', trimmedEmail);
      }

      if (formData.password !== formData.confirmPassword) {
        toast.error(t('passwordsNoMatch'));
        setIsLoading(false);
        return;
      }

      if (formData.password.length < 6) {
        toast.error(t('passwordTooShort'));
        setIsLoading(false);
        return;
      }

      // Show debugging info
      console.log('🔍 Signup form data:', {
        name: formData.fullName,
        email: trimmedEmail,
        emailLength: trimmedEmail.length,
        hasSpaces: trimmedEmail !== trimmedEmail.trim()
      });

      const result = await onSignup(trimmedEmail, formData.password, formData.fullName);
      
      // Handle successful signup
      if (result.success) {
        setSignupSuccess(result);
        
        if (result.emailConfirmationRequired) {
          toast.success(result.message || 'Account created! Please check your email for confirmation.');
        } else {
          toast.success(t('welcomeMessage'));
        }
      }
    } catch (error: any) {
      console.error('Signup error:', error);
      toast.error(error.message || t('signupFailed'));
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignup = async () => {
    setIsLoading(true);
    
    try {
      // Import supabase client
      const { supabase } = await import('../utils/supabase/client');
      
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: window.location.origin
        }
      });

      if (error) throw error;
      
      // OAuth will redirect, so we don't need to handle success here
      toast.success('Redirecting to Google...');
    } catch (error: any) {
      console.error('Google signup error:', error);
      toast.error(`${t('googleSignupFailed')}. ${t('signupFailed')}`);
      setIsLoading(false);
    }
  };

  const passwordStrength = (password: string) => {
    let strength = 0;
    if (password.length >= 8) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^A-Za-z0-9]/.test(password)) strength++;
    return strength;
  };

  const getStrengthColor = (strength: number) => {
    switch (strength) {
      case 0:
      case 1:
        return 'bg-red-400';
      case 2:
        return 'bg-yellow-400';
      case 3:
        return 'bg-blue-400';
      case 4:
        return 'bg-green-400';
      default:
        return 'bg-gray-300';
    }
  };

  const strength = passwordStrength(formData.password);

  return (
    <div className="min-h-screen relative overflow-hidden flex items-center justify-center p-4">
      {/* Animated Background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-green-100/90 via-emerald-50/90 to-teal-100/90 dark:from-gray-900/90 dark:via-green-900/30 dark:to-emerald-900/30"></div>
        <ImageWithFallback 
          src="https://images.unsplash.com/photo-1654678747269-c4c2d53a494b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b2dhJTIwbWVkaXRhdGlvbiUyMG5hdHVyZXxlbnwxfHx8fDE3NTcxNzQyMTB8MA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Yoga Background"
          className="w-full h-full object-cover opacity-20"
        />
        
        {/* Floating elements */}
        <div className="absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-emerald-400/20 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -25, 0],
                opacity: [0.2, 0.8, 0.2],
                scale: [1, 1.3, 1],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>
      </div>

      {/* Back to Home Button */}
      <Button
        onClick={() => onNavigate('landing')}
        variant="ghost"
        className="absolute top-6 left-6 z-20 text-gray-700 dark:text-gray-300 hover:text-green-600 dark:hover:text-green-400"
      >
        <Leaf className="h-5 w-5 mr-2" />
        {t('back')}
      </Button>

      {/* Signup Form */}
      <motion.div
        initial={{ opacity: 0, y: 50, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 w-full max-w-md"
      >
        <Card className="backdrop-blur-md bg-white/20 dark:bg-gray-800/20 border border-white/30 shadow-2xl rounded-3xl overflow-hidden">
          <CardHeader className="text-center pb-2">
            <motion.div
              whileHover={{ rotate: 180 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center justify-center w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-r from-green-500 to-emerald-500 text-white"
            >
              <Leaf className="h-8 w-8" />
            </motion.div>
            <CardTitle className="text-3xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
              {t('createAccount')}
            </CardTitle>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              {t('pleaseEnterDetails')}
            </p>
          </CardHeader>

          <CardContent className="p-8 pt-4">
            {/* Email Confirmation Success State */}
            {signupSuccess?.emailConfirmationRequired ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center space-y-6"
              >
                <div className="w-24 h-24 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto">
                  <Mail className="h-12 w-12 text-white" />
                </div>
                
                <div className="space-y-3">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                    Check Your Email!
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-lg">
                    We've sent a confirmation link to:
                  </p>
                  <p className="text-green-600 dark:text-green-400 font-medium text-lg">
                    {signupSuccess.email}
                  </p>
                  <p className="text-gray-500 dark:text-gray-500 text-sm max-w-md mx-auto">
                    {signupSuccess.message || 'Please click the link in your email to activate your account. You can close this window.'}
                  </p>
                </div>
                
                <div className="space-y-4">
                  <Button
                    onClick={() => {
                      // Try to resend confirmation email
                      const resendEmail = async () => {
                        try {
                          const { supabase } = await import('../utils/supabase/client');
                          await supabase.auth.resend({
                            type: 'signup',
                            email: signupSuccess.email!
                          });
                          toast.success('Confirmation email resent!');
                        } catch (error: any) {
                          toast.error('Failed to resend email. Please try again.');
                        }
                      };
                      resendEmail();
                    }}
                    variant="outline"
                    className="w-full backdrop-blur-sm bg-white/50 dark:bg-gray-800/50 border-white/30"
                  >
                    Resend Email
                  </Button>
                  
                  <Button
                    onClick={() => onNavigate('login')}
                    className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white"
                  >
                    Go to Login
                  </Button>
                  
                  <button
                    onClick={() => setSignupSuccess(null)}
                    className="text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 text-sm transition-colors"
                  >
                    ← Back to Signup Form
                  </button>
                </div>
              </motion.div>
            ) : (
              <>
                <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="fullName" className="text-gray-700 dark:text-gray-300">
                  {t('fullName')}
                </Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <Input
                    id="fullName"
                    name="fullName"
                    type="text"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    placeholder={t('enterFullName')}
                    className="pl-10 backdrop-blur-sm bg-white/50 dark:bg-gray-800/50 border-white/30 focus:border-green-400 focus:ring-green-400 rounded-xl"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="text-gray-700 dark:text-gray-300">
                  {t('email')}
                </Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder={t('enterEmail')}
                    className="pl-10 backdrop-blur-sm bg-white/50 dark:bg-gray-800/50 border-white/30 focus:border-green-400 focus:ring-green-400 rounded-xl"
                    required
                  />
                </div>
                
                {/* Email Validation Feedback */}
                {emailValidation && formData.email && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-2"
                  >
                    {emailValidation.isValid ? (
                      <div className="flex items-center text-sm text-green-600 dark:text-green-400">
                        <Check className="w-4 h-4 mr-2" />
                        ✅ Email format is valid ({emailValidation.format})
                      </div>
                    ) : (
                      <div className="space-y-1">
                        <div className="flex items-start text-sm text-red-600 dark:text-red-400">
                          <AlertCircle className="w-4 h-4 mr-2 mt-0.5" />
                          <div>
                            <p>Issues: {emailValidation.issues.join(', ')}</p>
                            {emailValidation.suggestions.length > 0 && (
                              <p className="text-xs mt-1">💡 {emailValidation.suggestions.join(' ')}</p>
                            )}
                          </div>
                        </div>
                      </div>
                    )}
                  </motion.div>
                )}
                
                {/* Email Suggestions */}
                {emailSuggestions.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-2"
                  >
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">💡 Try these alternatives:</p>
                    <div className="flex flex-wrap gap-2">
                      {emailSuggestions.map((suggestion, index) => (
                        <button
                          key={index}
                          type="button"
                          onClick={() => {
                            setFormData(prev => ({ ...prev, email: suggestion }));
                            const validation = validateEmail(suggestion);
                            setEmailValidation(validation);
                            setEmailSuggestions([]);
                          }}
                          className="px-3 py-1 text-xs bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full hover:bg-blue-200 dark:hover:bg-blue-900/50 transition-colors"
                        >
                          {suggestion}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-gray-700 dark:text-gray-300">
                  {t('password')}
                </Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <Input
                    id="password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    value={formData.password}
                    onChange={handleInputChange}
                    placeholder={t('enterPassword')}
                    className="pl-10 pr-10 backdrop-blur-sm bg-white/50 dark:bg-gray-800/50 border-white/30 focus:border-green-400 focus:ring-green-400 rounded-xl"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                  >
                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
                
                {/* Password Strength Indicator */}
                {formData.password && (
                  <div className="mt-2">
                    <div className="flex space-x-1 mb-2">
                      {[...Array(4)].map((_, i) => (
                        <div
                          key={i}
                          className={`h-1 w-full rounded ${
                            i < strength ? getStrengthColor(strength) : 'bg-gray-300 dark:bg-gray-600'
                          }`}
                        />
                      ))}
                    </div>
                    <div className="flex flex-wrap gap-2 text-xs text-gray-500 dark:text-gray-400">
                      <span className={`flex items-center ${formData.password.length >= 8 ? 'text-green-500' : ''}`}>
                        <Check className="h-3 w-3 mr-1" />
                        {t('characters')}
                      </span>
                      <span className={`flex items-center ${/[A-Z]/.test(formData.password) ? 'text-green-500' : ''}`}>
                        <Check className="h-3 w-3 mr-1" />
                        {t('uppercase')}
                      </span>
                      <span className={`flex items-center ${/[0-9]/.test(formData.password) ? 'text-green-500' : ''}`}>
                        <Check className="h-3 w-3 mr-1" />
                        {t('number')}
                      </span>
                    </div>
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirmPassword" className="text-gray-700 dark:text-gray-300">
                  {t('confirmPassword')}
                </Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <Input
                    id="confirmPassword"
                    name="confirmPassword"
                    type={showConfirmPassword ? 'text' : 'password'}
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    placeholder={t('confirmPassword')}
                    className="pl-10 pr-10 backdrop-blur-sm bg-white/50 dark:bg-gray-800/50 border-white/30 focus:border-green-400 focus:ring-green-400 rounded-xl"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                  >
                    {showConfirmPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
                {formData.confirmPassword && formData.password !== formData.confirmPassword && (
                  <p className="text-red-500 text-sm">{t('passwordsNoMatch')}</p>
                )}
              </div>

              <div className="flex items-start space-x-2">
                <input 
                  type="checkbox" 
                  id="terms"
                  className="mt-1 rounded border-gray-300 text-green-600 focus:ring-green-500" 
                  required
                />
                <label htmlFor="terms" className="text-sm text-gray-600 dark:text-gray-400">
                  {t('agreeToTerms')}{' '}
                  <button type="button" className="text-green-600 dark:text-green-400 hover:text-green-700 dark:hover:text-green-300 underline">
                    {t('termsOfService')}
                  </button>
                  {' '}{t('and')}{' '}
                  <button type="button" className="text-green-600 dark:text-green-400 hover:text-green-700 dark:hover:text-green-300 underline">
                    {t('privacyPolicy')}
                  </button>
                </label>
              </div>

              <Button
                type="submit"
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
              >
                {isLoading ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                  />
                ) : (
                  t('signUpButton')
                )}
              </Button>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-gray-300 dark:border-gray-600" />
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 text-gray-500 dark:text-gray-400 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm rounded">
                    {t('orContinueWith')}
                  </span>
                </div>
              </div>

              <Button
                type="button"
                onClick={handleGoogleSignup}
                disabled={isLoading}
                variant="outline"
                className="w-full backdrop-blur-sm bg-white/50 dark:bg-gray-800/50 border-white/30 hover:bg-white/70 dark:hover:bg-gray-800/70 py-3 rounded-xl transition-all duration-300"
              >
                <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                {t('continueWithGoogle')}
              </Button>
            </form>

                <div className="mt-8 text-center">
                  <p className="text-gray-600 dark:text-gray-400">
                    {t('alreadyHaveAccount')}{' '}
                    <button
                      onClick={() => onNavigate('login')}
                      className="text-green-600 dark:text-green-400 hover:text-green-700 dark:hover:text-green-300 font-medium transition-colors"
                    >
                      {t('signUpHere')}
                    </button>
                  </p>
                </div>
              </>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}