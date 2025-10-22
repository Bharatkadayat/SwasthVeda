import { useState, useEffect } from 'react';
import { LandingPage } from './components/LandingPage';
import { LoginPage } from './components/LoginPage';
import { SignupPage } from './components/SignupPage';
import { Dashboard } from './components/Dashboard';
import { ScanPage } from './components/ScanPage';
import { HistoryPage } from './components/HistoryPage';
import { MarketplacePage } from './components/MarketplacePage';
import { KnowledgeHubPage } from './components/KnowledgeHubPage';
import { ForumPage } from './components/ForumPage';
import { SettingsPage } from './components/SettingsPage';
import { RemediesPage } from './components/RemediesPage';
import { AppointmentsPage } from './components/AppointmentsPage';
import { TipsPage } from './components/TipsPage';
import { TrackerPage } from './components/TrackerPage';
import { NotificationsPage } from './components/NotificationsPage';
import { SymptomCheckerPage } from './components/SymptomCheckerPage';
import { BackendDebug } from './components/BackendDebug';
import { AuthTest } from './components/AuthTest';
import { BackendStatus } from './components/BackendStatus';
import { AppModeIndicator } from './components/AppModeIndicator';
import { BackendDeploymentGuide } from './components/BackendDeploymentGuide';
import { DesignSystemDemo } from './components/DesignSystemDemo';
import { EmailDebugger } from './components/EmailDebugger';
import { QuickEmailTest } from './components/QuickEmailTest';
import { EmailConfirmationTest } from './components/EmailConfirmationTest';
import { EmailValidationDemo } from './components/EmailValidationDemo';
import { AIStatusPage } from './components/AIStatusPage';
import { AIAnalyticsPage } from './components/AIAnalyticsPage';
import { AIChatPage } from './components/AIChatPage';
import { DoshaAssessmentPage } from './components/DoshaAssessmentPage';
import { WellnessPlanPage } from './components/WellnessPlanPage';
import { FloatingChatbot } from './components/FloatingChatbot';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Toaster } from './components/ui/sonner';
import { LanguageProvider } from './utils/i18n/context';
import { supabase } from './utils/supabase/client';
import { projectId } from './utils/supabase/info';
import { validateEmail, normalizeEmailForSupabase, generateEmailSuggestions } from './utils/emailValidator';
import type { User } from '@supabase/supabase-js';

type Page = 
  | 'landing' 
  | 'login' 
  | 'signup' 
  | 'dashboard' 
  | 'scan' 
  | 'symptom-checker'
  | 'history' 
  | 'marketplace' 
  | 'knowledge' 
  | 'forum' 
  | 'settings'
  | 'remedies'
  | 'appointments'
  | 'tips'
  | 'tracker'
  | 'notifications'
  | 'debug'
  | 'auth-test'
  | 'deploy-guide'
  | 'design-system'
  | 'ai-analytics'
  | 'ai-chat'
  | 'dosha-assessment'
  | 'wellness-plan'
  | 'email-debugger'
  | 'quick-email-test'
  | 'email-confirmation-test'
  | 'email-validation-demo'
  | 'ai-status';

// Backend API URL
const API_BASE_URL = `https://${projectId}.supabase.co/functions/v1/make-server-f52ee635`;

