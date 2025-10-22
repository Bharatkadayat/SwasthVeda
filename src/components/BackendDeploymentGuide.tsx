import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Alert, AlertDescription } from './ui/alert';
import { Separator } from './ui/separator';
import { CheckCircle, AlertCircle, Terminal, Copy, ExternalLink, Rocket, Database, Zap } from 'lucide-react';
import { toast } from 'sonner';
import { projectId, publicAnonKey } from '../utils/supabase/info';

interface BackendDeploymentGuideProps {
  onNavigate: (page: string) => void;
}

export function BackendDeploymentGuide({ onNavigate }: BackendDeploymentGuideProps) {
  const [backendStatus, setBackendStatus] = useState<'checking' | 'offline' | 'online'>('checking');
  const [deploymentStep, setDeploymentStep] = useState(0);

  const API_BASE_URL = `https://${projectId}.supabase.co/functions/v1/make-server-f52ee635`;

  useEffect(() => {
    checkBackendStatus();
  }, []);

  const checkBackendStatus = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/health`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${publicAnonKey}`
        },
        signal: AbortSignal.timeout(5000)
      });

      if (response.ok) {
        setBackendStatus('online');
        toast.success('Backend is online and ready!');
      } else {
        setBackendStatus('offline');
      }
    } catch (error) {
      setBackendStatus('offline');
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success('Copied to clipboard!');
  };

  const deploymentSteps = [
    {
      title: "Verify Supabase CLI Installation",
      description: "Make sure you have the Supabase CLI installed",
      command: "supabase --version",
      details: [
        "If not installed, visit: https://supabase.com/docs/guides/cli",
        "Or install with: npm install -g supabase",
        "Login with: supabase login"
      ]
    },
    {
      title: "Navigate to Project Directory",
      description: "Open terminal in your SwasthVedha project root",
      command: "cd path/to/swasthvedha-project",
      details: [
        "Make sure you're in the directory containing the supabase/ folder",
        "Verify with: ls -la (should see supabase/ directory)"
      ]
    },
    {
      title: "Deploy the Edge Function",
      description: "Deploy the server function to Supabase",
      command: "supabase functions deploy server",
      details: [
        "This will deploy the backend API with all AI features",
        "May take 30-60 seconds to complete",
        "Watch for success confirmation message"
      ]
    },
    {
      title: "Verify Deployment",
      description: "Test the deployed backend",
      command: `curl -X GET "${API_BASE_URL}/health"`,
      details: [
        "Should return status: 'healthy'",
        "Or use the test button below to verify"
      ]
    }
  ];

  const quickCommands = [
    {
      title: "Complete Deployment",
      description: "Run all deployment commands",
      commands: [
        "supabase login",
        "supabase functions deploy server"
      ]
    }
  ];

  return (
    <div className="min-h-screen w-full ayur-gradient">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-green-500 rounded-2xl flex items-center justify-center">
              <Rocket className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Backend Deployment Guide</h1>
              <p className="text-gray-600 dark:text-gray-400">Deploy SwasthVedha Edge Functions to enable AI features</p>
            </div>
          </div>

          {/* Status Banner */}
          <Alert className={`mb-6 ${backendStatus === 'online' ? 'border-green-500' : 'border-orange-500'}`}>
            <div className="flex items-center gap-2">
              {backendStatus === 'checking' && <AlertCircle className="w-4 h-4 animate-spin" />}
              {backendStatus === 'offline' && <AlertCircle className="w-4 h-4 text-orange-500" />}
              {backendStatus === 'online' && <CheckCircle className="w-4 h-4 text-green-500" />}
              <AlertDescription>
                <strong>Backend Status: </strong>
                {backendStatus === 'checking' && 'Checking connection...'}
                {backendStatus === 'offline' && 'Offline - Deployment Required'}
                {backendStatus === 'online' && 'Online and Ready! 🎉'}
              </AlertDescription>
            </div>
          </Alert>

          <div className="flex gap-4 mb-6">
            <Button onClick={checkBackendStatus} variant="outline">
              <Zap className="w-4 h-4 mr-2" />
              Test Connection
            </Button>
            <Button onClick={() => onNavigate('auth-test')} variant="outline">
              <Database className="w-4 h-4 mr-2" />
              View Diagnostics
            </Button>
          </div>
        </div>

        {backendStatus === 'offline' && (
          <>
            {/* Quick Deploy Section */}
            <Card className="ayur-glass-card mb-6 border-orange-200">
              <CardHeader>
                <CardTitle className="text-orange-800 dark:text-orange-300 flex items-center gap-2">
                  <Terminal className="w-5 h-5" />
                  Quick Deploy
                </CardTitle>
                <CardDescription>
                  Run these commands in your terminal to deploy the backend
                </CardDescription>
              </CardHeader>
              <CardContent>
                {quickCommands.map((item, index) => (
                  <div key={index} className="space-y-3">
                    <h4 className="font-medium text-gray-900 dark:text-white">{item.title}</h4>
                    <div className="space-y-2">
                      {item.commands.map((command, cmdIndex) => (
                        <div key={cmdIndex} className="flex items-center gap-2">
                          <code className="flex-1 bg-gray-100 dark:bg-gray-800 px-3 py-2 rounded-lg text-sm font-mono">
                            {command}
                          </code>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => copyToClipboard(command)}
                          >
                            <Copy className="w-4 h-4" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
                
                <Separator className="my-4" />
                
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  <p className="font-medium mb-2">After deployment:</p>
                  <ul className="list-disc list-inside space-y-1">
                    <li>AI symptom analysis will be enabled</li>
                    <li>Data persistence will work properly</li>
                    <li>All backend features will be available</li>
                    <li>Rate limiting and security features will be active</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* Detailed Steps */}
            <Card className="ayur-glass-card">
              <CardHeader>
                <CardTitle>Detailed Deployment Steps</CardTitle>
                <CardDescription>
                  Follow these steps if you need more guidance
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {deploymentSteps.map((step, index) => (
                    <div key={index} className="space-y-3">
                      <div className="flex items-start gap-3">
                        <Badge 
                          variant={deploymentStep >= index ? "default" : "secondary"}
                          className="mt-1"
                        >
                          {index + 1}
                        </Badge>
                        <div className="flex-1">
                          <h4 className="font-medium text-gray-900 dark:text-white mb-1">
                            {step.title}
                          </h4>
                          <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                            {step.description}
                          </p>
                          
                          {step.command && (
                            <div className="flex items-center gap-2 mb-3">
                              <code className="flex-1 bg-gray-100 dark:bg-gray-800 px-3 py-2 rounded-lg text-sm font-mono">
                                {step.command}
                              </code>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => copyToClipboard(step.command)}
                              >
                                <Copy className="w-4 h-4" />
                              </Button>
                            </div>
                          )}
                          
                          <div className="text-xs text-gray-500 dark:text-gray-500">
                            {step.details.map((detail, detailIndex) => (
                              <div key={detailIndex} className="flex items-start gap-2">
                                <span>•</span>
                                <span>{detail}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                      
                      {index < deploymentSteps.length - 1 && (
                        <Separator className="my-4" />
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </>
        )}

        {backendStatus === 'online' && (
          <Card className="ayur-glass-card border-green-200">
            <CardHeader>
              <CardTitle className="text-green-800 dark:text-green-300 flex items-center gap-2">
                <CheckCircle className="w-5 h-5" />
                Backend Successfully Deployed!
              </CardTitle>
              <CardDescription>
                All AI features and data persistence are now enabled
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <h4 className="font-medium text-green-800 dark:text-green-300 mb-2">
                    🧠 AI Features Enabled
                  </h4>
                  <ul className="text-sm text-green-700 dark:text-green-400 space-y-1">
                    <li>• Symptom analysis with OpenAI</li>
                    <li>• Constitution assessment</li>
                    <li>• Personalized wellness plans</li>
                    <li>• Ayurvedic advice chat</li>
                  </ul>
                </div>
                <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <h4 className="font-medium text-blue-800 dark:text-blue-300 mb-2">
                    💾 Data Persistence Active
                  </h4>
                  <ul className="text-sm text-blue-700 dark:text-blue-400 space-y-1">
                    <li>• User profiles and preferences</li>
                    <li>• Health scan history</li>
                    <li>• Wellness tracking data</li>
                    <li>• Forum posts and interactions</li>
                  </ul>
                </div>
              </div>
              
              <div className="flex gap-3">
                <Button onClick={() => onNavigate('dashboard')} className="bg-green-600 hover:bg-green-700">
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Go to Dashboard
                </Button>
                <Button onClick={() => onNavigate('scan')} variant="outline">
                  Try AI Scan
                </Button>
                <Button onClick={() => onNavigate('ai-chat')} variant="outline">
                  Test AI Chat
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Additional Resources */}
        <Card className="ayur-glass-card mt-6">
          <CardHeader>
            <CardTitle>Additional Resources</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Button variant="outline" className="h-auto p-4 flex flex-col items-start">
                <ExternalLink className="w-5 h-5 mb-2" />
                <div className="text-left">
                  <div className="font-medium">Supabase CLI Docs</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    Installation and usage guide
                  </div>
                </div>
              </Button>
              
              <Button 
                variant="outline" 
                className="h-auto p-4 flex flex-col items-start"
                onClick={() => onNavigate('auth-test')}
              >
                <Database className="w-5 h-5 mb-2" />
                <div className="text-left">
                  <div className="font-medium">Backend Diagnostics</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    View detailed status
                  </div>
                </div>
              </Button>
              
              <Button 
                variant="outline" 
                className="h-auto p-4 flex flex-col items-start"
                onClick={() => onNavigate('settings')}
              >
                <Zap className="w-5 h-5 mb-2" />
                <div className="text-left">
                  <div className="font-medium">App Settings</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    Configure preferences
                  </div>
                </div>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}