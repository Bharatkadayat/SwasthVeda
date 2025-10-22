import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { AlertCircle, CheckCircle, XCircle, RefreshCw } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { projectId, publicAnonKey } from '../utils/supabase/info';

interface AIHealthData {
  google_ai: {
    available: boolean;
    working: boolean;
    error: string | null;
  };
  openai: {
    available: boolean;
    working: boolean;
    error: string | null;
  };
  overall_status: 'operational' | 'degraded' | 'offline' | 'no-api-keys';
  timestamp: string;
}

export function AIHealthStatus() {
  const [healthData, setHealthData] = useState<AIHealthData | null>(null);
  const [loading, setLoading] = useState(true);
  const [lastCheck, setLastCheck] = useState<Date | null>(null);

  const fetchHealthData = async () => {
    setLoading(true);
    try {
      const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-f52ee635/ai-health`, {
        headers: {
          'Authorization': `Bearer ${publicAnonKey}`,
          'Content-Type': 'application/json',
        },
      });

      if (response.ok) {
        const data = await response.json();
        setHealthData(data);
        setLastCheck(new Date());
      } else {
        console.error('Failed to fetch AI health status');
      }
    } catch (error) {
      console.error('Error fetching AI health:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHealthData();
    // Auto-refresh every 5 minutes
    const interval = setInterval(fetchHealthData, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'operational':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'degraded':
        return <AlertCircle className="h-5 w-5 text-yellow-500" />;
      case 'offline':
        return <XCircle className="h-5 w-5 text-red-500" />;
      default:
        return <AlertCircle className="h-5 w-5 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'operational':
        return 'bg-green-500';
      case 'degraded':
        return 'bg-yellow-500';
      case 'offline':
        return 'bg-red-500';
      default:
        return 'bg-gray-500';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'operational':
        return 'All AI services operational';
      case 'degraded':
        return 'Some AI services unavailable';
      case 'offline':
        return 'AI services offline';
      case 'no-api-keys':
        return 'AI services not configured';
      default:
        return 'Unknown status';
    }
  };

  if (loading && !healthData) {
    return (
      <Card className="ayur-glass">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <RefreshCw className="h-5 w-5 animate-spin" />
            Checking AI Health...
          </CardTitle>
        </CardHeader>
      </Card>
    );
  }

  if (!healthData) {
    return (
      <Card className="ayur-glass">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-red-600">
            <XCircle className="h-5 w-5" />
            Cannot reach AI health endpoint
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Button onClick={fetchHealthData} variant="outline" size="sm">
            <RefreshCw className="h-4 w-4 mr-2" />
            Retry
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="ayur-glass">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {getStatusIcon(healthData.overall_status)}
            AI Service Health
          </div>
          <Button 
            onClick={fetchHealthData} 
            variant="ghost" 
            size="sm"
            disabled={loading}
          >
            <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
          </Button>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Overall Status */}
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium">Overall Status</span>
          <Badge 
            className={`${getStatusColor(healthData.overall_status)} text-white`}
          >
            {getStatusText(healthData.overall_status)}
          </Badge>
        </div>

        {/* Individual Services */}
        <div className="space-y-3">
          {/* Google AI */}
          <div className="flex items-center justify-between p-3 rounded-lg bg-background/50">
            <div>
              <div className="font-medium text-sm">Google AI (Gemini)</div>
              <div className="text-xs text-muted-foreground">
                Primary AI service
              </div>
            </div>
            <div className="text-right">
              {healthData.google_ai.available ? (
                healthData.google_ai.working ? (
                  <Badge className="bg-green-500 text-white">Working</Badge>
                ) : (
                  <Badge className="bg-red-500 text-white">Error</Badge>
                )
              ) : (
                <Badge variant="outline">Not Available</Badge>
              )}
              {healthData.google_ai.error && (
                <div className="text-xs text-red-600 mt-1 max-w-48 truncate">
                  {healthData.google_ai.error}
                </div>
              )}
            </div>
          </div>

          {/* OpenAI */}
          <div className="flex items-center justify-between p-3 rounded-lg bg-background/50">
            <div>
              <div className="font-medium text-sm">OpenAI (GPT)</div>
              <div className="text-xs text-muted-foreground">
                Fallback AI service
              </div>
            </div>
            <div className="text-right">
              {healthData.openai.available ? (
                healthData.openai.working ? (
                  <Badge className="bg-green-500 text-white">Working</Badge>
                ) : (
                  <Badge className="bg-red-500 text-white">Error</Badge>
                )
              ) : (
                <Badge variant="outline">Not Available</Badge>
              )}
              {healthData.openai.error && (
                <div className="text-xs text-red-600 mt-1 max-w-48 truncate">
                  {healthData.openai.error}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Last Check */}
        {lastCheck && (
          <div className="text-xs text-muted-foreground text-center pt-2 border-t">
            Last checked: {lastCheck.toLocaleTimeString()}
          </div>
        )}

        {/* Status Messages */}
        {healthData.overall_status === 'degraded' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-3 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-700 rounded-lg"
          >
            <div className="text-sm text-yellow-800 dark:text-yellow-300">
              💡 <strong>Fallback Active:</strong> Some AI features are using alternative responses while services recover.
            </div>
          </motion.div>
        )}

        {healthData.overall_status === 'offline' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-700 rounded-lg"
          >
            <div className="text-sm text-red-800 dark:text-red-300">
              ⚠️ <strong>AI Offline:</strong> Using knowledge base responses. Check API configuration or billing status.
            </div>
          </motion.div>
        )}

        {healthData.overall_status === 'operational' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-700 rounded-lg"
          >
            <div className="text-sm text-green-800 dark:text-green-300">
              ✅ <strong>All Systems Go:</strong> AI services are working perfectly!
            </div>
          </motion.div>
        )}
      </CardContent>
    </Card>
  );
}