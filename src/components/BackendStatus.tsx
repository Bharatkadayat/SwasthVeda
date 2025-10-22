import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { CheckCircle, XCircle, Loader, Server, AlertTriangle, Wifi } from 'lucide-react';
import { projectId } from '../utils/supabase/info';

interface BackendStatusProps {
  showDetails?: boolean;
}

interface StatusResult {
  endpoint: string;
  status: 'checking' | 'success' | 'error';
  message?: string;
  data?: any;
  timing?: number;
}

export function BackendStatus({ showDetails = false }: BackendStatusProps) {
  const [results, setResults] = useState<StatusResult[]>([]);
  const [overallStatus, setOverallStatus] = useState<'checking' | 'healthy' | 'degraded' | 'down'>('checking');

  const API_BASE_URL = `https://${projectId}.supabase.co/functions/v1/make-server-f52ee635`;

  const updateResult = (endpoint: string, update: Partial<StatusResult>) => {
    setResults(prev => prev.map(result => 
      result.endpoint === endpoint ? { ...result, ...update } : result
    ));
  };

  const checkBackendStatus = async () => {
    const endpoints = [
      { path: '', name: 'Root Endpoint' },
      { path: '/ping', name: 'Ping Test' },
      { path: '/health', name: 'Health Check' },
      { path: '/status', name: 'Status API' },
      { path: '/test', name: 'Test Endpoint' }
    ];

    // Initialize results
    setResults(endpoints.map(ep => ({
      endpoint: ep.name,
      status: 'checking' as const
    })));
    setOverallStatus('checking');

    let successCount = 0;
    let totalCount = endpoints.length;

    for (const endpoint of endpoints) {
      const startTime = Date.now();
      
      try {
        console.log(`Checking ${endpoint.name} at: ${API_BASE_URL}${endpoint.path}`);
        
        const response = await fetch(`${API_BASE_URL}${endpoint.path}`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
          signal: AbortSignal.timeout(10000)
        });

        const timing = Date.now() - startTime;
        
        if (response.ok) {
          const data = await response.json();
          updateResult(endpoint.name, {
            status: 'success',
            message: `Response: ${response.status} (${timing}ms)`,
            data,
            timing
          });
          successCount++;
          console.log(`✅ ${endpoint.name} success:`, data);
        } else {
          const errorText = await response.text();
          updateResult(endpoint.name, {
            status: 'error',
            message: `HTTP ${response.status}: ${response.statusText}`,
            data: { error: errorText },
            timing
          });
          console.error(`❌ ${endpoint.name} failed:`, response.status, errorText);
        }
      } catch (error) {
        const timing = Date.now() - startTime;
        updateResult(endpoint.name, {
          status: 'error',
          message: error.name === 'AbortError' ? 'Timeout' : error.message,
          data: { error: error.message },
          timing
        });
        console.error(`❌ ${endpoint.name} error:`, error);
      }
    }

    // Determine overall status
    if (successCount === totalCount) {
      setOverallStatus('healthy');
    } else if (successCount > 0) {
      setOverallStatus('degraded');
    } else {
      setOverallStatus('down');
    }
  };

  useEffect(() => {
    checkBackendStatus();
  }, []);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'success':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'error':
        return <XCircle className="h-4 w-4 text-red-500" />;
      case 'checking':
        return <Loader className="h-4 w-4 text-blue-500 animate-spin" />;
      default:
        return <div className="h-4 w-4 rounded-full bg-gray-300" />;
    }
  };

  const getOverallStatusColor = () => {
    switch (overallStatus) {
      case 'healthy':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
      case 'degraded':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300';
      case 'down':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300';
      default:
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300';
    }
  };

  const getOverallStatusText = () => {
    switch (overallStatus) {
      case 'healthy':
        return 'All Systems Operational';
      case 'degraded':
        return 'Partial Service Available';
      case 'down':
        return 'Service Unavailable';
      default:
        return 'Checking Status...';
    }
  };

  if (!showDetails) {
    // Compact status indicator
    return (
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-1">
          {overallStatus === 'checking' ? (
            <Loader className="h-4 w-4 text-blue-500 animate-spin" />
          ) : overallStatus === 'healthy' ? (
            <Server className="h-4 w-4 text-green-500" />
          ) : (
            <AlertTriangle className="h-4 w-4 text-red-500" />
          )}
          <Badge variant="outline" className={getOverallStatusColor()}>
            {getOverallStatusText()}
          </Badge>
        </div>
      </div>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Server className="h-5 w-5" />
          Backend Service Status
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Overall Status */}
        <div className="flex items-center justify-between p-3 rounded-lg bg-gray-50 dark:bg-gray-800">
          <div className="flex items-center gap-2">
            <Wifi className="h-5 w-5" />
            <span className="font-medium">Overall Status</span>
          </div>
          <Badge className={getOverallStatusColor()}>
            {getOverallStatusText()}
          </Badge>
        </div>

        {/* Endpoint Details */}
        <div className="space-y-2">
          <h4 className="font-medium text-sm text-gray-700 dark:text-gray-300">Endpoint Health</h4>
          {results.map((result, index) => (
            <div key={index} className="flex items-center justify-between p-2 rounded bg-gray-50 dark:bg-gray-800">
              <div className="flex items-center gap-2">
                {getStatusIcon(result.status)}
                <span className="text-sm">{result.endpoint}</span>
              </div>
              <div className="text-right">
                <div className="text-xs text-gray-500">
                  {result.message}
                </div>
                {result.timing && (
                  <div className="text-xs text-gray-400">
                    {result.timing}ms
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Backend Info */}
        <div className="space-y-1 text-xs text-gray-500 dark:text-gray-400 border-t pt-3">
          <div>Project: <code>{projectId}</code></div>
          <div>Base URL: <code>{API_BASE_URL}</code></div>
          <div>Region: Supabase Edge Functions</div>
        </div>

        {/* Refresh Button */}
        <Button 
          onClick={checkBackendStatus} 
          disabled={overallStatus === 'checking'}
          size="sm" 
          variant="outline" 
          className="w-full"
        >
          {overallStatus === 'checking' ? (
            <Loader className="h-4 w-4 mr-2 animate-spin" />
          ) : (
            'Refresh Status'
          )}
        </Button>
      </CardContent>
    </Card>
  );
}