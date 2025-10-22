import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  TrendingUp, 
  Droplets, 
  Moon, 
  Dumbbell, 
  Brain, 
  Heart,
  Plus,
  Calendar,
  Award,
  Target,
  CheckCircle,
  Clock
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from './ui/dialog';
import { Label } from './ui/label';
import { Sidebar } from './Sidebar';
import { toast } from 'sonner@2.0.3';

type TrackerPageProps = {
  onNavigate: (page: string) => void;
  user: any;
  onLogout: () => void;
};

type TrackerEntry = {
  id: string;
  date: Date;
  water: number; // glasses
  sleep: number; // hours
  exercise: number; // minutes
  meditation: number; // minutes
  mood: number; // 1-5 scale
  energy: number; // 1-5 scale
  stress: number; // 1-5 scale
  notes?: string;
};

type Goal = {
  id: string;
  type: 'water' | 'sleep' | 'exercise' | 'meditation';
  target: number;
  unit: string;
  icon: any;
  color: string;
  description: string;
};

export function TrackerPage({ onNavigate, user, onLogout }: TrackerPageProps) {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [showEntryDialog, setShowEntryDialog] = useState(false);
  const [viewMode, setViewMode] = useState<'week' | 'month'>('week');
  
  const [todayEntry, setTodayEntry] = useState<Partial<TrackerEntry>>({
    water: 0,
    sleep: 0,
    exercise: 0,
    meditation: 0,
    mood: 3,
    energy: 3,
    stress: 3,
    notes: ''
  });

  const goals: Goal[] = [
    {
      id: '1',
      type: 'water',
      target: 8,
      unit: 'glasses',
      icon: Droplets,
      color: 'from-blue-500 to-cyan-500',
      description: 'Stay hydrated throughout the day'
    },
    {
      id: '2',
      type: 'sleep',
      target: 8,
      unit: 'hours',
      icon: Moon,
      color: 'from-indigo-500 to-purple-500',
      description: 'Get quality restorative sleep'
    },
    {
      id: '3',
      type: 'exercise',
      target: 30,
      unit: 'minutes',
      icon: Dumbbell,
      color: 'from-orange-500 to-red-500',
      description: 'Move your body daily'
    },
    {
      id: '4',
      type: 'meditation',
      target: 15,
      unit: 'minutes',
      icon: Brain,
      color: 'from-green-500 to-emerald-500',
      description: 'Practice mindfulness daily'
    }
  ];

  // Mock historical data
  const trackerHistory: TrackerEntry[] = [
    {
      id: '1',
      date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
      water: 7,
      sleep: 7.5,
      exercise: 25,
      meditation: 10,
      mood: 4,
      energy: 4,
      stress: 2,
      notes: 'Felt energetic after morning yoga'
    },
    {
      id: '2',
      date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      water: 6,
      sleep: 6,
      exercise: 45,
      meditation: 20,
      mood: 3,
      energy: 3,
      stress: 3,
      notes: 'Long workout session, felt tired'
    },
    {
      id: '3',
      date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      water: 8,
      sleep: 8,
      exercise: 30,
      meditation: 15,
      mood: 5,
      energy: 5,
      stress: 1,
      notes: 'Perfect day! All goals achieved'
    }
  ];

  const handleSaveEntry = () => {
    if (!todayEntry.water || !todayEntry.sleep) {
      toast.error('Please fill in at least water and sleep data');
      return;
    }

    toast.success('Daily entry saved successfully!');
    setShowEntryDialog(false);
  };

  const getProgressPercentage = (current: number, target: number) => {
    return Math.min((current / target) * 100, 100);
  };

  const getStreakCount = () => {
    // Mock streak calculation
    return 7;
  };

  const getWeeklyAverage = (metric: keyof TrackerEntry) => {
    const weekData = trackerHistory.slice(0, 7);
    const sum = weekData.reduce((acc, entry) => acc + (entry[metric] as number || 0), 0);
    return (sum / weekData.length).toFixed(1);
  };

  const getMoodEmoji = (mood: number) => {
    switch (mood) {
      case 1: return '😞';
      case 2: return '😕';
      case 3: return '😐';
      case 4: return '😊';
      case 5: return '😄';
      default: return '😐';
    }
  };

  const getStressColor = (stress: number) => {
    if (stress <= 2) return 'text-green-600 bg-green-100';
    if (stress <= 3) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 dark:from-gray-900 dark:via-green-900/20 dark:to-emerald-900/20">
      <Sidebar 
        currentPage="tracker" 
        onNavigate={onNavigate} 
        user={user} 
        onLogout={onLogout} 
      />

      <div className="ml-80 p-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent mb-2">
                Wellness Tracker 📊
              </h1>
              <p className="text-gray-600 dark:text-gray-400 text-lg">
                Monitor your daily wellness habits and track your progress
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <Select value={viewMode} onValueChange={(value: 'week' | 'month') => setViewMode(value)}>
                <SelectTrigger className="w-32 backdrop-blur-sm bg-white/50 dark:bg-gray-800/50 border-white/30">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="week">Week View</SelectItem>
                  <SelectItem value="month">Month View</SelectItem>
                </SelectContent>
              </Select>
              <Dialog open={showEntryDialog} onOpenChange={setShowEntryDialog}>
                <DialogTrigger asChild>
                  <Button className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white shadow-lg">
                    <Plus className="h-5 w-5 mr-2" />
                    Log Today
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>Log Today's Wellness Data</DialogTitle>
                    <DialogDescription>
                      Record your daily wellness metrics to track your progress and maintain healthy habits.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="water">Water Intake (glasses)</Label>
                        <Input
                          id="water"
                          type="number"
                          min="0"
                          max="20"
                          value={todayEntry.water || ''}
                          onChange={(e) => setTodayEntry(prev => ({ ...prev, water: parseInt(e.target.value) || 0 }))}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="sleep">Sleep Duration (hours)</Label>
                        <Input
                          id="sleep"
                          type="number"
                          min="0"
                          max="12"
                          step="0.5"
                          value={todayEntry.sleep || ''}
                          onChange={(e) => setTodayEntry(prev => ({ ...prev, sleep: parseFloat(e.target.value) || 0 }))}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="exercise">Exercise (minutes)</Label>
                        <Input
                          id="exercise"
                          type="number"
                          min="0"
                          max="300"
                          value={todayEntry.exercise || ''}
                          onChange={(e) => setTodayEntry(prev => ({ ...prev, exercise: parseInt(e.target.value) || 0 }))}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="meditation">Meditation (minutes)</Label>
                        <Input
                          id="meditation"
                          type="number"
                          min="0"
                          max="120"
                          value={todayEntry.meditation || ''}
                          onChange={(e) => setTodayEntry(prev => ({ ...prev, meditation: parseInt(e.target.value) || 0 }))}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="mood">Mood (1-5)</Label>
                        <Select
                          value={todayEntry.mood?.toString()}
                          onValueChange={(value) => setTodayEntry(prev => ({ ...prev, mood: parseInt(value) }))}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="1">1 - Very Low 😞</SelectItem>
                            <SelectItem value="2">2 - Low 😕</SelectItem>
                            <SelectItem value="3">3 - Neutral 😐</SelectItem>
                            <SelectItem value="4">4 - Good 😊</SelectItem>
                            <SelectItem value="5">5 - Excellent 😄</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="energy">Energy (1-5)</Label>
                        <Select
                          value={todayEntry.energy?.toString()}
                          onValueChange={(value) => setTodayEntry(prev => ({ ...prev, energy: parseInt(value) }))}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="1">1 - Very Low</SelectItem>
                            <SelectItem value="2">2 - Low</SelectItem>
                            <SelectItem value="3">3 - Moderate</SelectItem>
                            <SelectItem value="4">4 - High</SelectItem>
                            <SelectItem value="5">5 - Very High</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="stress">Stress Level (1-5)</Label>
                        <Select
                          value={todayEntry.stress?.toString()}
                          onValueChange={(value) => setTodayEntry(prev => ({ ...prev, stress: parseInt(value) }))}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="1">1 - Very Low</SelectItem>
                            <SelectItem value="2">2 - Low</SelectItem>
                            <SelectItem value="3">3 - Moderate</SelectItem>
                            <SelectItem value="4">4 - High</SelectItem>
                            <SelectItem value="5">5 - Very High</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="notes">Notes (optional)</Label>
                      <Input
                        id="notes"
                        placeholder="How are you feeling today? Any observations..."
                        value={todayEntry.notes || ''}
                        onChange={(e) => setTodayEntry(prev => ({ ...prev, notes: e.target.value }))}
                      />
                    </div>

                    <div className="flex justify-end space-x-2">
                      <Button variant="outline" onClick={() => setShowEntryDialog(false)}>
                        Cancel
                      </Button>
                      <Button onClick={handleSaveEntry} className="bg-gradient-to-r from-green-500 to-emerald-500 text-white">
                        Save Entry
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </motion.div>

        {/* Stats Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8"
        >
          <Card className="backdrop-blur-md bg-white/20 dark:bg-gray-800/20 border border-white/30 rounded-2xl shadow-lg">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-gradient-to-r from-orange-500 to-red-500 text-white flex items-center justify-center">
                <Award className="h-6 w-6" />
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Current Streak</p>
              <p className="text-2xl font-bold text-gray-800 dark:text-white">{getStreakCount()} days</p>
            </CardContent>
          </Card>

          <Card className="backdrop-blur-md bg-white/20 dark:bg-gray-800/20 border border-white/30 rounded-2xl shadow-lg">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 text-white flex items-center justify-center">
                <Target className="h-6 w-6" />
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Goals Met Today</p>
              <p className="text-2xl font-bold text-gray-800 dark:text-white">3/4</p>
            </CardContent>
          </Card>

          <Card className="backdrop-blur-md bg-white/20 dark:bg-gray-800/20 border border-white/30 rounded-2xl shadow-lg">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 text-white flex items-center justify-center">
                <TrendingUp className="h-6 w-6" />
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Weekly Avg Water</p>
              <p className="text-2xl font-bold text-gray-800 dark:text-white">{getWeeklyAverage('water')} glasses</p>
            </CardContent>
          </Card>

          <Card className="backdrop-blur-md bg-white/20 dark:bg-gray-800/20 border border-white/30 rounded-2xl shadow-lg">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 text-white flex items-center justify-center">
                <Moon className="h-6 w-6" />
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Weekly Avg Sleep</p>
              <p className="text-2xl font-bold text-gray-800 dark:text-white">{getWeeklyAverage('sleep')}h</p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Today's Progress */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-8"
        >
          <Card className="backdrop-blur-md bg-white/20 dark:bg-gray-800/20 border border-white/30 rounded-2xl shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Calendar className="h-6 w-6 text-green-600 dark:text-green-400" />
                <span>Today's Progress - {new Date().toLocaleDateString()}</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {goals.map((goal) => {
                  const current = todayEntry[goal.type] || 0;
                  const percentage = getProgressPercentage(current, goal.target);
                  const isComplete = current >= goal.target;
                  
                  return (
                    <motion.div
                      key={goal.id}
                      whileHover={{ scale: 1.02 }}
                      className="space-y-4"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className={`w-10 h-10 rounded-xl bg-gradient-to-r ${goal.color} text-white flex items-center justify-center`}>
                            <goal.icon className="h-5 w-5" />
                          </div>
                          <div>
                            <h3 className="font-medium text-gray-800 dark:text-white capitalize">
                              {goal.type}
                            </h3>
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                              {current}/{goal.target} {goal.unit}
                            </p>
                          </div>
                        </div>
                        {isComplete && (
                          <CheckCircle className="h-6 w-6 text-green-500" />
                        )}
                      </div>
                      <div className="space-y-2">
                        <Progress value={percentage} className="h-2" />
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          {goal.description}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Mood & Wellness Check */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-8"
        >
          <Card className="backdrop-blur-md bg-white/20 dark:bg-gray-800/20 border border-white/30 rounded-2xl shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Heart className="h-6 w-6 text-pink-600 dark:text-pink-400" />
                <span>Wellness Check</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-4xl mb-2">{getMoodEmoji(todayEntry.mood || 3)}</div>
                  <h3 className="font-medium text-gray-800 dark:text-white mb-1">Mood</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {todayEntry.mood || 3}/5
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 mx-auto mb-2 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 text-white flex items-center justify-center">
                    <span className="text-lg font-bold">{todayEntry.energy || 3}</span>
                  </div>
                  <h3 className="font-medium text-gray-800 dark:text-white mb-1">Energy</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {todayEntry.energy || 3}/5 Level
                  </p>
                </div>
                <div className="text-center">
                  <Badge className={getStressColor(todayEntry.stress || 3)} variant="secondary">
                    {todayEntry.stress || 3}/5
                  </Badge>
                  <h3 className="font-medium text-gray-800 dark:text-white mb-1 mt-2">Stress</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Current Level
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Recent History */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <Card className="backdrop-blur-md bg-white/20 dark:bg-gray-800/20 border border-white/30 rounded-2xl shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Clock className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                <span>Recent History</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {trackerHistory.slice(0, 5).map((entry) => (
                  <motion.div
                    key={entry.id}
                    whileHover={{ x: 5 }}
                    className="flex items-center justify-between p-4 rounded-xl bg-white/50 dark:bg-gray-800/50 hover:bg-white/70 dark:hover:bg-gray-800/70 transition-colors"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="text-center">
                        <p className="text-sm font-medium text-gray-800 dark:text-white">
                          {entry.date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          {entry.date.toLocaleDateString('en-US', { weekday: 'short' })}
                        </p>
                      </div>
                      <div className="flex space-x-6 text-sm">
                        <div className="flex items-center space-x-1">
                          <Droplets className="h-4 w-4 text-blue-500" />
                          <span>{entry.water}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Moon className="h-4 w-4 text-indigo-500" />
                          <span>{entry.sleep}h</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Dumbbell className="h-4 w-4 text-orange-500" />
                          <span>{entry.exercise}m</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Brain className="h-4 w-4 text-green-500" />
                          <span>{entry.meditation}m</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <span className="text-lg">{getMoodEmoji(entry.mood)}</span>
                      <Badge className={getStressColor(entry.stress)} variant="secondary">
                        Stress: {entry.stress}
                      </Badge>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}