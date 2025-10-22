import React from 'react';
import { Badge } from './ui/badge';
import { CheckCircle, AlertTriangle, Info } from 'lucide-react';

interface AppModeIndicatorProps {
  mode?: 'full' | 'frontend-only';
  showDetails?: boolean;
}

export function AppModeIndicator({ mode = 'frontend-only', showDetails = false }: AppModeIndicatorProps) {
  const isFrontendOnly = mode === 'frontend-only';
  
  const statusConfig = {
    'full': {
      icon: <CheckCircle className="h-3 w-3" />,
      text: 'Full Features',
      color: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
      description: 'All backend services operational'
    },
    'frontend-only': {
      icon: <AlertTriangle className="h-3 w-3" />,
      text: 'Frontend Mode',
      color: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300',
      description: 'Authentication & UI features available. Backend services pending deployment.'
    }
  };
  
  const config = statusConfig[mode];
  
  if (!showDetails) {
    // Compact mode
    return (
      <Badge variant="outline" className={`${config.color} border-none flex items-center gap-1 text-xs`}>
        {config.icon}
        {config.text}
      </Badge>
    );
  }
  
  // Detailed mode
  return (
    <div className="p-3 rounded-lg bg-gray-50 dark:bg-gray-800 border">
      <div className="flex items-center gap-2 mb-2">
        {config.icon}
        <span className="font-medium text-sm">{config.text}</span>
        <Badge variant="outline" className={config.color}>
          {isFrontendOnly ? 'Limited' : 'Full'}
        </Badge>
      </div>
      
      <p className="text-xs text-gray-600 dark:text-gray-400 mb-3">
        {config.description}
      </p>
      
      <div className="space-y-1 text-xs">
        <div className="flex items-center gap-2">
          <CheckCircle className="h-3 w-3 text-green-500" />
          <span>Supabase Authentication</span>
        </div>
        <div className="flex items-center gap-2">
          <CheckCircle className="h-3 w-3 text-green-500" />
          <span>User Interface & Navigation</span>
        </div>
        <div className="flex items-center gap-2">
          <CheckCircle className="h-3 w-3 text-green-500" />
          <span>Frontend Data Processing</span>
        </div>
        <div className="flex items-center gap-2">
          {isFrontendOnly ? (
            <AlertTriangle className="h-3 w-3 text-yellow-500" />
          ) : (
            <CheckCircle className="h-3 w-3 text-green-500" />
          )}
          <span>AI Analysis & Recommendations</span>
          {isFrontendOnly && <span className="text-yellow-600 dark:text-yellow-400">(Demo Mode)</span>}
        </div>
        <div className="flex items-center gap-2">
          {isFrontendOnly ? (
            <AlertTriangle className="h-3 w-3 text-yellow-500" />
          ) : (
            <CheckCircle className="h-3 w-3 text-green-500" />
          )}
          <span>Data Persistence</span>
          {isFrontendOnly && <span className="text-yellow-600 dark:text-yellow-400">(Local Storage)</span>}
        </div>
      </div>
      
      {isFrontendOnly && (
        <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-700">
          <div className="flex items-start gap-2">
            <Info className="h-3 w-3 text-blue-500 mt-0.5 flex-shrink-0" />
            <div className="text-xs text-gray-600 dark:text-gray-400">
              <p className="font-medium text-blue-600 dark:text-blue-400 mb-1">Next Steps:</p>
              <p>The backend Edge Function needs to be redeployed with the latest fixes to enable all features.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}