// Extended User interface with additional SwasthVedha profile data
export interface SwasthVedhaUser extends User {
  displayName?: string;
  photoURL?: string;
  isAuthenticated: boolean;
  profile?: {
    name?: string;
    age?: number;
    constitution?: string;
    avatar?: string;
    profile_completed?: boolean;
  };
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('landing');
  const [user, setUser] = useState<SwasthVedhaUser | null>(null);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check backend health and existing Supabase session
    const checkSession = async () => {
      try {
        // Note: Backend health check disabled due to deployment issues
        console.log('🚀 SwasthVedha is running in frontend-only mode');
        console.log('✅ All authentication and core UI features are available');
        console.log('⚡ AI features will use fallback responses until backend is deployed');
        console.log('📋 To deploy backend: Run "supabase functions deploy server" in terminal');
        console.log('🔧 Visit /deploy-guide for detailed deployment instructions');
        
        // Optional: Quick backend check (completely non-blocking and silent on failure)
        try {
          const quickCheck = await fetch(`${API_BASE_URL}/health`, {
            method: 'GET',
            signal: AbortSignal.timeout(3000)
          });
          
          if (quickCheck.ok) {
            const data = await quickCheck.json();
            console.log('✅ Backend unexpectedly available:', data.message);
          }
        } catch {
          // Silent fail - expected when backend needs redeployment
        }

        const { data: { session } } = await supabase.auth.getSession();
        
        if (session?.user) {
          // Use session data directly (backend profile sync disabled during deployment)
          console.log('✅ User session found:', session.user.id);
          
          // Create user profile from session data
          const userProfile = {
            id: session.user.id,
            email: session.user.email,
            name: session.user.user_metadata?.full_name || session.user.user_metadata?.name,
            avatar: session.user.user_metadata?.avatar_url || session.user.user_metadata?.picture,
            created_at: session.user.created_at,
            profile_completed: false, // Default value
            provider: session.user.app_metadata?.provider || 'email'
          };
          
          setUser({
            ...session.user,
            isAuthenticated: true,
            displayName: userProfile.name || session.user.email?.split('@')[0],
            profile: userProfile
          });
          
          setCurrentPage('dashboard');
        }
      } catch (error) {
        console.error('Error checking session:', error);
        // Don't block the app from loading due to session check errors
      } finally {
        setLoading(false);
      }
    };

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      console.log('Auth state changed:', event, session?.user?.id);
      
