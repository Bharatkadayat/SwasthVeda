import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Brain, 
  Sparkles, 
  TrendingUp, 
  Clock, 
  CheckCircle,
  MessageSquare,
  Target,
  Calendar,
  ArrowRight
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';

type AIHealthWidgetProps = {
  onNavigate: (page: string) => void;
  user: any;
};

interface HealthInsight {
  type: 'recommendation' | 'reminder' | 'achievement' | 'suggestion';
  title: string;
  description: string;
  action?: string;
  actionPage?: string;
  priority: 'high' | 'medium' | 'low';
}

interface AIUsageStats {
  totalInteractions: number;
  lastInteraction: string;
  topFeature: string;
  weeklyGrowth: number;
}

export function AIHealthWidget({ onNavigate, user }: AIHealthWidgetProps) {
  const [insights, setInsights] = useState<HealthInsight[]>([]);
  const [aiStats, setAiStats] = useState<AIUsageStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAIInsights();
    loadAIStats();
  }, []);

  const loadAIInsights = () => {
    // Generate contextual insights based on user data
    const currentHour = new Date().getHours();
    const welcomeInsights: HealthInsight[] = [];

    // Time-based recommendations
    if (currentHour >= 6 && currentHour <= 9) {
      welcomeInsights.push({
        type: 'recommendation',
        title: 'Morning Wellness Routine',
        description: 'Start your day with warm water and lemon to boost digestion',
        action: 'View Wellness Plan',
        actionPage: 'wellness-plan',
        priority: 'high'
      });
    } else if (currentHour >= 12 && currentHour <= 14) {
      welcomeInsights.push({
        type: 'reminder',
        title: 'Mindful Lunch Time',
        description: 'Remember to eat your largest meal during peak digestive time',
        priority: 'medium'
      });
    } else if (currentHour >= 18 && currentHour <= 20) {
      welcomeInsights.push({
        type: 'suggestion',
        title: 'Evening Wind Down',
        description: 'Consider a light dinner and prepare for restful sleep',
        action: 'Get Suggestions',
        actionPage: 'ai-chat',
        priority: 'medium'
      });
    }

    // Check for dosha assessment
    const doshaResult = localStorage.getItem('dosha_assessment_result');
    if (!doshaResult) {
      welcomeInsights.push({
        type: 'suggestion',
        title: 'Discover Your Constitution',
        description: 'Take our AI-powered dosha assessment to get personalized recommendations',
        action: 'Take Assessment',
        actionPage: 'dosha-assessment',
        priority: 'high'
      });
    } else {
      const result = JSON.parse(doshaResult);
      welcomeInsights.push({
        type: 'achievement',
        title: `${result.primaryDosha} Constitution Identified`,
        description: 'Your personalized wellness plan is ready based on your dosha',
        action: 'View Plan',
        actionPage: 'wellness-plan',
        priority: 'medium'
      });
    }

    // Check wellness plan progress
    const todaysTasks = localStorage.getItem(`daily_tasks_${new Date().toDateString()}`);
    if (todaysTasks) {
      const tasks = JSON.parse(todaysTasks);
      const completed = tasks.filter((t: any) => t.completed).length;
      const total = tasks.length;
      const percentage = Math.round((completed / total) * 100);
      
      if (percentage < 30) {
        welcomeInsights.push({
          type: 'reminder',
          title: 'Daily Progress',
          description: `You've completed ${completed} of ${total} wellness tasks today`,
          action: 'Continue',
          actionPage: 'wellness-plan',
          priority: 'medium'
        });
      } else if (percentage >= 80) {
        welcomeInsights.push({
          type: 'achievement',
          title: 'Excellent Progress!',
          description: `Amazing! You've completed ${percentage}% of today's wellness goals`,
          priority: 'high'
        });
      }
    }

    // AI feature suggestions
    const analyticsData = localStorage.getItem('ai_analytics');
    if (!analyticsData || JSON.parse(analyticsData).totalInteractions < 5) {
      welcomeInsights.push({
        type: 'suggestion',
        title: 'Explore AI Features',
        description: 'Discover personalized health insights with our AI assistant',
        action: 'Chat with AI',
        actionPage: 'ai-chat',
        priority: 'low'
      });
    }

    setInsights(welcomeInsights.slice(0, 3)); // Show top 3 insights
    setLoading(false);
  };

  const loadAIStats = () => {
    const analyticsData = localStorage.getItem('ai_analytics');
    if (analyticsData) {
      const data = JSON.parse(analyticsData);
      setAiStats({
        totalInteractions: data.totalInteractions || 0,
        lastInteraction: data.lastInteraction || 'Never',
        topFeature: data.topFeature || 'AI Chat',
        weeklyGrowth: data.weeklyGrowth || 0
      });
    } else {
      setAiStats({
        totalInteractions: 0,
        lastInteraction: 'Never',
        topFeature: 'None',
        weeklyGrowth: 0
      });
    }
  };

  const getInsightIcon = (type: string) => {
    switch (type) {
      case 'recommendation': return <Sparkles className="h-4 w-4 text-blue-500" />;
      case 'reminder': return <Clock className="h-4 w-4 text-orange-500" />;
      case 'achievement': return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'suggestion': return <Target className="h-4 w-4 text-purple-500" />;
      default: return <Brain className="h-4 w-4 text-gray-500" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'border-l-red-400 bg-red-50/50 dark:bg-red-900/10';
      case 'medium': return 'border-l-yellow-400 bg-yellow-50/50 dark:bg-yellow-900/10';
      case 'low': return 'border-l-blue-400 bg-blue-50/50 dark:bg-blue-900/10';
      default: return 'border-l-gray-400 bg-gray-50/50 dark:bg-gray-900/10';
    }
  };

  if (loading) {
    return (
      <Card className="backdrop-blur-md bg-white/30 dark:bg-gray-800/30 border border-white/20 shadow-xl">
        <CardContent className="p-6">
          <div className="animate-pulse space-y-4">
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2"></div>
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-2/3"></div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* AI Health Insights */}
      <Card className="backdrop-blur-md bg-gradient-to-r from-blue-50/30 to-purple-50/30 dark:from-blue-900/20 dark:to-purple-900/20 border border-blue-200/20 dark:border-blue-700/20 shadow-xl">
        <CardHeader>
          <CardTitle className="flex items-center text-gray-900 dark:text-white">
            <Brain className="h-5 w-5 mr-2 text-blue-600 dark:text-blue-400" />
            AI Health Insights
            <Badge variant="secondary" className="ml-2 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300">
              Personalized
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {insights.length > 0 ? (
            insights.map((insight, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`p-4 rounded-lg border-l-4 ${getPriorityColor(insight.priority)} backdrop-blur-sm`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3">
                    {getInsightIcon(insight.type)}
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900 dark:text-white mb-1">
                        {insight.title}
                      </h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {insight.description}
                      </p>
                    </div>
                  </div>
                  {insight.action && insight.actionPage && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onNavigate(insight.actionPage!)}
                      className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300"
                    >
                      {insight.action}
                      <ArrowRight className="h-3 w-3 ml-1" />
                    </Button>
                  )}
                </div>
              </motion.div>
            ))
          ) : (
            <div className="text-center py-6">
              <Brain className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500 dark:text-gray-400">
                No insights available. Start interacting with AI features to get personalized recommendations.
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* AI Usage Stats */}
      {aiStats && aiStats.totalInteractions > 0 && (
        <Card className="backdrop-blur-md bg-white/30 dark:bg-gray-800/30 border border-white/20 shadow-xl">
          <CardHeader>
            <CardTitle className="flex items-center text-gray-900 dark:text-white">
              <TrendingUp className="h-5 w-5 mr-2 text-green-600 dark:text-green-400" />
              AI Usage Summary
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                  {aiStats.totalInteractions}
                </div>
                <p className="text-xs text-gray-600 dark:text-gray-400">
                  Total Interactions
                </p>
              </div>
              <div className="text-center">
                <div className="text-lg font-semibold text-purple-600 dark:text-purple-400">
                  {aiStats.topFeature}
                </div>
                <p className="text-xs text-gray-600 dark:text-gray-400">
                  Most Used Feature
                </p>
              </div>
            </div>
            
            <div className="mt-4 flex justify-center">
              <Button
                variant="outline"
                size="sm"
                onClick={() => onNavigate('ai-analytics')}
                className="bg-white/50 dark:bg-gray-800/50 border-white/30"
              >
                <MessageSquare className="h-4 w-4 mr-2" />
                View Full Analytics
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Quick AI Actions */}
      <Card className="backdrop-blur-md bg-white/30 dark:bg-gray-800/30 border border-white/20 shadow-xl">
        <CardHeader>
          <CardTitle className="text-gray-900 dark:text-white">Quick AI Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-3">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onNavigate('ai-chat')}
              className="bg-white/50 dark:bg-gray-800/50 border-white/30 justify-start"
            >
              <MessageSquare className="h-4 w-4 mr-2" />
              Ask AI
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onNavigate('dosha-assessment')}
              className="bg-white/50 dark:bg-gray-800/50 border-white/30 justify-start"
            >
              <Target className="h-4 w-4 mr-2" />
              Assessment
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onNavigate('wellness-plan')}
              className="bg-white/50 dark:bg-gray-800/50 border-white/30 justify-start"
            >
              <Calendar className="h-4 w-4 mr-2" />
              Wellness Plan
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onNavigate('ai-analytics')}
              className="bg-white/50 dark:bg-gray-800/50 border-white/30 justify-start"
            >
              <TrendingUp className="h-4 w-4 mr-2" />
              Analytics
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}