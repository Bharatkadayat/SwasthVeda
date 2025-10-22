import { useState, useMemo } from 'react';
import { useLanguage } from '../utils/i18n/context';
import { motion } from 'motion/react';
import { 
  History, 
  Search, 
  Filter, 
  Calendar, 
  TrendingUp, 
  Download, 
  Eye,
  Trash2,
  AlertCircle,
  CheckCircle,
  Clock
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Sidebar } from './Sidebar';
import { Progress } from './ui/progress';

type HistoryPageProps = {
  onNavigate: (page: string) => void;
  user: any;
  onLogout: () => void;
};

type ScanResult = {
  id: string;
  condition: string;
  confidence: number;
  ayurvedicTreatment: string;
  instructions: string[];
  herbs: string[];
  lifestyle: string[];
  severity: 'low' | 'medium' | 'high';
  timestamp: Date;
  image?: string;
};

export function HistoryPage({ onNavigate, user, onLogout }: HistoryPageProps) {
  const { t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [selectedSeverity, setSelectedSeverity] = useState('all');
  const [sortBy, setSortBy] = useState('newest');

  // Mock scan history data
  const scanHistory: ScanResult[] = [
    {
      id: '1',
      condition: 'Digestive Imbalance (Agni Mandya)',
      confidence: 89,
      ayurvedicTreatment: 'Digestive Fire Enhancement',
      instructions: ['Take before meals', 'Drink warm water', 'Avoid cold foods'],
      herbs: ['Ginger', 'Cumin', 'Coriander'],
      lifestyle: ['Regular meal times', 'Mindful eating', 'Light exercise'],
      severity: 'medium',
      timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)
    },
    {
      id: '2',
      condition: 'Sleep Disturbance (Anidra)',
      confidence: 76,
      ayurvedicTreatment: 'Vata Pacifying Protocol',
      instructions: ['Take 1 hour before bed', 'Warm milk with herbs', 'Oil massage'],
      herbs: ['Ashwagandha', 'Brahmi', 'Jatamansi'],
      lifestyle: ['Early bedtime', 'Meditation', 'Reduce screen time'],
      severity: 'low',
      timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000)
    },
    {
      id: '3',
      condition: 'Stress & Anxiety (Chinta)',
      confidence: 92,
      ayurvedicTreatment: 'Vata-Pitta Balancing Therapy',
      instructions: ['Take adaptogens twice daily', 'Practice pranayama', 'Apply oil massage'],
      herbs: ['Ashwagandha', 'Brahmi', 'Shankhpushpi', 'Jatamansi'],
      lifestyle: ['Daily meditation', 'Gentle yoga', 'Nature walks'],
      severity: 'high',
      timestamp: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
    },
    {
      id: '4',
      condition: 'Skin Issues (Kushtha)',
      confidence: 78,
      ayurvedicTreatment: 'Blood Purification Protocol',
      instructions: ['Apply herbal paste', 'Take blood purifiers', 'Follow Pitta diet'],
      herbs: ['Neem', 'Turmeric', 'Manjistha', 'Aloe Vera'],
      lifestyle: ['Stay hydrated', 'Avoid sunlight', 'Cotton clothing'],
      severity: 'low',
      timestamp: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000)
    },
    {
      id: '5',
      condition: 'Joint Pain (Sandhivata)',
      confidence: 85,
      ayurvedicTreatment: 'Vata Pacifying Joint Therapy',
      instructions: ['Warm oil massage', 'Hot fomentation', 'Gentle exercises'],
      herbs: ['Guggulu', 'Shallaki', 'Rasna', 'Nirgundi'],
      lifestyle: ['Regular exercise', 'Warm environment', 'Anti-inflammatory diet'],
      severity: 'medium',
      timestamp: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000)
    },
    {
      id: '6',
      condition: 'Respiratory Issues (Shwasa)',
      confidence: 88,
      ayurvedicTreatment: 'Kapha Pacifying Respiratory Protocol',
      instructions: ['Steam inhalation', 'Herbal decoctions', 'Breathing exercises'],
      herbs: ['Vasaka', 'Kantakari', 'Tulsi', 'Pippali'],
      lifestyle: ['Avoid cold foods', 'Regular pranayama', 'Warm environment'],
      severity: 'high',
      timestamp: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000)
    }
  ];

  const filteredHistory = useMemo(() => {
    let filtered = scanHistory;

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(scan => 
        scan.condition.toLowerCase().includes(searchTerm.toLowerCase()) ||
        scan.ayurvedicTreatment.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Severity filter
    if (selectedSeverity !== 'all') {
      filtered = filtered.filter(scan => scan.severity === selectedSeverity);
    }

    // Sort
    if (sortBy === 'newest') {
      filtered.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
    } else if (sortBy === 'oldest') {
      filtered.sort((a, b) => a.timestamp.getTime() - b.timestamp.getTime());
    } else if (sortBy === 'confidence') {
      filtered.sort((a, b) => b.confidence - a.confidence);
    }

    return filtered;
  }, [searchTerm, selectedSeverity, sortBy]);

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'low': return 'text-green-600 bg-green-100 dark:bg-green-900/20 dark:text-green-400';
      case 'medium': return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/20 dark:text-yellow-400';
      case 'high': return 'text-red-600 bg-red-100 dark:bg-red-900/20 dark:text-red-400';
      default: return 'text-gray-600 bg-gray-100 dark:bg-gray-800 dark:text-gray-400';
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'low': return CheckCircle;
      case 'medium': return AlertCircle;
      case 'high': return AlertCircle;
      default: return Clock;
    }
  };

  const getTimeAgo = (date: Date | string) => {
    const now = new Date();
    const targetDate = date instanceof Date ? date : new Date(date);
    const diffTime = Math.abs(now.getTime() - targetDate.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.ceil(diffDays / 7)} weeks ago`;
    return `${Math.ceil(diffDays / 30)} months ago`;
  };

  const exportHistory = () => {
    const csvContent = [
      'Date,Condition,Confidence,Treatment,Severity',
      ...filteredHistory.map(scan => 
        `${scan.timestamp instanceof Date ? scan.timestamp.toLocaleDateString() : new Date(scan.timestamp).toLocaleDateString()},${scan.condition},${scan.confidence}%,${scan.ayurvedicTreatment},${scan.severity}`
      )
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'ayurveda-scan-history.csv';
    a.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 dark:from-gray-900 dark:via-green-900/20 dark:to-emerald-900/20">
      <Sidebar 
        currentPage="history" 
        onNavigate={onNavigate} 
        user={user} 
        onLogout={onLogout} 
      />

      <div className="ml-80 p-8">
        {/* Floating background elements */}
        <div className="fixed inset-0 pointer-events-none">
          {[...Array(10)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-green-400/10 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -25, 0],
                opacity: [0.1, 0.3, 0.1],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 6 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent mb-2">
            {t('scanHistory')} 📊
          </h1>
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            {t('myHealthHistory')}
          </p>
        </motion.div>

        {/* Stats Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8"
        >
          <Card className="backdrop-blur-md bg-white/20 dark:bg-gray-800/20 border border-white/30 rounded-2xl shadow-lg">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 text-white flex items-center justify-center">
                <History className="h-6 w-6" />
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">{t('totalScans')}</p>
              <p className="text-2xl font-bold text-gray-800 dark:text-white">{scanHistory.length}</p>
            </CardContent>
          </Card>

          <Card className="backdrop-blur-md bg-white/20 dark:bg-gray-800/20 border border-white/30 rounded-2xl shadow-lg">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 text-white flex items-center justify-center">
                <TrendingUp className="h-6 w-6" />
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">{t('avgConfidence')}</p>
              <p className="text-2xl font-bold text-gray-800 dark:text-white">
                {Math.round(scanHistory.reduce((sum, scan) => sum + scan.confidence, 0) / scanHistory.length)}%
              </p>
            </CardContent>
          </Card>

          <Card className="backdrop-blur-md bg-white/20 dark:bg-gray-800/20 border border-white/30 rounded-2xl shadow-lg">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-gradient-to-r from-red-500 to-pink-500 text-white flex items-center justify-center">
                <AlertCircle className="h-6 w-6" />
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">{t('highSeverity')}</p>
              <p className="text-2xl font-bold text-gray-800 dark:text-white">
                {scanHistory.filter(scan => scan.severity === 'high').length}
              </p>
            </CardContent>
          </Card>

          <Card className="backdrop-blur-md bg-white/20 dark:bg-gray-800/20 border border-white/30 rounded-2xl shadow-lg">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-gradient-to-r from-purple-500 to-violet-500 text-white flex items-center justify-center">
                <Calendar className="h-6 w-6" />
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">{t('thisMonth')}</p>
              <p className="text-2xl font-bold text-gray-800 dark:text-white">
                {scanHistory.filter(scan => {
                  const now = new Date();
                  const scanDate = scan.timestamp;
                  return scanDate.getMonth() === now.getMonth() && scanDate.getFullYear() === now.getFullYear();
                }).length}
              </p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Filters and Controls */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-8"
        >
          <Card className="backdrop-blur-md bg-white/20 dark:bg-gray-800/20 border border-white/30 rounded-2xl shadow-lg">
            <CardContent className="p-6">
              <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
                <div className="flex flex-col sm:flex-row gap-4 flex-1">
                  <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder={t('searchScans')}
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 backdrop-blur-sm bg-white/50 dark:bg-gray-800/50 border-white/30"
                    />
                  </div>

                  <Select value={selectedSeverity} onValueChange={setSelectedSeverity}>
                    <SelectTrigger className="w-40 backdrop-blur-sm bg-white/50 dark:bg-gray-800/50 border-white/30">
                      <SelectValue placeholder={t('severity')} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">{t('allResults')}</SelectItem>
                      <SelectItem value="low">{t('low')}</SelectItem>
                      <SelectItem value="medium">{t('medium')}</SelectItem>
                      <SelectItem value="high">{t('high')}</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger className="w-40 backdrop-blur-sm bg-white/50 dark:bg-gray-800/50 border-white/30">
                      <SelectValue placeholder={t('sortBy')} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="newest">{t('newest')}</SelectItem>
                      <SelectItem value="oldest">{t('oldest')}</SelectItem>
                      <SelectItem value="confidence">{t('confidence')}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button
                  onClick={exportHistory}
                  variant="outline"
                  className="border-green-300 text-green-600 hover:bg-green-50 dark:border-green-600 dark:text-green-400"
                >
                  <Download className="h-4 w-4 mr-2" />
                  {t('export')}
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* History List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="space-y-6"
        >
          {filteredHistory.length > 0 ? (
            filteredHistory.map((scan, index) => {
              const SeverityIcon = getSeverityIcon(scan.severity);
              return (
                <motion.div
                  key={scan.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  whileHover={{ y: -2 }}
                >
                  <Card className="backdrop-blur-md bg-white/20 dark:bg-gray-800/20 border border-white/30 hover:bg-white/30 dark:hover:bg-gray-800/30 transition-all duration-300 rounded-2xl shadow-lg hover:shadow-xl">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-start space-x-4">
                          <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-green-500/20 to-emerald-500/20 flex items-center justify-center">
                            <SeverityIcon className={`h-6 w-6 ${
                              scan.severity === 'high' ? 'text-red-500' : 
                              scan.severity === 'medium' ? 'text-yellow-500' : 
                              'text-green-500'
                            }`} />
                          </div>
                          <div className="flex-1">
                            <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-1">
                              {scan.condition}
                            </h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                              {scan.ayurvedicTreatment}
                            </p>
                            <div className="flex items-center space-x-4 mb-3">
                              <div className="flex items-center space-x-2">
                                <span className="text-sm text-gray-600 dark:text-gray-400">Confidence:</span>
                                <Progress value={scan.confidence} className="w-20 h-2" />
                                <span className="text-sm font-bold text-green-600 dark:text-green-400">
                                  {scan.confidence}%
                                </span>
                              </div>
                              <Badge className={getSeverityColor(scan.severity)}>
                                {scan.severity.toUpperCase()}
                              </Badge>
                              <span className="text-sm text-gray-500 dark:text-gray-400">
                                {getTimeAgo(scan.timestamp)}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          <Button
                            size="sm"
                            variant="ghost"
                            className="text-green-600 dark:text-green-400 hover:bg-green-500/10"
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            className="text-red-600 dark:text-red-400 hover:bg-red-500/10"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Recommended Herbs
                          </h4>
                          <div className="flex flex-wrap gap-1">
                            {scan.herbs.slice(0, 3).map((herb, i) => (
                              <Badge key={i} variant="outline" className="text-xs bg-green-50 dark:bg-green-900/20">
                                {herb}
                              </Badge>
                            ))}
                            {scan.herbs.length > 3 && (
                              <Badge variant="outline" className="text-xs">
                                +{scan.herbs.length - 3} more
                              </Badge>
                            )}
                          </div>
                        </div>

                        <div>
                          <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Key Instructions
                          </h4>
                          <ul className="text-xs text-gray-600 dark:text-gray-400 space-y-1">
                            {scan.instructions.slice(0, 2).map((instruction, i) => (
                              <li key={i}>• {instruction}</li>
                            ))}
                            {scan.instructions.length > 2 && (
                              <li className="text-green-600 dark:text-green-400">
                                +{scan.instructions.length - 2} more instructions
                              </li>
                            )}
                          </ul>
                        </div>

                        <div>
                          <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Lifestyle Changes
                          </h4>
                          <ul className="text-xs text-gray-600 dark:text-gray-400 space-y-1">
                            {scan.lifestyle.slice(0, 2).map((change, i) => (
                              <li key={i}>• {change}</li>
                            ))}
                            {scan.lifestyle.length > 2 && (
                              <li className="text-green-600 dark:text-green-400">
                                +{scan.lifestyle.length - 2} more changes
                              </li>
                            )}
                          </ul>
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
                <History className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">
                  No scan history found
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  {searchTerm || selectedSeverity !== 'all' 
                    ? 'Try adjusting your filters to see more results.'
                    : 'Start your first AI health scan to see results here.'
                  }
                </p>
                <Button
                  onClick={() => onNavigate('scan')}
                  className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white"
                >
                  Start New Scan
                </Button>
              </CardContent>
            </Card>
          )}
        </motion.div>
      </div>
    </div>
  );
}