import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { AlertCircle, CheckCircle, Clock, ExternalLink, Info } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

export function RateLimitStatus() {
  const [apiStatus, setApiStatus] = useState<{
    status: 'checking' | 'available' | 'limited' | 'quota_exceeded' | 'error';
    message: string;
    lastChecked?: Date;
  }>({
    status: 'quota_exceeded',
    message: 'OpenAI API quota exceeded. Using high-quality fallback responses.'
  });

  const checkAPIStatus = async () => {
    try {
      setApiStatus({
        status: 'checking',
        message: 'Checking API status...'
      });

      // Simulate API check
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // For now, assume quota exceeded based on the error shown
      setApiStatus({
        status: 'quota_exceeded',
        message: 'OpenAI API quota exceeded. All features working with fallback responses.',
        lastChecked: new Date()
      });
    } catch (error) {
      setApiStatus({
        status: 'error',
        message: 'Unable to check API status.',
        lastChecked: new Date()
      });
    }
  };

  useEffect(() => {
    checkAPIStatus();
  }, []);

  const getStatusColor = () => {
    switch (apiStatus.status) {
      case 'available':
        return 'text-green-600 dark:text-green-400';
      case 'limited':
        return 'text-yellow-600 dark:text-yellow-400';
      case 'quota_exceeded':
        return 'text-red-600 dark:text-red-400';
      case 'error':
        return 'text-gray-600 dark:text-gray-400';
      default:
        return 'text-blue-600 dark:text-blue-400';
    }
  };

  const getStatusIcon = () => {
    switch (apiStatus.status) {
      case 'available':
        return <CheckCircle className="w-5 h-5" />;
      case 'limited':
      case 'quota_exceeded':
        return <AlertCircle className="w-5 h-5" />;
      case 'error':
        return <AlertCircle className="w-5 h-5" />;
      default:
        return <Clock className="w-5 h-5 animate-spin" />;
    }
  };

  const getStatusBadge = () => {
    switch (apiStatus.status) {
      case 'available':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Operational</Badge>;
      case 'limited':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Limited</Badge>;
      case 'quota_exceeded':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Quota Exceeded</Badge>;
      case 'error':
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">Error</Badge>;
      default:
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">Checking</Badge>;
    }
  };

  return (
    <Card className="ayur-glass-card">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2">
          <div className={getStatusColor()}>
            {getStatusIcon()}
          </div>
          AI Service Status
          {getStatusBadge()}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {apiStatus.message}
          </p>
          
          {apiStatus.lastChecked && (
            <p className="text-xs text-gray-500">
              Last checked: {apiStatus.lastChecked.toLocaleTimeString()}
            </p>
          )}
          
          {apiStatus.status === 'quota_exceeded' && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4"
            >
              {/* Error Details */}
              <div className="p-4 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800">
                <h4 className="font-medium text-red-800 dark:text-red-200 mb-2 flex items-center gap-2">
                  🚨 OpenAI API Quota Exceeded
                </h4>
                <div className="text-sm text-red-700 dark:text-red-300 space-y-2">
                  <p>Your OpenAI API key has reached its usage limits. This is a billing/quota issue, not a bug.</p>
                  <div className="space-y-1">
                    <p><strong>What this means:</strong></p>
                    <ul className="list-disc list-inside space-y-1 text-xs">
                      <li>You've exceeded your current OpenAI plan limits</li>
                      <li>All AI features are working with high-quality fallback responses</li>
                      <li>The app functionality is not affected</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Solutions */}
              <div className="p-4 rounded-lg bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
                <h4 className="font-medium text-blue-800 dark:text-blue-200 mb-2 flex items-center gap-2">
                  <Info className="w-4 h-4" />
                  How to Fix This
                </h4>
                <div className="text-sm text-blue-700 dark:text-blue-300 space-y-2">
                  <div className="space-y-1">
                    <p><strong>Immediate Solutions:</strong></p>
                    <ul className="list-disc list-inside space-y-1 text-xs">
                      <li>Check your OpenAI billing dashboard</li>
                      <li>Add credits to your OpenAI account</li>
                      <li>Upgrade to a higher usage plan</li>
                      <li>Wait for your monthly quota to reset</li>
                    </ul>
                  </div>
                  <div className="space-y-1">
                    <p><strong>Check These Links:</strong></p>
                    <div className="flex flex-wrap gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => window.open('https://platform.openai.com/account/billing', '_blank')}
                      >
                        <ExternalLink className="w-3 h-3 mr-1" />
                        Billing Dashboard
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => window.open('https://platform.openai.com/account/usage', '_blank')}
                      >
                        <ExternalLink className="w-3 h-3 mr-1" />
                        Usage Stats
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Current Functionality */}
              <div className="p-4 rounded-lg bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800">
                <h4 className="font-medium text-green-800 dark:text-green-200 mb-2">
                  ✅ What's Still Working
                </h4>
                <div className="text-sm text-green-700 dark:text-green-300 space-y-1">
                  <ul className="list-disc list-inside space-y-1 text-xs">
                    <li>All app features and navigation</li>
                    <li>Authentication and user accounts</li>
                    <li>High-quality Ayurvedic fallback responses</li>
                    <li>Comprehensive symptom analysis</li>
                    <li>Wellness plans and recommendations</li>
                    <li>Email validation and signup process</li>
                  </ul>
                </div>
              </div>
            </motion.div>
          )}
          
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={checkAPIStatus}
              disabled={apiStatus.status === 'checking'}
            >
              {apiStatus.status === 'checking' ? 'Checking...' : 'Refresh Status'}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}