      if (event === 'SIGNED_IN' && session?.user) {
        setUser({
          ...session.user,
          isAuthenticated: true,
          displayName: session.user.user_metadata?.full_name || session.user.email
        });
        setCurrentPage('dashboard');
      } else if (event === 'SIGNED_OUT') {
        setUser(null);
        setCurrentPage('landing');
      }
    });

    // Check for dark mode preference
    const savedTheme = localStorage.getItem('swasthvedha_theme');
    if (savedTheme === 'dark') {
      setIsDarkMode(true);
      document.documentElement.classList.add('dark');
    }

    checkSession();

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const login = async (email: string, password: string) => {
    try {
      console.log('Starting login process for:', email);
      
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        console.error('Supabase login error:', error);
        throw error;
      }

      if (!data.user) {
        throw new Error('Login failed: No user data returned');
      }

      console.log('Login successful for user:', data.user.id);
      // User will be set via the auth state change listener
      return { success: true };
    } catch (error) {
      console.error('Login error:', error);
      
      // Provide more specific error messages
      if (error.message.includes('Invalid login credentials')) {
        throw new Error('Incorrect email or password. Please try again.');
      }
      
      if (error.message.includes('Email not confirmed')) {
        throw new Error('Please check your email and confirm your account.');
      }
      
      throw error;
    }
  };

  const signup = async (email: string, password: string, name: string) => {
    try {
      console.log('🔍 Signup form data:', {
        name,
        email,
        emailLength: email.length,
        hasSpaces: email.includes(' ')
      });
      
      console.log('Starting signup process for:', email);
      console.log('ℹ️ Using enhanced email validation and normalization');
      
      // Step 1: Comprehensive email validation
      const emailValidation = validateEmail(email);
      
      console.log('📧 Email validation result:', {
        isValid: emailValidation.isValid,
        format: emailValidation.format,
        issues: emailValidation.issues,
        suggestions: emailValidation.suggestions
      });
      
      if (!emailValidation.isValid) {
        const errorMessage = `Invalid email format: ${emailValidation.issues.join(', ')}`;
        console.error('❌ Email validation failed:', errorMessage);
        
        if (emailValidation.suggestions.length > 0) {
          console.log('💡 Suggestions:', emailValidation.suggestions);
        }
        
        throw new Error(`${errorMessage}. ${emailValidation.suggestions.join(' ')}`);
      }
      
      // Step 2: Use normalized email for maximum compatibility
      const normalizedEmail = normalizeEmailForSupabase(emailValidation.normalizedEmail);
      console.log('✅ Email validated successfully');
      console.log('🔧 Normalized email:', normalizedEmail);
      console.log('📋 Format type:', emailValidation.format);
      
      // Step 3: Multiple signup attempts with different normalizations
      const emailVariations = [
        normalizedEmail,
        emailValidation.normalizedEmail,
        email.trim().toLowerCase()
      ];
      
      // Remove duplicates
      const uniqueVariations = [...new Set(emailVariations)];
      console.log('🔄 Trying email variations:', uniqueVariations);
      
      let lastError: any = null;
      
      for (let i = 0; i < uniqueVariations.length; i++) {
        const emailToTry = uniqueVariations[i];
        console.log(`🎯 Attempt ${i + 1}/${uniqueVariations.length}: ${emailToTry}`);
        
        try {
          // Use direct Supabase signup
          const { data, error } = await supabase.auth.signUp({
            email: emailToTry,
            password,
            options: {
              data: {
                full_name: name,
                name: name,
                original_email: email, // Keep track of original input
                normalized_email: normalizedEmail
              }
            }
          });

          if (error) {
            console.warn(`⚠️ Attempt ${i + 1} failed:`, error.message);
            lastError = error;
            
            // If this is a format error and we have more variations to try, continue
            if (error.message.includes('invalid') && i < uniqueVariations.length - 1) {
              continue;
            }
            
            throw error;
          }

          if (!data.user) {
            const noUserError = new Error('Signup failed: No user data returned');
            lastError = noUserError;
            
            if (i < uniqueVariations.length - 1) {
              continue;
            }
            
            throw noUserError;
          }

          console.log('✅ Supabase signup successful! User ID:', data.user.id);
          console.log('📧 Email used:', emailToTry);
          console.log('🎉 Success on attempt:', i + 1);
          
          // Check if email confirmation is required
          if (!data.session && data.user && !data.user.email_confirmed_at) {
            console.log('📧 Email confirmation required - this is normal!');
            return { 
              success: true, 
              emailConfirmationRequired: true,
              email: emailToTry,
              message: 'Account created successfully! Please check your email and click the confirmation link to complete your account setup.'
            };
          }
          
          // If we have a session, proceed with login, otherwise just return success
          if (data.session) {
            console.log('✅ User automatically signed in');
            return { success: true, emailConfirmationRequired: false };
          } else {
            // Try to sign in manually with the successful email
            try {
              const loginResult = await login(emailToTry, password);
              return { ...loginResult, emailConfirmationRequired: false };
            } catch (loginError: any) {
              // If login fails, it might be because email confirmation is still required
              if (loginError.message.includes('Email not confirmed')) {
                return { 
                  success: true, 
                  emailConfirmationRequired: true,
                  email: emailToTry,
                  message: 'Account created successfully! Please check your email and click the confirmation link to complete your account setup.'
                };
              }
              throw loginError;
            }
          }
          
        } catch (attemptError: any) {
          console.warn(`❌ Signup attempt ${i + 1} failed:`, attemptError.message);
          lastError = attemptError;
          
          // If this is the last attempt, we'll throw the error below
          if (i === uniqueVariations.length - 1) {
            break;
          }
        }
      }
      
      // All attempts failed, throw the last error with additional context
      throw lastError || new Error('All signup attempts failed');
      
    } catch (error) {
      console.error('❌ Final signup error:', error);
      
      // Enhanced error handling with suggestions
      const originalEmail = email;
      const suggestions = generateEmailSuggestions(originalEmail);
      
      // Handle specific error types with more detailed messages
      if (error.message.includes('User already registered') || error.message.includes('already been registered')) {
        throw new Error('An account with this email already exists. Please try logging in instead.');
      }
      
      if (error.message.includes('Password should be at least') || error.message.includes('Password too short')) {
        throw new Error('Password should be at least 6 characters long.');
      }
      
      if (error.message.includes('Unable to validate email address') || 
          (error.message.includes('Email address') && error.message.includes('invalid'))) {
        
        let errorMsg = 'This email format is not accepted by the system.';
        
        if (suggestions.length > 0) {
          errorMsg += ` Try one of these alternatives: ${suggestions.join(', ')}`;
        } else {
          errorMsg += ' Please try a different email address (like user@gmail.com) or contact support.';
        }
        
        throw new Error(errorMsg);
      }
      
      if (error.message.includes('Email rate limit exceeded') || error.message.includes('rate limit')) {
        throw new Error('Too many signup attempts. Please wait a few minutes and try again.');
      }
      
      if (error.message.includes('Signup is disabled')) {
        throw new Error('Account registration is currently disabled. Please contact support.');
      }
      
      if (error.message.includes('Invalid email domain')) {
        throw new Error('This email domain is not allowed. Please use a different email address.');
      }
      
      // Default error with suggestions
      let finalErrorMsg = error.message || 'Signup failed';
      
      if (suggestions.length > 0) {
        finalErrorMsg += `. Try these alternatives: ${suggestions.join(', ')}`;
      }
      
      throw new Error(finalErrorMsg);
    }
  };

  const logout = async () => {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      
      // User will be set to null via the auth state change listener
    } catch (error) {
      console.error('Logout error:', error);
      // Force logout on error
      setUser(null);
      setCurrentPage('landing');
    }
  };

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle('dark');
    localStorage.setItem('swasthvedha_theme', !isDarkMode ? 'dark' : 'light');
  };

  const renderPage = () => {
    const pageProps = { 
      onNavigate: setCurrentPage, 
      user, 
      onLogin: login,
      onSignup: signup,
      onLogout: logout,
      isDarkMode,
      onToggleTheme: toggleTheme
    };

    switch (currentPage) {
      case 'landing':
        return <LandingPage {...pageProps} />;
      case 'login':
        return <LoginPage {...pageProps} />;
      case 'signup':
        return <SignupPage {...pageProps} />;
      case 'dashboard':
        return <Dashboard {...pageProps} />;
      case 'scan':
        return <ScanPage {...pageProps} />;
      case 'symptom-checker':
        return <SymptomCheckerPage {...pageProps} />;
      case 'history':
        return <HistoryPage {...pageProps} />;
      case 'marketplace':
        return <MarketplacePage {...pageProps} />;
      case 'knowledge':
        return <KnowledgeHubPage {...pageProps} />;
      case 'forum':
        return <ForumPage {...pageProps} />;
      case 'settings':
        return <SettingsPage {...pageProps} />;
      case 'remedies':
        return <RemediesPage {...pageProps} />;
      case 'appointments':
        return <AppointmentsPage {...pageProps} />;
      case 'tips':
        return <TipsPage {...pageProps} />;
      case 'tracker':
        return <TrackerPage {...pageProps} />;
      case 'notifications':
        return <NotificationsPage {...pageProps} />;
      case 'debug':
        return <BackendDebug />;
      case 'auth-test':
        return <AuthTest />;
      case 'deploy-guide':
        return <BackendDeploymentGuide {...pageProps} />;
      case 'design-system':
        return <DesignSystemDemo {...pageProps} />;
      case 'ai-analytics':
        return <AIAnalyticsPage {...pageProps} />;
      case 'ai-chat':
        return <AIChatPage {...pageProps} />;
      case 'dosha-assessment':
        return <DoshaAssessmentPage {...pageProps} />;
      case 'wellness-plan':
        return <WellnessPlanPage {...pageProps} />;
      case 'email-debugger':
        return <EmailDebugger {...pageProps} />;
      case 'quick-email-test':
        return <QuickEmailTest {...pageProps} />;
      case 'email-confirmation-test':
        return <EmailConfirmationTest {...pageProps} />;
      case 'email-validation-demo':
        return <EmailValidationDemo {...pageProps} />;
      case 'ai-status':
        return <AIStatusPage {...pageProps} />;
      default:
        return <LandingPage {...pageProps} />;
    }
  };

  // Show loading screen while checking authentication
  if (loading) {
    return (
      <div className="min-h-screen w-full ayur-gradient flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-emerald-500 to-green-500 rounded-2xl flex items-center justify-center mx-auto mb-4 animate-pulse">
            <svg className="w-8 h-8 text-white animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">SwasthVedha</h2>
          <p className="text-gray-600 dark:text-gray-400">Initializing secure connection...</p>
          <div className="mt-4 text-sm text-gray-500 dark:text-gray-500">
            <p>✓ Loading authentication system</p>
            <p>✓ Checking backend services</p>
            <p>✓ Preparing health dashboard</p>
          </div>
          <div className="mt-4">
            <AppModeIndicator mode="frontend-only" showDetails={true} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <LanguageProvider>
      <ErrorBoundary>
        <div className="min-h-screen w-full ayur-gradient transition-colors duration-500">
          {renderPage()}
          {user && <FloatingChatbot onNavigate={setCurrentPage} />}
          <Toaster />
        </div>
      </ErrorBoundary>
    </LanguageProvider>
  );
}