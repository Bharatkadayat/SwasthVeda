import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  BookOpen, 
  Search, 
  Filter, 
  Clock, 
  User, 
  Eye,
  Heart,
  Share2,
  Bookmark,
  TrendingUp,
  Star,
  Play,
  Download
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Sidebar } from './Sidebar';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { toast } from 'sonner@2.0.3';
import { useLanguage } from '../utils/i18n/context';

type KnowledgeHubPageProps = {
  onNavigate: (page: string) => void;
  user: any;
  onLogout: () => void;
};

type Article = {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  category: string;
  readTime: number;
  publishedAt: Date;
  image: string;
  tags: string[];
  likes: number;
  views: number;
  isFeatured: boolean;
  isBookmarked: boolean;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  type: 'article' | 'video' | 'guide' | 'recipe';
};

export function KnowledgeHubPage({ onNavigate, user, onLogout }: KnowledgeHubPageProps) {
  const { t, translations } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedType, setSelectedType] = useState('all');
  const [sortBy, setSortBy] = useState('latest');
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [bookmarkedArticles, setBookmarkedArticles] = useState<string[]>(['1', '3']);

  const categories = [
    { id: 'all', name: translations?.knowledgeHub?.categories?.allTopics || 'All Topics', count: 24 },
    { id: 'diet', name: translations?.knowledgeHub?.categories?.dietNutrition || 'Diet & Nutrition', count: 8 },
    { id: 'yoga', name: translations?.knowledgeHub?.categories?.yogaMeditation || 'Yoga & Meditation', count: 6 },
    { id: 'herbs', name: translations?.knowledgeHub?.categories?.herbsRemedies || 'Herbs & Remedies', count: 5 },
    { id: 'lifestyle', name: translations?.knowledgeHub?.categories?.lifestyle || 'Lifestyle', count: 3 },
    { id: 'philosophy', name: translations?.knowledgeHub?.categories?.ayurvedicPhilosophy || 'Ayurvedic Philosophy', count: 2 }
  ];

  const articles: Article[] = [
    {
      id: '1',
      title: 'Understanding Your Dosha: A Complete Guide to Ayurvedic Body Types',
      excerpt: 'Discover your unique constitutional type and learn how to balance Vata, Pitta, and Kapha for optimal health.',
      content: 'In Ayurveda, understanding your dosha (constitutional type) is fundamental to achieving optimal health and well-being. The three doshas - Vata, Pitta, and Kapha - represent different combinations of the five elements...',
      author: 'Dr. Priya Sharma',
      category: 'philosophy',
      readTime: 12,
      publishedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      image: 'https://images.unsplash.com/photo-1654678747269-c4c2d53a494b',
      tags: ['doshas', 'constitution', 'vata', 'pitta', 'kapha'],
      likes: 156,
      views: 2341,
      isFeatured: true,
      isBookmarked: true,
      difficulty: 'beginner',
      type: 'guide'
    },
    {
      id: '2',
      title: 'The Golden Spice: 10 Health Benefits of Turmeric in Ayurveda',
      excerpt: 'Explore the powerful healing properties of turmeric and how to incorporate this wonder spice into your daily routine.',
      content: 'Turmeric, known as "golden spice," has been revered in Ayurveda for thousands of years for its remarkable healing properties...',
      author: 'Acharya Ramesh Kumar',
      category: 'herbs',
      readTime: 8,
      publishedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
      image: 'https://images.unsplash.com/photo-1634114627043-9a2abf455494',
      tags: ['turmeric', 'herbs', 'inflammation', 'immunity'],
      likes: 243,
      views: 3567,
      isFeatured: false,
      isBookmarked: false,
      difficulty: 'beginner',
      type: 'article'
    },
    {
      id: '3',
      title: 'Morning Ayurvedic Routine: Start Your Day with Ancient Wisdom',
      excerpt: 'Learn the traditional Dinacharya (daily routine) practices that can transform your health and energy levels.',
      content: 'The concept of Dinacharya in Ayurveda emphasizes the importance of aligning our daily activities with the natural rhythms...',
      author: 'Vaidya Anjali Mehta',
      category: 'lifestyle',
      readTime: 15,
      publishedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
      image: 'https://images.unsplash.com/photo-1655970580622-4a547789c850',
      tags: ['dinacharya', 'morning routine', 'lifestyle', 'wellness'],
      likes: 189,
      views: 2890,
      isFeatured: true,
      isBookmarked: true,
      difficulty: 'intermediate',
      type: 'guide'
    },
    {
      id: '4',
      title: 'Pranayama for Beginners: Breathing Techniques for Balance',
      excerpt: 'Master the art of conscious breathing with these simple yet powerful pranayama techniques.',
      content: 'Pranayama, the practice of controlled breathing, is one of the most accessible and powerful tools in yoga and Ayurveda...',
      author: 'Yogi Suresh Patel',
      category: 'yoga',
      readTime: 10,
      publishedAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
      image: 'https://images.unsplash.com/photo-1654678747269-c4c2d53a494b',
      tags: ['pranayama', 'breathing', 'yoga', 'meditation'],
      likes: 134,
      views: 1876,
      isFeatured: false,
      isBookmarked: false,
      difficulty: 'beginner',
      type: 'video'
    },
    {
      id: '5',
      title: 'Ayurvedic Cooking: Balancing Taste and Nutrition',
      excerpt: 'Discover how to cook with the six tastes of Ayurveda for both flavor and therapeutic benefits.',
      content: 'In Ayurvedic cooking, food is considered medicine. The ancient science recognizes six tastes (rasas)...',
      author: 'Chef Kavita Rao',
      category: 'diet',
      readTime: 12,
      publishedAt: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000),
      image: 'https://images.unsplash.com/photo-1634114627043-9a2abf455494',
      tags: ['cooking', 'nutrition', 'taste', 'recipes'],
      likes: 98,
      views: 1543,
      isFeatured: false,
      isBookmarked: false,
      difficulty: 'intermediate',
      type: 'recipe'
    },
    {
      id: '6',
      title: 'Seasonal Detox: Cleansing According to Ayurvedic Principles',
      excerpt: 'Learn how to detoxify your body naturally using seasonal cleansing methods from Ayurveda.',
      content: 'Seasonal detoxification is a cornerstone of Ayurvedic health maintenance. Unlike harsh modern cleanses...',
      author: 'Dr. Rakesh Gupta',
      category: 'lifestyle',
      readTime: 14,
      publishedAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000),
      image: 'https://images.unsplash.com/photo-1584557727533-2fa7c41bbf63',
      tags: ['detox', 'cleansing', 'seasons', 'health'],
      likes: 167,
      views: 2234,
      isFeatured: true,
      isBookmarked: false,
      difficulty: 'advanced',
      type: 'guide'
    }
  ];

  const filteredArticles = articles.filter(article => {
    const matchesSearch = article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         article.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         article.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || article.category === selectedCategory;
    const matchesType = selectedType === 'all' || article.type === selectedType;
    return matchesSearch && matchesCategory && matchesType;
  }).sort((a, b) => {
    switch (sortBy) {
      case 'latest': return b.publishedAt.getTime() - a.publishedAt.getTime();
      case 'oldest': return a.publishedAt.getTime() - b.publishedAt.getTime();
      case 'popular': return b.views - a.views;
      case 'liked': return b.likes - a.likes;
      default: return 0;
    }
  });

  const toggleBookmark = (articleId: string) => {
    setBookmarkedArticles(prev => {
      const isBookmarked = prev.includes(articleId);
      const bookmarks = isBookmarked ? prev.filter(id => id !== articleId) : [...prev, articleId];
      localStorage.setItem('swasthvedha_bookmarks', JSON.stringify(bookmarks));
      
      if (isBookmarked) {
        toast.success(translations?.knowledgeHub?.removedFromBookmarks || 'Removed from bookmarks');
        return prev.filter(id => id !== articleId);
      } else {
        toast.success(translations?.knowledgeHub?.addedToBookmarks || 'Added to bookmarks');
        return [...prev, articleId];
      }
    });
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'video': return Play;
      case 'guide': return BookOpen;
      case 'recipe': return Heart;
      default: return BookOpen;
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'text-green-600 bg-green-100 dark:bg-green-900/20 dark:text-green-400';
      case 'intermediate': return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/20 dark:text-yellow-400';
      case 'advanced': return 'text-red-600 bg-red-100 dark:bg-red-900/20 dark:text-red-400';
      default: return 'text-gray-600 bg-gray-100 dark:bg-gray-800 dark:text-gray-400';
    }
  };

  const getTimeAgo = (date: Date) => {
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return translations?.knowledgeHub?.timeAgo?.yesterday || 'yesterday';
    if (diffDays < 7) return `${diffDays} ${translations?.knowledgeHub?.timeAgo?.daysAgo || 'days ago'}`;
    if (diffDays < 30) return `${Math.ceil(diffDays / 7)} ${translations?.knowledgeHub?.timeAgo?.weeksAgo || 'weeks ago'}`;
    return `${Math.ceil(diffDays / 30)} ${translations?.knowledgeHub?.timeAgo?.monthsAgo || 'months ago'}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 dark:from-gray-900 dark:via-green-900/20 dark:to-emerald-900/20">
      <Sidebar 
        currentPage="knowledge" 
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
          <h1 className="text-4xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent mb-2">
            {translations?.knowledgeHub?.title || 'Knowledge Hub 📚'}
          </h1>
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            {translations?.knowledgeHub?.subtitle || 'Explore ancient wisdom and modern insights in Ayurvedic health and wellness'}
          </p>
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
                <BookOpen className="h-6 w-6" />
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">{translations?.knowledgeHub?.totalArticles || 'Total Articles'}</p>
              <p className="text-2xl font-bold text-gray-800 dark:text-white">{articles.length}</p>
            </CardContent>
          </Card>

          <Card className="backdrop-blur-md bg-white/20 dark:bg-gray-800/20 border border-white/30 rounded-2xl shadow-lg">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 text-white flex items-center justify-center">
                <Eye className="h-6 w-6" />
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Total Views</p>
              <p className="text-2xl font-bold text-gray-800 dark:text-white">
                {(articles.reduce((sum, article) => sum + article.views, 0) / 1000).toFixed(1)}k
              </p>
            </CardContent>
          </Card>

          <Card className="backdrop-blur-md bg-white/20 dark:bg-gray-800/20 border border-white/30 rounded-2xl shadow-lg">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-gradient-to-r from-purple-500 to-violet-500 text-white flex items-center justify-center">
                <Bookmark className="h-6 w-6" />
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Bookmarked</p>
              <p className="text-2xl font-bold text-gray-800 dark:text-white">{bookmarkedArticles.length}</p>
            </CardContent>
          </Card>

          <Card className="backdrop-blur-md bg-white/20 dark:bg-gray-800/20 border border-white/30 rounded-2xl shadow-lg">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-gradient-to-r from-orange-500 to-red-500 text-white flex items-center justify-center">
                <TrendingUp className="h-6 w-6" />
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">This Week</p>
              <p className="text-2xl font-bold text-gray-800 dark:text-white">3</p>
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
              <div className="flex flex-col lg:flex-row gap-4 items-center">
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search articles, topics, or tags..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 backdrop-blur-sm bg-white/50 dark:bg-gray-800/50 border-white/30"
                  />
                </div>

                <div className="flex gap-4 items-center">
                  <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                    <SelectTrigger className="w-48 backdrop-blur-sm bg-white/50 dark:bg-gray-800/50 border-white/30">
                      <SelectValue placeholder="Category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map(category => (
                        <SelectItem key={category.id} value={category.id}>
                          {category.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <Select value={selectedType} onValueChange={setSelectedType}>
                    <SelectTrigger className="w-32 backdrop-blur-sm bg-white/50 dark:bg-gray-800/50 border-white/30">
                      <SelectValue placeholder="Type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Types</SelectItem>
                      <SelectItem value="article">Articles</SelectItem>
                      <SelectItem value="video">Videos</SelectItem>
                      <SelectItem value="guide">Guides</SelectItem>
                      <SelectItem value="recipe">Recipes</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger className="w-40 backdrop-blur-sm bg-white/50 dark:bg-gray-800/50 border-white/30">
                      <SelectValue placeholder="Sort by" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="latest">Latest</SelectItem>
                      <SelectItem value="popular">Most Popular</SelectItem>
                      <SelectItem value="liked">Most Liked</SelectItem>
                      <SelectItem value="oldest">Oldest</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Featured Articles */}
        {filteredArticles.some(article => article.isFeatured) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mb-8"
          >
            <h2 className="text-2xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent mb-6">
              Featured Content ⭐
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredArticles.filter(article => article.isFeatured).slice(0, 2).map((article, index) => {
                const TypeIcon = getTypeIcon(article.type);
                return (
                  <motion.div
                    key={article.id}
                    initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    whileHover={{ y: -5 }}
                    className="cursor-pointer"
                  >
                    <Card className="backdrop-blur-md bg-white/20 dark:bg-gray-800/20 border border-white/30 hover:bg-white/30 dark:hover:bg-gray-800/30 transition-all duration-300 rounded-2xl shadow-lg hover:shadow-xl overflow-hidden">
                      <div className="aspect-video relative overflow-hidden">
                        <ImageWithFallback 
                          src={article.image}
                          alt={article.title}
                          className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                        <div className="absolute top-4 left-4 flex items-center space-x-2">
                          <Badge className="bg-orange-500 text-white">
                            <Star className="h-3 w-3 mr-1" />
                            Featured
                          </Badge>
                          <Badge className={getDifficultyColor(article.difficulty)}>
                            {article.difficulty}
                          </Badge>
                        </div>
                        <div className="absolute bottom-4 left-4 right-4">
                          <h3 className="text-white font-bold text-lg mb-2 line-clamp-2">
                            {article.title}
                          </h3>
                          <div className="flex items-center text-white/80 text-sm space-x-4">
                            <div className="flex items-center space-x-1">
                              <TypeIcon className="h-4 w-4" />
                              <span className="capitalize">{article.type}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Clock className="h-4 w-4" />
                              <span>{article.readTime} min</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Eye className="h-4 w-4" />
                              <span>{article.views}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* Articles Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h2 className="text-2xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent mb-6">
            All Articles
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArticles.map((article, index) => {
              const TypeIcon = getTypeIcon(article.type);
              const isBookmarked = bookmarkedArticles.includes(article.id);
              
              return (
                <motion.div
                  key={article.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="cursor-pointer"
                >
                  <Card className="backdrop-blur-md bg-white/20 dark:bg-gray-800/20 border border-white/30 hover:bg-white/30 dark:hover:bg-gray-800/30 transition-all duration-300 rounded-2xl shadow-lg hover:shadow-xl h-full">
                    <div className="aspect-video relative overflow-hidden">
                      <ImageWithFallback 
                        src={article.image}
                        alt={article.title}
                        className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                      />
                      <div className="absolute top-2 left-2 flex items-center space-x-1">
                        <Badge className={getDifficultyColor(article.difficulty)} variant="secondary">
                          {article.difficulty}
                        </Badge>
                        <Badge variant="outline" className="bg-white/80 text-gray-700">
                          <TypeIcon className="h-3 w-3 mr-1" />
                          {article.type}
                        </Badge>
                      </div>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="absolute top-2 right-2 w-8 h-8 p-0 rounded-full bg-white/80 hover:bg-white"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleBookmark(article.id);
                        }}
                      >
                        <Bookmark 
                          className={`h-4 w-4 ${
                            isBookmarked 
                              ? 'text-blue-500 fill-current' 
                              : 'text-gray-600'
                          }`} 
                        />
                      </Button>
                    </div>

                    <CardContent className="p-6">
                      <div className="mb-3">
                        <h3 className="font-bold text-gray-800 dark:text-white mb-2 line-clamp-2">
                          {article.title}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-3">
                          {article.excerpt}
                        </p>
                      </div>

                      <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400 mb-3">
                        <div className="flex items-center space-x-1">
                          <User className="h-4 w-4" />
                          <span>{article.author}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Clock className="h-4 w-4" />
                          <span>{article.readTime} min</span>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-1 mb-4">
                        {article.tags.slice(0, 3).map((tag, i) => (
                          <Badge key={i} variant="outline" className="text-xs bg-green-50 dark:bg-green-900/20">
                            #{tag}
                          </Badge>
                        ))}
                        {article.tags.length > 3 && (
                          <Badge variant="outline" className="text-xs">
                            +{article.tags.length - 3}
                          </Badge>
                        )}
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
                          <div className="flex items-center space-x-1">
                            <Heart className="h-4 w-4" />
                            <span>{article.likes}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Eye className="h-4 w-4" />
                            <span>{article.views}</span>
                          </div>
                        </div>
                        <span className="text-xs text-gray-400">
                          {getTimeAgo(article.publishedAt)}
                        </span>
                      </div>

                      <div className="flex items-center justify-between pt-4 border-t border-white/20 mt-4">
                        <Button
                          size="sm"
                          className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white"
                        >
                          Read {article.type === 'video' ? 'Watch' : 'More'}
                        </Button>
                        <div className="flex space-x-2">
                          <Button size="sm" variant="ghost" className="w-8 h-8 p-0">
                            <Share2 className="h-4 w-4" />
                          </Button>
                          {article.type === 'guide' && (
                            <Button size="sm" variant="ghost" className="w-8 h-8 p-0">
                              <Download className="h-4 w-4" />
                            </Button>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {filteredArticles.length === 0 && (
          <Card className="backdrop-blur-md bg-white/20 dark:bg-gray-800/20 border border-white/30 rounded-2xl shadow-lg mt-8">
            <CardContent className="p-12 text-center">
              <BookOpen className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">
                No articles found
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Try adjusting your search or filters to find relevant content.
              </p>
              <Button
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCategory('all');
                  setSelectedType('all');
                }}
                className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white"
              >
                Clear Filters
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}