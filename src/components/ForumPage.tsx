import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  MessageCircle, 
  Search, 
  Filter, 
  Plus, 
  ThumbsUp, 
  MessageSquare, 
  Eye,
  Clock,
  User,
  Tag,
  Pin,
  CheckCircle,
  AlertCircle,
  Award,
  TrendingUp
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from './ui/dialog';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import { Sidebar } from './Sidebar';
import { useLanguage } from '../utils/i18n/context';
import { toast } from 'sonner@2.0.3';

type ForumPageProps = {
  onNavigate: (page: string) => void;
  user: any;
  onLogout: () => void;
};

type Question = {
  id: string;
  title: string;
  content: string;
  author: {
    name: string;
    avatar: string;
    reputation: number;
    badge?: string;
  };
  category: string;
  tags: string[];
  createdAt: Date;
  views: number;
  upvotes: number;
  answers: Answer[];
  isPinned: boolean;
  isSolved: boolean;
  isUpvoted: boolean;
};

type Answer = {
  id: string;
  content: string;
  author: {
    name: string;
    avatar: string;
    reputation: number;
    badge?: string;
  };
  createdAt: Date;
  upvotes: number;
  isAccepted: boolean;
  isUpvoted: boolean;
};

export function ForumPage({ onNavigate, user, onLogout }: ForumPageProps) {
  const { t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('latest');
  const [selectedQuestion, setSelectedQuestion] = useState<Question | null>(null);
  const [showNewQuestionDialog, setShowNewQuestionDialog] = useState(false);
  const [newQuestion, setNewQuestion] = useState({
    title: '',
    content: '',
    category: 'general',
    tags: ''
  });

  const [questions, setQuestions] = useState<Question[]>([
    {
      id: '1',
      title: 'What is the best time to take Ashwagandha for stress relief?',
      content: 'I\'ve been dealing with chronic stress and anxiety, and my Ayurvedic practitioner recommended Ashwagandha. I\'m wondering when is the optimal time to take it - morning, evening, or with meals? Also, what dosage would be appropriate for a beginner?',
      author: {
        name: 'Sarah Chen',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=64&h=64&fit=crop&crop=face',
        reputation: 245,
        badge: 'Wellness Seeker'
      },
      category: 'herbs',
      tags: ['ashwagandha', 'stress', 'anxiety', 'dosage', 'timing'],
      createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
      views: 127,
      upvotes: 8,
      answers: [
        {
          id: 'a1',
          content: 'For stress and anxiety, I recommend taking Ashwagandha in the evening, about 1-2 hours before bedtime. This timing helps with relaxation and sleep quality. Start with 300-500mg and gradually increase if needed. Always take it with warm milk or water for better absorption.',
          author: {
            name: 'Dr. Priya Sharma',
            avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=64&h=64&fit=crop&crop=face',
            reputation: 1250,
            badge: 'Ayurvedic Expert'
          },
          createdAt: new Date(Date.now() - 1.5 * 60 * 60 * 1000),
          upvotes: 12,
          isAccepted: true,
          isUpvoted: false
        }
      ],
      isPinned: false,
      isSolved: true,
      isUpvoted: false
    },
    {
      id: '2',
      title: 'How to balance Pitta dosha during summer months?',
      content: 'I tend to have high Pitta constitution and summers are really challenging for me. I get irritable, have acidity issues, and my skin breaks out. What are some effective ways to keep Pitta balanced during hot weather?',
      author: {
        name: 'Mike Rodriguez',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=64&h=64&fit=crop&crop=face',
        reputation: 89,
        badge: 'New Member'
      },
      category: 'lifestyle',
      tags: ['pitta', 'summer', 'dosha', 'balance', 'seasonal'],
      createdAt: new Date(Date.now() - 6 * 60 * 60 * 1000),
      views: 203,
      upvotes: 15,
      answers: [
        {
          id: 'a2',
          content: 'Great question! For Pitta in summer, focus on cooling foods like cucumber, mint, coconut water. Avoid spicy and acidic foods. Practice Sheetali pranayama (cooling breath) and try to stay in cool environments during peak hours.',
          author: {
            name: 'Dr. Rakesh Gupta',
            avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=64&h=64&fit=crop&crop=face',
            reputation: 2100,
            badge: 'Ayurvedic Scholar'
          },
          createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000),
          upvotes: 18,
          isAccepted: true,
          isUpvoted: false
        }
      ],
      isPinned: true,
      isSolved: true,
      isUpvoted: false
    },
    {
      id: '3',
      title: 'Best Ayurvedic diet for weight management?',
      content: 'I\'ve been struggling with weight management and want to try an Ayurvedic approach. What foods should I include or avoid? Are there specific eating patterns or timing that would help?',
      author: {
        name: 'Jennifer Wilson',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=64&h=64&fit=crop&crop=face',
        reputation: 156,
        badge: 'Regular Member'
      },
      category: 'diet',
      tags: ['weight-management', 'diet', 'eating-patterns', 'metabolism'],
      createdAt: new Date(Date.now() - 12 * 60 * 60 * 1000),
      views: 89,
      upvotes: 11,
      answers: [],
      isPinned: false,
      isSolved: false,
      isUpvoted: false
    },
    {
      id: '4',
      title: 'Oil pulling benefits - How long before seeing results?',
      content: 'Started oil pulling with sesame oil 2 weeks ago. Haven\'t noticed significant changes yet. How long does it typically take to see benefits like improved oral health and detoxification?',
      author: {
        name: 'David Park',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=64&h=64&fit=crop&crop=face',
        reputation: 67,
        badge: 'New Member'
      },
      category: 'lifestyle',
      tags: ['oil-pulling', 'oral-health', 'detox', 'sesame-oil'],
      createdAt: new Date(Date.now() - 18 * 60 * 60 * 1000),
      views: 145,
      upvotes: 6,
      answers: [
        {
          id: 'a3',
          content: 'I\'ve been oil pulling for 6 months now. First noticed fresher breath within a week, teeth became whiter after a month. Also helped with my gum sensitivity. Stick with it - the benefits are gradual but definitely worth it!',
          author: {
            name: 'Lisa Kumar',
            avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=64&h=64&fit=crop&crop=face',
            reputation: 234,
            badge: 'Wellness Enthusiast'
          },
          createdAt: new Date(Date.now() - 16 * 60 * 60 * 1000),
          upvotes: 7,
          isAccepted: false,
          isUpvoted: false
        }
      ],
      isPinned: false,
      isSolved: false,
      isUpvoted: false
    },
    {
      id: '5',
      title: 'Triphala dosage and timing - Need guidance',
      content: 'I want to start taking Triphala for gentle detox and digestive health. What\'s the recommended dosage for beginners? Should it be taken on empty stomach or with food? Any side effects I should be aware of?',
      author: {
        name: 'Emma Thompson',
        avatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=64&h=64&fit=crop&crop=face',
        reputation: 92,
        badge: 'New Member'
      },
      category: 'herbs',
      tags: ['triphala', 'detox', 'dosage', 'digestive-health'],
      createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
      views: 78,
      upvotes: 4,
      answers: [],
      isPinned: false,
      isSolved: false,
      isUpvoted: false
    }
  ]);

  const categories = [
    { id: 'all', name: t('forum.categories.allCategories'), count: 156 },
    { id: 'general', name: t('forum.categories.general'), count: 45 },
    { id: 'diet', name: t('forum.categories.dietNutrition'), count: 38 },
    { id: 'herbs', name: t('forum.categories.herbsRemedies'), count: 32 },
    { id: 'lifestyle', name: t('forum.categories.lifestyle'), count: 25 },
    { id: 'conditions', name: t('forum.categories.healthConditions'), count: 16 }
  ];

  const filteredQuestions = questions.filter(question => {
    const matchesSearch = question.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         question.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         question.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || question.category === selectedCategory;
    return matchesSearch && matchesCategory;
  }).sort((a, b) => {
    switch (sortBy) {
      case 'latest': return b.createdAt.getTime() - a.createdAt.getTime();
      case 'popular': return b.upvotes - a.upvotes;
      case 'answered': return b.answers.length - a.answers.length;
      case 'views': return b.views - a.views;
      default: return 0;
    }
  });

  const handleUpvoteQuestion = (questionId: string) => {
    setQuestions(prev => prev.map(question => {
      if (question.id === questionId) {
        const isCurrentlyUpvoted = question.isUpvoted;
        return {
          ...question,
          upvotes: isCurrentlyUpvoted ? question.upvotes - 1 : question.upvotes + 1,
          isUpvoted: !isCurrentlyUpvoted
        };
      }
      return question;
    }));
    toast.success(t('forum.voteUpdated'));
  };

  const handleUpvoteAnswer = (questionId: string, answerId: string) => {
    setQuestions(prev => prev.map(question => {
      if (question.id === questionId) {
        return {
          ...question,
          answers: question.answers.map(answer => {
            if (answer.id === answerId) {
              const isCurrentlyUpvoted = answer.isUpvoted;
              return {
                ...answer,
                upvotes: isCurrentlyUpvoted ? answer.upvotes - 1 : answer.upvotes + 1,
                isUpvoted: !isCurrentlyUpvoted
              };
            }
            return answer;
          })
        };
      }
      return question;
    }));
    toast.success(t('forum.voteUpdated'));
  };

  const handleSubmitQuestion = () => {
    if (!newQuestion.title || !newQuestion.content) {
      toast.error(t('forum.fillRequiredFields'));
      return;
    }

    toast.success(t('forum.questionPosted'));
    setShowNewQuestionDialog(false);
    setNewQuestion({ title: '', content: '', category: 'general', tags: '' });
  };

  const getTimeAgo = (date: Date | string) => {
    const now = new Date();
    const targetDate = date instanceof Date ? date : new Date(date);
    const diffTime = Math.abs(now.getTime() - targetDate.getTime());
    const diffHours = Math.ceil(diffTime / (1000 * 60 * 60));
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffHours < 24) return `${diffHours}${t('forum.timeAgo.hoursAgo')}`;
    if (diffDays < 7) return `${diffDays}${t('forum.timeAgo.daysAgo')}`;
    if (diffDays < 30) return `${Math.ceil(diffDays / 7)}${t('forum.timeAgo.weeksAgo')}`;
    return `${Math.ceil(diffDays / 30)}${t('forum.timeAgo.monthsAgo')}`;
  };

  const getBadgeColor = (badge: string) => {
    const badgeKey = badge.toLowerCase().replace(/\s+/g, '');
    switch (badgeKey) {
      case 'ayurvedicexpert': return 'bg-purple-500 text-white';
      case 'ayurvedicscholar': return 'bg-blue-500 text-white';
      case 'wellnessenthusiast': return 'bg-green-500 text-white';
      case 'wellnessseeker': return 'bg-emerald-500 text-white';
      case 'regularmember': return 'bg-gray-500 text-white';
      case 'newmember': return 'bg-orange-500 text-white';
      default: return 'bg-gray-400 text-white';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 dark:from-gray-900 dark:via-green-900/20 dark:to-emerald-900/20">
      <Sidebar 
        currentPage="forum" 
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
                {t('forum.title')}
              </h1>
              <p className="text-gray-600 dark:text-gray-400 text-lg">
                {t('forum.subtitle')}
              </p>
            </div>
            <Dialog open={showNewQuestionDialog} onOpenChange={setShowNewQuestionDialog}>
              <DialogTrigger asChild>
                <Button className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white shadow-lg">
                  <Plus className="h-5 w-5 mr-2" />
                  {t('forum.askQuestion')}
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>Ask a New Question</DialogTitle>
                  <DialogDescription>
                    Share your question with the SwasthVedha community and get expert advice.
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                      Question Title *
                    </label>
                    <Input
                      placeholder="What's your question about?"
                      value={newQuestion.title}
                      onChange={(e) => setNewQuestion(prev => ({ ...prev, title: e.target.value }))}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                      Category
                    </label>
                    <Select
                      value={newQuestion.category}
                      onValueChange={(value) => setNewQuestion(prev => ({ ...prev, category: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.slice(1).map(category => (
                          <SelectItem key={category.id} value={category.id}>
                            {category.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                      Question Details *
                    </label>
                    <Textarea
                      placeholder="Provide more details about your question..."
                      value={newQuestion.content}
                      onChange={(e) => setNewQuestion(prev => ({ ...prev, content: e.target.value }))}
                      rows={6}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                      Tags (comma separated)
                    </label>
                    <Input
                      placeholder="e.g., herbs, digestion, stress"
                      value={newQuestion.tags}
                      onChange={(e) => setNewQuestion(prev => ({ ...prev, tags: e.target.value }))}
                    />
                  </div>
                  <div className="flex justify-end space-x-2 pt-4">
                    <Button variant="outline" onClick={() => setShowNewQuestionDialog(false)}>
                      Cancel
                    </Button>
                    <Button onClick={handleSubmitQuestion} className="bg-gradient-to-r from-green-500 to-emerald-500 text-white">
                      Post Question
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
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
                <MessageCircle className="h-6 w-6" />
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Total Questions</p>
              <p className="text-2xl font-bold text-gray-800 dark:text-white">{questions.length}</p>
            </CardContent>
          </Card>

          <Card className="backdrop-blur-md bg-white/20 dark:bg-gray-800/20 border border-white/30 rounded-2xl shadow-lg">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 text-white flex items-center justify-center">
                <CheckCircle className="h-6 w-6" />
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Solved</p>
              <p className="text-2xl font-bold text-gray-800 dark:text-white">
                {questions.filter(q => q.isSolved).length}
              </p>
            </CardContent>
          </Card>

          <Card className="backdrop-blur-md bg-white/20 dark:bg-gray-800/20 border border-white/30 rounded-2xl shadow-lg">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-gradient-to-r from-orange-500 to-red-500 text-white flex items-center justify-center">
                <User className="h-6 w-6" />
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Active Members</p>
              <p className="text-2xl font-bold text-gray-800 dark:text-white">245</p>
            </CardContent>
          </Card>

          <Card className="backdrop-blur-md bg-white/20 dark:bg-gray-800/20 border border-white/30 rounded-2xl shadow-lg">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-gradient-to-r from-purple-500 to-violet-500 text-white flex items-center justify-center">
                <Award className="h-6 w-6" />
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Experts</p>
              <p className="text-2xl font-bold text-gray-800 dark:text-white">12</p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Search and Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-8"
        >
          <Card className="backdrop-blur-md bg-white/20 dark:bg-gray-800/20 border border-white/30 rounded-2xl shadow-lg">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search questions, answers, or tags..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="w-full md:w-48">
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map(category => (
                      <SelectItem key={category.id} value={category.id}>
                        {category.name} ({category.count})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-full md:w-32">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="latest">Latest</SelectItem>
                    <SelectItem value="popular">Popular</SelectItem>
                    <SelectItem value="answered">Most Answered</SelectItem>
                    <SelectItem value="views">Most Viewed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Questions List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="space-y-6"
        >
          {filteredQuestions.length > 0 ? (
            filteredQuestions.map((question, index) => (
              <motion.div
                key={question.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ y: -2 }}
              >
                <Card className="backdrop-blur-md bg-white/20 dark:bg-gray-800/20 border border-white/30 hover:bg-white/30 dark:hover:bg-gray-800/30 transition-all duration-300 rounded-2xl shadow-lg hover:shadow-xl">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="flex flex-col items-center space-y-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleUpvoteQuestion(question.id)}
                          className={`flex flex-col items-center space-y-1 ${
                            question.isUpvoted 
                              ? 'text-green-600 bg-green-50 dark:bg-green-900/20' 
                              : 'text-gray-500 hover:text-green-600'
                          }`}
                        >
                          <ThumbsUp className={`h-5 w-5 ${question.isUpvoted ? 'fill-current' : ''}`} />
                          <span className="text-xs font-medium">{question.upvotes}</span>
                        </Button>
                        <div className="flex flex-col items-center space-y-1 text-gray-500 dark:text-gray-400">
                          <MessageSquare className="h-4 w-4" />
                          <span className="text-xs">{question.answers.length}</span>
                        </div>
                        <div className="flex flex-col items-center space-y-1 text-gray-500 dark:text-gray-400">
                          <Eye className="h-4 w-4" />
                          <span className="text-xs">{question.views}</span>
                        </div>
                      </div>

                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-center space-x-2">
                            {question.isPinned && (
                              <Pin className="h-4 w-4 text-blue-500" />
                            )}
                            {question.isSolved && (
                              <CheckCircle className="h-4 w-4 text-green-500" />
                            )}
                            <h3 className="text-lg font-bold text-gray-900 dark:text-white cursor-pointer hover:text-green-600 dark:hover:text-green-400 transition-colors">
                              {question.title}
                            </h3>
                          </div>
                        </div>

                        <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-2">
                          {question.content}
                        </p>

                        <div className="flex flex-wrap gap-2 mb-4">
                          {question.tags.map((tag, tagIndex) => (
                            <Badge key={tagIndex} variant="outline" className="text-xs bg-gray-50 dark:bg-gray-800">
                              {tag}
                            </Badge>
                          ))}
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <Avatar className="h-8 w-8">
                              <AvatarImage src={question.author.avatar} alt={question.author.name} />
                              <AvatarFallback>{question.author.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div>
                              <div className="flex items-center space-x-2">
                                <p className="text-sm font-medium text-gray-900 dark:text-white">
                                  {question.author.name}
                                </p>
                                {question.author.badge && (
                                  <Badge className={`text-xs ${getBadgeColor(question.author.badge)}`}>
                                    {question.author.badge}
                                  </Badge>
                                )}
                              </div>
                              <div className="flex items-center space-x-2 text-xs text-gray-500 dark:text-gray-400">
                                <span>{question.author.reputation} reputation</span>
                                <span>•</span>
                                <span>{getTimeAgo(question.createdAt)}</span>
                              </div>
                            </div>
                          </div>

                          <Badge variant="outline" className="text-xs">
                            {categories.find(c => c.id === question.category)?.name}
                          </Badge>
                        </div>

                        {/* Show answers if any */}
                        {question.answers.length > 0 && (
                          <div className="mt-4 pl-4 border-l-2 border-green-200 dark:border-green-800">
                            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Latest Answer:</p>
                            <div className="bg-gray-50 dark:bg-gray-800/50 rounded-lg p-3">
                              <p className="text-sm text-gray-700 dark:text-gray-300 mb-2">
                                {question.answers[0].content.substring(0, 150)}...
                              </p>
                              <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-2">
                                  <Avatar className="h-6 w-6">
                                    <AvatarImage src={question.answers[0].author.avatar} alt={question.answers[0].author.name} />
                                    <AvatarFallback>{question.answers[0].author.name.charAt(0)}</AvatarFallback>
                                  </Avatar>
                                  <span className="text-xs text-gray-600 dark:text-gray-400">
                                    {question.answers[0].author.name}
                                  </span>
                                  {question.answers[0].author.badge && (
                                    <Badge className={`text-xs ${getBadgeColor(question.answers[0].author.badge)}`}>
                                      {question.answers[0].author.badge}
                                    </Badge>
                                  )}
                                </div>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => handleUpvoteAnswer(question.id, question.answers[0].id)}
                                  className={`flex items-center space-x-1 ${
                                    question.answers[0].isUpvoted 
                                      ? 'text-green-600 bg-green-50 dark:bg-green-900/20' 
                                      : 'text-gray-500 hover:text-green-600'
                                  }`}
                                >
                                  <ThumbsUp className={`h-3 w-3 ${question.answers[0].isUpvoted ? 'fill-current' : ''}`} />
                                  <span className="text-xs">{question.answers[0].upvotes}</span>
                                </Button>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))
          ) : (
            <Card className="backdrop-blur-md bg-white/20 dark:bg-gray-800/20 border border-white/30 rounded-2xl shadow-lg">
              <CardContent className="p-12 text-center">
                <MessageCircle className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-2">
                  No questions found
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  Try adjusting your search or filters, or be the first to ask a question!
                </p>
                <Button
                  onClick={() => setShowNewQuestionDialog(true)}
                  className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Ask the First Question
                </Button>
              </CardContent>
            </Card>
          )}
        </motion.div>
      </div>
    </div>
  );
}