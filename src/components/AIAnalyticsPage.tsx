import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Brain, 
  TrendingUp, 
  Users, 
  MessageCircle, 
  Scan, 
  Activity,
  Sparkles,
  Heart,
  Leaf,
  BarChart3,
  PieChart,
  ArrowLeft
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Sidebar } from './Sidebar';
import { useLanguage } from '../utils/i18n/context';

type AIAnalyticsPageProps = {
  onNavigate: (page: string) => void;
  user: any;
  onLogout: () => void;
};

interface AIUsageStats {
  totalScans: number;
  chatInteractions: number;
  recommendationsGenerated: number;
  userSatisfaction: number;
  avgResponseTime: number;
  topQueries: Array<{ query: string; count: number }>;
}

export function AIAnalyticsPage({ onNavigate, user, onLogout }: AIAnalyticsPageProps) {
  const { t } = useLanguage();
  const [stats, setStats] = useState<AIUsageStats>({
    totalScans: 0,
    chatInteractions: 0,
    recommendationsGenerated: 0,
    userSatisfaction: 0,
    avgResponseTime: 0,
    topQueries: []
  });

  useEffect(() => {
    loadAIAnalytics();
  }, []);

  const loadAIAnalytics = () => {
    // Load AI usage statistics from localStorage
    const scanHistory = JSON.parse(localStorage.getItem('ayurveda_scan_history') || '[]');
    const chatHistory = JSON.parse(localStorage.getItem('swasthvedha_chat_history') || '[]');
    const profileData = JSON.parse(localStorage.getItem('swasthvedha_profile') || '{}');
    
    // Calculate analytics
    const totalScans = scanHistory.length;
    const chatInteractions = chatHistory.length;
    const recommendationsGenerated = totalScans + Math.floor(chatInteractions * 0.7);
    const userSatisfaction = 4.2; // Mock satisfaction score
    const avgResponseTime = 1.8; // seconds
    
    // Extract top queries from chat history
    const queryMap = new Map();
    chatHistory.forEach((msg: any) => {
      if (!msg.isBot && msg.text) {
        const key = msg.text.toLowerCase().substring(0, 50);
        queryMap.set(key, (queryMap.get(key) || 0) + 1);
      }
    });
    
    const topQueries = Array.from(queryMap.entries())
      .map(([query, count]) => ({ query, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);

    setStats({
      totalScans,
      chatInteractions,
      recommendationsGenerated,
      userSatisfaction,
      avgResponseTime,
      topQueries
    });
  };

  const statCards = [
    {
      title: 'AI Scans Performed',
      value: stats.totalScans.toString(),
      icon: Scan,
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-100 dark:bg-emerald-900/20',
      change: '+12%'
    },
    {
      title: 'Chat Interactions',
      value: stats.chatInteractions.toString(),
      icon: MessageCircle,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100 dark:bg-blue-900/20',
      change: '+8%'
    },
    {
      title: 'AI Recommendations',
      value: stats.recommendationsGenerated.toString(),
      icon: Brain,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100 dark:bg-purple-900/20',
      change: '+15%'
    },
    {
      title: 'Avg Response Time',
      value: `${stats.avgResponseTime}s`,
      icon: Activity,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100 dark:bg-orange-900/20',
      change: '-5%'
    }
  ];

  return (
    <div className="min-h-screen w-full ayur-gradient flex">
      <Sidebar 
        onNavigate={onNavigate} 
        currentPage="ai-analytics"
        user={user}
        onLogout={onLogout}
      />
      
      <div className="flex-1 ml-64 p-8 overflow-auto">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <div className="flex items-center gap-4 mb-6">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onNavigate('dashboard')}
                className="flex items-center gap-2"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to Dashboard
              </Button>
            </div>
            
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-2xl">
                <Brain className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                  AI Analytics Dashboard
                </h1>
                <p className="text-gray-600 dark:text-gray-400">
                  Monitor your AI-powered health insights and interactions
                </p>
              </div>
            </div>
          </motion.div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {statCards.map((stat, index) => (
              <motion.div
                key={stat.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="ayur-glass-card">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                          {stat.title}
                        </p>
                        <div className="flex items-center gap-2">
                          <p className="text-2xl font-bold text-gray-900 dark:text-white">
                            {stat.value}
                          </p>
                          <Badge className="text-xs bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400">
                            {stat.change}
                          </Badge>
                        </div>
                      </div>
                      <div className={`p-3 rounded-xl ${stat.bgColor}`}>
                        <stat.icon className={`h-6 w-6 ${stat.color}`} />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Analytics Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            {/* User Satisfaction */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Card className="ayur-glass-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Heart className="h-5 w-5 text-pink-600" />
                    User Satisfaction
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center mb-4">
                    <div className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
                      {stats.userSatisfaction}/5.0
                    </div>
                    <div className="flex items-center justify-center gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <div
                          key={star}
                          className={`w-6 h-6 ${
                            star <= Math.floor(stats.userSatisfaction)
                              ? 'text-yellow-400'
                              : 'text-gray-300 dark:text-gray-600'
                          }`}
                        >
                          ⭐
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Accuracy</span>
                      <span>92%</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div className="bg-green-500 h-2 rounded-full" style={{ width: '92%' }}></div>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Helpfulness</span>
                      <span>88%</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div className="bg-blue-500 h-2 rounded-full" style={{ width: '88%' }}></div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Top Queries */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
            >
              <Card className="ayur-glass-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-indigo-600" />
                    Top AI Queries
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {stats.topQueries.length > 0 ? (
                      stats.topQueries.map((query, index) => (
                        <div key={index} className="flex items-center justify-between">
                          <div className="flex-1">
                            <p className="text-sm text-gray-900 dark:text-white truncate">
                              {query.query}
                            </p>
                          </div>
                          <Badge className="ml-2 bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300">
                            {query.count}
                          </Badge>
                        </div>
                      ))
                    ) : (
                      <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                        <Brain className="h-12 w-12 mx-auto mb-4 opacity-50" />
                        <p>No queries yet. Start chatting with the AI assistant!</p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* AI Features Overview */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <Card className="ayur-glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-purple-600" />
                  AI Features Status
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Scan className="h-8 w-8 text-green-600" />
                    </div>
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                      Health Scanning
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                      AI-powered symptom analysis and Ayurvedic recommendations
                    </p>
                    <Badge className="bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400">
                      Active
                    </Badge>
                  </div>

                  <div className="text-center">
                    <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center mx-auto mb-3">
                      <MessageCircle className="h-8 w-8 text-blue-600" />
                    </div>
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                      Chat Assistant
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                      24/7 Ayurvedic health guidance and wellness tips
                    </p>
                    <Badge className="bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400">
                      Active
                    </Badge>
                  </div>

                  <div className="text-center">
                    <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900/20 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Leaf className="h-8 w-8 text-purple-600" />
                    </div>
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                      Personalized Recommendations
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                      Custom wellness plans based on your dosha and health profile
                    </p>
                    <Badge className="bg-purple-100 text-purple-700 dark:bg-purple-900/20 dark:text-purple-400">
                      Active
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}