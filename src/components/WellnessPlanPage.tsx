import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeft, 
  Sparkles, 
  Sun, 
  Moon, 
  Utensils, 
  Activity, 
  Brain, 
  Leaf,
  Calendar,
  Clock,
  Download,
  RefreshCw,
  Plus,
  Check
} from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Checkbox } from './ui/checkbox';
import { Progress } from './ui/progress';
import { Sidebar } from './Sidebar';
import { useLanguage } from '../utils/i18n/context';
import { AyurvedaAI } from '../utils/ai';
import { toast } from 'sonner@2.0.3';

type WellnessPlanPageProps = {
  onNavigate: (page: string) => void;
  user: any;
  onLogout: () => void;
};

interface UserProfile {
  dosha?: string;
  age?: number;
  concerns?: string[];
  lifestyle?: string;
  goals?: string[];
}

interface WellnessPlan {
  dailyRoutine: string[];
  dietPlan: string[];
  exerciseRecommendations: string[];
  mindfulnessPractices: string[];
  seasonalAdjustments: string[];
}

interface DailyTask {
  id: string;
  title: string;
  category: 'routine' | 'diet' | 'exercise' | 'mindfulness';
  time?: string;
  completed: boolean;
  description?: string;
}

export function WellnessPlanPage({ onNavigate, user, onLogout }: WellnessPlanPageProps) {
  const { t } = useLanguage();
  const [isGenerating, setIsGenerating] = useState(false);
  const [wellnessPlan, setWellnessPlan] = useState<WellnessPlan | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile>({});
  const [dailyTasks, setDailyTasks] = useState<DailyTask[]>([]);
  const [selectedDate, setSelectedDate] = useState(new Date().toDateString());

  useEffect(() => {
    // Load user profile from previous assessments
    loadUserProfile();
    loadExistingPlan();
    loadDailyTasks();
  }, []);

  const loadUserProfile = () => {
    // Load from dosha assessment
    const doshaResult = localStorage.getItem('dosha_assessment_result');
    if (doshaResult) {
      const result = JSON.parse(doshaResult);
      setUserProfile(prev => ({ 
        ...prev, 
        dosha: result.primaryDosha 
      }));
    }

    // Load from user preferences
    const userPrefs = localStorage.getItem('swasthvedha_user_profile');
    if (userPrefs) {
      const prefs = JSON.parse(userPrefs);
      setUserProfile(prev => ({ ...prev, ...prefs }));
    }
  };

  const loadExistingPlan = () => {
    const savedPlan = localStorage.getItem('wellness_plan');
    if (savedPlan) {
      try {
        const plan = JSON.parse(savedPlan);
        setWellnessPlan(plan);
      } catch (error) {
        console.error('Failed to load wellness plan:', error);
      }
    }
  };

  const loadDailyTasks = () => {
    const tasks = localStorage.getItem(`daily_tasks_${selectedDate}`);
    if (tasks) {
      setDailyTasks(JSON.parse(tasks));
    } else {
      generateDefaultTasks();
    }
  };

  const saveDailyTasks = (tasks: DailyTask[]) => {
    localStorage.setItem(`daily_tasks_${selectedDate}`, JSON.stringify(tasks));
  };

  const generateDefaultTasks = () => {
    const defaultTasks: DailyTask[] = [
      {
        id: '1',
        title: 'Morning Meditation',
        category: 'mindfulness',
        time: '06:00',
        completed: false,
        description: 'Start your day with 10 minutes of peaceful meditation'
      },
      {
        id: '2',
        title: 'Drink Warm Water with Lemon',
        category: 'routine',
        time: '06:30',
        completed: false,
        description: 'Hydrate and kickstart your metabolism'
      },
      {
        id: '3',
        title: 'Yoga Practice',
        category: 'exercise',
        time: '07:00',
        completed: false,
        description: '20-30 minutes of gentle yoga asanas'
      },
      {
        id: '4',
        title: 'Balanced Breakfast',
        category: 'diet',
        time: '08:00',
        completed: false,
        description: 'Include all six tastes in your morning meal'
      },
      {
        id: '5',
        title: 'Pranayama Practice',
        category: 'mindfulness',
        time: '18:00',
        completed: false,
        description: 'Evening breathing exercises for relaxation'
      },
      {
        id: '6',
        title: 'Early Dinner',
        category: 'diet',
        time: '19:00',
        completed: false,
        description: 'Light, easily digestible evening meal'
      }
    ];
    setDailyTasks(defaultTasks);
    saveDailyTasks(defaultTasks);
  };

  const generateWellnessPlan = async () => {
    setIsGenerating(true);
    
    let plan;
    try {
      // Test backend connection first
      console.log('Testing backend connection before generating wellness plan...');
      await AyurvedaAI.testBackendConnection();
      
      plan = await AyurvedaAI.generateWellnessPlan(userProfile);
    } catch (error) {
      console.error('Wellness plan generation failed:', error);
      
      if (error.message.includes('rate limit')) {
        toast.error('Rate limit exceeded. Please wait before generating another wellness plan.');
      } else if (error.message.includes('Backend not available')) {
        toast.error('Backend service is not available. Please try again later.');
      } else if (error.message.includes('Authentication')) {
        toast.error('Authentication issue detected. Using fallback wellness plan.');
      } else {
        toast.error('AI service temporarily unavailable. Showing general wellness plan.');
      }
      
      // Use fallback plan from the AI utility
      plan = {
        dailyRoutine: [
          "Wake up early (before sunrise if possible)",
          "Drink warm water with lemon",
          "Practice pranayama for 10 minutes",
          "Oil pulling with sesame oil",
          "Light dinner 3 hours before bed"
        ],
        dietPlan: [
          "Eat fresh, seasonal foods",
          "Include all six tastes in meals",
          "Avoid processed and packaged foods",
          "Drink herbal teas throughout the day"
        ],
        exerciseRecommendations: [
          "Daily yoga practice (20-30 minutes)",
          "Walking in nature",
          "Gentle strength training",
          "Swimming or dancing as preferred"
        ],
        mindfulnessPractices: [
          "Daily meditation (10-20 minutes)",
          "Deep breathing exercises",
          "Mindful eating practices",
          "Gratitude journaling"
        ],
        seasonalAdjustments: [
          "Adjust diet according to seasons",
          "Modify exercise intensity based on weather",
          "Use seasonal herbs and spices",
          "Adapt sleep schedule to natural light cycles"
        ]
      };
    }
    
    setWellnessPlan(plan);
    
    // Save plan to localStorage
    localStorage.setItem('wellness_plan', JSON.stringify({
      ...plan,
      generatedDate: new Date().toISOString(),
      userProfile
    }));
    
    setIsGenerating(false);
  };

  const toggleTaskCompletion = (taskId: string) => {
    const updatedTasks = dailyTasks.map(task =>
      task.id === taskId ? { ...task, completed: !task.completed } : task
    );
    setDailyTasks(updatedTasks);
    saveDailyTasks(updatedTasks);
  };

  const getTasksByCategory = (category: string) => {
    return dailyTasks.filter(task => task.category === category);
  };

  const getCategoryProgress = (category: string) => {
    const categoryTasks = getTasksByCategory(category);
    if (categoryTasks.length === 0) return 0;
    const completedTasks = categoryTasks.filter(task => task.completed);
    return Math.round((completedTasks.length / categoryTasks.length) * 100);
  };

  const getOverallProgress = () => {
    if (dailyTasks.length === 0) return 0;
    const completedTasks = dailyTasks.filter(task => task.completed);
    return Math.round((completedTasks.length / dailyTasks.length) * 100);
  };

  const exportPlan = () => {
    if (!wellnessPlan) return;
    
    const exportData = {
      wellnessPlan,
      userProfile,
      generatedDate: new Date().toISOString(),
      dailyTasks
    };
    
    const dataStr = JSON.stringify(exportData, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `wellness-plan-${new Date().toISOString().split('T')[0]}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
    
    toast.success('Wellness plan exported successfully!');
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'routine': return <Sun className="h-4 w-4" />;
      case 'diet': return <Utensils className="h-4 w-4" />;
      case 'exercise': return <Activity className="h-4 w-4" />;
      case 'mindfulness': return <Brain className="h-4 w-4" />;
      default: return <Leaf className="h-4 w-4" />;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'routine': return 'from-yellow-400 to-orange-500';
      case 'diet': return 'from-green-400 to-emerald-500';
      case 'exercise': return 'from-blue-400 to-indigo-500';
      case 'mindfulness': return 'from-purple-400 to-pink-500';
      default: return 'from-gray-400 to-gray-500';
    }
  };

  return (
    <div className="min-h-screen ayur-gradient">
      <div className="flex">
        <Sidebar onNavigate={onNavigate} currentPage="wellness-plan" user={user} onLogout={onLogout} />
        
        <div className="flex-1 ml-64">
          <div className="container mx-auto px-6 py-8">
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-4">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onNavigate('dashboard')}
                  className="text-gray-600 dark:text-gray-400"
                >
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Dashboard
                </Button>
                <div>
                  <h1 className="text-3xl ayur-neon-text mb-2">
                    🌿 Personalized Wellness Plan
                  </h1>
                  <p className="text-gray-600 dark:text-gray-400">
                    Your AI-powered journey to optimal health and well-being
                  </p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                {wellnessPlan && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={exportPlan}
                    className="text-gray-600 dark:text-gray-400"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Export Plan
                  </Button>
                )}
                <Button
                  onClick={generateWellnessPlan}
                  disabled={isGenerating}
                  className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white"
                >
                  {isGenerating ? (
                    <>
                      <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4 mr-2" />
                      {wellnessPlan ? 'Regenerate Plan' : 'Generate Plan'}
                    </>
                  )}
                </Button>
              </div>
            </div>

            {wellnessPlan ? (
              <Tabs defaultValue="overview" className="space-y-6">
                <TabsList className="ayur-glass">
                  <TabsTrigger value="overview">Overview</TabsTrigger>
                  <TabsTrigger value="daily-routine">Daily Routine</TabsTrigger>
                  <TabsTrigger value="diet">Diet Plan</TabsTrigger>
                  <TabsTrigger value="exercise">Exercise</TabsTrigger>
                  <TabsTrigger value="mindfulness">Mindfulness</TabsTrigger>
                  <TabsTrigger value="tracker">Daily Tracker</TabsTrigger>
                </TabsList>

                {/* Overview Tab */}
                <TabsContent value="overview" className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {['routine', 'diet', 'exercise', 'mindfulness'].map((category) => (
                      <motion.div
                        key={category}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                      >
                        <Card className="ayur-glass hover:ayur-neon-glow transition-all duration-300">
                          <CardContent className="p-6">
                            <div className="flex items-center justify-between mb-4">
                              <div className={`p-2 rounded-lg bg-gradient-to-r ${getCategoryColor(category)}`}>
                                {getCategoryIcon(category)}
                              </div>
                              <Badge variant="secondary" className="text-xs">
                                {getCategoryProgress(category)}%
                              </Badge>
                            </div>
                            <h3 className="font-semibold capitalize mb-2">{category}</h3>
                            <Progress 
                              value={getCategoryProgress(category)} 
                              className="h-2 mb-2" 
                            />
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              {getTasksByCategory(category).filter(t => t.completed).length} of {getTasksByCategory(category).length} completed
                            </p>
                          </CardContent>
                        </Card>
                      </motion.div>
                    ))}
                  </div>

                  <Card className="ayur-glass">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Calendar className="h-5 w-5" />
                        Today's Progress
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium">Overall Completion</span>
                          <span className="text-2xl font-bold ayur-neon-text">
                            {getOverallProgress()}%
                          </span>
                        </div>
                        <Progress value={getOverallProgress()} className="h-3" />
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                          {['routine', 'diet', 'exercise', 'mindfulness'].map((category) => (
                            <div key={category} className="space-y-1">
                              <div className={`w-8 h-8 mx-auto rounded-full bg-gradient-to-r ${getCategoryColor(category)} flex items-center justify-center`}>
                                {getCategoryIcon(category)}
                              </div>
                              <p className="text-xs font-medium capitalize">{category}</p>
                              <p className="text-xs text-gray-600 dark:text-gray-400">
                                {getCategoryProgress(category)}%
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Daily Routine Tab */}
                <TabsContent value="daily-routine" className="space-y-6">
                  <Card className="ayur-glass">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Sun className="h-5 w-5" />
                        Daily Routine Recommendations
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {wellnessPlan.dailyRoutine.map((item, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="flex items-start gap-3 p-4 rounded-lg bg-white/50 dark:bg-gray-800/50 border border-white/20"
                          >
                            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 flex items-center justify-center text-white font-bold text-sm">
                              {index + 1}
                            </div>
                            <div className="flex-1">
                              <p className="font-medium mb-1">{item}</p>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Diet Plan Tab */}
                <TabsContent value="diet" className="space-y-6">
                  <Card className="ayur-glass">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Utensils className="h-5 w-5" />
                        Personalized Diet Plan
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {wellnessPlan.dietPlan.map((item, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="flex items-start gap-3 p-4 rounded-lg bg-white/50 dark:bg-gray-800/50 border border-white/20"
                          >
                            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-green-400 to-emerald-500 flex items-center justify-center text-white font-bold text-sm">
                              {index + 1}
                            </div>
                            <div className="flex-1">
                              <p className="font-medium mb-1">{item}</p>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Exercise Tab */}
                <TabsContent value="exercise" className="space-y-6">
                  <Card className="ayur-glass">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Activity className="h-5 w-5" />
                        Exercise Recommendations
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {wellnessPlan.exerciseRecommendations.map((item, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="flex items-start gap-3 p-4 rounded-lg bg-white/50 dark:bg-gray-800/50 border border-white/20"
                          >
                            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-400 to-indigo-500 flex items-center justify-center text-white font-bold text-sm">
                              {index + 1}
                            </div>
                            <div className="flex-1">
                              <p className="font-medium mb-1">{item}</p>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Mindfulness Tab */}
                <TabsContent value="mindfulness" className="space-y-6">
                  <Card className="ayur-glass">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Brain className="h-5 w-5" />
                        Mindfulness Practices
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {wellnessPlan.mindfulnessPractices.map((item, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="flex items-start gap-3 p-4 rounded-lg bg-white/50 dark:bg-gray-800/50 border border-white/20"
                          >
                            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-400 to-pink-500 flex items-center justify-center text-white font-bold text-sm">
                              {index + 1}
                            </div>
                            <div className="flex-1">
                              <p className="font-medium mb-1">{item}</p>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Daily Tracker Tab */}
                <TabsContent value="tracker" className="space-y-6">
                  <Card className="ayur-glass">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Clock className="h-5 w-5" />
                        Daily Task Tracker
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-6">
                        {['routine', 'diet', 'exercise', 'mindfulness'].map((category) => {
                          const categoryTasks = getTasksByCategory(category);
                          if (categoryTasks.length === 0) return null;
                          
                          return (
                            <div key={category} className="space-y-3">
                              <h3 className="font-semibold capitalize flex items-center gap-2">
                                {getCategoryIcon(category)}
                                {category}
                                <Badge variant="secondary" className="ml-2">
                                  {categoryTasks.filter(t => t.completed).length}/{categoryTasks.length}
                                </Badge>
                              </h3>
                              <div className="space-y-2">
                                {categoryTasks.map((task) => (
                                  <motion.div
                                    key={task.id}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className={`flex items-start gap-3 p-4 rounded-lg border transition-all duration-200 ${
                                      task.completed
                                        ? 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800'
                                        : 'bg-white/50 dark:bg-gray-800/50 border-gray-200 dark:border-gray-700'
                                    }`}
                                  >
                                    <Checkbox
                                      checked={task.completed}
                                      onCheckedChange={() => toggleTaskCompletion(task.id)}
                                      className="mt-1"
                                    />
                                    <div className="flex-1">
                                      <div className="flex items-center gap-2 mb-1">
                                        <p className={`font-medium ${
                                          task.completed ? 'line-through text-gray-500' : ''
                                        }`}>
                                          {task.title}
                                        </p>
                                        {task.time && (
                                          <Badge variant="outline" className="text-xs">
                                            {task.time}
                                          </Badge>
                                        )}
                                      </div>
                                      {task.description && (
                                        <p className="text-sm text-gray-600 dark:text-gray-400">
                                          {task.description}
                                        </p>
                                      )}
                                    </div>
                                  </motion.div>
                                ))}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            ) : (
              <Card className="ayur-glass text-center py-16">
                <CardContent>
                  <div className="max-w-md mx-auto">
                    <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                      <Sparkles className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold mb-4">
                      Create Your Personalized Wellness Plan
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-6">
                      Get AI-powered recommendations based on your dosha, lifestyle, and health goals. 
                      Create a comprehensive plan that adapts to your unique constitution.
                    </p>
                    <Button
                      onClick={generateWellnessPlan}
                      disabled={isGenerating}
                      size="lg"
                      className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white"
                    >
                      {isGenerating ? (
                        <>
                          <RefreshCw className="h-5 w-5 mr-2 animate-spin" />
                          Generating Your Plan...
                        </>
                      ) : (
                        <>
                          <Sparkles className="h-5 w-5 mr-2" />
                          Generate Wellness Plan
                        </>
                      )}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default WellnessPlanPage;