import { motion } from 'motion/react';
import { 
  Home, 
  Search, 
  Stethoscope,
  History, 
  ShoppingBag, 
  BookOpen, 
  MessageCircle, 
  Settings, 
  Leaf, 
  Calendar,
  TrendingUp,
  Bell,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Brain,
  Target,
  ClipboardList
} from 'lucide-react';
import { Button } from './ui/button';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import { Badge } from './ui/badge';
import { useState } from 'react';
import { useLanguage } from '../utils/i18n/context';

type SidebarProps = {
  currentPage: string;
  onNavigate: (page: string) => void;
  user: any;
  onLogout: () => void;
};

export function Sidebar({ currentPage, onNavigate, user, onLogout }: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const { t, language } = useLanguage();

  const menuItems = [
    { id: 'dashboard', label: t('sidebar.dashboard'), icon: Home },
    { id: 'scan', label: t('sidebar.aiScan'), icon: Search, badge: t('common.new') },
    { id: 'symptom-checker', label: t('sidebar.symptomChecker'), icon: Stethoscope, badge: t('common.new') },
    { id: 'ai-analytics', label: 'AI Analytics', icon: Brain, badge: t('common.new') },


    { id: 'wellness-plan', label: 'Wellness Plan', icon: ClipboardList, badge: t('common.new') },
    { id: 'history', label: t('sidebar.scanHistory'), icon: History },
    { id: 'marketplace', label: t('sidebar.marketplace'), icon: ShoppingBag },
    { id: 'knowledge', label: t('sidebar.knowledgeHub'), icon: BookOpen },
    { id: 'forum', label: t('sidebar.community'), icon: MessageCircle },
    { id: 'remedies', label: t('sidebar.remedies'), icon: Leaf },
    { id: 'appointments', label: t('sidebar.appointments'), icon: Calendar },
    { id: 'tracker', label: t('sidebar.wellnessTracker'), icon: TrendingUp },
    { id: 'tips', label: t('sidebar.dailyTips'), icon: Bell },
    { id: 'notifications', label: t('sidebar.notifications'), icon: Bell, badge: '3' },
  ];

  return (
    <motion.div
      initial={{ x: -300 }}
      animate={{ x: 0, width: isCollapsed ? 80 : 280 }}
      transition={{ duration: 0.3 }}
      className={`fixed left-0 top-0 h-screen bg-white/10 dark:bg-gray-900/10 backdrop-blur-md border-r border-white/20 z-30 flex flex-col ${language === 'en' ? 'font-english' : 'font-devanagari'}`}
      lang={language}
    >
      {/* Header */}
      <div className="p-6 border-b border-white/20">
        <div className="flex items-center justify-between">
          {!isCollapsed && (
            <div className="flex items-center space-x-2">
              <motion.div
                whileHover={{ rotate: 180 }}
                transition={{ duration: 0.5 }}
                className="p-2 rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 text-white"
              >
                <Leaf className="h-6 w-6" />
              </motion.div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                SwasthVedha
              </h1>
            </div>
          )}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="text-gray-600 dark:text-gray-400 hover:text-green-600 dark:hover:text-green-400"
          >
            {isCollapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </Button>
        </div>
      </div>

      {/* User Profile */}
      <div className="p-6 border-b border-white/20">
        <div className="flex items-center space-x-3">
          <Avatar className="h-10 w-10">
            <AvatarImage src={user?.avatar} alt={user?.name} />
            <AvatarFallback className="bg-gradient-to-r from-green-500 to-emerald-500 text-white">
              {user?.name?.charAt(0)}
            </AvatarFallback>
          </Avatar>
          {!isCollapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-800 dark:text-white truncate">
                {user?.name}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                {user?.email}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
        {menuItems.map((item) => {
          const isActive = currentPage === item.id;
          return (
            <motion.button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center space-x-3 px-3 py-3 rounded-xl transition-all duration-200 ${
                isActive
                  ? 'bg-gradient-to-r from-green-500/20 to-emerald-500/20 text-green-600 dark:text-green-400 shadow-md'
                  : 'text-gray-600 dark:text-gray-400 hover:bg-white/10 dark:hover:bg-gray-800/10 hover:text-green-600 dark:hover:text-green-400'
              }`}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <item.icon className={`h-5 w-5 ${isActive ? 'text-green-600 dark:text-green-400' : ''}`} />
              {!isCollapsed && (
                <>
                  <span className="flex-1 text-left text-sm font-medium">{item.label}</span>
                  {item.badge && (
                    <Badge 
                      variant={item.badge === 'New' ? 'default' : 'secondary'}
                      className={`text-xs ${
                        item.badge === 'New' 
                          ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white' 
                          : 'bg-orange-500 text-white'
                      }`}
                    >
                      {item.badge}
                    </Badge>
                  )}
                </>
              )}
            </motion.button>
          );
        })}
      </nav>

      {/* Settings and Logout */}
      <div className="p-4 border-t border-white/20 space-y-2">
        <motion.button
          onClick={() => onNavigate('settings')}
          className={`w-full flex items-center space-x-3 px-3 py-3 rounded-xl transition-all duration-200 ${
            currentPage === 'settings'
              ? 'bg-gradient-to-r from-green-500/20 to-emerald-500/20 text-green-600 dark:text-green-400'
              : 'text-gray-600 dark:text-gray-400 hover:bg-white/10 dark:hover:bg-gray-800/10 hover:text-green-600 dark:hover:text-green-400'
          }`}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <Settings className="h-5 w-5" />
          {!isCollapsed && <span className="text-sm font-medium">{t('sidebar.settings')}</span>}
        </motion.button>

        <motion.button
          onClick={onLogout}
          className="w-full flex items-center space-x-3 px-3 py-3 rounded-xl text-red-600 dark:text-red-400 hover:bg-red-500/10 transition-all duration-200"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <LogOut className="h-5 w-5" />
          {!isCollapsed && <span className="text-sm font-medium">{t('sidebar.logout')}</span>}
        </motion.button>
      </div>
    </motion.div>
  );
}