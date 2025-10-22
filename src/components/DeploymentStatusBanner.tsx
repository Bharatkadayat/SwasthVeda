import { useState, useEffect } from 'react';
import { Alert, AlertDescription } from './ui/alert';
import { Button } from './ui/button';
import { X, Rocket, CheckCircle, AlertTriangle } from 'lucide-react';
import { projectId, publicAnonKey } from '../utils/supabase/info';

interface DeploymentStatusBannerProps {
  onNavigate?: (page: string) => void;
  showDismiss?: boolean;
}

export function DeploymentStatusBanner({ onNavigate, showDismiss = true }: DeploymentStatusBannerProps) {
  const [backendStatus, setBackendStatus] = useState<'checking' | 'offline' | 'online' | 'dismissed'>('checking');
  
  const API_BASE_URL = `https://${projectId}.supabase.co/functions/v1/make-server-f52ee635`;

  useEffect(() => {
    // Check if user has dismissed the banner
    const dismissed = localStorage.getItem('swasthvedha_deploy_banner_dismissed');
    if (dismissed === 'true') {
      setBackendStatus('dismissed');
      return;
    }

    checkBackendStatus();
  }, []);

  const checkBackendStatus = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/health`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${publicAnonKey}`
        },
        signal: AbortSignal.timeout(3000)
      });

      if (response.ok) {
        setBackendStatus('online');
      } else {
        setBackendStatus('offline');
      }
    } catch (error) {
      setBackendStatus('offline');
    }
  };

  const dismissBanner = () => {
    localStorage.setItem('swasthvedha_deploy_banner_dismissed', 'true');
    setBackendStatus('dismissed');
  };

  if (backendStatus === 'dismissed' || backendStatus === 'online') {
    return null;
  }

  if (backendStatus === 'checking') {
    return (
      <Alert className="border-blue-200 bg-blue-50 dark:bg-blue-900/20 mx-4 mt-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
            <AlertDescription className="text-blue-800 dark:text-blue-300">
              Checking backend status...
            </AlertDescription>
          </div>
          {showDismiss && (
            <Button variant="ghost" size="sm" onClick={dismissBanner} className="h-auto p-1">
              <X className="w-4 h-4" />
            </Button>
          )}
        </div>
      </Alert>
    );
  }

  return (
    <Alert className="border-orange-200 bg-orange-50 dark:bg-orange-900/20 mx-4 mt-4">
      <AlertTriangle className="w-4 h-4 text-orange-600" />
      <div className="flex items-center justify-between w-full">
        <AlertDescription className="text-orange-800 dark:text-orange-300 flex-1">
          <strong>Backend deployment required</strong> - AI features are using fallback responses. 
          Deploy with: <code className="bg-orange-100 dark:bg-orange-800 px-1 rounded">supabase functions deploy server</code>
        </AlertDescription>
        <div className="flex items-center gap-2 ml-4">
          {onNavigate && (
            <Button 
              size="sm" 
              onClick={() => onNavigate('deploy-guide')}
              className="bg-orange-600 hover:bg-orange-700 text-white"
            >
              <Rocket className="w-4 h-4 mr-1" />
              Deploy Guide
            </Button>
          )}
          {showDismiss && (
            <Button variant="ghost" size="sm" onClick={dismissBanner} className="h-auto p-1">
              <X className="w-4 h-4" />
            </Button>
          )}
        </div>
      </div>
    </Alert>
  );
}