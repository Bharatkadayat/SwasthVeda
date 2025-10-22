import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Bell, 
  Check, 
  X, 
  Clock, 
  Calendar, 
  Heart, 
  Leaf, 
  ShoppingBag,
  MessageCircle,
  Award,
  AlertCircle,
  CheckCircle,
  Trash2,
  Filter,
  MoreVertical
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from './ui/dropdown-menu';
import { Sidebar } from './Sidebar';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import { toast } from 'sonner@2.0.3';

type NotificationsPageProps = {
  onNavigate: (page: string) => void;
  user: any;
  onLogout: () => void;
};

type Notification = {
  id: string;
  type: 'reminder' | 'achievement' | 'social' | 'system' | 'health' | 'marketplace';
  title: string;
  message: string;
  timestamp: Date;
  isRead: boolean;
  priority: 'low' | 'medium' | 'high';
  actionUrl?: string;
  avatar?: string;
  icon?: any;
  color?: string;
};

export function NotificationsPage({ onNavigate, user, onLogout }: NotificationsPageProps) {
  const [filter, setFilter] = useState<'all' | 'unread' | 'reminders' | 'achievements'>('all');
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      type: 'reminder',
      title: 'Time for your evening meditation',
      message: 'Your daily 15-minute meditation session is scheduled now. Take a moment to center yourself.',
      timestamp: new Date(Date.now() - 30 * 60 * 1000),
      isRead: false,
      priority: 'medium',
      icon: Clock,
      color: 'text-blue-600 bg-blue-100'
    },
    {
      id: '2',
      type: 'achievement',
      title: '7-Day Streak Achieved! 🎉',
      message: 'Congratulations! You\'ve successfully maintained your wellness routine for 7 consecutive days.',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
      isRead: false,
      priority: 'high',
      icon: Award,
      color: 'text-orange-600 bg-orange-100'
    },
    {
      id: '3',
      type: 'health',
      title: 'Scan Results Ready',
      message: 'Your latest AI health scan results are now available. View your personalized recommendations.',
      timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000),
      isRead: true,
      priority: 'high',
      icon: Heart,
      color: 'text-red-600 bg-red-100',
      actionUrl: 'scan'
    },
    {
      id: '4',
      type: 'social',
      title: 'New Answer to Your Question',
      message: 'Dr. Priya Sharma answered your question about "Best time to take Ashwagandha".',
      timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000),
      isRead: false,
      priority: 'medium',
      icon: MessageCircle,
      color: 'text-green-600 bg-green-100',
      avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=64&h=64&fit=crop&crop=face',
      actionUrl: 'forum'
    },
    {
      id: '5',
      type: 'marketplace',
      title: 'Order Shipped',
      message: 'Your order of Organic Turmeric Powder has been shipped and will arrive in 2-3 business days.',
      timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000),
      isRead: true,
      priority: 'low',
      icon: ShoppingBag,
      color: 'text-purple-600 bg-purple-100'
    },
    {
      id: '6',
      type: 'reminder',
      title: 'Appointment Reminder',
      message: 'You have a consultation with Dr. Rakesh Gupta tomorrow at 2:30 PM.',
      timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000),
      isRead: false,
      priority: 'high',
      icon: Calendar,
      color: 'text-indigo-600 bg-indigo-100',
      actionUrl: 'appointments'
    },
    {
      id: '7',
      type: 'system',
      title: 'Weekly Wellness Report',
      message: 'Your weekly wellness summary is ready. See how you\'ve progressed this week.',
      timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
      isRead: true,
      priority: 'low',
      icon: CheckCircle,
      color: 'text-teal-600 bg-teal-100',
      actionUrl: 'tracker'
    },
    {
      id: '8',
      type: 'health',
      title: 'Hydration Goal Missed',
      message: 'You only drank 4 glasses of water yesterday. Remember to stay hydrated!',
      timestamp: new Date(Date.now() - 30 * 60 * 60 * 1000),
      isRead: true,
      priority: 'low',
      icon: AlertCircle,
      color: 'text-yellow-600 bg-yellow-100'
    }
  ]);

  const filteredNotifications = notifications.filter(notification => {
    switch (filter) {
      case 'unread':
        return !notification.isRead;
      case 'reminders':
        return notification.type === 'reminder';
      case 'achievements':
        return notification.type === 'achievement';
      default:
        return true;
    }
  });

  const unreadCount = notifications.filter(n => !n.isRead).length;

  const markAsRead = (id: string) => {
    setNotifications(prev => 
      prev.map(notification => 
        notification.id === id 
          ? { ...notification, isRead: true }
          : notification
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev => 
      prev.map(notification => ({ ...notification, isRead: true }))
    );
    toast.success('All notifications marked as read');
  };

  const deleteNotification = (id: string) => {
    setNotifications(prev => prev.filter(notification => notification.id !== id));
    toast.success('Notification deleted');
  };

  const clearAllRead = () => {
    setNotifications(prev => prev.filter(notification => !notification.isRead));
    toast.success('All read notifications cleared');
  };

  const handleNotificationClick = (notification: Notification) => {
    if (!notification.isRead) {
      markAsRead(notification.id);
    }
    
    if (notification.actionUrl) {
      onNavigate(notification.actionUrl);
    }
  };

  const getTimeAgo = (date: Date | string) => {
    const now = new Date();
    const targetDate = date instanceof Date ? date : new Date(date);
    const diffTime = Math.abs(now.getTime() - targetDate.getTime());
    const diffMinutes = Math.ceil(diffTime / (1000 * 60));
    const diffHours = Math.ceil(diffTime / (1000 * 60 * 60));
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffMinutes < 60) return `${diffMinutes}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    return `${diffDays}d ago`;
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'border-l-red-500';
      case 'medium': return 'border-l-yellow-500';
      case 'low': return 'border-l-gray-400';
      default: return 'border-l-gray-400';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 dark:from-gray-900 dark:via-green-900/20 dark:to-emerald-900/20">
      <Sidebar 
        currentPage="notifications" 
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
                Notifications 🔔
              </h1>
              <p className="text-gray-600 dark:text-gray-400 text-lg">
                Stay updated with your wellness journey and important reminders
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <Button
                variant="outline"
                onClick={markAllAsRead}
                disabled={unreadCount === 0}
                className="border-green-300 text-green-600 hover:bg-green-50 dark:border-green-600 dark:text-green-400"
              >
                <CheckCircle className="h-4 w-4 mr-2" />
                Mark All Read
              </Button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className="border-red-300 text-red-600 hover:bg-red-50">
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={clearAllRead}>
                    <Trash2 className="h-4 w-4 mr-2" />
                    Clear All Read
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8"
        >
          <Card className="backdrop-blur-md bg-white/20 dark:bg-gray-800/20 border border-white/30 rounded-2xl shadow-lg">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 text-white flex items-center justify-center">
                <Bell className="h-6 w-6" />
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Total</p>
              <p className="text-2xl font-bold text-gray-800 dark:text-white">{notifications.length}</p>
            </CardContent>
          </Card>

          <Card className="backdrop-blur-md bg-white/20 dark:bg-gray-800/20 border border-white/30 rounded-2xl shadow-lg">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-gradient-to-r from-orange-500 to-red-500 text-white flex items-center justify-center">
                <AlertCircle className="h-6 w-6" />
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Unread</p>
              <p className="text-2xl font-bold text-gray-800 dark:text-white">{unreadCount}</p>
            </CardContent>
          </Card>

          <Card className="backdrop-blur-md bg-white/20 dark:bg-gray-800/20 border border-white/30 rounded-2xl shadow-lg">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 text-white flex items-center justify-center">
                <Award className="h-6 w-6" />
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Achievements</p>
              <p className="text-2xl font-bold text-gray-800 dark:text-white">
                {notifications.filter(n => n.type === 'achievement').length}
              </p>
            </CardContent>
          </Card>

          <Card className="backdrop-blur-md bg-white/20 dark:bg-gray-800/20 border border-white/30 rounded-2xl shadow-lg">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-gradient-to-r from-purple-500 to-violet-500 text-white flex items-center justify-center">
                <Clock className="h-6 w-6" />
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Today</p>
              <p className="text-2xl font-bold text-gray-800 dark:text-white">
                {notifications.filter(n => {
                  const today = new Date();
                  const notificationDate = n.timestamp;
                  return notificationDate.toDateString() === today.toDateString();
                }).length}
              </p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-8"
        >
          <Card className="backdrop-blur-md bg-white/20 dark:bg-gray-800/20 border border-white/30 rounded-2xl shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex space-x-2">
                  {[
                    { id: 'all', label: 'All', count: notifications.length },
                    { id: 'unread', label: 'Unread', count: unreadCount },
                    { id: 'reminders', label: 'Reminders', count: notifications.filter(n => n.type === 'reminder').length },
                    { id: 'achievements', label: 'Achievements', count: notifications.filter(n => n.type === 'achievement').length }
                  ].map((filterOption) => (
                    <Button
                      key={filterOption.id}
                      variant={filter === filterOption.id ? "default" : "ghost"}
                      onClick={() => setFilter(filterOption.id as any)}
                      className={filter === filterOption.id 
                        ? "bg-gradient-to-r from-green-500 to-emerald-500 text-white" 
                        : "text-gray-600 dark:text-gray-400 hover:text-green-600 dark:hover:text-green-400"
                      }
                    >
                      {filterOption.label}
                      <Badge variant="secondary" className="ml-2">
                        {filterOption.count}
                      </Badge>
                    </Button>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Notifications List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="space-y-4"
        >
          {filteredNotifications.length > 0 ? (
            filteredNotifications.map((notification, index) => {
              const IconComponent = notification.icon;
              
              return (
                <motion.div
                  key={notification.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  whileHover={{ x: 5 }}
                  className="cursor-pointer"
                  onClick={() => handleNotificationClick(notification)}
                >
                  <Card className={`backdrop-blur-md bg-white/20 dark:bg-gray-800/20 border border-white/30 hover:bg-white/30 dark:hover:bg-gray-800/30 transition-all duration-300 rounded-2xl shadow-lg hover:shadow-xl border-l-4 ${getPriorityColor(notification.priority)} ${!notification.isRead ? 'bg-blue-50/50 dark:bg-blue-900/10' : ''}`}>
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        {/* Icon/Avatar */}
                        <div className="flex-shrink-0">
                          {notification.avatar ? (
                            <Avatar className="h-12 w-12">
                              <AvatarImage src={notification.avatar} alt="User" />
                              <AvatarFallback>
                                <IconComponent className="h-6 w-6" />
                              </AvatarFallback>
                            </Avatar>
                          ) : (
                            <div className={`w-12 h-12 rounded-xl ${notification.color || 'bg-gray-100 text-gray-600'} flex items-center justify-center`}>
                              <IconComponent className="h-6 w-6" />
                            </div>
                          )}
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between mb-2">
                            <h3 className={`font-bold ${!notification.isRead ? 'text-gray-900 dark:text-white' : 'text-gray-700 dark:text-gray-300'}`}>
                              {notification.title}
                            </h3>
                            <div className="flex items-center space-x-2 ml-4">
                              {!notification.isRead && (
                                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                              )}
                              <span className="text-xs text-gray-500 dark:text-gray-400 whitespace-nowrap">
                                {getTimeAgo(notification.timestamp)}
                              </span>
                            </div>
                          </div>
                          
                          <p className={`text-sm ${!notification.isRead ? 'text-gray-700 dark:text-gray-300' : 'text-gray-600 dark:text-gray-400'} mb-3`}>
                            {notification.message}
                          </p>

                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                              <Badge 
                                variant="outline" 
                                className={`text-xs capitalize ${
                                  notification.priority === 'high' ? 'border-red-300 text-red-600' :
                                  notification.priority === 'medium' ? 'border-yellow-300 text-yellow-600' :
                                  'border-gray-300 text-gray-600'
                                }`}
                              >
                                {notification.priority} priority
                              </Badge>
                              <Badge variant="outline" className="text-xs capitalize bg-white/50 dark:bg-gray-800/50">
                                {notification.type.replace('-', ' ')}
                              </Badge>
                            </div>

                            <div className="flex items-center space-x-2">
                              {!notification.isRead && (
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    markAsRead(notification.id);
                                  }}
                                  className="text-green-600 hover:text-green-700 hover:bg-green-50"
                                >
                                  <Check className="h-4 w-4" />
                                </Button>
                              )}
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  deleteNotification(notification.id);
                                }}
                                className="text-red-600 hover:text-red-700 hover:bg-red-50"
                              >
                                <X className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })
          ) : (
            <Card className="backdrop-blur-md bg-white/20 dark:bg-gray-800/20 border border-white/30 rounded-2xl shadow-lg">
              <CardContent className="p-12 text-center">
                <Bell className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">
                  No notifications found
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  {filter === 'all' 
                    ? "You're all caught up! No notifications to show."
                    : `No ${filter} notifications at the moment.`
                  }
                </p>
                {filter !== 'all' && (
                  <Button
                    onClick={() => setFilter('all')}
                    className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white"
                  >
                    View All Notifications
                  </Button>
                )}
              </CardContent>
            </Card>
          )}
        </motion.div>
      </div>
    </div>
  );
}