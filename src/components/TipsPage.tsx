import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Lightbulb, 
  Heart, 
  Leaf, 
  Sun, 
  Moon, 
  Coffee, 
  Utensils,
  Dumbbell,
  Brain,
  Droplets,
  Calendar,
  Clock,
  Star,
  Bookmark,
  Share2
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Label } from './ui/label';
import { Sidebar } from './Sidebar';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { toast } from 'sonner@2.0.3';

type TipsPageProps = {
  onNavigate: (page: string) => void;
  user: any;
  onLogout: () => void;
};

type Tip = {
  id: string;
  title: string;
  description: string;
  category: string;
  timeOfDay: string;
  season: string;
  dosha: string[];
  difficulty: 'easy' | 'medium' | 'advanced';
  duration: string;
  benefits: string[];
  instructions: string[];
  precautions?: string[];
  image: string;
  isBookmarked: boolean;
  likes: number;
  publishedAt: Date;
  author: string;
};

export function TipsPage({ onNavigate, user, onLogout }: TipsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedTimeOfDay, setSelectedTimeOfDay] = useState('all');
  const [bookmarkedTips, setBookmarkedTips] = useState<string[]>(['1', '3', '5']);

  const categories = [
    { id: 'all', name: 'All Tips', icon: Lightbulb, color: 'from-yellow-500 to-orange-500' },
    { id: 'diet', name: 'Diet & Nutrition', icon: Utensils, color: 'from-green-500 to-emerald-500' },
    { id: 'exercise', name: 'Exercise & Yoga', icon: Dumbbell, color: 'from-blue-500 to-cyan-500' },
    { id: 'mental', name: 'Mental Wellness', icon: Brain, color: 'from-purple-500 to-violet-500' },
    { id: 'sleep', name: 'Sleep & Rest', icon: Moon, color: 'from-indigo-500 to-purple-500' },
    { id: 'seasonal', name: 'Seasonal Care', icon: Sun, color: 'from-orange-500 to-red-500' },
    { id: 'herbal', name: 'Herbal Remedies', icon: Leaf, color: 'from-green-600 to-teal-600' }
  ];

  const timeOfDayOptions = [
    { id: 'all', name: 'All Times' },
    { id: 'morning', name: 'Morning' },
    { id: 'afternoon', name: 'Afternoon' },
    { id: 'evening', name: 'Evening' },
    { id: 'night', name: 'Night' }
  ];

  const tips: Tip[] = [
    {
      id: '1',
      title: 'Start Your Day with Warm Lemon Water',
      description: 'Begin each morning with a glass of warm water mixed with fresh lemon juice to kickstart your digestive fire and detoxify your system.',
      category: 'diet',
      timeOfDay: 'morning',
      season: 'all',
      dosha: ['Vata', 'Kapha'],
      difficulty: 'easy',
      duration: '5 minutes',
      benefits: ['Improves digestion', 'Boosts immunity', 'Aids detoxification', 'Provides vitamin C'],
      instructions: [
        'Heat 1 cup of water to warm (not boiling)',
        'Squeeze half a fresh lemon into the water',
        'Add a pinch of pink salt if desired',
        'Drink on empty stomach',
        'Wait 30 minutes before eating breakfast'
      ],
      precautions: ['Avoid if you have severe acidity', 'Use a straw to protect tooth enamel'],
      image: 'https://images.unsplash.com/photo-1584557727533-2fa7c41bbf63',
      isBookmarked: true,
      likes: 234,
      publishedAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
      author: 'Dr. Priya Sharma'
    },
    {
      id: '2',
      title: 'Practice Alternate Nostril Breathing (Nadi Shodhana)',
      description: 'This powerful pranayama technique balances the nervous system and enhances mental clarity and focus.',
      category: 'mental',
      timeOfDay: 'morning',
      season: 'all',
      dosha: ['Vata', 'Pitta'],
      difficulty: 'medium',
      duration: '10-15 minutes',
      benefits: ['Reduces stress', 'Improves focus', 'Balances nervous system', 'Enhances meditation'],
      instructions: [
        'Sit comfortably with spine straight',
        'Use right thumb to close right nostril',
        'Inhale through left nostril for 4 counts',
        'Close left nostril with ring finger, release thumb',
        'Exhale through right nostril for 4 counts',
        'Inhale through right nostril',
        'Switch and exhale through left nostril',
        'This completes one round - repeat 5-10 times'
      ],
      image: 'https://images.unsplash.com/photo-1654678747269-c4c2d53a494b',
      isBookmarked: false,
      likes: 189,
      publishedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      author: 'Yogi Suresh Patel'
    },
    {
      id: '3',
      title: 'Evening Oil Massage (Abhyanga)',
      description: 'Self-massage with warm oil before bath improves circulation, nourishes skin, and promotes better sleep.',
      category: 'sleep',
      timeOfDay: 'evening',
      season: 'all',
      dosha: ['Vata'],
      difficulty: 'easy',
      duration: '15-20 minutes',
      benefits: ['Improves sleep quality', 'Nourishes skin', 'Reduces stress', 'Improves circulation'],
      instructions: [
        'Warm sesame or coconut oil gently',
        'Start with scalp and work downward',
        'Use circular motions on joints',
        'Use long strokes on limbs',
        'Pay attention to feet and hands',
        'Let oil absorb for 15 minutes',
        'Take a warm shower or bath'
      ],
      precautions: ['Use organic, cold-pressed oils', 'Avoid if you have skin infections'],
      image: 'https://images.unsplash.com/photo-1528272252360-5efd274e36fb',
      isBookmarked: true,
      likes: 156,
      publishedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      author: 'Vaidya Anjali Mehta'
    },
    {
      id: '4',
      title: 'Spice Your Food According to Season',
      description: 'Use warming spices in winter and cooling spices in summer to maintain dosha balance throughout the year.',
      category: 'seasonal',
      timeOfDay: 'all',
      season: 'all',
      dosha: ['Vata', 'Pitta', 'Kapha'],
      difficulty: 'easy',
      duration: 'Throughout meals',
      benefits: ['Balances doshas', 'Improves digestion', 'Boosts immunity', 'Enhances flavor'],
      instructions: [
        'Winter: Use ginger, cinnamon, cardamom, cloves',
        'Spring: Use turmeric, coriander, fennel',
        'Summer: Use mint, cilantro, coconut, rose water',
        'Monsoon: Use ginger, pepper, asafoetida',
        'Add spices while cooking for better absorption',
        'Start with small amounts and adjust to taste'
      ],
      image: 'https://images.unsplash.com/photo-1634114627043-9a2abf455494',
      isBookmarked: false,
      likes: 198,
      publishedAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
      author: 'Chef Kavita Rao'
    },
    {
      id: '5',
      title: 'Digital Sunset: Screen-Free Evening Routine',
      description: 'Create a calming evening routine by avoiding screens 2 hours before bedtime to improve sleep quality.',
      category: 'sleep',
      timeOfDay: 'evening',
      season: 'all',
      dosha: ['Vata', 'Pitta'],
      difficulty: 'medium',
      duration: '2 hours',
      benefits: ['Better sleep quality', 'Reduced eye strain', 'Calmer mind', 'Better hormone balance'],
      instructions: [
        'Set a daily alarm 2 hours before bedtime',
        'Turn off all electronic devices',
        'Dim the lights in your home',
        'Read a physical book or journal',
        'Practice gentle stretching or meditation',
        'Prepare herbal tea (chamomile or passionflower)',
        'Listen to calming music or nature sounds'
      ],
      precautions: ['Start gradually with 30 minutes if 2 hours feels too long'],
      image: 'https://images.unsplash.com/photo-1655970580622-4a547789c850',
      isBookmarked: true,
      likes: 167,
      publishedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
      author: 'Sleep Specialist Dr. Ramesh'
    },
    {
      id: '6',
      title: 'Mindful Eating Practice',
      description: 'Transform your relationship with food by eating slowly, chewing thoroughly, and focusing on each bite.',
      category: 'diet',
      timeOfDay: 'all',
      season: 'all',
      dosha: ['Vata', 'Pitta', 'Kapha'],
      difficulty: 'medium',
      duration: 'Each meal',
      benefits: ['Better digestion', 'Improved satisfaction', 'Weight management', 'Reduced bloating'],
      instructions: [
        'Sit down for all meals without distractions',
        'Take 3 deep breaths before eating',
        'Chew each bite 20-30 times',
        'Put utensils down between bites',
        'Notice colors, textures, and flavors',
        'Eat until 80% full',
        'Express gratitude for your meal'
      ],
      image: 'https://images.unsplash.com/photo-1584557727533-2fa7c41bbf63',
      isBookmarked: false,
      likes: 143,
      publishedAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000),
      author: 'Mindfulness Coach Lisa'
    },
    {
      id: '7',
      title: 'Sun Salutation at Sunrise',
      description: 'Welcome the day with this energizing sequence of yoga poses that awakens the body and mind.',
      category: 'exercise',
      timeOfDay: 'morning',
      season: 'all',
      dosha: ['Kapha', 'Vata'],
      difficulty: 'medium',
      duration: '10-15 minutes',
      benefits: ['Energizes body', 'Improves flexibility', 'Enhances mood', 'Builds strength'],
      instructions: [
        'Face east toward the rising sun if possible',
        'Begin in mountain pose with palms together',
        'Flow through the 12 traditional poses',
        'Synchronize breath with movement',
        'Complete 3-6 rounds at your own pace',
        'End in child\'s pose for integration',
        'Set positive intention for the day'
      ],
      precautions: ['Avoid if you have back injuries', 'Modify poses as needed'],
      image: 'https://images.unsplash.com/photo-1654678747269-c4c2d53a494b',
      isBookmarked: false,
      likes: 201,
      publishedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
      author: 'Yoga Teacher Maya'
    },
    {
      id: '8',
      title: 'Herbal Steam Inhalation',
      description: 'Clear your respiratory system and soothe sinuses with this simple herbal steam therapy.',
      category: 'herbal',
      timeOfDay: 'evening',
      season: 'winter',
      dosha: ['Kapha', 'Vata'],
      difficulty: 'easy',
      duration: '10-15 minutes',
      benefits: ['Clears congestion', 'Soothes sinuses', 'Improves breathing', 'Relaxes mind'],
      instructions: [
        'Boil 2 cups of water in a large bowl',
        'Add 1 tsp each of eucalyptus and peppermint leaves',
        'Or use 2-3 drops of essential oils',
        'Cover head with towel and lean over bowl',
        'Inhale steam for 10-15 minutes',
        'Keep eyes closed during treatment',
        'Drink warm water afterward'
      ],
      precautions: ['Keep safe distance from hot water', 'Avoid if you have severe asthma'],
      image: 'https://images.unsplash.com/photo-1584557727533-2fa7c41bbf63',
      isBookmarked: false,
      likes: 134,
      publishedAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000),
      author: 'Herbalist Dr. Gupta'
    }
  ];

  const filteredTips = tips.filter(tip => {
    const matchesCategory = selectedCategory === 'all' || tip.category === selectedCategory;
    const matchesTimeOfDay = selectedTimeOfDay === 'all' || tip.timeOfDay === selectedTimeOfDay || tip.timeOfDay === 'all';
    return matchesCategory && matchesTimeOfDay;
  });

  const toggleBookmark = (tipId: string) => {
    setBookmarkedTips(prev => {
      const isBookmarked = prev.includes(tipId);
      if (isBookmarked) {
        toast.success('Removed from bookmarks');
        return prev.filter(id => id !== tipId);
      } else {
        toast.success('Added to bookmarks');
        return [...prev, tipId];
      }
    });
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'text-green-600 bg-green-100 dark:bg-green-900/20 dark:text-green-400';
      case 'medium': return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/20 dark:text-yellow-400';
      case 'advanced': return 'text-red-600 bg-red-100 dark:bg-red-900/20 dark:text-red-400';
      default: return 'text-gray-600 bg-gray-100 dark:bg-gray-800 dark:text-gray-400';
    }
  };

  const getTimeAgo = (date: Date | string) => {
    const now = new Date();
    const targetDate = date instanceof Date ? date : new Date(date);
    const diffTime = Math.abs(now.getTime() - targetDate.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    return `${Math.ceil(diffDays / 7)} weeks ago`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 dark:from-gray-900 dark:via-green-900/20 dark:to-emerald-900/20">
      <Sidebar 
        currentPage="tips" 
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
            Daily Wellness Tips 💡
          </h1>
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            Discover simple daily practices to enhance your health and well-being
          </p>
        </motion.div>

        {/* Today's Featured Tip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-8"
        >
          <Card className="backdrop-blur-md bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-200 dark:border-green-700 rounded-2xl shadow-lg overflow-hidden">
            <div className="relative">
              <div className="absolute top-4 left-4 z-10">
                <Badge className="bg-orange-500 text-white">
                  <Star className="h-3 w-3 mr-1" />
                  Today's Featured Tip
                </Badge>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 p-6">
                <div className="order-2 lg:order-1">
                  <CardContent className="p-0">
                    <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-3">
                      {tips[0].title}
                    </h2>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      {tips[0].description}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      <Badge className={getDifficultyColor(tips[0].difficulty)}>
                        {tips[0].difficulty}
                      </Badge>
                      <Badge variant="outline" className="bg-white/50 dark:bg-gray-800/50">
                        <Clock className="h-3 w-3 mr-1" />
                        {tips[0].duration}
                      </Badge>
                      {tips[0].dosha.map((dosha, i) => (
                        <Badge key={i} variant="outline" className="bg-purple-50 dark:bg-purple-900/20">
                          {dosha}
                        </Badge>
                      ))}
                    </div>
                    <div className="flex space-x-2">
                      <Button className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white">
                        Try This Tip
                      </Button>
                      <Button variant="outline" onClick={() => toggleBookmark(tips[0].id)}>
                        <Bookmark className={`h-4 w-4 ${bookmarkedTips.includes(tips[0].id) ? 'fill-current' : ''}`} />
                      </Button>
                    </div>
                  </CardContent>
                </div>
                <div className="order-1 lg:order-2">
                  <div className="aspect-video lg:aspect-square relative overflow-hidden rounded-xl">
                    <ImageWithFallback 
                      src={tips[0].image}
                      alt={tips[0].title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Category Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-8"
        >
          <Card className="backdrop-blur-md bg-white/20 dark:bg-gray-800/20 border border-white/30 rounded-2xl shadow-lg">
            <CardContent className="p-6">
              <div className="flex flex-col lg:flex-row gap-4">
                <div className="flex-1">
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                    Categories
                  </Label>
                  <div className="flex flex-wrap gap-2">
                    {categories.map((category) => (
                      <Button
                        key={category.id}
                        variant={selectedCategory === category.id ? "default" : "outline"}
                        size="sm"
                        onClick={() => setSelectedCategory(category.id)}
                        className={selectedCategory === category.id 
                          ? `bg-gradient-to-r ${category.color} text-white` 
                          : "border-white/30 text-gray-600 dark:text-gray-400 hover:text-green-600 dark:hover:text-green-400"
                        }
                      >
                        <category.icon className="h-4 w-4 mr-2" />
                        {category.name}
                      </Button>
                    ))}
                  </div>
                </div>
                
                <div className="lg:w-48">
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                    Time of Day
                  </Label>
                  <div className="flex flex-wrap lg:flex-col gap-2">
                    {timeOfDayOptions.map((timeOption) => (
                      <Button
                        key={timeOption.id}
                        variant={selectedTimeOfDay === timeOption.id ? "default" : "outline"}
                        size="sm"
                        onClick={() => setSelectedTimeOfDay(timeOption.id)}
                        className={selectedTimeOfDay === timeOption.id 
                          ? "bg-gradient-to-r from-blue-500 to-cyan-500 text-white" 
                          : "border-white/30 text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400"
                        }
                      >
                        {timeOption.name}
                      </Button>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Tips Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredTips.slice(1).map((tip, index) => {
            const isBookmarked = bookmarkedTips.includes(tip.id);
            const categoryConfig = categories.find(c => c.id === tip.category) || categories[0];
            
            return (
              <motion.div
                key={tip.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="cursor-pointer"
              >
                <Card className="backdrop-blur-md bg-white/20 dark:bg-gray-800/20 border border-white/30 hover:bg-white/30 dark:hover:bg-gray-800/30 transition-all duration-300 rounded-2xl shadow-lg hover:shadow-xl h-full">
                  <div className="aspect-video relative overflow-hidden rounded-t-2xl">
                    <ImageWithFallback 
                      src={tip.image}
                      alt={tip.title}
                      className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                    />
                    <div className="absolute top-2 left-2 flex items-center space-x-1">
                      <Badge className={`bg-gradient-to-r ${categoryConfig.color} text-white`}>
                        <categoryConfig.icon className="h-3 w-3 mr-1" />
                        {categoryConfig.name}
                      </Badge>
                    </div>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="absolute top-2 right-2 w-8 h-8 p-0 rounded-full bg-white/80 hover:bg-white"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleBookmark(tip.id);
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
                        {tip.title}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-3">
                        {tip.description}
                      </p>
                    </div>

                    <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400 mb-3">
                      <div className="flex items-center space-x-1">
                        <Clock className="h-4 w-4" />
                        <span>{tip.duration}</span>
                      </div>
                      <Badge className={getDifficultyColor(tip.difficulty)} variant="secondary">
                        {tip.difficulty}
                      </Badge>
                    </div>

                    <div className="flex flex-wrap gap-1 mb-4">
                      {tip.dosha.slice(0, 2).map((dosha, i) => (
                        <Badge key={i} variant="outline" className="text-xs bg-purple-50 dark:bg-purple-900/20">
                          {dosha}
                        </Badge>
                      ))}
                      {tip.benefits.slice(0, 2).map((benefit, i) => (
                        <Badge key={i} variant="outline" className="text-xs bg-green-50 dark:bg-green-900/20">
                          {benefit}
                        </Badge>
                      ))}
                      {(tip.dosha.length + tip.benefits.length) > 4 && (
                        <Badge variant="outline" className="text-xs">
                          +{(tip.dosha.length + tip.benefits.length) - 4}
                        </Badge>
                      )}
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-white/20">
                      <div className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400">
                        <Heart className="h-4 w-4" />
                        <span>{tip.likes}</span>
                        <span>•</span>
                        <span>{getTimeAgo(tip.publishedAt)}</span>
                      </div>
                      <div className="flex space-x-2">
                        <Button size="sm" variant="ghost" className="w-8 h-8 p-0">
                          <Share2 className="h-4 w-4" />
                        </Button>
                        <Button
                          size="sm"
                          className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white text-xs"
                        >
                          Try Now
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>

        {filteredTips.length === 0 && (
          <Card className="backdrop-blur-md bg-white/20 dark:bg-gray-800/20 border border-white/30 rounded-2xl shadow-lg">
            <CardContent className="p-12 text-center">
              <Lightbulb className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">
                No tips found
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Try adjusting your filters to discover more wellness tips.
              </p>
              <Button
                onClick={() => {
                  setSelectedCategory('all');
                  setSelectedTimeOfDay('all');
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