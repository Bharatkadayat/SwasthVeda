import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  ShoppingBag, 
  Search, 
  Filter, 
  Star, 
  Heart, 
  ShoppingCart,
  Plus,
  Minus,
  Eye,
  Leaf,
  Award,
  Truck,
  Shield,
  RefreshCw
} from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Sidebar } from './Sidebar';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { toast } from 'sonner@2.0.3';
import { useLanguage } from '../utils/i18n/context';

type MarketplacePageProps = {
  onNavigate: (page: string) => void;
  user: any;
  onLogout: () => void;
};

type Product = {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  category: string;
  rating: number;
  reviews: number;
  image: string;
  description: string;
  benefits: string[];
  ingredients: string[];
  inStock: boolean;
  isOrganic: boolean;
  isBestseller: boolean;
  discount?: number;
};

export function MarketplacePage({ onNavigate, user, onLogout }: MarketplacePageProps) {
  const { t, language } = useLanguage();
  
  // Safety check for translations
  if (!t || typeof t !== 'function') {
    return <div>Loading...</div>;
  }
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('popular');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cart, setCart] = useState<{[key: string]: number}>({});
  const [wishlist, setWishlist] = useState<string[]>([]);



  const products: Product[] = [
    {
      id: '1',
      name: 'Organic Turmeric Powder',
      price: 1899,
      originalPrice: 2299,
      category: 'herbs',
      rating: 4.8,
      reviews: 156,
      image: 'https://images.unsplash.com/photo-1634114627043-9a2abf455494',
      description: 'Premium organic turmeric powder with high curcumin content. Perfect for daily wellness and cooking.',
      benefits: ['Anti-inflammatory', 'Immune support', 'Joint health', 'Digestive aid'],
      ingredients: ['100% Organic Turmeric (Curcuma longa)'],
      inStock: true,
      isOrganic: true,
      isBestseller: true,
      discount: 17
    },
    {
      id: '2',
      name: 'Ashwagandha Root Capsules',
      price: 2999,
      category: 'supplements',
      rating: 4.7,
      reviews: 203,
      image: 'https://images.unsplash.com/photo-1528272252360-5efd274e36fb',
      description: 'High-potency ashwagandha root extract capsules for stress relief and vitality.',
      benefits: ['Stress relief', 'Energy boost', 'Sleep support', 'Mental clarity'],
      ingredients: ['Ashwagandha Root Extract (500mg)', 'Vegetable Cellulose Capsule'],
      inStock: true,
      isOrganic: true,
      isBestseller: false
    },
    {
      id: '3',
      name: 'Ayurvedic Massage Oil Set',
      price: 4599,
      originalPrice: 5799,
      category: 'oils',
      rating: 4.9,
      reviews: 89,
      image: 'https://images.unsplash.com/photo-1528272252360-5efd274e36fb',
      description: 'Complete set of traditional Ayurvedic massage oils for different dosha types.',
      benefits: ['Deep relaxation', 'Skin nourishment', 'Muscle relief', 'Dosha balancing'],
      ingredients: ['Sesame Oil', 'Coconut Oil', 'Various Herbs', 'Essential Oils'],
      inStock: true,
      isOrganic: true,
      isBestseller: true,
      discount: 20
    },
    {
      id: '4',
      name: 'Brahmi Mental Clarity Powder',
      price: 2199,
      category: 'herbs',
      rating: 4.6,
      reviews: 124,
      image: 'https://images.unsplash.com/photo-1584557727533-2fa7c41bbf63',
      description: 'Pure Brahmi powder to enhance memory, focus, and cognitive function.',
      benefits: ['Memory enhancement', 'Focus improvement', 'Stress reduction', 'Mental clarity'],
      ingredients: ['100% Brahmi (Bacopa Monnieri) Powder'],
      inStock: true,
      isOrganic: true,
      isBestseller: false
    },
    {
      id: '5',
      name: 'Digestive Tea Blend',
      price: 1449,
      category: 'teas',
      rating: 4.5,
      reviews: 67,
      image: 'https://images.unsplash.com/photo-1584557727533-2fa7c41bbf63',
      description: 'Soothing herbal tea blend to support healthy digestion and gut health.',
      benefits: ['Digestive support', 'Bloating relief', 'Gut health', 'Natural detox'],
      ingredients: ['Ginger', 'Fennel', 'Coriander', 'Cumin', 'Peppermint'],
      inStock: true,
      isOrganic: true,
      isBestseller: false
    },
    {
      id: '6',
      name: 'Complete Ayurveda Guide',
      price: 2649,
      category: 'books',
      rating: 4.8,
      reviews: 45,
      image: 'https://images.unsplash.com/photo-1654678747269-c4c2d53a494b',
      description: 'Comprehensive guide to Ayurvedic principles, practices, and daily applications.',
      benefits: ['Educational', 'Practical tips', 'Lifestyle guidance', 'Health insights'],
      ingredients: ['Digital + Physical Copy', '300+ pages', 'Illustrations'],
      inStock: true,
      isOrganic: false,
      isBestseller: true
    },
    {
      id: '7',
      name: 'Triphala Detox Capsules',
      price: 2499,
      category: 'supplements',
      rating: 4.4,
      reviews: 98,
      image: 'https://images.unsplash.com/photo-1528272252360-5efd274e36fb',
      description: 'Traditional Triphala formula for gentle detoxification and digestive health.',
      benefits: ['Gentle detox', 'Digestive health', 'Antioxidant support', 'Regular elimination'],
      ingredients: ['Amla', 'Bibhitaki', 'Haritaki', 'Vegetable Capsule'],
      inStock: false,
      isOrganic: true,
      isBestseller: false
    },
    {
      id: '8',
      name: 'Neem Skin Care Oil',
      price: 1749,
      category: 'oils',
      rating: 4.7,
      reviews: 112,
      image: 'https://images.unsplash.com/photo-1528272252360-5efd274e36fb',
      description: 'Pure neem oil for natural skin care and protection against various skin issues.',
      benefits: ['Skin protection', 'Natural antiseptic', 'Moisturizing', 'Problem skin care'],
      ingredients: ['100% Pure Neem Oil (Azadirachta indica)'],
      inStock: true,
      isOrganic: true,
      isBestseller: false
    }
  ];

  // Categories for filtering
  const categories = [
    { id: 'all', name: t('marketplace.categories.allProducts'), count: products.length },
    { id: 'herbs', name: t('marketplace.categories.herbsPowders'), count: products.filter(p => p.category === 'herbs').length },
    { id: 'oils', name: t('marketplace.categories.essentialOils'), count: products.filter(p => p.category === 'oils').length },
    { id: 'supplements', name: t('marketplace.categories.supplements'), count: products.filter(p => p.category === 'supplements').length },
    { id: 'teas', name: t('marketplace.categories.herbalTeas'), count: products.filter(p => p.category === 'teas').length },
    { id: 'books', name: t('marketplace.categories.booksGuides'), count: products.filter(p => p.category === 'books').length },
  ];

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  }).sort((a, b) => {
    switch (sortBy) {
      case 'price-low': return a.price - b.price;
      case 'price-high': return b.price - a.price;
      case 'rating': return b.rating - a.rating;
      case 'popular': return b.reviews - a.reviews;
      default: return 0;
    }
  });

  const addToCart = (productId: string) => {
    setCart(prev => ({
      ...prev,
      [productId]: (prev[productId] || 0) + 1
    }));
    toast.success(t('marketplace.addedToCart'));
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => {
      const newCart = { ...prev };
      if (newCart[productId] > 1) {
        newCart[productId]--;
      } else {
        delete newCart[productId];
      }
      return newCart;
    });
  };

  const toggleWishlist = (productId: string) => {
    setWishlist(prev => {
      const isInWishlist = prev.includes(productId);
      if (isInWishlist) {
        toast.success(t('marketplace.removedFromWishlist'));
        return prev.filter(id => id !== productId);
      } else {
        toast.success(t('marketplace.addedToWishlist'));
        return [...prev, productId];
      }
    });
  };

  const totalCartItems = Object.values(cart).reduce((sum, count) => sum + count, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 dark:from-gray-900 dark:via-green-900/20 dark:to-emerald-900/20">
      <Sidebar 
        currentPage="marketplace" 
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
                {t('marketplace.title')}
              </h1>
              <p className="text-gray-600 dark:text-gray-400 text-lg">
                {t('marketplace.subtitle')}
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <Button
                variant="outline"
                className="relative border-green-300 text-green-600 hover:bg-green-50 dark:border-green-600 dark:text-green-400"
              >
                <Heart className="h-5 w-5 mr-2" />
                {t('marketplace.wishlist')}
                {wishlist.length > 0 && (
                  <Badge className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full p-0 flex items-center justify-center">
                    {wishlist.length}
                  </Badge>
                )}
              </Button>
              <Button className="relative bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white">
                <ShoppingCart className="h-5 w-5 mr-2" />
                {t('marketplace.cart')}
                {totalCartItems > 0 && (
                  <Badge className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs w-5 h-5 rounded-full p-0 flex items-center justify-center">
                    {totalCartItems}
                  </Badge>
                )}
              </Button>
            </div>
          </div>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-8"
        >
          <Card className="backdrop-blur-md bg-white/20 dark:bg-gray-800/20 border border-white/30 rounded-2xl shadow-lg">
            <CardContent className="p-6">
              <div className="flex flex-col lg:flex-row gap-4 items-center">
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder={t('marketplace.searchPlaceholder')}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 backdrop-blur-sm bg-white/50 dark:bg-gray-800/50 border-white/30"
                  />
                </div>

                <div className="flex gap-4 items-center">
                  <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                    <SelectTrigger className="w-48 backdrop-blur-sm bg-white/50 dark:bg-gray-800/50 border-white/30">
                      <SelectValue placeholder={t('marketplace.category')} />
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
                    <SelectTrigger className="w-40 backdrop-blur-sm bg-white/50 dark:bg-gray-800/50 border-white/30">
                      <SelectValue placeholder={t('marketplace.sortBy')} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="popular">{t('marketplace.mostPopular')}</SelectItem>
                      <SelectItem value="rating">{t('marketplace.highestRated')}</SelectItem>
                      <SelectItem value="price-low">{t('marketplace.priceLowToHigh')}</SelectItem>
                      <SelectItem value="price-high">{t('marketplace.priceHighToLow')}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Category Pills */}
              <div className="flex flex-wrap gap-2 mt-4">
                {categories.slice(1).map(category => (
                  <Button
                    key={category.id}
                    variant={selectedCategory === category.id ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedCategory(category.id)}
                    className={selectedCategory === category.id 
                      ? "bg-gradient-to-r from-green-500 to-emerald-500 text-white" 
                      : "border-green-300 text-green-600 hover:bg-green-50 dark:border-green-600 dark:text-green-400"
                    }
                  >
                    {category.name}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-8"
        >
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[
              { icon: Shield, text: t('marketplace.authenticProducts'), color: "text-blue-500" },
              { icon: Leaf, text: t('marketplace.organicCertified'), color: "text-green-500" },
              { icon: Truck, text: t('marketplace.freeShipping'), color: "text-purple-500" },
              { icon: RefreshCw, text: t('marketplace.returns'), color: "text-orange-500" }
            ].map((item, index) => (
              <div key={index} className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                <item.icon className={`h-4 w-4 ${item.color}`} />
                <span>{item.text}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Products Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {filteredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="cursor-pointer group"
            >
              <Card className="backdrop-blur-md bg-white/20 dark:bg-gray-800/20 border border-white/30 hover:bg-white/30 dark:hover:bg-gray-800/30 transition-all duration-300 rounded-2xl shadow-lg hover:shadow-xl overflow-hidden h-full">
                <div className="relative">
                  <div className="aspect-square relative overflow-hidden">
                    <ImageWithFallback 
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                    {!product.inStock && (
                      <div className="absolute inset-0 bg-gray-900/50 flex items-center justify-center">
                        <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                          {t('marketplace.outOfStock')}
                        </span>
                      </div>
                    )}
                  </div>
                  
                  {/* Badges */}
                  <div className="absolute top-2 left-2 flex flex-col gap-1">
                    {product.isBestseller && (
                      <Badge className="bg-orange-500 text-white text-xs">
                        <Award className="h-3 w-3 mr-1" />
                        {t('marketplace.bestseller')}
                      </Badge>
                    )}
                    {product.isOrganic && (
                      <Badge className="bg-green-500 text-white text-xs">
                        <Leaf className="h-3 w-3 mr-1" />
                        {t('marketplace.organic')}
                      </Badge>
                    )}
                    {product.discount && (
                      <Badge className="bg-red-500 text-white text-xs">
                        -{product.discount}%
                      </Badge>
                    )}
                  </div>

                  {/* Wishlist Button */}
                  <Button
                    size="sm"
                    variant="ghost"
                    className="absolute top-2 right-2 w-8 h-8 p-0 rounded-full bg-white/80 hover:bg-white"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleWishlist(product.id);
                    }}
                  >
                    <Heart 
                      className={`h-4 w-4 ${
                        wishlist.includes(product.id) 
                          ? 'text-red-500 fill-current' 
                          : 'text-gray-600'
                      }`} 
                    />
                  </Button>
                </div>

                <CardContent className="p-4">
                  <div className="mb-2">
                    <h3 className="font-bold text-gray-800 dark:text-white mb-1 line-clamp-2">
                      {product.name}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                      {product.description}
                    </p>
                  </div>

                  {/* Rating */}
                  <div className="flex items-center space-x-1 mb-3">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          className={`h-3 w-3 ${
                            i < Math.floor(product.rating) 
                              ? 'text-yellow-400 fill-current' 
                              : 'text-gray-300'
                          }`} 
                        />
                      ))}
                    </div>
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      {product.rating} ({product.reviews})
                    </span>
                  </div>

                  {/* Benefits */}
                  <div className="mb-3">
                    <div className="flex flex-wrap gap-1">
                      {product.benefits.slice(0, 2).map((benefit, i) => (
                        <Badge key={i} variant="outline" className="text-xs bg-green-50 dark:bg-green-900/20">
                          {benefit}
                        </Badge>
                      ))}
                      {product.benefits.length > 2 && (
                        <Badge variant="outline" className="text-xs">
                          +{product.benefits.length - 2}
                        </Badge>
                      )}
                    </div>
                  </div>

                  {/* Price */}
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      <span className="text-lg font-bold text-green-600 dark:text-green-400">
                        ₹{product.price.toLocaleString('en-IN')}
                      </span>
                      {product.originalPrice && (
                        <span className="text-sm text-gray-500 line-through">
                          ₹{product.originalPrice.toLocaleString('en-IN')}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center space-x-2">
                    {cart[product.id] ? (
                      <div className="flex items-center space-x-2 flex-1">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={(e) => {
                            e.stopPropagation();
                            removeFromCart(product.id);
                          }}
                          className="w-8 h-8 p-0"
                        >
                          <Minus className="h-3 w-3" />
                        </Button>
                        <span className="text-sm font-medium min-w-[20px] text-center">
                          {cart[product.id]}
                        </span>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={(e) => {
                            e.stopPropagation();
                            addToCart(product.id);
                          }}
                          className="w-8 h-8 p-0"
                          disabled={!product.inStock}
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                      </div>
                    ) : (
                      <Button
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          addToCart(product.id);
                        }}
                        disabled={!product.inStock}
                        className="flex-1 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white text-xs"
                      >
                        <ShoppingCart className="h-3 w-3 mr-1" />
                        {t('marketplace.addToCart')}
                      </Button>
                    )}
                    
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedProduct(product);
                      }}
                      className="w-8 h-8 p-0"
                    >
                      <Eye className="h-3 w-3" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {filteredProducts.length === 0 && (
          <Card className="backdrop-blur-md bg-white/20 dark:bg-gray-800/20 border border-white/30 rounded-2xl shadow-lg mt-8">
            <CardContent className="p-12 text-center">
              <ShoppingBag className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">
                {t('marketplace.noProductsFound')}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                {t('marketplace.noProductsMessage')}
              </p>
              <Button
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCategory('all');
                }}
                className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white"
              >
                {t('marketplace.clearFilters')}
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}