import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ChevronDown, ChevronUp, Copy, ExternalLink, Terminal, FileCode, Zap } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

export function DeploymentGuide() {
  const [expandedSection, setExpandedSection] = useState<string | null>(null);

  const toggleSection = (section: string) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    toast.success(`${label} copied to clipboard`);
  };

  const deploymentSteps = [
    {
      id: 'cli-setup',
      title: 'Supabase CLI Setup',
      description: 'Install and configure the Supabase CLI',
      commands: [
        'npm install -g supabase',
        'supabase login',
        'supabase init',
        'supabase link --project-ref cuchubtxoolcgywsafps'
      ]
    },
    {
      id: 'deploy-function',
      title: 'Deploy Edge Function',
      description: 'Deploy the fixed server function to Supabase',
      commands: [
        'supabase functions deploy server'
      ]
    },
    {
      id: 'verify-deployment',
      title: 'Verify Deployment',
      description: 'Test the deployed function endpoints',
      commands: [
        'curl https://cuchubtxoolcgywsafps.supabase.co/functions/v1/make-server-f52ee635/health',
        'curl https://cuchubtxoolcgywsafps.supabase.co/functions/v1/make-server-f52ee635/test'
      ]
    }
  ];

  const quickFixes = [
    {
      issue: '401 Authorization Errors',
      solution: 'Public endpoints requiring auth',
      fix: 'Server needs redeployment with fixed route ordering'
    },
    {
      issue: 'Network/Fetch Errors',
      solution: 'CORS or connectivity issues',
      fix: 'Edge Function may not be deployed or accessible'
    },
    {
      issue: 'Timeout Errors',
      solution: 'Function taking too long to respond',
      fix: 'Cold start or deployment in progress'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Status Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="h-5 w-5 text-orange-500" />
            Backend Deployment Status
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-3 rounded bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800">
              <div className="font-medium text-red-800 dark:text-red-200 text-sm">Current Status</div>
              <div className="text-red-600 dark:text-red-400 text-xs mt-1">
                Edge Function needs redeployment
              </div>
            </div>
            <div className="p-3 rounded bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800">
              <div className="font-medium text-green-800 dark:text-green-200 text-sm">Code Status</div>
              <div className="text-green-600 dark:text-green-400 text-xs mt-1">
                Server fixes ready for deployment
              </div>
            </div>
            <div className="p-3 rounded bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
              <div className="font-medium text-blue-800 dark:text-blue-200 text-sm">App Status</div>
              <div className="text-blue-600 dark:text-blue-400 text-xs mt-1">
                Working in frontend-only mode
              </div>
            </div>
          </div>
          
          <div className="mt-4 p-3 bg-orange-50 dark:bg-orange-900/20 rounded border border-orange-200 dark:border-orange-800">
            <div className="flex items-start gap-2">
              <Terminal className="h-4 w-4 text-orange-500 mt-0.5 flex-shrink-0" />
              <div className="text-sm">
                <div className="font-medium text-orange-800 dark:text-orange-200">Action Required</div>
                <div className="text-orange-700 dark:text-orange-300 text-xs mt-1">
                  The Supabase Edge Function needs to be redeployed with the latest server fixes to resolve 401 errors on public endpoints.
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Reference */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileCode className="h-5 w-5" />
            Quick Reference
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div>
              <div className="font-medium mb-2">Project Details</div>
              <div className="space-y-1 text-gray-600 dark:text-gray-400">
                <div>Project ID: <code className="bg-gray-100 dark:bg-gray-800 px-1 rounded">cuchubtxoolcgywsafps</code></div>
                <div>Function Name: <code className="bg-gray-100 dark:bg-gray-800 px-1 rounded">server</code></div>
                <div>Base URL: <code className="bg-gray-100 dark:bg-gray-800 px-1 rounded">make-server-f52ee635</code></div>
              </div>
            </div>
            <div>
              <div className="font-medium mb-2">Fixed Issues</div>
              <div className="space-y-1 text-gray-600 dark:text-gray-400">
                <div>✅ Public endpoint authentication</div>
                <div>✅ CORS configuration</div>
                <div>✅ Route ordering and middleware</div>
                <div>✅ Error handling and logging</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Deployment Steps */}
      <Card>
        <CardHeader>
          <CardTitle>Deployment Steps</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {deploymentSteps.map((step) => (
            <div key={step.id} className="border rounded-lg">
              <button
                onClick={() => toggleSection(step.id)}
                className="w-full p-3 text-left flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg"
              >
                <div>
                  <div className="font-medium text-sm">{step.title}</div>
                  <div className="text-xs text-gray-600 dark:text-gray-400 mt-1">{step.description}</div>
                </div>
                {expandedSection === step.id ? (
                  <ChevronUp className="h-4 w-4" />
                ) : (
                  <ChevronDown className="h-4 w-4" />
                )}
              </button>
              
              {expandedSection === step.id && (
                <div className="px-3 pb-3 space-y-2">
                  {step.commands.map((command, index) => (
                    <div key={index} className="flex items-center gap-2 p-2 bg-gray-100 dark:bg-gray-800 rounded text-xs font-mono">
                      <code className="flex-1">{command}</code>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => copyToClipboard(command, 'Command')}
                        className="h-6 w-6 p-0"
                      >
                        <Copy className="h-3 w-3" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Quick Fixes */}
      <Card>
        <CardHeader>
          <CardTitle>Common Issues & Solutions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {quickFixes.map((item, index) => (
              <div key={index} className="p-3 border rounded-lg">
                <div className="flex items-start justify-between mb-2">
                  <div className="font-medium text-sm text-red-600 dark:text-red-400">{item.issue}</div>
                  <Badge variant="outline" className="text-xs">Current</Badge>
                </div>
                <div className="text-xs text-gray-600 dark:text-gray-400 mb-2">{item.solution}</div>
                <div className="text-xs text-green-600 dark:text-green-400">
                  <strong>Fix:</strong> {item.fix}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* External Links */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ExternalLink className="h-5 w-5" />
            Helpful Resources
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
            <a
              href="https://supabase.com/docs/guides/functions"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
            >
              <div className="font-medium">Supabase Edge Functions Docs</div>
              <div className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                Official documentation for deploying functions
              </div>
            </a>
            <a
              href="https://supabase.com/docs/reference/cli"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
            >
              <div className="font-medium">Supabase CLI Reference</div>
              <div className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                Command-line interface documentation
              </div>
            </a>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}