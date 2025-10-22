import { Language } from './languages';

export interface Translations {
  // Common
  appName: string;
  tagline: string;
  
  // Navigation
  dashboard: string;
  scan: string;
  history: string;
  marketplace: string;
  knowledge: string;
  forum: string;
  settings: string;
  
  // Sidebar
  sidebar: {
    dashboard: string;
    aiScan: string;
    symptomChecker: string;
    scanHistory: string;
    marketplace: string;
    knowledgeHub: string;
    community: string;
    remedies: string;
    appointments: string;
    wellnessTracker: string;
    dailyTips: string;
    notifications: string;
    settings: string;
    logout: string;
  };
  
  // Common
  common: {
    new: string;
    loading: string;
    error: string;
    success: string;
    warning: string;
    info: string;
  };
  
  // Marketplace
  marketplace: {
    title: string;
    subtitle: string;
    wishlist: string;
    cart: string;
    searchPlaceholder: string;
    category: string;
    sortBy: string;
    mostPopular: string;
    highestRated: string;
    priceLowToHigh: string;
    priceHighToLow: string;
    addToCart: string;
    outOfStock: string;
    organic: string;
    bestseller: string;
    authenticProducts: string;
    organicCertified: string;
    freeShipping: string;
    returns: string;
    noProductsFound: string;
    noProductsMessage: string;
    clearFilters: string;
    addedToCart: string;
    removedFromWishlist: string;
    addedToWishlist: string;
    categories: {
      allProducts: string;
      herbsPowders: string;
      essentialOils: string;
      supplements: string;
      herbalTeas: string;
      booksGuides: string;
    };
  };
}

