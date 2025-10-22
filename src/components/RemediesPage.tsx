import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Leaf, 
  Search, 
  Filter, 
  Heart, 
  Clock, 
  User,
  ChefHat,
  Droplets,
  Thermometer,
  BookOpen,
  Star,
  Share2,
  Bookmark,
  AlertCircle
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from './ui/dialog';
import { Sidebar } from './Sidebar';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { toast } from 'sonner@2.0.3';

type RemediesPageProps = {
  onNavigate: (page: string) => void;
  user: any;
  onLogout: () => void;
};

type Remedy = {
  id: string;
  name: string;
  description: string;
  condition: string;
  ingredients: string[];
  preparation: string[];
  dosage: string;
  duration: string;
  precautions: string[];
  benefits: string[];
  difficulty: 'easy' | 'medium' | 'advanced';
  prepTime: number;
  dosha: string[];
  season: string[];
  category: string;
  image: string;
  rating: number;
  saves: number;
  isBookmarked: boolean;
  author: string;
};

export function RemediesPage({ onNavigate, user, onLogout }: RemediesPageProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCondition, setSelectedCondition] = useState('all');
  const [selectedDosha, setSelectedDosha] = useState('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');
  const [sortBy, setSortBy] = useState('popular');
  const [bookmarkedRemedies, setBookmarkedRemedies] = useState<string[]>(['1', '3', '5']);
  const [selectedRemedy, setSelectedRemedy] = useState<Remedy | null>(null);
  const [showRecipeModal, setShowRecipeModal] = useState(false);

  const conditions = [
    { id: 'all', name: 'All Conditions', count: 48 },
    { id: 'digestive', name: 'Digestive Issues', count: 12 },
    { id: 'stress', name: 'Stress & Anxiety', count: 8 },
    { id: 'respiratory', name: 'Respiratory', count: 6 },
    { id: 'skin', name: 'Skin Issues', count: 7 },
    { id: 'joint', name: 'Joint Pain', count: 5 },
    { id: 'sleep', name: 'Sleep Issues', count: 4 },
    { id: 'immunity', name: 'Immunity', count: 6 }
  ];

  const remedies: Remedy[] = [
    {
      id: '1',
      name: 'Golden Milk (Haldi Doodh)',
      description: 'Traditional turmeric milk recipe for inflammation and better sleep. A warming, soothing drink perfect for evening consumption.',
      condition: 'stress',
      ingredients: ['1 cup whole milk', '1 tsp turmeric powder', '1/4 tsp cinnamon', 'Pinch of black pepper', '1 tsp ghee', 'Honey to taste'],
      preparation: [
        'Heat milk in a saucepan over medium heat',
        'Add turmeric, cinnamon, and black pepper',
        'Simmer for 5-7 minutes, stirring occasionally',
        'Add ghee and mix well',
        'Remove from heat and add honey to taste',
        'Strain if desired and serve warm'
      ],
      dosage: '1 cup before bedtime',
      duration: 'Daily for 2-4 weeks',
      precautions: ['Avoid if lactose intolerant', 'Reduce turmeric if on blood thinners'],
      benefits: ['Anti-inflammatory', 'Promotes better sleep', 'Boosts immunity', 'Supports joint health'],
      difficulty: 'easy',
      prepTime: 15,
      dosha: ['Vata', 'Kapha'],
      season: ['Winter', 'Monsoon'],
      category: 'beverages',
      image: 'https://images.unsplash.com/photo-1634114627043-9a2abf455494',
      rating: 4.8,
      saves: 234,
      isBookmarked: true,
      author: 'Dr. Priya Sharma'
    },
    {
      id: '2',
      name: 'Triphala Churna Remedy',
      description: 'A gentle detoxifying remedy using the three fruits - Amla, Bibhitaki, and Haritaki for digestive health.',
      condition: 'digestive',
      ingredients: ['1 tsp Triphala powder', '1 cup warm water', 'Honey (optional)'],
      preparation: [
        'Mix Triphala powder with warm water',
        'Let it sit for 10 minutes',
        'Stir well and add honey if needed',
        'Drink on empty stomach'
      ],
      dosage: '1 tsp with warm water',
      duration: '3-6 months with breaks',
      precautions: ['Start with small doses', 'Avoid during pregnancy', 'May cause loose stools initially'],
      benefits: ['Gentle detox', 'Improves digestion', 'Regulates bowel movements', 'Antioxidant properties'],
      difficulty: 'easy',
      prepTime: 5,
      dosha: ['Vata', 'Pitta', 'Kapha'],
      season: ['All seasons'],
      category: 'powders',
      image: 'https://images.unsplash.com/photo-1584557727533-2fa7c41bbf63',
      rating: 4.6,
      saves: 189,
      isBookmarked: false,
      author: 'Acharya Ramesh Kumar'
    },
    {
      id: '3',
      name: 'Ashwagandha Energy Balls',
      description: 'Nutritious energy balls with ashwagandha for stress relief and sustained energy throughout the day.',
      condition: 'stress',
      ingredients: ['1 cup dates (pitted)', '1/2 cup almonds', '2 tbsp ashwagandha powder', '1 tbsp ghee', '1 tsp cardamom powder', 'Coconut flakes for rolling'],
      preparation: [
        'Soak dates in warm water for 15 minutes',
        'Blend almonds into fine powder',
        'Combine dates, almond powder, ashwagandha, and cardamom',
        'Add ghee and mix until it forms a dough',
        'Shape into small balls',
        'Roll in coconut flakes',
        'Refrigerate for 30 minutes before serving'
      ],
      dosage: '1-2 balls daily',
      duration: 'As needed for 4-6 weeks',
      precautions: ['Store in refrigerator', 'Avoid if allergic to nuts'],
      benefits: ['Reduces stress', 'Boosts energy', 'Supports adrenal health', 'Rich in nutrients'],
      difficulty: 'medium',
      prepTime: 30,
      dosha: ['Vata'],
      season: ['All seasons'],
      category: 'snacks',
      image: 'https://images.unsplash.com/photo-1528272252360-5efd274e36fb',
      rating: 4.7,
      saves: 156,
      isBookmarked: true,
      author: 'Chef Kavita Rao'
    },
    {
      id: '4',
      name: 'Ginger Honey Tea',
      description: 'Simple yet effective remedy for cold, cough, and digestive issues using fresh ginger and raw honey.',
      condition: 'respiratory',
      ingredients: ['1 inch fresh ginger', '1 cup water', '1 tsp raw honey', 'Few drops lemon juice'],
      preparation: [
        'Crush ginger to release juices',
        'Boil water with crushed ginger for 10 minutes',
        'Strain the tea',
        'Add honey and lemon juice when temperature is warm',
        'Stir well and serve immediately'
      ],
      dosage: '1 cup, 2-3 times daily',
      duration: 'Until symptoms improve',
      precautions: ['Avoid if stomach ulcers', 'Don\'t add honey to boiling water'],
      benefits: ['Relieves cold symptoms', 'Aids digestion', 'Anti-inflammatory', 'Boosts immunity'],
      difficulty: 'easy',
      prepTime: 15,
      dosha: ['Kapha', 'Vata'],
      season: ['Winter', 'Monsoon'],
      category: 'beverages',
      image: 'https://images.unsplash.com/photo-1584557727533-2fa7c41bbf63',
      rating: 4.5,
      saves: 198,
      isBookmarked: false,
      author: 'Vaidya Anjali Mehta'
    },
    {
      id: '5',
      name: 'Neem Oil Skin Treatment',
      description: 'External application remedy for various skin conditions using pure neem oil and carrier oils.',
      condition: 'skin',
      ingredients: ['2 tbsp neem oil', '1 tbsp coconut oil', '1 tsp turmeric powder', '1 tbsp gram flour'],
      preparation: [
        'Mix neem oil with coconut oil',
        'Add turmeric powder and gram flour',
        'Mix to form a smooth paste',
        'Apply to affected areas',
        'Leave for 20-30 minutes',
        'Rinse with lukewarm water'
      ],
      dosage: 'Apply 2-3 times weekly',
      duration: '4-8 weeks or until improvement',
      precautions: ['Patch test first', 'Avoid eye area', 'May temporarily yellow skin'],
      benefits: ['Anti-bacterial', 'Reduces inflammation', 'Natural moisturizer', 'Heals skin issues'],
      difficulty: 'medium',
      prepTime: 10,
      dosha: ['Pitta', 'Kapha'],
      season: ['All seasons'],
      category: 'topical',
      image: 'https://images.unsplash.com/photo-1528272252360-5efd274e36fb',
      rating: 4.4,
      saves: 167,
      isBookmarked: true,
      author: 'Dr. Rakesh Gupta'
    },
    {
      id: '6',
      name: 'Joint Pain Relief Oil',
      description: 'Warm oil massage blend for joint pain and stiffness using traditional Ayurvedic herbs.',
      condition: 'joint',
      ingredients: ['2 tbsp sesame oil', '1 tsp eucalyptus oil', '1 tsp camphor', '1 tbsp mahanarayana oil', 'Few drops wintergreen oil'],
      preparation: [
        'Warm sesame oil gently',
        'Add mahanarayana oil',
        'Mix in eucalyptus and wintergreen oils',
        'Add camphor and let it dissolve',
        'Cool to comfortable temperature',
        'Apply with gentle massage'
      ],
      dosage: 'Massage affected areas twice daily',
      duration: '4-6 weeks',
      precautions: ['Warm oil before use', 'Avoid broken skin', 'Test for sensitivity'],
      benefits: ['Reduces joint pain', 'Improves circulation', 'Reduces stiffness', 'Calming effect'],
      difficulty: 'medium',
      prepTime: 20,
      dosha: ['Vata'],
      season: ['Winter', 'Monsoon'],
      category: 'oils',
      image: 'https://images.unsplash.com/photo-1528272252360-5efd274e36fb',
      rating: 4.6,
      saves: 134,
      isBookmarked: false,
      author: 'Pandit Suresh Patel'
    }
  ];

  const filteredRemedies = remedies.filter(remedy => {
    const matchesSearch = remedy.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         remedy.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         remedy.ingredients.some(ing => ing.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCondition = selectedCondition === 'all' || remedy.condition === selectedCondition;
    const matchesDosha = selectedDosha === 'all' || remedy.dosha.includes(selectedDosha);
    const matchesDifficulty = selectedDifficulty === 'all' || remedy.difficulty === selectedDifficulty;
    return matchesSearch && matchesCondition && matchesDosha && matchesDifficulty;
  }).sort((a, b) => {
    switch (sortBy) {
      case 'popular': return b.saves - a.saves;
      case 'rating': return b.rating - a.rating;
      case 'prep-time': return a.prepTime - b.prepTime;
      case 'name': return a.name.localeCompare(b.name);
      default: return 0;
    }
  });

  const toggleBookmark = (remedyId: string) => {
    setBookmarkedRemedies(prev => {
      const isBookmarked = prev.includes(remedyId);
      if (isBookmarked) {
        toast.success('Removed from bookmarks');
        return prev.filter(id => id !== remedyId);
      } else {
        toast.success('Added to bookmarks');
        return [...prev, remedyId];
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 dark:from-gray-900 dark:via-green-900/20 dark:to-emerald-900/20">
      <Sidebar 
        currentPage="remedies" 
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
            Ayurvedic Remedies 🌿
          </h1>
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            Discover traditional remedies and natural healing solutions for various health conditions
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
              <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 text-white flex items-center justify-center">
                <Leaf className="h-6 w-6" />
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Total Remedies</p>
              <p className="text-2xl font-bold text-gray-800 dark:text-white">{remedies.length}</p>
            </CardContent>
          </Card>

          <Card className="backdrop-blur-md bg-white/20 dark:bg-gray-800/20 border border-white/30 rounded-2xl shadow-lg">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 text-white flex items-center justify-center">
                <BookOpen className="h-6 w-6" />
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Categories</p>
              <p className="text-2xl font-bold text-gray-800 dark:text-white">8</p>
            </CardContent>
          </Card>

          <Card className="backdrop-blur-md bg-white/20 dark:bg-gray-800/20 border border-white/30 rounded-2xl shadow-lg">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-gradient-to-r from-purple-500 to-violet-500 text-white flex items-center justify-center">
                <Bookmark className="h-6 w-6" />
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Bookmarked</p>
              <p className="text-2xl font-bold text-gray-800 dark:text-white">{bookmarkedRemedies.length}</p>
            </CardContent>
          </Card>

          <Card className="backdrop-blur-md bg-white/20 dark:bg-gray-800/20 border border-white/30 rounded-2xl shadow-lg">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-gradient-to-r from-orange-500 to-red-500 text-white flex items-center justify-center">
                <Heart className="h-6 w-6" />
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Avg Rating</p>
              <p className="text-2xl font-bold text-gray-800 dark:text-white">
                {(remedies.reduce((sum, remedy) => sum + remedy.rating, 0) / remedies.length).toFixed(1)}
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
              <div className="flex flex-col lg:flex-row gap-4 items-center">
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search remedies, ingredients, or conditions..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 backdrop-blur-sm bg-white/50 dark:bg-gray-800/50 border-white/30"
                  />
                </div>

                <div className="flex gap-4 items-center">
                  <Select value={selectedCondition} onValueChange={setSelectedCondition}>
                    <SelectTrigger className="w-48 backdrop-blur-sm bg-white/50 dark:bg-gray-800/50 border-white/30">
                      <SelectValue placeholder="Condition" />
                    </SelectTrigger>
                    <SelectContent>
                      {conditions.map(condition => (
                        <SelectItem key={condition.id} value={condition.id}>
                          {condition.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <Select value={selectedDosha} onValueChange={setSelectedDosha}>
                    <SelectTrigger className="w-32 backdrop-blur-sm bg-white/50 dark:bg-gray-800/50 border-white/30">
                      <SelectValue placeholder="Dosha" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Doshas</SelectItem>
                      <SelectItem value="Vata">Vata</SelectItem>
                      <SelectItem value="Pitta">Pitta</SelectItem>
                      <SelectItem value="Kapha">Kapha</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select value={selectedDifficulty} onValueChange={setSelectedDifficulty}>
                    <SelectTrigger className="w-32 backdrop-blur-sm bg-white/50 dark:bg-gray-800/50 border-white/30">
                      <SelectValue placeholder="Level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Levels</SelectItem>
                      <SelectItem value="easy">Easy</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="advanced">Advanced</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger className="w-40 backdrop-blur-sm bg-white/50 dark:bg-gray-800/50 border-white/30">
                      <SelectValue placeholder="Sort by" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="popular">Most Popular</SelectItem>
                      <SelectItem value="rating">Highest Rated</SelectItem>
                      <SelectItem value="prep-time">Prep Time</SelectItem>
                      <SelectItem value="name">Name A-Z</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Remedies Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredRemedies.map((remedy, index) => {
            const isBookmarked = bookmarkedRemedies.includes(remedy.id);
            return (
              <motion.div
                key={remedy.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="cursor-pointer"
              >
                <Card className="backdrop-blur-md bg-white/20 dark:bg-gray-800/20 border border-white/30 hover:bg-white/30 dark:hover:bg-gray-800/30 transition-all duration-300 rounded-2xl shadow-lg hover:shadow-xl h-full">
                  <div className="aspect-video relative overflow-hidden rounded-t-2xl">
                    <ImageWithFallback 
                      src={remedy.image}
                      alt={remedy.name}
                      className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                    />
                    <div className="absolute top-2 left-2 flex items-center space-x-1">
                      <Badge className={getDifficultyColor(remedy.difficulty)} variant="secondary">
                        {remedy.difficulty}
                      </Badge>
                      <Badge variant="outline" className="bg-white/80 text-gray-700">
                        <Clock className="h-3 w-3 mr-1" />
                        {remedy.prepTime}m
                      </Badge>
                    </div>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="absolute top-2 right-2 w-8 h-8 p-0 rounded-full bg-white/80 hover:bg-white"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleBookmark(remedy.id);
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
                        {remedy.name}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-3">
                        {remedy.description}
                      </p>
                    </div>

                    <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400 mb-3">
                      <div className="flex items-center space-x-1">
                        <User className="h-4 w-4" />
                        <span>{remedy.author}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Star className="h-4 w-4" />
                        <span>{remedy.rating}</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1 mb-4">
                      {remedy.dosha.slice(0, 2).map((dosha, i) => (
                        <Badge key={i} variant="outline" className="text-xs bg-purple-50 dark:bg-purple-900/20">
                          {dosha}
                        </Badge>
                      ))}
                      {remedy.benefits.slice(0, 2).map((benefit, i) => (
                        <Badge key={i} variant="outline" className="text-xs bg-green-50 dark:bg-green-900/20">
                          {benefit}
                        </Badge>
                      ))}
                      {(remedy.dosha.length + remedy.benefits.length) > 4 && (
                        <Badge variant="outline" className="text-xs">
                          +{(remedy.dosha.length + remedy.benefits.length) - 4}
                        </Badge>
                      )}
                    </div>

                    <div className="space-y-3 mb-4">
                      <div>
                        <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                          Key Ingredients:
                        </h4>
                        <p className="text-xs text-gray-600 dark:text-gray-400 line-clamp-2">
                          {remedy.ingredients.slice(0, 3).join(', ')}
                          {remedy.ingredients.length > 3 && '...'}
                        </p>
                      </div>
                      <div>
                        <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                          Dosage:
                        </h4>
                        <p className="text-xs text-gray-600 dark:text-gray-400">
                          {remedy.dosage}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-white/20">
                      <div className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400">
                        <Heart className="h-4 w-4" />
                        <span>{remedy.saves} saves</span>
                      </div>
                      <div className="flex space-x-2">
                        <Button size="sm" variant="ghost" className="w-8 h-8 p-0">
                          <Share2 className="h-4 w-4" />
                        </Button>
                        <Button
                          size="sm"
                          onClick={() => {
                            setSelectedRemedy(remedy);
                            setShowRecipeModal(true);
                          }}
                          className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white text-xs"
                        >
                          <ChefHat className="h-3 w-3 mr-1" />
                          View Recipe
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>

        {filteredRemedies.length === 0 && (
          <Card className="backdrop-blur-md bg-white/20 dark:bg-gray-800/20 border border-white/30 rounded-2xl shadow-lg">
            <CardContent className="p-12 text-center">
              <Leaf className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">
                No remedies found
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Try adjusting your search or filters to find relevant remedies.
              </p>
              <Button
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCondition('all');
                  setSelectedDosha('all');
                  setSelectedDifficulty('all');
                }}
                className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white"
              >
                Clear Filters
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Recipe Modal */}
        <Dialog open={showRecipeModal} onOpenChange={setShowRecipeModal}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            {selectedRemedy && (
              <>
                <DialogHeader>
                  <DialogTitle className="flex items-center space-x-2">
                    <ChefHat className="h-6 w-6 text-green-600" />
                    <span>{selectedRemedy.name}</span>
                  </DialogTitle>
                  <DialogDescription>
                    Complete recipe with ingredients, preparation steps, and usage instructions.
                  </DialogDescription>
                </DialogHeader>
                
                <div className="space-y-6">
                  {/* Remedy Image and Basic Info */}
                  <div className="flex flex-col md:flex-row gap-6">
                    <div className="md:w-1/3">
                      <ImageWithFallback
                        src={selectedRemedy.image}
                        alt={selectedRemedy.name}
                        className="w-full h-48 object-cover rounded-xl"
                      />
                      <div className="mt-4 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600 dark:text-gray-400">Difficulty:</span>
                          <Badge className={getDifficultyColor(selectedRemedy.difficulty)}>
                            {selectedRemedy.difficulty}
                          </Badge>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600 dark:text-gray-400">Prep Time:</span>
                          <span className="text-sm font-medium">{selectedRemedy.prepTime} mins</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600 dark:text-gray-400">Rating:</span>
                          <div className="flex items-center space-x-1">
                            <Star className="h-4 w-4 text-yellow-400 fill-current" />
                            <span className="text-sm font-medium">{selectedRemedy.rating}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="md:w-2/3">
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        {selectedRemedy.description}
                      </p>
                      
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-4">
                        <div>
                          <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Suitable Dosha
                          </h4>
                          <div className="flex flex-wrap gap-1">
                            {selectedRemedy.dosha.map((dosha, i) => (
                              <Badge key={i} variant="outline" className="text-xs bg-purple-50 dark:bg-purple-900/20">
                                {dosha}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        
                        <div>
                          <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Best Season
                          </h4>
                          <div className="flex flex-wrap gap-1">
                            {selectedRemedy.season.map((season, i) => (
                              <Badge key={i} variant="outline" className="text-xs bg-blue-50 dark:bg-blue-900/20">
                                {season}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        
                        <div>
                          <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Author
                          </h4>
                          <p className="text-sm text-gray-600 dark:text-gray-400">{selectedRemedy.author}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Ingredients */}
                  <div>
                    <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-3 flex items-center">
                      <Droplets className="h-5 w-5 mr-2 text-green-600" />
                      Ingredients
                    </h3>
                    <div className="bg-gray-50 dark:bg-gray-800/50 rounded-lg p-4">
                      <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {selectedRemedy.ingredients.map((ingredient, i) => (
                          <li key={i} className="flex items-center space-x-2 text-sm">
                            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                            <span>{ingredient}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Preparation Steps */}
                  <div>
                    <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-3 flex items-center">
                      <BookOpen className="h-5 w-5 mr-2 text-green-600" />
                      Preparation Steps
                    </h3>
                    <div className="space-y-3">
                      {selectedRemedy.preparation.map((step, i) => (
                        <div key={i} className="flex space-x-3">
                          <div className="flex-shrink-0 w-6 h-6 bg-green-500 text-white rounded-full flex items-center justify-center text-xs font-medium">
                            {i + 1}
                          </div>
                          <p className="text-sm text-gray-600 dark:text-gray-300 pt-0.5">{step}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Dosage and Duration */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-3 flex items-center">
                        <Thermometer className="h-5 w-5 mr-2 text-green-600" />
                        Dosage
                      </h3>
                      <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4">
                        <p className="text-sm text-gray-700 dark:text-gray-300">{selectedRemedy.dosage}</p>
                      </div>
                    </div>
                    
                    <div>
                      <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-3 flex items-center">
                        <Clock className="h-5 w-5 mr-2 text-green-600" />
                        Duration
                      </h3>
                      <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
                        <p className="text-sm text-gray-700 dark:text-gray-300">{selectedRemedy.duration}</p>
                      </div>
                    </div>
                  </div>

                  {/* Benefits */}
                  <div>
                    <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-3 flex items-center">
                      <Heart className="h-5 w-5 mr-2 text-green-600" />
                      Benefits
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedRemedy.benefits.map((benefit, i) => (
                        <Badge key={i} className="bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-300">
                          {benefit}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Precautions */}
                  {selectedRemedy.precautions.length > 0 && (
                    <div>
                      <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-3 flex items-center">
                        <AlertCircle className="h-5 w-5 mr-2 text-amber-600" />
                        Precautions
                      </h3>
                      <div className="bg-amber-50 dark:bg-amber-900/20 rounded-lg p-4">
                        <ul className="space-y-1">
                          {selectedRemedy.precautions.map((precaution, i) => (
                            <li key={i} className="flex items-start space-x-2 text-sm text-amber-700 dark:text-amber-300">
                              <div className="w-1.5 h-1.5 bg-amber-500 rounded-full mt-2 flex-shrink-0"></div>
                              <span>{precaution}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="flex justify-between items-center pt-4 border-t border-gray-200 dark:border-gray-700">
                    <Button
                      variant="outline"
                      onClick={() => toggleBookmark(selectedRemedy.id)}
                      className={`flex items-center space-x-2 ${
                        bookmarkedRemedies.includes(selectedRemedy.id)
                          ? 'text-red-500 border-red-300 bg-red-50 dark:bg-red-900/20'
                          : 'text-gray-600 hover:text-red-500'
                      }`}
                    >
                      <Bookmark className={`h-4 w-4 ${
                        bookmarkedRemedies.includes(selectedRemedy.id) ? 'fill-current' : ''
                      }`} />
                      <span>
                        {bookmarkedRemedies.includes(selectedRemedy.id) ? 'Bookmarked' : 'Bookmark'}
                      </span>
                    </Button>
                    
                    <div className="flex space-x-2">
                      <Button variant="outline">
                        <Share2 className="h-4 w-4 mr-2" />
                        Share Recipe
                      </Button>
                      <Button onClick={() => setShowRecipeModal(false)}>
                        Close
                      </Button>
                    </div>
                  </div>
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}