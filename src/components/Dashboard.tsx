import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Activity, 
  Heart, 
  Calendar, 
  TrendingUp, 
  Search, 
  ShoppingBag, 
  BookOpen, 
  Plus,
  ArrowRight,
  Zap,
  Target,
  Award,
  Loader,
  AlertCircle,
  Palette,
  Brain,

  ClipboardList,
  MessageCircle
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { Sidebar } from './Sidebar';
import { AIHealthWidget } from './AIHealthWidget';
import { ImageWithFallback } from './figma/ImageWithFallback';

import { useLanguage } from '../utils/i18n/context';
import { toast } from 'sonner';

type DashboardProps = {
  onNavigate: (page: string) => void;
  user: any;
  onLogout: () => void;
};

export function Dashboard({ onNavigate, user, onLogout }: DashboardProps) {
  const { t, language } = useLanguage();
  const [healthData, setHealthData] = useState<any>(null);
  const [recentScans, setRecentScans] = useState<any[]>([]);
  const [recommendations, setRecommendations] = useState<any>(null);
  const [wellnessData, setWellnessData] = useState<any[]>([]);
  const [appointments, setAppointments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch all dashboard data
  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        setError(null);

        if (!user?.id) {
          setError('User authentication required');
          loadDemoData();
          return;
        }

        // Always load demo data for this frontend-only version
        loadDemoData();
        return;

      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [user?.id]);

  const calculateHealthMetrics = (wellness: any[], scans: any[]) => {
    // Calculate health score based on recent wellness data and scans
    let healthScore = 75; // Base score
    
    if (wellness.length > 0) {
      const recentWellness = wellness.slice(0, 7); // Last 7 days
      const avgSleep = recentWellness.reduce((sum, day) => sum + (day.sleep_hours || 7), 0) / recentWellness.length;
      const avgStress = recentWellness.reduce((sum, day) => sum + (day.stress_level || 3), 0) / recentWellness.length;
      const avgEnergy = recentWellness.reduce((sum, day) => sum + (day.energy_level || 3), 0) / recentWellness.length;
      
      // Adjust score based on metrics
      if (avgSleep >= 7) healthScore += 10;
      if (avgStress <= 2) healthScore += 5;
      if (avgEnergy >= 4) healthScore += 10;
    }

    // Calculate wellness streak
    let streak = 0;
    const today = new Date();
    for (let i = 0; i < wellness.length; i++) {
      const entryDate = new Date(wellness[i].date);
      const daysDiff = Math.floor((today.getTime() - entryDate.getTime()) / (1000 * 60 * 60 * 24));
      if (daysDiff === i) {
        streak++;
      } else {
        break;
      }
    }

    setHealthData({
      healthScore: Math.min(100, healthScore),
      activeTreatments: scans.filter(scan => scan.created_at > new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString()).length,
      wellnessStreak: streak,
      totalScans: scans.length,
      totalAppointments: appointments.length
    });
  };

  // Demo data fallback
  const loadDemoData = () => {
    // Demo scans
    setRecentScans([
      {
        id: 'demo_scan_1',
        scanType: 'skin_analysis',
        condition: 'healthy',
        confidence: 0.95,
        createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        recommendations: ['Continue current skincare routine', 'Stay hydrated']
      },
      {
        id: 'demo_scan_2',
        scanType: 'tongue_analysis',
        condition: 'slight_imbalance',
        confidence: 0.82,
        createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
        recommendations: ['Reduce spicy foods', 'Increase water intake']
      }
    ]);

    // Demo appointments
    setAppointments([
      {
        id: 'demo_apt_1',
        practitioner: 'Dr. Ayush Sharma',
        type: 'consultation',
        scheduledAt: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
        status: 'confirmed'
      }
    ]);

    // Demo wellness data
    const demoWellness = [];
    for (let i = 0; i < 7; i++) {
      demoWellness.push({
        id: `demo_wellness_${i}`,
        date: new Date(Date.now() - i * 24 * 60 * 60 * 1000).toISOString(),
        sleep_hours: 7 + Math.random() * 2,
        stress_level: Math.floor(Math.random() * 5) + 1,
        energy_level: Math.floor(Math.random() * 5) + 1,
        mood: Math.floor(Math.random() * 5) + 1
      });
    }
    setWellnessData(demoWellness);

    // Demo recommendations
    setRecommendations({
      id: 'demo_rec_1',
      type: 'daily_routine',
      title: 'Morning Routine Optimization',
      content: 'Start your day with warm water and lemon, followed by 10 minutes of pranayama.',
      confidence: 0.9,
      category: 'lifestyle'
    });

    // Calculate health metrics with demo data
    calculateHealthMetrics(demoWellness, []);
    
    toast.info('Demo data loaded - Running in pure frontend mode');
  };

  // Quick stats with real data
  const quickStats = [
    {
      title: 'Health Score',
      value: healthData?.healthScore?.toString() || '...',
      unit: '/100',
      icon: Heart,
      color: 'from-red-500 to-pink-500',
      change: '+5%',
      changeType: 'positive'
    },
    {
      title: 'Active Treatments',
      value: healthData?.activeTreatments?.toString() || '...',
      unit: 'ongoing',
      icon: Activity,
      color: 'from-blue-500 to-cyan-500',
      change: '+1',
      changeType: 'positive'
    },
    {
      title: 'Wellness Streak',
      value: healthData?.wellnessStreak?.toString() || '...',
      unit: 'days',
      icon: Target,
      color: 'from-green-500 to-emerald-500',
      change: `+${healthData?.wellnessStreak || 0}`,
      changeType: 'positive'
    },
    {
      title: 'Total Scans',
      value: healthData?.totalScans?.toString() || '...',
      unit: 'completed',
      icon: Zap,
      color: 'from-purple-500 to-indigo-500',
      change: '+2',
      changeType: 'positive'
    }
  ];

  // Real recent activity from backend data
  const recentActivity = [
    ...recentScans.slice(0, 3).map(scan => ({
      title: `${scan.scanType || scan.scan_type || 'Health'} Analysis Completed`,
      time: new Date(scan.createdAt || scan.created_at).toLocaleDateString(),
      type: 'scan',
      icon: Activity,
      color: 'text-blue-600'
    })),
    ...appointments.slice(0, 2).map(apt => ({
      title: `Appointment ${apt.status === 'scheduled' ? 'Scheduled' : 'Completed'}`,
      time: new Date(apt.scheduledAt || apt.date).toLocaleDateString(),
      type: 'appointment',
      icon: Calendar,
      color: 'text-green-600'
    })),
    ...wellnessData.slice(0, 2).map(wellness => ({
      title: 'Wellness Data Logged',
      time: new Date(wellness.date || wellness.created_at).toLocaleDateString(),
      type: 'wellness',
      icon: Heart,
      color: 'text-red-600'
    }))
  ].slice(0, 5);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 dark:from-gray-900 dark:via-green-900/20 dark:to-emerald-900/20">
        <Sidebar onNavigate={onNavigate} user={user} onLogout={onLogout} currentPage={''} />
        <div className="pl-64 transition-all duration-300">
          <div className="p-8">
            <div className="flex items-center justify-center min-h-screen">
              <div className="text-center">
                <Loader className="h-12 w-12 animate-spin text-green-600 mx-auto mb-4" />
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Loading Your Health Dashboard</h2>
                <p className="text-gray-600 dark:text-gray-400">Getting your personalized health insights...</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 dark:from-gray-900 dark:via-green-900/20 dark:to-emerald-900/20">
      <Sidebar onNavigate={onNavigate} user={user} onLogout={onLogout} currentPage={''} />
      
      <div className="pl-64 transition-all duration-300">
        <div className="p-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <motion.h1 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-4xl font-bold text-gray-900 dark:text-white mb-2"
              >
                {t('welcome')}, {user?.name || 'User'}! 🌿
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-gray-600 dark:text-gray-400"
              >
                {error ? (
                  <span className="text-red-600 dark:text-red-400 flex items-center gap-2">
                    <AlertCircle className="h-4 w-4" />
                    {error} - Some data may be limited
                  </span>
                ) : (
                  t('healthInsights')
                )}
              </motion.p>
            </div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="flex gap-3"
            >
              <Button 
                onClick={() => onNavigate('scan')}
                className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white"
              >
                <Plus className="h-4 w-4 mr-2" />
                {t('quickScan')}
              </Button>
              <Button 
                variant="outline" 
                onClick={() => onNavigate('appointments')}
                className="backdrop-blur-sm bg-white/50 dark:bg-gray-800/50 border-white/30"
              >
                <Calendar className="h-4 w-4 mr-2" />
                {t('bookAppointment')}
              </Button>
              {error && (
                <Button 
                  variant="destructive" 
                  onClick={() => onNavigate('debug')}
                  className="bg-red-500 hover:bg-red-600 text-white"
                >
                  🔧 Debug Issues
                </Button>
              )}
            </motion.div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {quickStats.map((stat, index) => (
              <motion.div
                key={stat.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                whileHover={{ y: -5 }}
              >
                <Card className="backdrop-blur-md bg-white/30 dark:bg-gray-800/30 border border-white/20 shadow-xl hover:shadow-2xl transition-all duration-300">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      {stat.title}
                    </CardTitle>
                    <div className={`p-2 rounded-lg bg-gradient-to-r ${stat.color}`}>
                      <stat.icon className="h-4 w-4 text-white" />
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-gray-900 dark:text-white">
                      {stat.value}<span className="text-sm font-normal text-gray-500">{stat.unit}</span>
                    </div>
                    <div className="flex items-center text-sm">
                      <Badge 
                        variant="secondary" 
                        className={`${stat.changeType === 'positive' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300' : 'bg-red-100 text-red-800'}`}
                      >
                        {stat.change}
                      </Badge>
                      <span className="text-gray-500 ml-2">from last week</span>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            {/* Recent Activity */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="lg:col-span-2"
            >
              <Card className="backdrop-blur-md bg-white/30 dark:bg-gray-800/30 border border-white/20 shadow-xl">
                <CardHeader>
                  <CardTitle className="flex items-center text-gray-900 dark:text-white">
                    <Activity className="h-5 w-5 mr-2 text-blue-600" />
                    Recent Activity
                    {recentActivity.length === 0 && (
                      <Badge variant="secondary" className="ml-2">No activity yet</Badge>
                    )}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {recentActivity.length > 0 ? (
                    <div className="space-y-4">
                      {recentActivity.map((activity, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.1 * index }}
                          className="flex items-start space-x-3 p-3 rounded-lg backdrop-blur-sm bg-white/20 dark:bg-gray-700/20"
                        >
                          <div className={`p-2 rounded-full bg-white/50 dark:bg-gray-800/50`}>
                            <activity.icon className={`h-4 w-4 ${activity.color}`} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-gray-900 dark:text-white">
                              {activity.title}
                            </p>
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                              {activity.time}
                            </p>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <Activity className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-500 dark:text-gray-400 mb-4">
                        No recent activity. Start your wellness journey!
                      </p>
                      <Button 
                        onClick={() => onNavigate('scan')}
                        className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white"
                      >
                        Take Your First Scan
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>

            {/* AI Recommendations */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
            >
              <AIHealthWidget onNavigate={onNavigate} user={user} />
            </motion.div>
          </div>

          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Card className="backdrop-blur-md bg-white/30 dark:bg-gray-800/30 border border-white/20 shadow-xl">
              <CardHeader>
                <CardTitle className="text-gray-900 dark:text-white">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { name: 'Health Scan', icon: Activity, page: 'scan', color: 'from-blue-500 to-cyan-500' },
                    { name: 'Symptom Checker', icon: Search, page: 'symptom-checker', color: 'from-purple-500 to-indigo-500' },
                    { name: 'Marketplace', icon: ShoppingBag, page: 'marketplace', color: 'from-green-500 to-emerald-500' },
                    { name: 'Knowledge Hub', icon: BookOpen, page: 'knowledge', color: 'from-orange-500 to-red-500' },
                    { name: 'Community Forum', icon: MessageCircle, page: 'forum', color: 'from-pink-500 to-rose-500' },
                    { name: 'Track Progress', icon: TrendingUp, page: 'tracker', color: 'from-teal-500 to-cyan-500' },
                    { name: 'My History', icon: Calendar, page: 'history', color: 'from-indigo-500 to-purple-500' },
                    { name: 'Design System', icon: Palette, page: 'design-system', color: 'from-[#00ff88] to-[#10ffaa]' }
                  ].map((action, index) => (
                    <motion.button
                      key={action.name}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.05 * index }}
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => onNavigate(action.page)}
                      className="p-4 rounded-xl backdrop-blur-sm bg-white/20 dark:bg-gray-700/20 hover:bg-white/30 dark:hover:bg-gray-700/30 transition-all duration-300 text-center group"
                    >
                      <div className={`inline-flex p-3 rounded-lg bg-gradient-to-r ${action.color} mb-3 group-hover:shadow-lg transition-shadow`}>
                        <action.icon className="h-6 w-6 text-white" />
                      </div>
                      <p className="text-sm font-medium text-gray-900 dark:text-white">
                        {action.name}
                      </p>
                    </motion.button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}