export const minimalTranslations: Record<Language, Translations> = {
  en: {
    // Common
    appName: 'SwasthVedha',
    tagline: 'Your AI-Powered Ayurvedic Health Companion',
    
    // Navigation
    dashboard: 'Dashboard',
    scan: 'AI Scan',
    history: 'History',
    marketplace: 'Marketplace',
    knowledge: 'Knowledge Hub',
    forum: 'Forum',
    settings: 'Settings',
    
    // Sidebar
    sidebar: {
      dashboard: 'Dashboard',
      aiScan: 'AI Scan',
      symptomChecker: 'Symptom Checker',
      scanHistory: 'Scan History',
      marketplace: 'Marketplace',
      knowledgeHub: 'Knowledge Hub',
      community: 'Community',
      remedies: 'Remedies',
      appointments: 'Appointments',
      wellnessTracker: 'Wellness Tracker',
      dailyTips: 'Daily Tips',
      notifications: 'Notifications',
      settings: 'Settings',
      logout: 'Logout',
    },
    
    // Common
    common: {
      new: 'New',
      loading: 'Loading...',
      error: 'Error',
      success: 'Success',
      warning: 'Warning',
      info: 'Info',
    },
    
    // Marketplace
    marketplace: {
      title: 'SwasthVedha Marketplace 🛒',
      subtitle: 'Discover authentic Ayurvedic herbs, supplements, and wellness products',
      wishlist: 'Wishlist',
      cart: 'Cart',
      searchPlaceholder: 'Search products...',
      category: 'Category',
      sortBy: 'Sort by',
      mostPopular: 'Most Popular',
      highestRated: 'Highest Rated',
      priceLowToHigh: 'Price: Low to High',
      priceHighToLow: 'Price: High to Low',
      addToCart: 'Add to Cart',
      outOfStock: 'Out of Stock',
      organic: 'Organic',
      bestseller: 'Bestseller',
      authenticProducts: 'Authentic Products',
      organicCertified: '100% Organic',
      freeShipping: 'Free Shipping',
      returns: '30-Day Returns',
      noProductsFound: 'No products found',
      noProductsMessage: 'Try adjusting your search or filters to find what you\'re looking for.',
      clearFilters: 'Clear Filters',
      addedToCart: 'Added to cart!',
      removedFromWishlist: 'Removed from wishlist',
      addedToWishlist: 'Added to wishlist',
      categories: {
        allProducts: 'All Products',
        herbsPowders: 'Herbs & Powders',
        essentialOils: 'Essential Oils',
        supplements: 'Supplements',
        herbalTeas: 'Herbal Teas',
        booksGuides: 'Books & Guides',
      },
    },
  },
  
  hi: {
    // Common
    appName: 'स्वास्थ्वेदा',
    tagline: 'आपका AI-संचालित आयुर्वेदिक स्वास्थ्य साथी',
    
    // Navigation
    dashboard: 'डैशबोर्ड',
    scan: 'AI स्कैन',
    history: 'इतिहास',
    marketplace: 'बाज़ार',
    knowledge: 'ज्ञान केंद्र',
    forum: 'मंच',
    settings: 'सेटिंग्स',
    
    // Sidebar
    sidebar: {
      dashboard: 'डैशबोर्ड',
      aiScan: 'AI स्कैन',
      symptomChecker: 'लक्षण जांचकर्ता',
      scanHistory: 'स्कैन इतिहास',
      marketplace: 'बाज़ार',
      knowledgeHub: 'ज्ञान केंद्र',
      community: 'समुदाय',
      remedies: 'उपचार',
      appointments: 'अपॉइंटमेंट',
      wellnessTracker: 'कल्याण ट्रैकर',
      dailyTips: 'दैनिक सुझाव',
      notifications: 'सूचनाएं',
      settings: 'सेटिंग्स',
      logout: 'लॉगआउट',
    },
    
    // Common
    common: {
      new: 'नया',
      loading: 'लोड हो रहा है...',
      error: 'त्रुटि',
      success: 'सफलता',
      warning: 'चेतावनी',
      info: 'जानकारी',
    },
    
    // Marketplace
    marketplace: {
      title: 'स्वास्थ्वेदा बाज़ार 🛒',
      subtitle: 'प्रामाणिक आयुर्वेदिक जड़ी-बूटियां, सप्लीमेंट्स और कल्याण उत्पाद खोजें',
      wishlist: 'विशलिस्ट',
      cart: 'कार्ट',
      searchPlaceholder: 'उत्पाद खोजें...',
      category: 'श्रेणी',
      sortBy: 'क्रमबद्ध करें',
      mostPopular: 'सबसे लोकप्रिय',
      highestRated: 'सर्वोच्च रेटेड',
      priceLowToHigh: 'मूल्य: कम से अधिक',
      priceHighToLow: 'मूल्य: अधिक से कम',
      addToCart: 'कार्ट में जोड़ें',
      outOfStock: 'स्टॉक में नहीं',
      organic: 'जैविक',
      bestseller: 'बेस्टसेलर',
      authenticProducts: 'प्रामाणिक उत्पाद',
      organicCertified: '100% जैविक',
      freeShipping: 'मुफ्त शिपिंग',
      returns: '30-दिन रिटर्न',
      noProductsFound: 'कोई उत्पाद नहीं मिला',
      noProductsMessage: 'आप जो खोज रहे हैं उसके लिए अपनी खोज या फिल्टर को समायोजित करने का प्रयास करें।',
      clearFilters: 'फिल्टर साफ करें',
      addedToCart: 'कार्ट में जोड़ा गया!',
      removedFromWishlist: 'विशलिस्ट से हटाया गया',
      addedToWishlist: 'विशलिस्ट में जोड़ा गया',
      categories: {
        allProducts: 'सभी उत्पाद',
        herbsPowders: 'जड़ी-बूटियां और पाउडर',
        essentialOils: 'आवश्यक तेल',
        supplements: 'सप्लीमेंट्स',
        herbalTeas: 'हर्बल चाय',
        booksGuides: 'पुस्तकें और गाइड',
      },
    },
  },
  
  ne: {
    // Common
    appName: 'स्वास्थवेदा',
    tagline: 'तपाईंको AI-संचालित आयुर्वेदिक स्वास्थ्य साथी',
    
    // Navigation
    dashboard: 'ड्यासबोर्ड',
    scan: 'AI स्क्यान',
    history: 'इतिहास',
    marketplace: 'बजार',
    knowledge: 'ज्ञान केन्द्र',
    forum: 'फोरम',
    settings: 'सेटिङहरू',
    
    // Sidebar
    sidebar: {
      dashboard: 'ड्यासबोर्ड',
      aiScan: 'AI स्क्यान',
      symptomChecker: 'लक्षण जाँचकर्ता',
      scanHistory: 'स्क्यान इतिहास',
      marketplace: 'बजार',
      knowledgeHub: 'ज्ञान केन्द्र',
      community: 'समुदाय',
      remedies: 'उपचार',
      appointments: 'अपोइन्टमेन्ट',
      wellnessTracker: 'कल्याण ट्र्याकर',
      dailyTips: 'दैनिक सुझावहरू',
      notifications: 'सूचनाहरू',
      settings: 'सेटिङहरू',
      logout: 'लगआउट',
    },
    
    // Common
    common: {
      new: 'नयाँ',
      loading: 'लोड हुँदै...',
      error: 'त्रुटि',
      success: 'सफलता',
      warning: 'चेतावनी',
      info: 'जानकारी',
    },
    
    // Marketplace
    marketplace: {
      title: 'स्वास्थवेदा बजार 🛒',
      subtitle: 'प्रामाणिक आयुर्वेदिक जडिबुटी, सप्लिमेन्ट र कल्याण उत्पादनहरू खोज्नुहोस्',
      wishlist: 'इच्छा सूची',
      cart: 'कार्ट',
      searchPlaceholder: 'उत्पादनहरू खोज्नुहोस्...',
      category: 'श्रेणी',
      sortBy: 'क्रमबद्ध गर्नुहोस्',
      mostPopular: 'सबैभन्दा लोकप्रिय',
      highestRated: 'उच्चतम मूल्याङ्कन',
      priceLowToHigh: 'मूल्य: कम देखि उच्च',
      priceHighToLow: 'मूल्य: उच्च देखि कम',
      addToCart: 'कार्टमा थप्नुहोस्',
      outOfStock: 'स्टकमा छैन',
      organic: 'जैविक',
      bestseller: 'बेस्टसेलर',
      authenticProducts: 'प्रामाणिक उत्पादनहरू',
      organicCertified: '100% जैविक',
      freeShipping: 'निःशुल्क ढुवानी',
      returns: '30-दिन फिर्ता',
      noProductsFound: 'कुनै उत्पादन भेटिएन',
      noProductsMessage: 'तपाईंले खोजिरहनुभएको कुराका लागि आफ्नो खोज वा फिल्टरलाई समायोजन गर्ने प्रयास गर्नुहोस्।',
      clearFilters: 'फिल्टरहरू खाली गर्नुहोस्',
      addedToCart: 'कार्टमा थपियो!',
      removedFromWishlist: 'इच्छा सूचीबाट हटाइयो',
      addedToWishlist: 'इच्छा सूचीमा थपियो',
      categories: {
        allProducts: 'सबै उत्पादनहरू',
        herbsPowders: 'जडिबुटी र पाउडर',
        essentialOils: 'आवश्यक तेलहरू',
        supplements: 'सप्लिमेन्टहरू',
        herbalTeas: 'जडिबुटी चिया',
        booksGuides: 'पुस्तकहरू र गाइडहरू',
      },
    },
  },
  
  sa: {
    // Common
    appName: 'स्वास्थ्वेदा',
    tagline: 'भवतः AI-संचालितः आयुर्वेदिकः स्वास्थ्य सहायकः',
    
    // Navigation
    dashboard: 'डैशबोर्ड',
    scan: 'AI स्कैन',
    history: 'इतिहासः',
    marketplace: 'बाजारः',
    knowledge: 'ज्ञान केंद्रम्',
    forum: 'सभा',
    settings: 'सेटिङ्गाः',
    
    // Sidebar
    sidebar: {
      dashboard: 'डैशबोर्ड',
      aiScan: 'AI स्कैन',
      symptomChecker: 'लक्षण परीक्षकः',
      scanHistory: 'स्कैन इतिहासः',
      marketplace: 'बाजारः',
      knowledgeHub: 'ज्ञान केंद्रम्',
      community: 'समुदायः',
      remedies: 'चिकित्सा',
      appointments: 'नियुक्तिः',
      wellnessTracker: 'कल्याण ट्रैकर',
      dailyTips: 'दैनिक सुझावाः',
      notifications: 'सूचनाः',
      settings: 'सेटिङ्गाः',
      logout: 'निर्गमः',
    },
    
    // Common
    common: {
      new: 'नवीनम्',
      loading: 'लोडिङ्ग...',
      error: 'त्रुटिः',
      success: 'सफलता',
      warning: 'चेतावनी',
      info: 'जानकारी',
    },
    
    // Marketplace
    marketplace: {
      title: 'स्वास्थ्वेदा बाजारः 🛒',
      subtitle: 'प्रामाणिक आयुर्वेदिक औषधि, पूरकाः, कल्याण उत्पादाः च खोजयतु',
      wishlist: 'इच्छा सूची',
      cart: 'कार्ट',
      searchPlaceholder: 'उत्पादान् खोजयतु...',
      category: 'श्रेणी',
      sortBy: 'क्रमबद्ध करोतु',
      mostPopular: 'अधिकतम लोकप्रिय',
      highestRated: 'उच्चतम मूल्याङ्कित',
      priceLowToHigh: 'मूल्यम्: न्यून तः उच्च',
      priceHighToLow: 'मूल्यम्: उच्च तः न्यून',
      addToCart: 'कार्टे योजयतु',
      outOfStock: 'स्टॉके नास्ति',
      organic: 'जैविक',
      bestseller: 'सर्वोत्तम विक्रेता',
      authenticProducts: 'प्रामाणिक उत्पादाः',
      organicCertified: '100% जैविक',
      freeShipping: 'निःशुल्क परिवहनम्',
      returns: '30-दिन वापसी',
      noProductsFound: 'कोऽपि उत्पादः न प्राप्तः',
      noProductsMessage: 'भवान् यत् खोजति तत्प्राप्तये स्वीय खोजं फिल्टरं वा समायोजयतु।',
      clearFilters: 'फिल्टर स्पष्टं करोतु',
      addedToCart: 'कार्टे योजितम्!',
      removedFromWishlist: 'इच्छा सूच्यां निष्कासितम्',
      addedToWishlist: 'इच्छा सूच्यां योजितम्',
      categories: {
        allProducts: 'सर्वे उत्पादाः',
        herbsPowders: 'औषधि चूर्णानि च',
        essentialOils: 'आवश्यक तैलानि',
        supplements: 'पूरकाः',
        herbalTeas: 'औषधि चायः',
        booksGuides: 'ग्रन्थाः मार्गदर्शकाः च',
      },
    },
  },
};