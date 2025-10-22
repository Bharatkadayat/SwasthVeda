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
  
  // Auth
  login: string;
  signup: string;
  logout: string;
  email: string;
  password: string;
  confirmPassword: string;
  forgotPassword: string;
  rememberMe: string;
  createAccount: string;
  alreadyHaveAccount: string;
  dontHaveAccount: string;
  loginToContinue: string;
  signInWithGoogle: string;
  pleaseEnterDetails: string;
  loginFailed: string;
  signupFailed: string;
  fillAllFields: string;
  orContinueWith: string;
  back: string;
  fullName: string;
  passwordsNoMatch: string;
  signUpHere: string;
  passwordTooShort: string;
  welcomeMessage: string;
  googleSignupFailed: string;
  enterFullName: string;
  enterEmail: string;
  enterPassword: string;
  confirmPassword: string;
  passwordStrength: string;
  weak: string;
  fair: string;
  good: string;
  strong: string;
  signUpButton: string;
  orContinueWith: string;
  continueWithGoogle: string;
  alreadyHaveAccount: string;
  agreeToTerms: string;
  termsOfService: string;
  and: string;
  privacyPolicy: string;
  characters: string;
  uppercase: string;
  number: string;
  
  // AI Scan Page
  aiScanTitle: string;
  scanYourSymptoms: string;
  uploadImage: string;
  takePhoto: string;
  scanNow: string;
  scanning: string;
  analysisComplete: string;
  confidence: string;
  treatment: string;
  recommendedHerbs: string;
  lifestyleChanges: string;
  instructions: string;
  saveResult: string;
  shareResult: string;
  viewHistory: string;
  tryAgain: string;
  
  // Dashboard
  welcome: string;
  quickScan: string;
  recentScans: string;
  todaysTip: string;
  upcomingAppointment: string;
  dashboardOverview: string;
  healthInsights: string;
  wellnessScore: string;
  recentActivity: string;
  recommendations: string;
  noDataAvailable: string;
  loading: string;
  viewAll: string;
  bookAppointment: string;
  healthGoals: string;
  dailyProgress: string;
  
  // Settings
  profile: string;
  preferences: string;
  language: string;
  darkMode: string;
  notifications: string;
  privacy: string;
  about: string;
  
  // Actions
  save: string;
  cancel: string;
  edit: string;
  delete: string;
  submit: string;
  back: string;
  next: string;
  previous: string;
  
  // Landing Page
  landingHero: string;
  landingSubtitle: string;
  getStarted: string;
  learnMore: string;
  features: string;
  aboutUs: string;
  contact: string;
  
  // Landing Page Navigation
  home: string;
  about: string;
  login: string;
  
  // Landing Page Hero
  welcomeTo: string;
  heroDescription: string;
  startHealthJourney: string;
  tryAiScan: string;
  
  // Landing Page Badge
  aiPoweredAyurveda: string;
  
  // Features
  aiDiagnosis: string;
  personalizedTreatment: string;
  herbalRemedies: string;
  expertConsultation: string;
  
  // Team members
  teamLead: string;
  developer: string;
  designer: string;
  researcher: string;
  
  // Forum
  forum: {
    title: string;
    subtitle: string;
    askQuestion: string;
    totalQuestions: string;
    solved: string;
    activeMembers: string;
    experts: string;
    searchPlaceholder: string;
    category: string;
    sortBy: string;
    latest: string;
    popular: string;
    mostAnswered: string;
    mostViewed: string;
    askNewQuestion: string;
    shareQuestion: string;
    questionTitle: string;
    questionDetails: string;
    tags: string;
    tagsPlaceholder: string;
    postQuestion: string;
    cancel: string;
    voteUpdated: string;
    fillRequiredFields: string;
    questionPosted: string;
    timeAgo: {
      hoursAgo: string;
      daysAgo: string;
      weeksAgo: string;
      monthsAgo: string;
    };
    categories: {
      allCategories: string;
      general: string;
      dietNutrition: string;
      herbsRemedies: string;
      lifestyle: string;
      healthConditions: string;
    };
    badges: {
      ayurvedicExpert: string;
      ayurvedicScholar: string;
      wellnessEnthusiast: string;
      wellnessSeeker: string;
      regularMember: string;
      newMember: string;
    };
    reputation: string;
    accepted: string;
    pinned: string;
    views: string;
    answers: string;
    upvotes: string;
  };

  // Settings
  settingsPage: {
    title: string;
    subtitle: string;
    tabs: {
      profile: string;
      healthInfo: string;
      notifications: string;
      privacy: string;
      appearance: string;
      language: string;
      about: string;
    };
    profile: {
      basicInfo: string;
      changePhoto: string;
      fullName: string;
      emailAddress: string;
      phoneNumber: string;
      dateOfBirth: string;
      gender: string;
      location: string;
      occupation: string;
      maritalStatus: string;
      bio: string;
      healthGoals: string;
      saveChanges: string;
      genderOptions: {
        female: string;
        male: string;
        other: string;
        preferNotToSay: string;
      };
      maritalOptions: {
        single: string;
        married: string;
        divorced: string;
        widowed: string;
      };
    };
    health: {
      title: string;
      physicalInfo: string;
      height: string;
      weight: string;
      bloodGroup: string;
      constitution: string;
      emergencyContact: string;
      emergencyContactName: string;
      emergencyContactNumber: string;
      lifestyle: string;
      dietaryPreferences: string;
      allergies: string;
      currentMedications: string;
      chronicConditions: string;
      exerciseFrequency: string;
      sleepHours: string;
      stressLevel: string;
      smokingStatus: string;
      alcoholConsumption: string;
      waterIntake: string;
      constitutionOptions: {
        vata: string;
        pitta: string;
        kapha: string;
        vataPitta: string;
        pittaKapha: string;
        vataKapha: string;
        tridoshic: string;
      };
      dietOptions: {
        vegetarian: string;
        vegan: string;
        nonVegetarian: string;
        jain: string;
        keto: string;
        paleo: string;
      };
      exerciseOptions: {
        sedentary: string;
        light: string;
        moderate: string;
        active: string;
        veryActive: string;
      };
      smokingOptions: {
        never: string;
        former: string;
        occasional: string;
        regular: string;
      };
      alcoholOptions: {
        never: string;
        occasional: string;
        moderate: string;
        regular: string;
      };
      stressOptions: {
        low: string;
        moderate: string;
        high: string;
      };
    };
    notifications: {
      title: string;
      emailNotifications: string;
      pushNotifications: string;
      scanReminders: string;
      dailyTips: string;
      communityUpdates: string;
      marketingEmails: string;
      weeklyDigest: string;
      appointmentReminders: string;
      notificationUpdated: string;
    };
    privacy: {
      title: string;
      profileVisibility: string;
      showHealthData: string;
      allowMessageRequests: string;
      showActivity: string;
      dataSharing: string;
      analyticsOptOut: string;
      privacyUpdated: string;
      visibilityOptions: {
        public: string;
        friends: string;
        private: string;
      };
    };
    appearance: {
      title: string;
      theme: string;
      darkMode: string;
      lightMode: string;
      systemDefault: string;
    };
    languageSettings: {
      title: string;
      currentLanguage: string;
      selectLanguage: string;
    };
    about: {
      title: string;
      version: string;
      buildInfo: string;
      support: string;
      privacy: string;
      terms: string;
      feedback: string;
    };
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

export const translations: Record<Language, Translations> = {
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
    
    // Auth
    login: 'Login',
    signup: 'Sign Up',
    logout: 'Logout',
    email: 'Email',
    password: 'Password',
    confirmPassword: 'Confirm Password',
    forgotPassword: 'Forgot Password?',
    rememberMe: 'Remember me',
    createAccount: 'Create Account',
    alreadyHaveAccount: 'Already have an account?',
    dontHaveAccount: "Don't have an account?",
    loginToContinue: 'Login to Continue',
    signInWithGoogle: 'Sign in with Google',
    pleaseEnterDetails: 'Please enter your login details',
    loginFailed: 'Login failed',
    signupFailed: 'Signup failed',
    fillAllFields: 'Please fill in all fields',
    orContinueWith: 'Or continue with',
    back: 'Back',
    fullName: 'Full Name',
    passwordsNoMatch: 'Passwords do not match',
    signUpHere: 'Sign up here',
    passwordTooShort: 'Password must be at least 6 characters long',
    welcomeMessage: 'Welcome to SwasthVedha! Your account has been created successfully.',
    googleSignupFailed: 'Google signup failed',
    enterFullName: 'Enter your full name',
    enterEmail: 'Enter your email',
    enterPassword: 'Enter your password',
    confirmPassword: 'Confirm your password',
    passwordStrength: 'Password Strength',
    weak: 'Weak',
    fair: 'Fair',
    good: 'Good',
    strong: 'Strong',
    signUpButton: 'Create Account',
    orContinueWith: 'Or continue with',
    continueWithGoogle: 'Continue with Google',
    alreadyHaveAccount: 'Already have an account?',
    agreeToTerms: 'I agree to the',
    termsOfService: 'Terms of Service',
    and: 'and',
    privacyPolicy: 'Privacy Policy',
    characters: '8+ characters',
    uppercase: 'Uppercase',
    number: 'Number',
    
    // AI Scan Page
    aiScanTitle: 'AI Symptom Scanner',
    scanYourSymptoms: 'Scan your symptoms for Ayurvedic insights',
    uploadImage: 'Upload Image',
    takePhoto: 'Take Photo',
    scanNow: 'Scan Now',
    scanning: 'Scanning...',
    analysisComplete: 'Analysis Complete',
    confidence: 'Confidence',
    treatment: 'Ayurvedic Treatment',
    recommendedHerbs: 'Recommended Herbs',
    lifestyleChanges: 'Lifestyle Changes',
    instructions: 'Instructions',
    saveResult: 'Save Result',
    shareResult: 'Share Result',
    viewHistory: 'View History',
    tryAgain: 'Try Again',
    
    // History Page
    scanHistory: 'Scan History',
    myHealthHistory: 'My Health History',
    searchScans: 'Search scans...',
    filterBy: 'Filter by',
    allResults: 'All Results',
    sortBy: 'Sort by',
    newest: 'Newest',
    oldest: 'Oldest',
    condition: 'Condition',
    severity: 'Severity',
    date: 'Date',
    noHistory: 'No scan history found',
    noHistoryDesc: 'Start scanning to see your health analysis history here',
    startScanning: 'Start Scanning',
    view: 'View',
    delete: 'Delete',
    export: 'Export',
    high: 'High',
    medium: 'Medium',
    low: 'Low',
    totalScans: 'Total Scans',
    avgConfidence: 'Avg Confidence',
    highSeverity: 'High Severity',
    thisMonth: 'This Month',
    
    // Dashboard
    welcome: 'Welcome back',
    quickScan: 'Quick Scan',
    recentScans: 'Recent Scans',
    todaysTip: "Today's Tip",
    upcomingAppointment: 'Upcoming Appointment',
    dashboardOverview: 'Dashboard Overview',
    healthInsights: 'Health Insights',
    wellnessScore: 'Wellness Score',
    recentActivity: 'Recent Activity',
    recommendations: 'Recommendations',
    noDataAvailable: 'No data available',
    loading: 'Loading...',
    viewAll: 'View All',
    bookAppointment: 'Book Appointment',
    healthGoals: 'Health Goals',
    dailyProgress: 'Daily Progress',
    
    // Settings
    profile: 'Profile',
    preferences: 'Preferences',
    language: 'Language',
    darkMode: 'Dark Mode',
    notifications: 'Notifications',
    privacy: 'Privacy',
    about: 'About',
    
    // Actions
    save: 'Save',
    cancel: 'Cancel',
    edit: 'Edit',
    delete: 'Delete',
    submit: 'Submit',
    back: 'Back',
    next: 'Next',
    previous: 'Previous',
    
    // Landing Page
    landingHero: 'Transform Your Health with Ancient Wisdom',
    landingSubtitle: 'Discover personalized Ayurvedic treatments through AI-powered diagnosis and expert guidance',
    getStarted: 'Get Started',
    learnMore: 'Learn More',
    features: 'Features',
    aboutUs: 'About Us',
    contact: 'Contact',
    
    // Landing Page Navigation
    home: 'Home',
    about: 'About',
    login: 'Login',
    
    // Landing Page Hero
    welcomeTo: 'Welcome to ',
    heroDescription: 'Experience the perfect fusion of ancient Ayurvedic wisdom and modern AI technology. Get personalized health insights, natural remedies, and wellness guidance.',
    startHealthJourney: 'Start Your Health Journey',
    tryAiScan: 'Try AI Scan',
    
    // Landing Page Badge
    aiPoweredAyurveda: 'AI-Powered Ayurveda Healthcare',
    
    // Features
    aiDiagnosis: 'AI Diagnosis',
    personalizedTreatment: 'Personalized Treatment',
    herbalRemedies: 'Herbal Remedies',
    expertConsultation: 'Expert Consultation',
    
    // Team members
    teamLead: 'Team Lead',
    developer: 'Developer',
    designer: 'Designer',
    researcher: 'Researcher',
    
    // Forum
    forum: {
      title: 'Community Forum 💬',
      subtitle: 'Connect with fellow wellness enthusiasts and share your Ayurvedic journey',
      askQuestion: 'Ask Question',
      totalQuestions: 'Total Questions',
      solved: 'Solved',
      activeMembers: 'Active Members',
      experts: 'Experts',
      searchPlaceholder: 'Search questions, answers, or tags...',
      category: 'Category',
      sortBy: 'Sort by',
      latest: 'Latest',
      popular: 'Popular',
      mostAnswered: 'Most Answered',
      mostViewed: 'Most Viewed',
      askNewQuestion: 'Ask a New Question',
      shareQuestion: 'Share your question with the SwasthVedha community and get expert advice.',
      questionTitle: 'Question Title *',
      questionDetails: 'Question Details *',
      tags: 'Tags (comma separated)',
      tagsPlaceholder: 'e.g., herbs, digestion, stress',
      postQuestion: 'Post Question',
      cancel: 'Cancel',
      voteUpdated: 'Vote updated!',
      fillRequiredFields: 'Please fill in all required fields',
      questionPosted: 'Question posted successfully!',
      timeAgo: {
        hoursAgo: 'h ago',
        daysAgo: 'd ago',
        weeksAgo: 'w ago',
        monthsAgo: 'm ago',
      },
      categories: {
        allCategories: 'All Categories',
        general: 'General Questions',
        dietNutrition: 'Diet & Nutrition',
        herbsRemedies: 'Herbs & Remedies',
        lifestyle: 'Lifestyle',
        healthConditions: 'Health Conditions',
      },
      badges: {
        ayurvedicExpert: 'Ayurvedic Expert',
        ayurvedicScholar: 'Ayurvedic Scholar',
        wellnessEnthusiast: 'Wellness Enthusiast',
        wellnessSeeker: 'Wellness Seeker',
        regularMember: 'Regular Member',
        newMember: 'New Member',
      },
      reputation: 'reputation',
      accepted: 'Accepted',
      pinned: 'Pinned',
      views: 'views',
      answers: 'answers',
      upvotes: 'upvotes',
    },

    // Settings
    settingsPage: {
      title: 'Settings ⚙️',
      subtitle: 'Manage your preferences and account settings',
      tabs: {
        profile: 'Profile',
        healthInfo: 'Health Information',
        notifications: 'Notifications',
        privacy: 'Privacy',
        appearance: 'Appearance',
        language: 'Language',
        about: 'About',
      },
      profile: {
        basicInfo: 'Basic Information',
        changePhoto: 'Change Photo',
        fullName: 'Full Name',
        emailAddress: 'Email Address',
        phoneNumber: 'Phone Number',
        dateOfBirth: 'Date of Birth',
        gender: 'Gender',
        location: 'Location',
        occupation: 'Occupation',
        maritalStatus: 'Marital Status',
        bio: 'Bio',
        healthGoals: 'Health Goals',
        saveChanges: 'Save Changes',
        genderOptions: {
          female: 'Female',
          male: 'Male',
          other: 'Other',
          preferNotToSay: 'Prefer not to say',
        },
        maritalOptions: {
          single: 'Single',
          married: 'Married',
          divorced: 'Divorced',
          widowed: 'Widowed',
        },
      },
      health: {
        title: 'Health Information',
        physicalInfo: 'Physical Information',
        height: 'Height (cm)',
        weight: 'Weight (kg)',
        bloodGroup: 'Blood Group',
        constitution: 'Ayurvedic Constitution',
        emergencyContact: 'Emergency Contact',
        emergencyContactName: 'Emergency Contact Name',
        emergencyContactNumber: 'Emergency Contact Number',
        lifestyle: 'Lifestyle & Health Preferences',
        dietaryPreferences: 'Dietary Preferences',
        allergies: 'Allergies',
        currentMedications: 'Current Medications',
        chronicConditions: 'Chronic Conditions',
        exerciseFrequency: 'Exercise Frequency',
        sleepHours: 'Sleep Hours',
        stressLevel: 'Stress Level',
        smokingStatus: 'Smoking Status',
        alcoholConsumption: 'Alcohol Consumption',
        waterIntake: 'Water Intake (liters/day)',
        constitutionOptions: {
          vata: 'Vata',
          pitta: 'Pitta',
          kapha: 'Kapha',
          vataPitta: 'Vata-Pitta',
          pittaKapha: 'Pitta-Kapha',
          vataKapha: 'Vata-Kapha',
          tridoshic: 'Tridoshic',
        },
        dietOptions: {
          vegetarian: 'Vegetarian',
          vegan: 'Vegan',
          nonVegetarian: 'Non-Vegetarian',
          jain: 'Jain',
          keto: 'Keto',
          paleo: 'Paleo',
        },
        exerciseOptions: {
          sedentary: 'Sedentary',
          light: 'Light',
          moderate: 'Moderate',
          active: 'Active',
          veryActive: 'Very Active',
        },
        smokingOptions: {
          never: 'Never',
          former: 'Former',
          occasional: 'Occasional',
          regular: 'Regular',
        },
        alcoholOptions: {
          never: 'Never',
          occasional: 'Occasional',
          moderate: 'Moderate',
          regular: 'Regular',
        },
        stressOptions: {
          low: 'Low',
          moderate: 'Moderate',
          high: 'High',
        },
      },
      notifications: {
        title: 'Notification Preferences',
        emailNotifications: 'Email Notifications',
        pushNotifications: 'Push Notifications',
        scanReminders: 'Scan Reminders',
        dailyTips: 'Daily Tips',
        communityUpdates: 'Community Updates',
        marketingEmails: 'Marketing Emails',
        weeklyDigest: 'Weekly Digest',
        appointmentReminders: 'Appointment Reminders',
        notificationUpdated: 'Notification preference updated',
      },
      privacy: {
        title: 'Privacy Settings',
        profileVisibility: 'Profile Visibility',
        showHealthData: 'Show Health Data',
        allowMessageRequests: 'Allow Message Requests',
        showActivity: 'Show Activity',
        dataSharing: 'Data Sharing',
        analyticsOptOut: 'Analytics Opt-out',
        privacyUpdated: 'Privacy setting updated',
        visibilityOptions: {
          public: 'Public',
          friends: 'Friends Only',
          private: 'Private',
        },
      },
      appearance: {
        title: 'Appearance',
        theme: 'Theme',
        darkMode: 'Dark Mode',
        lightMode: 'Light Mode',
        systemDefault: 'System Default',
      },
      languageSettings: {
        title: 'Language Settings',
        currentLanguage: 'Current Language',
        selectLanguage: 'Select Language',
      },
      about: {
        title: 'About SwasthVedha',
        version: 'Version',
        buildInfo: 'Build Information',
        support: 'Support',
        privacy: 'Privacy Policy',
        terms: 'Terms of Service',
        feedback: 'Send Feedback',
      },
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
    
    // Knowledge Hub
    knowledgeHub: {
      title: 'Knowledge Hub 📚',
      subtitle: 'Explore ancient wisdom and modern insights in Ayurvedic health and wellness',
      totalArticles: 'Total Articles',
      totalViews: 'Total Views',
      bookmarked: 'Bookmarked',
      thisWeek: 'This Week',
      searchPlaceholder: 'Search articles, topics, or tags...',
      category: 'Category',
      type: 'Type',
      sortBy: 'Sort by',
      featuredContent: 'Featured Content ⭐',
      allArticles: 'All Articles',
      noArticlesFound: 'No articles found',
      noArticlesMessage: 'Try adjusting your search or filters to find relevant content.',
      clearFilters: 'Clear Filters',
      addedToBookmarks: 'Added to bookmarks',
      removedFromBookmarks: 'Removed from bookmarks',
      readMore: 'Read More',
      watch: 'Watch',
      categories: {
        allTopics: 'All Topics',
        dietNutrition: 'Diet & Nutrition',
        yogaMeditation: 'Yoga & Meditation',
        herbsRemedies: 'Herbs & Remedies',
        lifestyle: 'Lifestyle',
        ayurvedicPhilosophy: 'Ayurvedic Philosophy',
      },
      types: {
        allTypes: 'All Types',
        articles: 'Articles',
        videos: 'Videos',
        guides: 'Guides',
        recipes: 'Recipes',
      },
      sort: {
        latest: 'Latest',
        popular: 'Most Popular',
        liked: 'Most Liked',
        oldest: 'Oldest',
      },
      difficulty: {
        beginner: 'Beginner',
        intermediate: 'Intermediate',
        advanced: 'Advanced',
      },
      timeAgo: {
        yesterday: 'Yesterday',
        daysAgo: 'days ago',
        weeksAgo: 'weeks ago',
        monthsAgo: 'months ago',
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
    
    // Auth
    login: 'लॉगिन',
    signup: 'साइन अप',
    logout: 'लॉगआउट',
    email: 'ईमेल',
    password: 'पासवर्ड',
    confirmPassword: 'पासवर्ड की पुष्टि करें',
    forgotPassword: 'पासवर्ड भूल गए?',
    rememberMe: 'मुझे याद रखें',
    createAccount: 'खाता बनाएं',
    alreadyHaveAccount: 'पहले से खाता है?',
    dontHaveAccount: 'खाता नहीं है?',
    loginToContinue: 'जारी रखने के लिए लॉगिन करें',
    signInWithGoogle: 'Google के साथ साइन इन करें',
    pleaseEnterDetails: 'कृपया अपने लॉगिन विवरण दर्ज करें',
    loginFailed: 'लॉगिन असफल',
    signupFailed: 'साइन अप असफल',
    fillAllFields: 'कृपया सभी फ़ील्ड भरें',
    orContinueWith: 'या जारी रखें',
    back: 'वापस',
    fullName: 'पूरा नाम',
    passwordsNoMatch: 'पासवर्ड मेल नहीं खाते',
    signUpHere: 'यहाँ साइन अप करें',
    passwordTooShort: 'पासवर्ड कम से कम 6 अक्षर का होना चाहिए',
    welcomeMessage: 'स्वास्थवेद में आपका स्वागत है! आपका खाता सफलतापूर्वक बन गया है।',
    googleSignupFailed: 'Google साइन अप असफल',
    enterFullName: 'अपना पूरा नाम दर्ज करें',
    enterEmail: 'अपना ईमेल दर्ज करें',
    enterPassword: 'अपना पासवर्ड दर्ज करें',
    confirmPassword: 'अपना पासवर्ड पुष्टि करें',
    passwordStrength: 'पासवर्ड शक्ति',
    weak: 'कमजोर',
    fair: 'ठीक',
    good: 'अच्छा',
    strong: 'मजबूत',
    signUpButton: 'खाता बनाएं',
    continueWithGoogle: 'Google के साथ जारी रखें',
    agreeToTerms: 'मैं इससे सहमत हूं',
    termsOfService: 'सेवा की शर्तें',
    and: 'और',
    privacyPolicy: 'गोपनीयता नीति',
    characters: '8+ अक्षर',
    uppercase: 'बड़े अक्षर',
    number: 'संख्या',
    
    // AI Scan Page
    aiScanTitle: 'AI लक्षण स्कैनर',
    scanYourSymptoms: 'आयुर्वेदिक अंतर्दृष्टि के लिए अपने लक्षणों को स्कैन करें',
    uploadImage: 'चित्र अपलोड करें',
    takePhoto: 'फोटो लें',
    scanNow: 'अभी स्कैन करें',
    scanning: 'स्कैन हो रहा है...',
    analysisComplete: 'विश्लेषण पूर्ण',
    confidence: 'विश्वास',
    treatment: 'आयुर्वेदिक उपचार',
    recommendedHerbs: 'अनुशंसित जड़ी-बूटियाँ',
    lifestyleChanges: 'जीवनशैली परिवर्तन',
    instructions: 'निर्देश',
    saveResult: 'परिणाम सहेजें',
    shareResult: 'परिणाम साझा करें',
    viewHistory: 'इतिहास देखें',
    tryAgain: 'पुनः प्रयास करें',
    
    // History Page
    scanHistory: 'स्कैन इतिहास',
    myHealthHistory: 'मेरा स्वास्थ्य इतिहास',
    searchScans: 'स्कैन खोजें...',
    filterBy: 'फिल्टर करें',
    allResults: 'सभी परिणाम',
    sortBy: 'क्रमबद्ध करें',
    newest: 'नवीनतम',
    oldest: 'पुराना',
    condition: 'स्थिति',
    severity: 'गंभीरता',
    date: 'दिनांक',
    noHistory: 'कोई स्कैन इतिहास नहीं मिला',
    noHistoryDesc: 'यहाँ अपना स्वास्थ्य विश्लेषण इतिहास देखने के लिए स्कैन करना शुरू करें',
    startScanning: 'स्कैन करना शुरू करें',
    view: 'देखें',
    delete: 'हटाएं',
    export: 'निर्यात',
    high: 'उच्च',
    medium: 'मध्यम',
    low: 'निम्न',
    totalScans: 'कुल स्कैन',
    avgConfidence: 'औसत विश्वास',
    highSeverity: 'उच्च गंभीरता',
    thisMonth: 'इस महीने',
    
    // Dashboard
    welcome: 'वापसी पर स्वागत है',
    quickScan: 'त्वरित स्कैन',
    recentScans: 'हाल के स्कैन',
    todaysTip: 'आज की सलाह',
    upcomingAppointment: 'आगामी अपॉइंटमेंट',
    dashboardOverview: 'डैशबोर्ड अवलोकन',
    healthInsights: 'स्वास्थ्य अंतर्दृष्टि',
    wellnessScore: 'कल्याण स्कोर',
    recentActivity: 'हाल की गतिविधि',
    recommendations: 'सिफारिशें',
    noDataAvailable: 'कोई डेटा उपलब्ध नहीं',
    loading: 'लोड हो रहा है...',
    viewAll: 'सभी देखें',
    bookAppointment: 'अपॉइंटमेंट बुक करें',
    healthGoals: 'स्वास्थ्य लक्ष्य',
    dailyProgress: 'दैनिक प्रगति',
    
    // Settings
    profile: 'प्रोफ़ाइल',
    preferences: 'प्राथमिकताएं',
    language: 'भाषा',
    darkMode: 'डार्क मोड',
    notifications: 'सूचनाएं',
    privacy: 'गोपनीयता',
    about: 'के बारे में',
    
    // Actions
    save: 'सहेजें',
    cancel: 'रद्द करें',
    edit: 'संपादित करें',
    delete: 'हटाएं',
    submit: 'सबमिट करें',
    back: 'वापस',
    next: 'अगला',
    previous: 'पिछला',
    
    // Landing Page
    landingHero: 'प्राचीन ज्ञान के साथ अपने स्वास्थ्य को बदलें',
    landingSubtitle: 'AI-संचालित निदान और विशेषज्ञ मार्गदर्शन के माध्यम से व्यक्तिगत आयुर्वेदिक उपचार खोजें',
    getStarted: 'शुरू करें',
    learnMore: 'और जानें',
    features: 'विशेषताएं',
    aboutUs: 'हमारे बारे में',
    contact: 'संपर्क',
    
    // Landing Page Navigation
    home: 'होम',
    about: 'के बारे में',
    login: 'लॉगिन',
    
    // Landing Page Hero
    welcomeTo: 'स्वागत है ',
    heroDescription: 'प्राचीन आयुर्वेदिक ज्ञान और आधुनिक AI तकनीक का सही मिश्रण अनुभव करें। व्यक्तिगत स्वास्थ्य जानकारी, प्राकृतिक उपचार, और कल्याण मार्गदर्शन प्राप्त करें।',
    startHealthJourney: 'अपनी स्वास्थ्य यात्रा शुरू करें',
    tryAiScan: 'AI स्कैन आजमाएं',
    
    // Landing Page Badge
    aiPoweredAyurveda: 'AI-संचालित आयुर्वेद स्वास्थ्य सेवा',
    
    // Features
    aiDiagnosis: 'AI निदान',
    personalizedTreatment: 'व्यक्तिगत उपचार',
    herbalRemedies: 'हर्बल उपचार',
    expertConsultation: 'विशेषज्ञ परामर्श',
    
    // Team members
    teamLead: 'टीम लीड',
    developer: 'डेवलपर',
    designer: 'डिज़ाइनर',
    researcher: 'शोधकर्ता',
    
    // Forum
    forum: {
      title: 'सामुदायिक मंच 💬',
      subtitle: 'साथी कल्याण उत्साही लोगों से जुड़ें और अपनी आयुर्वेदिक यात्रा साझा करें',
      askQuestion: 'प्रश्न पूछें',
      totalQuestions: 'कुल प्रश्न',
      solved: 'हल किए गए',
      activeMembers: 'सक्रिय सदस्य',
      experts: 'विशेषज्ञ',
      searchPlaceholder: 'प्रश्न, उत्तर या टैग खोजें...',
      category: 'श्रेणी',
      sortBy: 'क्रमबद्ध करें',
      latest: 'नवीनतम',
      popular: 'लोकप्रिय',
      mostAnswered: 'सबसे अधिक उत्तर दिए गए',
      mostViewed: 'सबसे अधिक देखे गए',
      askNewQuestion: 'नया प्रश्न पूछें',
      shareQuestion: 'स्वास्थवेद समुदाय के साथ अपना प्रश्न साझा करें और विशेषज्ञ सलाह प्राप्त करें।',
      questionTitle: 'प्रश्न शीर्षक *',
      questionDetails: 'प्रश्न विवरण *',
      tags: 'टैग (अल्पविराम से अलग)',
      tagsPlaceholder: 'जैसे, जड़ी-बूटी, पाचन, तनाव',
      postQuestion: 'प्रश्न पोस्ट करें',
      cancel: 'रद्द करें',
      voteUpdated: 'वोट अपडेट हुआ!',
      fillRequiredFields: 'कृपया सभी आवश्यक फ़ील्ड भरें',
      questionPosted: 'प्रश्न सफलतापूर्वक पोस्ट किया गया!',
      timeAgo: {
        hoursAgo: 'घं पहले',
        daysAgo: 'दि पहले',
        weeksAgo: 'स पहले',
        monthsAgo: 'म पहले',
      },
      categories: {
        allCategories: 'सभी श्रेणियां',
        general: 'सामान्य प्रश्न',
        dietNutrition: 'आहार और पोषण',
        herbsRemedies: 'जड़ी-बूटी और उपचार',
        lifestyle: 'जीवनशैली',
        healthConditions: 'स्वास्थ्य स्थितियां',
      },
      badges: {
        ayurvedicExpert: 'आयुर्वेदिक विशेषज्ञ',
        ayurvedicScholar: 'आयुर्वेदिक विद्वान',
        wellnessEnthusiast: 'कल्याण उत्साही',
        wellnessSeeker: 'कल्याण साधक',
        regularMember: 'नियमित सदस्य',
        newMember: 'नया सदस्य',
      },
      reputation: 'प्रतिष्ठा',
      accepted: 'स्वीकृत',
      pinned: 'पिन किया गया',
      views: 'दृश्य',
      answers: 'उत्तर',
      upvotes: 'अपवोट',
    },

    // Settings
    settingsPage: {
      title: 'सेटिंग्स ⚙️',
      subtitle: 'अपनी प्राथमिकताएं और खाता सेटिंग्स प्रबंधित करें',
      tabs: {
        profile: 'प्रोफ़ाइल',
        healthInfo: 'स्वास्थ्य जानकारी',
        notifications: 'सूचनाएं',
        privacy: 'गोपनीयता',
        appearance: 'दिखावट',
        language: 'भाषा',
        about: 'के बारे में',
      },
      profile: {
        basicInfo: 'बुनियादी जानकारी',
        changePhoto: 'फोटो बदलें',
        fullName: 'पूरा नाम',
        emailAddress: 'ईमेल पता',
        phoneNumber: 'फोन नंबर',
        dateOfBirth: 'जन्म दिनांक',
        gender: 'लिंग',
        location: 'स्थान',
        occupation: 'व्यवसाय',
        maritalStatus: 'वैवाहिक स्थिति',
        bio: 'बायो',
        healthGoals: 'स्वास्थ्य लक्ष्य',
        saveChanges: 'परिवर्तन सहेजें',
        genderOptions: {
          female: 'महिला',
          male: 'पुरुष',
          other: 'अन्य',
          preferNotToSay: 'नहीं कहना पसंद करते हैं',
        },
        maritalOptions: {
          single: 'अविवाहित',
          married: 'विवाहित',
          divorced: 'तलाकशुदा',
          widowed: 'विधुर/विधवा',
        },
      },
      health: {
        title: 'स्वास्थ्य जानकारी',
        physicalInfo: 'शारीरिक जानकारी',
        height: 'ऊंचाई (सेमी)',
        weight: 'वजन (किग्रा)',
        bloodGroup: 'रक्त समूह',
        constitution: 'आयुर्वेदिक प्रकृति',
        emergencyContact: 'आपातकालीन संपर्क',
        emergencyContactName: 'आपातकालीन संपर्क नाम',
        emergencyContactNumber: 'आपातकालीन संपर्क नंबर',
        lifestyle: 'जीवनशैली और स्वास्थ्य प्राथमिकताएं',
        dietaryPreferences: 'आहार प्राथमिकताएं',
        allergies: 'एलर्जी',
        currentMedications: 'वर्तमान दवाएं',
        chronicConditions: 'पुरानी बीमारियां',
        exerciseFrequency: 'व्यायाम आवृत्ति',
        sleepHours: 'नींद के घंटे',
        stressLevel: 'तनाव का स्तर',
        smokingStatus: 'धूम्रपान की स्थिति',
        alcoholConsumption: 'शराब का सेवन',
        waterIntake: 'पानी का सेवन (लीटर/दिन)',
        constitutionOptions: {
          vata: 'वात',
          pitta: 'पित्त',
          kapha: 'कफ',
          vataPitta: 'वात-पित्त',
          pittaKapha: 'पित्त-कफ',
          vataKapha: 'वात-कफ',
          tridoshic: 'त्रिदोषिक',
        },
        dietOptions: {
          vegetarian: 'शाकाहारी',
          vegan: 'शुद्ध शाकाहारी',
          nonVegetarian: 'मांसाहारी',
          jain: 'जैन',
          keto: 'कीटो',
          paleo: 'पैलियो',
        },
        exerciseOptions: {
          sedentary: 'गतिहीन',
          light: 'हल्का',
          moderate: 'मध्यम',
          active: 'सक्रिय',
          veryActive: 'बहुत सक्रिय',
        },
        smokingOptions: {
          never: 'कभी नहीं',
          former: 'पूर्व',
          occasional: 'कभी-कभार',
          regular: 'नियमित',
        },
        alcoholOptions: {
          never: 'कभी नहीं',
          occasional: 'कभी-कभार',
          moderate: 'मध्यम',
          regular: 'नियमित',
        },
        stressOptions: {
          low: 'कम',
          moderate: 'मध्यम',
          high: 'उच्च',
        },
      },
      notifications: {
        title: 'सूचना प्राथमिकताएं',
        emailNotifications: 'ईमेल सूचनाएं',
        pushNotifications: 'पुश सूचनाएं',
        scanReminders: 'स्कैन रिमाइंडर',
        dailyTips: 'दैनिक सुझाव',
        communityUpdates: 'समुदाय अपडेट',
        marketingEmails: 'मार्केटिंग ईमेल',
        weeklyDigest: 'साप्ताहिक सारांश',
        appointmentReminders: 'अपॉइंटमेंट रिमाइंडर',
        notificationUpdated: 'सूचना प्राथमिकता अपडेट की गई',
      },
      privacy: {
        title: 'गोपनीयता सेटिंग्स',
        profileVisibility: 'प्रोफ़ाइल दृश्यता',
        showHealthData: 'स्वास्थ्य डेटा दिखाएं',
        allowMessageRequests: 'संदेश अनुरोध की अनुमति दें',
        showActivity: 'गतिविधि दिखाएं',
        dataSharing: 'डेटा साझाकरण',
        analyticsOptOut: 'एनालिटिक्स ऑप्ट-आउट',
        privacyUpdated: 'गोपनीयता सेटिंग अपडेट की गई',
        visibilityOptions: {
          public: 'सार्वजनिक',
          friends: 'केवल मित्र',
          private: 'निजी',
        },
      },
      appearance: {
        title: 'दिखावट सेटिंग्स',
        theme: 'थीम',
        darkMode: 'डार्क मोड',
        lightMode: 'लाइट मोड',
        systemDefault: 'सिस्टम डिफ़ॉल्ट',
      },
      languageSettings: {
        title: 'भाषा सेटिंग्स',
        currentLanguage: 'वर्तमान भाषा',
        selectLanguage: 'भाषा चुनें',
      },
      about: {
        title: 'स्वास्थवेद के बारे में',
        version: 'संस्करण',
        buildInfo: 'बिल्ड जानकारी',
        support: 'सहायता',
        privacy: 'गोपनीयता नीति',
        terms: 'सेवा की शर्तें',
        feedback: 'फीडबैक भेजें',
      },
    },
    
    // Marketplace
    marketplace: {
      title: 'स्वास्थ्वेदा बाज़ार 🛒',
      subtitle: 'प्रामाणिक आयुर्वेदिक जड़ी-बूटियां, सप्लीमेंट्स और कल्याण उत्पाद खोजें',
      wishlist: 'इच्छा सूची',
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
      returns: '30 दिन वापसी',
      noProductsFound: 'कोई उत्पाद नहीं मिला',
      noProductsMessage: 'जो आप खोज रहे हैं उसे खोजने के लिए अपनी खोज या फिल्टर को समायोजित करने का प्रयास करें।',
      clearFilters: 'फिल्टर साफ़ करें',
      addedToCart: 'कार्ट में जोड़ा गया!',
      removedFromWishlist: 'इच्छा सूची से हटाया गया',
      addedToWishlist: 'इच्छा सूची में जोड़ा गया',
      categories: {
        allProducts: 'सभी उत्पाद',
        herbsPowders: 'जड़ी-बूटी और पाउडर',
        essentialOils: 'आवश्यक तेल',
        supplements: 'सप्लीमेंट्स',
        herbalTeas: 'हर्बल चाय',
        booksGuides: 'पुस्तकें और गाइड',
      },
    },
    
    // Knowledge Hub
    knowledgeHub: {
      title: 'ज्ञान केंद्र 📚',
      subtitle: 'आयुर्वेदिक स्वास्थ्य और कल्याण में प्राचीन ज्ञान और आधुनिक अंतर्दृष्टि का अन्वेषण करें',
      totalArticles: 'कुल लेख',
      totalViews: 'कुल दृश्य',
      bookmarked: 'बुकमार्क किए गए',
      thisWeek: 'इस सप्ताह',
      searchPlaceholder: 'लेख, विषय या टैग खोजें...',
      category: 'श्रेणी',
      type: 'प्रकार',
      sortBy: 'क्रमबद्ध करें',
      featuredContent: 'फीचर्ड सामग्री ⭐',
      allArticles: 'सभी लेख',
      noArticlesFound: 'कोई लेख नहीं मिला',
      noArticlesMessage: 'प्रासंगिक सामग्री खोजने के लिए अपनी खोज या फिल्टर को समायोजित करने का प्रयास करें।',
      clearFilters: 'फिल्टर साफ़ करें',
      addedToBookmarks: 'बुकमार्क में जोड़ा गया',
      removedFromBookmarks: 'बुकमार्क से हटाया गया',
      readMore: 'और पढ़ें',
      watch: 'देखें',
      categories: {
        allTopics: 'सभी विषय',
        dietNutrition: 'आहार और पोषण',
        yogaMeditation: 'योग और ध्यान',
        herbsRemedies: 'जड़ी-बूटी और उपचार',
        lifestyle: 'जीवनशैली',
        ayurvedicPhilosophy: 'आयुर्वेदिक दर्शन',
      },
      types: {
        allTypes: 'सभी प्रकार',
        articles: 'लेख',
        videos: 'वीडियो',
        guides: 'गाइड',
        recipes: 'व्यंजन विधि',
      },
      sort: {
        latest: 'नवीनतम',
        popular: 'सबसे लोकप्रिय',
        liked: 'सबसे पसंदीदा',
        oldest: 'सबसे पुराना',
      },
      difficulty: {
        beginner: 'शुरुआती',
        intermediate: 'मध्यम',
        advanced: 'उन्नत',
      },
      timeAgo: {
        yesterday: 'कल',
        daysAgo: 'दिन पहले',
        weeksAgo: 'सप्ताह पहले',
        monthsAgo: 'महीने पहले',
      },
    },
  },
  
  ne: {
    // Common
    appName: 'स्वास्थ्वेदा',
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
      remedies: 'उपचारहरू',
      appointments: 'अपोइन्टमेन्टहरू',
      wellnessTracker: 'कल्याण ट्र्याकर',
      dailyTips: 'दैनिक सुझावहरू',
      notifications: 'सूचनाहरू',
      settings: 'सेटिङहरू',
      logout: 'लगआउट',
    },
    
    // Common
    common: {
      new: 'नयाँ',
      loading: 'लोड हुँदैछ...',
      error: 'त्रुटि',
      success: 'सफलता',
      warning: 'चेतावनी',
      info: 'जानकारी',
    },
    
    // Auth
    login: 'लगइन',
    signup: 'साइन अप',
    logout: 'लगआउट',
    email: 'इमेल',
    password: 'पासवर्ड',
    confirmPassword: 'पासवर्ड पुष्टि गर्नुहोस्',
    forgotPassword: 'पासवर्ड बिर्सनुभयो?',
    rememberMe: 'मलाई सम्झनुहोस्',
    createAccount: 'खाता सिर्जना गर्नुहोस्',
    alreadyHaveAccount: 'पहिले नै खाता छ?',
    dontHaveAccount: 'खाता छैन?',
    loginToContinue: 'जारी राख्न लगइन गर्नुहोस्',
    signInWithGoogle: 'Google सँग साइन इन गर्नुहोस्',
    pleaseEnterDetails: 'कृपया आफ्नो लगइन विवरणहरू प्रविष्ट गर्नुहोस्',
    loginFailed: 'लगइन असफल',
    signupFailed: 'साइन अप असफल',
    fillAllFields: 'कृपया सबै फिल्डहरू भर्नुहोस्',
    orContinueWith: 'वा जारी राख्नुहोस्',
    back: 'फिर्ता',
    fullName: 'पूरा नाम',
    passwordsNoMatch: 'पासवर्डहरू मेल खाँदैनन्',
    signUpHere: 'यहाँ साइन अप गर्नुहोस्',
    passwordTooShort: 'पासवर्ड कम्तिमा ६ अक्षरको हुनुपर्छ',
    welcomeMessage: 'स्वास्थवेदमा तपाईंको स्वागत छ! तपाईंको खाता सफलतापूर्वक सिर्जना भयो।',
    googleSignupFailed: 'Google साइन अप असफल',
    enterFullName: 'आफ्नो पूरा नाम प्रविष्ट गर्नुहोस्',
    enterEmail: 'आफ्नो इमेल प्रविष्ट गर्नुहोस्',
    enterPassword: 'आफ्नो पासवर्ड प्रविष्ट गर्नुहोस्',
    confirmPassword: 'आफ्नो पासवर्ड पुष्टि गर्नुहोस्',
    passwordStrength: 'पासवर्ड बल',
    weak: 'कमजोर',
    fair: 'ठीक',
    good: 'राम्रो',
    strong: 'बलियो',
    signUpButton: 'खाता बनाउनुहोस्',
    continueWithGoogle: 'Google सँग जारी राख्नुहोस्',
    agreeToTerms: 'म सहमत छु',
    termsOfService: 'सेवाका सर्तहरू',
    and: 'र',
    privacyPolicy: 'गोपनीयता नीति',
    characters: '8+ अक्षरहरू',
    uppercase: 'ठूला अक्षर',
    number: 'संख्या',
    
    // AI Scan Page
    aiScanTitle: 'AI लक्षण स्क्यानर',
    scanYourSymptoms: 'आयुर्वेदिक अन्तरदृष्टिका लागि आफ्ना लक्षणहरू स्क्यान गर्नुहोस्',
    uploadImage: 'तस्बिर अपलोड गर्नुहोस्',
    takePhoto: 'फोटो खिच्नुहोस्',
    scanNow: 'अहिले स्क्यान गर्नुहोस्',
    scanning: 'स्क्यान गर्दै...',
    analysisComplete: 'विश्लेषण पूरा',
    confidence: 'विश्वास',
    treatment: 'आयुर्वेदिक उपचार',
    recommendedHerbs: 'सिफारिस गरिएका जडिबुटी',
    lifestyleChanges: 'जीवनशैली परिवर्तन',
    instructions: 'निर्देशनहरू',
    saveResult: 'परिणाम बचत गर्नुहोस्',
    shareResult: 'परिणाम साझा गर्नुहोस्',
    viewHistory: 'इतिहास हेर्नुहोस्',
    tryAgain: 'फेरि प्रयास गर्नुहोस्',
    
    // History Page
    scanHistory: 'स्क्यान इतिहास',
    myHealthHistory: 'मेरो स्वास्थ्य इतिहास',
    searchScans: 'स्क्यान खोज्नुहोस्...',
    filterBy: 'फिल्टर गर्नुहोस्',
    allResults: 'सबै परिणामहरू',
    sortBy: 'क्रमबद्ध गर्नुहोस्',
    newest: 'नयाँ',
    oldest: 'पुरानो',
    condition: 'अवस्था',
    severity: 'गम्भीरता',
    date: 'मिति',
    noHistory: 'कुनै स्क्यान इतिहास फेला परेन',
    noHistoryDesc: 'यहाँ आफ्नो स्वास्थ्य विश्लेषण इतिहास हेर्न स्क्यान सुरु गर्नुहोस्',
    startScanning: 'स्क्यान सुरु गर्नुहोस्',
    view: 'हेर्नुहोस्',
    delete: 'मेटाउनुहोस्',
    export: 'निर्यात',
    high: 'उच्च',
    medium: 'मध्यम',
    low: 'न्यून',
    totalScans: 'कुल स्क्यान',
    avgConfidence: 'औसत विश्वास',
    highSeverity: 'उच्च गम्भीरता',
    thisMonth: 'यो महिना',
    
    // Dashboard
    welcome: 'फिर्ता स्वागत छ',
    quickScan: 'छिटो स्क्यान',
    recentScans: 'भर्खरका स्क्यानहरू',
    todaysTip: 'आजको सुझाव',
    upcomingAppointment: 'आगामी अपोइन्टमेन्ट',
    dashboardOverview: 'ड्यासबोर्ड अवलोकन',
    healthInsights: 'स्वास्थ्य अन्तर्दृष्टि',
    wellnessScore: 'कल्याण स्कोर',
    recentActivity: 'भर्खरको गतिविधि',
    recommendations: 'सुझावहरू',
    noDataAvailable: 'कुनै डेटा उपलब्ध छैन',
    loading: 'लोड हुँदै...',
    viewAll: 'सबै हेर्नुहोस्',
    bookAppointment: 'अपोइन्टमेन्ट बुक गर्नुहोस्',
    healthGoals: 'स्वास्थ्य लक्ष्यहरू',
    dailyProgress: 'दैनिक प्रगति',
    
    // Settings
    profile: 'प्रोफाइल',
    preferences: 'प्राथमिकताहरू',
    language: 'भाषा',
    darkMode: 'डार्क मोड',
    notifications: 'सूचनाहरू',
    privacy: 'गोपनीयता',
    about: 'बारेमा',
    
    // Actions
    save: 'बचत गर्नुहोस्',
    cancel: 'रद्द गर्नुहोस्',
    edit: 'सम्पादन गर्नुहोस्',
    delete: 'मेटाउनुहोस्',
    submit: 'पेश गर्नुहोस्',
    back: 'फिर्ता',
    next: 'अर्को',
    previous: 'अघिल्लो',
    
    // Landing Page
    landingHero: 'पुरातन ज्ञानले तपाईंको स्वास्थ्यलाई रूपान्तरण गर्नुहोस्',
    landingSubtitle: 'AI-संचालित निदान र विशेषज्ञ मार्गदर्शन मार्फत व्यक्तिगत आयुर्वेदिक उपचार पत्ता लगाउनुहोस्',
    getStarted: 'सुरु गर्नुहोस्',
    learnMore: 'थप जान्नुहोस्',
    features: 'विशेषताहरू',
    aboutUs: 'हाम्रो बारेमा',
    contact: 'सम्पर्क',
    
    // Landing Page Navigation
    home: 'होम',
    about: 'बारेमा',
    login: 'लगइन',
    
    // Landing Page Hero
    welcomeTo: 'स्वागत छ ',
    heroDescription: 'पुरातन आयुर्वेदिक ज्ञान र आधुनिक AI प्रविधिको सही मिश्रणको अनुभव गर्नुहोस्। व्यक्तिगत स्वास्थ्य अन्तर्दृष्टि, प्राकृतिक उपचार, र कल्याण मार्गदर्शन प्राप्त गर्नुहोस्।',
    startHealthJourney: 'तपाईंको स्वास्थ्य यात्रा सुरु गर्नुहोस्',
    tryAiScan: 'AI स्क्यान प्रयास गर्नुहोस्',
    
    // Landing Page Badge
    aiPoweredAyurveda: 'AI-संचालित आयुर्वेद स्वास्थ्य सेवा',
    
    // Features
    aiDiagnosis: 'AI निदान',
    personalizedTreatment: 'व्यक्तिगत उपचार',
    herbalRemedies: 'जडीबुटी उपचार',
    expertConsultation: 'विशेषज्ञ परामर्श',
    
    // Team members
    teamLead: 'टिम लिड',
    developer: 'विकासकर्ता',
    designer: 'डिजाइनर',
    researcher: 'अनुसन्धानकर्ता',
    
    // Forum
    forum: {
      title: 'सामुदायिक फोरम 💬',
      subtitle: 'साथी कल्याण उत्साहीहरूसँग जोडिनुहोस् र आफ्नो आयुर्वेदिक यात्रा साझा गर्नुहोस्',
      askQuestion: 'प्रश्न सोध्नुहोस्',
      totalQuestions: 'कुल प्रश्नहरू',
      solved: 'समाधान भएका',
      activeMembers: 'सक्रिय सदस्यहरू',
      experts: 'विशेषज्ञहरू',
      searchPlaceholder: 'प्रश्न, उत्तर वा ट्यागहरू खोज्नुहोस्...',
      category: 'श्रेणी',
      sortBy: 'क्रमबद्ध गर्नुहोस्',
      latest: 'नयाँ',
      popular: 'लोकप्रिय',
      mostAnswered: 'सबैभन्दा धेरै उत्तर भएका',
      mostViewed: 'सबैभन्दा धेरै हेरिएका',
      askNewQuestion: 'नयाँ प्रश्न सोध्नुहोस्',
      shareQuestion: 'स्वास्थवेद समुदायसँग आफ्नो प्रश्न साझा गर्नुहोस् र विशेषज्ञ सल्लाह लिनुहोस्।',
      questionTitle: 'प्रश्न शीर्षक *',
      questionDetails: 'प्रश्न विवरण *',
      tags: 'ट्यागहरू (अल्पविरामले छुट्याएर)',
      tagsPlaceholder: 'जस्तै, जडिबुटी, पाचन, तनाव',
      postQuestion: 'प्रश्न पोस्ट गर्नुहोस्',
      cancel: 'रद्द गर्नुहोस्',
      voteUpdated: 'भोट अपडेट भयो!',
      fillRequiredFields: 'कृपया सबै आवश्यक फिल्डहरू भर्नुहोस्',
      questionPosted: 'प्रश्न सफलतापूर्वक पोस्ट भयो!',
      timeAgo: {
        hoursAgo: 'घ अघि',
        daysAgo: 'दि अघि',
        weeksAgo: 'स अघि',
        monthsAgo: 'म अघि',
      },
      categories: {
        allCategories: 'सबै श्रेणीहरू',
        general: 'सामान्य प्रश्नहरू',
        dietNutrition: 'आहार र पोषण',
        herbsRemedies: 'जडिबुटी र उपचार',
        lifestyle: 'जीवनशैली',
        healthConditions: 'स्वास्थ्य अवस्थाहरू',
      },
      badges: {
        ayurvedicExpert: 'आयुर्वेदिक विशेषज्ञ',
        ayurvedicScholar: 'आयुर्वेदिक विद्वान',
        wellnessEnthusiast: 'कल्याण उत्साही',
        wellnessSeeker: 'कल्याण खोजकर्ता',
        regularMember: 'नियमित सदस्य',
        newMember: 'नयाँ सदस्य',
      },
      reputation: 'प्रतिष्ठा',
      accepted: 'स्वीकृत',
      pinned: 'पिन गरिएको',
      views: 'दृश्यहरू',
      answers: 'उत्तरहरू',
      upvotes: 'अपभोटहरू',
    },

    // Settings
    settingsPage: {
      title: 'सेटिङहरू ⚙️',
      subtitle: 'आफ्ना प्राथमिकताहरू र खाता सेटिङहरू व्यवस्थापन गर्नुहोस्',
      tabs: {
        profile: 'प्रोफाइल',
        healthInfo: 'स्वास्थ्य जानकारी',
        notifications: 'सूचनाहरू',
        privacy: 'गोपनीयता',
        appearance: 'देखावट',
        language: 'भाषा',
        about: 'बारेमा',
      },
      profile: {
        basicInfo: 'आधारभूत जानकारी',
        changePhoto: 'फोटो परिवर्तन गर्नुहोस्',
        fullName: 'पूरा नाम',
        emailAddress: 'इमेल ठेगाना',
        phoneNumber: 'फोन नम्बर',
        dateOfBirth: 'जन्म मिति',
        gender: 'लिङ्ग',
        location: 'स्थान',
        occupation: 'पेशा',
        maritalStatus: 'वैवाहिक स्थिति',
        bio: 'बायो',
        healthGoals: 'स्वास्थ्य लक्ष्यहरू',
        saveChanges: 'परिवर्तनहरू सुरक्षित गर्नुहोस्',
        genderOptions: {
          female: 'महिला',
          male: 'पुरुष',
          other: 'अन्य',
          preferNotToSay: 'भन्न मन छैन',
        },
        maritalOptions: {
          single: 'अविवाहित',
          married: 'विवाहित',
          divorced: 'सम्बन्धविच्छेद',
          widowed: 'विधुर/विधवा',
        },
      },
      health: {
        title: 'स्वास्थ्य जानकारी',
        physicalInfo: 'शारीरिक जानकारी',
        height: 'उचाइ (सेमी)',
        weight: 'तौल (किग्रा)',
        bloodGroup: 'रगत समूह',
        constitution: 'आयुर्वेदिक प्रकृति',
        emergencyContact: 'आकस्मिक सम्पर्क',
        emergencyContactName: 'आकस्मिक सम्पर्क नाम',
        emergencyContactNumber: 'आकस्मिक सम्पर्क नम्बर',
        lifestyle: 'जीवनशैली र स्वास्थ्य प्राथमिकताहरू',
        dietaryPreferences: 'आहार प्राथमिकताहरू',
        allergies: 'एलर्जीहरू',
        currentMedications: 'हालका औषधिहरू',
        chronicConditions: 'पुरानो बिमारीहरू',
        exerciseFrequency: 'व्यायाम आवृत्ति',
        sleepHours: 'निद्राका घण्टाहरू',
        stressLevel: 'तनावको स्तर',
        smokingStatus: 'धुम्रपानको स्थिति',
        alcoholConsumption: 'मदिराको सेवन',
        waterIntake: 'पानीको सेवन (लिटर/दिन)',
        constitutionOptions: {
          vata: 'वात',
          pitta: 'पित्त',
          kapha: 'कफ',
          vataPitta: 'वात-पित्त',
          pittaKapha: 'पित्त-कफ',
          vataKapha: 'वात-कफ',
          tridoshic: 'त्रिदोषिक',
        },
        dietOptions: {
          vegetarian: 'शाकाहारी',
          vegan: 'शुद्ध शाकाहारी',
          nonVegetarian: 'मांसाहारी',
          jain: 'जैन',
          keto: 'कीटो',
          paleo: 'प्यालियो',
        },
        exerciseOptions: {
          sedentary: 'गतिहीन',
          light: 'हल्का',
          moderate: 'मध्यम',
          active: 'सक्रिय',
          veryActive: 'धेरै सक्रिय',
        },
        smokingOptions: {
          never: 'कहिल्यै छैन',
          former: 'पूर्व',
          occasional: 'कहिलेकाहीं',
          regular: 'नियमित',
        },
        alcoholOptions: {
          never: 'कहिल्यै छैन',
          occasional: 'कहिलेकाहीं',
          moderate: 'मध्यम',
          regular: 'नियमित',
        },
        stressOptions: {
          low: 'कम',
          moderate: 'मध्यम',
          high: 'उच्च',
        },
      },
      notifications: {
        title: 'सूचना प्राथमिकताहरू',
        emailNotifications: 'इमेल सूचनाहरू',
        pushNotifications: 'पुस सूचनाहरू',
        scanReminders: 'स्क्यान रिमाइन्डरहरू',
        dailyTips: 'दैनिक सुझावहरू',
        communityUpdates: 'समुदाय अपडेटहरू',
        marketingEmails: 'मार्केटिङ इमेलहरू',
        weeklyDigest: 'साप्ताहिक सारांश',
        appointmentReminders: 'अपोइन्टमेन्ट रिमाइन्डरहरू',
        notificationUpdated: 'सूचना प्राथमिकता अपडेट भयो',
      },
      privacy: {
        title: 'गोपनीयता सेटिङहरू',
        profileVisibility: 'प्रोफाइल देखावट',
        showHealthData: 'स्वास्थ्य डेटा देखाउनुहोस्',
        allowMessageRequests: 'सन्देश अनुरोधहरूलाई अनुमति दिनुहोस्',
        showActivity: 'गतिविधि देखाउनुहोस्',
        dataSharing: 'डेटा साझाकरण',
        analyticsOptOut: 'एनालिटिक्स अप्ट-आउट',
        privacyUpdated: 'गोपनीयता सेटिङ अपडेट भयो',
        visibilityOptions: {
          public: 'सार्वजनिक',
          friends: 'मित्रहरू मात्र',
          private: 'निजी',
        },
      },
      appearance: {
        title: 'देखावट सेटिङहरू',
        theme: 'थीम',
        darkMode: 'डार्क मोड',
        lightMode: 'लाइट मोड',
        systemDefault: 'सिस्टम डिफल्ट',
      },
      languageSettings: {
        title: 'भाषा सेटिङहरू',
        currentLanguage: 'हालको भाषा',
        selectLanguage: 'भाषा छान्नुहोस्',
      },
      about: {
        title: 'स्वास्थवेदको बारेमा',
        version: 'संस्करण',
        buildInfo: 'बिल्ड जानकारी',
        support: 'सहायता',
        privacy: 'गोपनीयता नीति',
        terms: 'सेवाका सर्तहरू',
        feedback: 'फिडब्याक पठाउनुहोस्',
      },
    },
    
    // Marketplace
    marketplace: {
      title: 'स्वास्थ्वेदा बजार 🛒',
      subtitle: 'प्रामाणिक आयुर्वेदिक जडिबुटी, सप्लिमेन्ट र कल्याण उत्पादनहरू पत्ता लगाउनुहोस्',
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
      returns: '30 दिन फिर्ता',
      noProductsFound: 'कुनै उत्पादन फेला परेन',
      noProductsMessage: 'तपाईं खोजिरहनुभएको कुरा फेला पार्न आफ्नो खोज वा फिल्टरहरू समायोजन गर्ने प्रयास गर्नुहोस्।',
      clearFilters: 'फिल्टरहरू खाली गर्नुहोस्',
      addedToCart: 'कार्टमा थपियो!',
      removedFromWishlist: 'इच्छा सूचीबाट हटाइयो',
      addedToWishlist: 'इच्छा सूचीमा थपियो',
      categories: {
        allProducts: 'सबै उत्पादनहरू',
        herbsPowders: 'जडिबुटी र पाउडर',
        essentialOils: 'आवश्यक तेलहरू',
        supplements: 'सप्लिमेन्टहरू',
        herbalTeas: 'हर्बल चिया',
        booksGuides: 'पुस्तकहरू र गाइडहरू',
      },
    },
    
    // Knowledge Hub
    knowledgeHub: {
      title: 'ज्ञान केन्द्र 📚',
      subtitle: 'आयुर्वेदिक स्वास्थ्य र कल्याणमा पुरातन ज्ञान र आधुनिक अन्तर्दृष्टिको अन्वेषण गर्नुहोस्',
      totalArticles: 'कुल लेखहरू',
      totalViews: 'कुल दृश्यहरू',
      bookmarked: 'बुकमार्क गरिएको',
      thisWeek: 'यो सप्ताह',
      searchPlaceholder: 'लेख, विषयहरू वा ट्यागहरू खोज्नुहोस्...',
      category: 'श्रेणी',
      type: 'प्रकार',
      sortBy: 'क्रमबद्ध गर्नुहोस्',
      featuredContent: 'फिचर्ड सामग्री ⭐',
      allArticles: 'सबै लेखहरू',
      noArticlesFound: 'कुनै लेख फेला परेन',
      noArticlesMessage: 'प्रासंगिक सामग्री फेला पार्न आफ्नो खोज वा फिल्टरहरू समायोजन गर्ने प्रयास गर्नुहोस्।',
      clearFilters: 'फिल्टरहरू खाली गर्नुहोस्',
      addedToBookmarks: 'बुकमार्कमा थपियो',
      removedFromBookmarks: 'बुकमार्कबाट हटाइयो',
      readMore: 'थप पढ्नुहोस्',
      watch: 'हेर्नुहोस्',
      categories: {
        allTopics: 'सबै विषयहरू',
        dietNutrition: 'आहार र पोषण',
        yogaMeditation: 'योग र ध्यान',
        herbsRemedies: 'जडिबुटी र उपचार',
        lifestyle: 'जीवनशैली',
        ayurvedicPhilosophy: 'आयुर्वेदिक दर्शन',
      },
      types: {
        allTypes: 'सबै प्रकारहरू',
        articles: 'लेखहरू',
        videos: 'भिडियोहरू',
        guides: 'गाइडहरू',
        recipes: 'व्यञ्जनहरू',
      },
      sort: {
        latest: 'नयाँ',
        popular: 'सबैभन्दा लोकप्रिय',
        liked: 'सबैभन्दा मन पराइएको',
        oldest: 'पुरानो',
      },
      difficulty: {
        beginner: 'शुरुआती',
        intermediate: 'मध्यम',
        advanced: 'उन्नत',
      },
      timeAgo: {
        yesterday: 'हिजो',
        daysAgo: 'दिन अघि',
        weeksAgo: 'सप्ताह अघि',
        monthsAgo: 'महिना अघि',
      },
    },
  },
  
  sa: {
    // Common
    appName: 'स्वास्थ्वेदा',
    tagline: 'भवत् AI-संचालित आयुर्वेदिक स्वास्थ्य सहयोगी',
    
    // Navigation
    dashboard: 'नियन्त्रण पटल',
    scan: 'AI परीक्षा',
    history: 'इतिहास',
    marketplace: 'वाणिज्य स्थल',
    knowledge: 'ज्ञान केन्द्र',
    forum: 'सभा',
    settings: 'विन्यास',
    
    // Sidebar
    sidebar: {
      dashboard: 'नियन्त्रण पटल',
      aiScan: 'AI परीक्षा',
      symptomChecker: 'लक्षण परीक्षक',
      scanHistory: 'परीक्षा इतिहास',
      marketplace: 'वाणिज्य स्थल',
      knowledgeHub: 'ज्ञान केन्द्र',
      community: 'समुदाय',
      remedies: 'चिकित्सा',
      appointments: 'समय निर्धारण',
      wellnessTracker: 'कल्याण अनुगामी',
      dailyTips: 'दैनिक सुझाव',
      notifications: 'सूचना',
      settings: 'विन्यास',
      logout: 'निर्गम',
    },
    
    // Common
    common: {
      new: 'नूतन',
      loading: 'लोड होत्...',
      error: 'त्रुटि',
      success: 'सफलता',
      warning: 'चेतावनी',
      info: 'सूचना',
    },
    
    // Auth
    login: 'प्रवेश',
    signup: 'पञ्जीकरण',
    logout: 'निर्गम',
    email: 'विद्युत् पत्र',
    password: 'गुप्त शब्द',
    confirmPassword: 'गुप्त शब्द पुष्टि',
    forgotPassword: 'गुप्त शब्द विस्मृत?',
    rememberMe: 'मां स्मर',
    createAccount: 'खाता निर्माण',
    alreadyHaveAccount: 'खाता अस्ति?',
    dontHaveAccount: 'खाता नास्ति?',
    loginToContinue: 'अग्रगतये प्रवेश करोतु',
    signInWithGoogle: 'Google सह प्रवेश',
    pleaseEnterDetails: 'कृपया प्रवेश विवरणं प्रविशतु',
    loginFailed: 'प्रवेश असफल',
    signupFailed: 'पञ्जीकरण असफल',
    fillAllFields: 'कृपया सर्वाणि क्षेत्राणि पूरयतु',
    orContinueWith: 'अथवा अग्रे गच्छतु',
    back: 'पूर्वम्',
    fullName: 'पूर्ण नाम',
    passwordsNoMatch: 'गुप्त शब्दाः न मेलन्ति',
    signUpHere: 'अत्र पञ्जीकरण करोतु',
    passwordTooShort: 'गुप्त शब्दे न्यूनतम ६ अक्षराणि भवेयुः',
    welcomeMessage: 'स्वास्थवेदे स्वागतम्! भवतः खाता सफलतापूर्वकं निर्मिता।',
    googleSignupFailed: 'Google पञ्जीकरणम् असफलम्',
    enterFullName: 'स्वकीयं पूर्णं नाम प्रविशतु',
    enterEmail: 'स्वकीयं विद्युत् पत्रं प्रविशतु',
    enterPassword: 'स्वकीयं गुप्त शब्दं प्रविशतु',
    confirmPassword: 'स्वकीयं गुप्त शब्दं पुष्टि करोतु',
    passwordStrength: 'गुप्त शब्द बल',
    weak: 'दुर्बल',
    fair: 'ठीक',
    good: 'उत्तम',
    strong: 'बलवान्',
    signUpButton: 'खाता निर्माण करोतु',
    continueWithGoogle: 'Google सह अग्रे गच्छतु',
    agreeToTerms: 'अहं स्वीकरोमि',
    termsOfService: 'सेवा शर्ताः',
    and: 'च',
    privacyPolicy: 'गोपनीयता नीतिः',
    characters: '8+ अक्षराणि',
    uppercase: 'बृहत् अक्षराणि',
    number: 'संख्या',
    
    // AI Scan Page
    aiScanTitle: 'AI लक्षण स्कैनर',
    scanYourSymptoms: 'आयुर्वेदिक दृष्टिकोणाय स्वलक्षणानि स्कैन कुर्वन्तु',
    uploadImage: 'चित्रं अपलोड कुर्वन्तु',
    takePhoto: 'फोटो गृह्णन्तु',
    scanNow: 'अधुना स्कैन कुर्वन्तु',
    scanning: 'स्कैन भवति...',
    analysisComplete: 'विश्लेषणं पूर्णम्',
    confidence: 'विश्वासः',
    treatment: 'आयुर्वेदिक चिकित्सा',
    recommendedHerbs: 'सुझावित औषधि',
    lifestyleChanges: 'जीवनशैली परिवर्तनानि',
    instructions: 'निर्देशाः',
    saveResult: 'परिणामं सुरक्षितं कुर्वन्तु',
    shareResult: 'परिणामं साझा कुर्वन्तु',
    viewHistory: 'इतिहासं पश्यन्तु',
    tryAgain: 'पुनः प्रयत्नं कुर्वन्तु',
    
    // History Page
    scanHistory: 'स्कैन इतिहासः',
    myHealthHistory: 'मम स्वास्थ्य इतिहासः',
    searchScans: 'स्कैन अन्वेषणम्...',
    filterBy: 'छानन कुर्वन्तु',
    allResults: 'सर्वाणि फलानि',
    sortBy: 'क्रमीकरणम्',
    newest: 'नवीनतमः',
    oldest: 'पुरातनः',
    condition: 'अवस्था',
    severity: 'गुरुत्वम्',
    date: 'दिनाङ्कः',
    noHistory: 'स्कैन इतिहासः न प्राप्तः',
    noHistoryDesc: 'अत्र स्व स्वास्थ्य विश्लेषण इतिहासं द्रष्टुम् स्कैन आरम्भ कुर्वन्तु',
    startScanning: 'स्कैन आरम्भ कुर्वन्तु',
    view: 'पश्यन्तु',
    delete: 'नाशयन्तु',
    export: 'निर्यातः',
    high: 'उच्चः',
    medium: 'मध्यमः',
    low: 'न्यूनः',
    totalScans: 'कुल स्कैनाः',
    avgConfidence: 'औसत विश्वासः',
    highSeverity: 'उच्च गुरुत्वम्',
    thisMonth: 'अस्मिन् मासे',
    
    // Dashboard
    welcome: 'पुनरागमने स्वागत',
    quickScan: 'द्रुत परीक्षा',
    recentScans: 'सद्य परीक्षाः',
    todaysTip: 'अद्य सुझाव',
    upcomingAppointment: 'आगामी नियुक्ति',
    dashboardOverview: 'डैशबोर्ड अवलोकन',
    healthInsights: 'स्वास्थ्य दृष्टिः',
    wellnessScore: 'कल्याण अंक',
    recentActivity: 'सद्य गतिविधि',
    recommendations: 'सुझावाः',
    noDataAvailable: 'न डेटा उपलब्ध',
    loading: 'लोडिंग...',
    viewAll: 'सर्वं पश्य',
    bookAppointment: 'नियुक्ति बुक करोतु',
    healthGoals: 'स्वास्थ्य लक्ष्याः',
    dailyProgress: 'दैनिक प्रगति',
    
    // Settings
    profile: 'व्यक्तित्व',
    preferences: 'प्राथमिकताः',
    language: 'भाषा',
    darkMode: 'तम मोड',
    notifications: 'सूचनाः',
    privacy: 'गोपनीयता',
    about: 'विषये',
    
    // Actions
    save: 'रक्ष',
    cancel: 'निरस्त',
    edit: 'सम्पादन',
    delete: 'नाश',
    submit: 'समर्पण',
    back: 'पश्चात्',
    next: 'अग्रिम',
    previous: 'पूर्व',
    
    // Landing Page
    landingHero: 'प्राचीन ज्ञानेन स्वास्थ्य परिवर्तन',
    landingSubtitle: 'AI-संचालित निदान विशेषज्ञ मार्गदर्शन च व्यक्तिगत आयुर्वेदिक चिकित्सा अन्वेषण',
    getStarted: 'आरम्भ',
    learnMore: 'अधिक ज्ञातु',
    features: 'विशेषताः',
    aboutUs: 'अस्माकं विषये',
    contact: 'सम्पर्क',
    
    // Landing Page Navigation
    home: 'गृह',
    about: 'विषये',
    login: 'प्रवेश',
    
    // Landing Page Hero
    welcomeTo: 'स्वागतम् ',
    heroDescription: 'प्राचीन आयुर्वेदिक ज्ञान आधुनिक AI तकनीक च सम्यक् मिश्रण अनुभव करोतु। व्यक्तिगत स्वास्थ्य दृष्टि, प्राकृतिक उपचार, कल्याण मार्गदर्शन च प्राप्नोतु।',
    startHealthJourney: 'स्वास्थ्य यात्रा आरम्भ करोतु',
    tryAiScan: 'AI स्कैन प्रयास करोतु',
    
    // Landing Page Badge
    aiPoweredAyurveda: 'AI-संचालित आयुर्वेद स्वास्थ्य सेवा',
    
    // Features
    aiDiagnosis: 'AI निदान',
    personalizedTreatment: 'व्यक्तिगत चिकित्सा',
    herbalRemedies: 'औषधि उपचार',
    expertConsultation: 'विशेषज्ञ परामर्श',
    
    // Common phrases
    loading: 'लोडिंग...',
    error: 'त्रुटि',
    success: 'सफलता',
    warning: 'चेतावनी',
    info: 'सूचना',
    
    // Team members
    teamLead: 'दल नेता',
    developer: 'विकासकर्ता',
    designer: 'रूपकार',
    researcher: 'अनुसन्धाता',
    
    // Forum
    forum: {
      title: 'सामुदायिक सभा 💬',
      subtitle: 'कल्याण उत्साही सहयोगिभिः सह संयोजनम् कुर्वन्तु स्व आयुर्वेदिक यात्रा साझा कुर्वन्तु',
      askQuestion: 'प्रश्नं पृच्छतु',
      totalQuestions: 'कुल प्रश्नाः',
      solved: 'समाधिताः',
      activeMembers: 'सक्रिय सदस्याः',
      experts: 'विशेषज्ञाः',
      searchPlaceholder: 'प्रश्न, उत्तर वा टैग अन्वेषणम्...',
      category: 'वर्गः',
      sortBy: 'क्रमीकरणम्',
      latest: 'अत्यधुनिकम्',
      popular: 'लोकप्रियम्',
      mostAnswered: 'अत्यधिक उत्तरितम्',
      mostViewed: 'अत्यधिक दृष्टम्',
      askNewQuestion: 'नूतन प्रश्नं पृच्छतु',
      shareQuestion: 'स्वास्थवेद समुदायेन सह स्व प्रश्नं साझा कुर्वन्तु विशेषज्ञ सल्लाह प्राप्नोतु।',
      questionTitle: 'प्रश्न शीर्षकम् *',
      questionDetails: 'प्रश्न विवरणम् *',
      tags: 'टैगाः (अल्पविरामेन पृथक्)',
      tagsPlaceholder: 'यथा, औषधि, पाचनम्, तनावः',
      postQuestion: 'प्रश्नं प्रकाशयतु',
      cancel: 'निरस्त करोतु',
      voteUpdated: 'मतम् अद्यतनम्!',
      fillRequiredFields: 'कृपया सर्वाणि आवश्यक क्षेत्राणि पूरयतु',
      questionPosted: 'प्रश्नः सफलतया प्रकाशितः!',
      timeAgo: {
        hoursAgo: 'घ पूर्वम्',
        daysAgo: 'दि पूर्वम्',
        weeksAgo: 'स पूर्वम्',
        monthsAgo: 'म पूर्वम्',
      },
      categories: {
        allCategories: 'सर्वे वर्गाः',
        general: 'सामान्य प्रश्नाः',
        dietNutrition: 'आहार पोषणम् च',
        herbsRemedies: 'औषधि उपचाराः च',
        lifestyle: 'जीवनशैली',
        healthConditions: 'स्वास्थ्य अवस्थाः',
      },
      badges: {
        ayurvedicExpert: 'आयुर्वेदिक विशेषज्ञः',
        ayurvedicScholar: 'आयुर्वेदिक विद्वान्',
        wellnessEnthusiast: 'कल्याण उत्साही',
        wellnessSeeker: 'कल्याण अन्वेषकः',
        regularMember: 'नियमित सदस्यः',
        newMember: 'नूतन सदस्यः',
      },
      reputation: 'प्रतिष्ठा',
      accepted: 'स्वीकृतम्',
      pinned: 'स्थापितम्',
      views: 'दृश्याः',
      answers: 'उत्तराणि',
      upvotes: 'समर्थन मताः',
    },

    // Settings
    settingsPage: {
      title: 'विन्यासाः ⚙️',
      subtitle: 'स्व प्राथमिकताः खाता विन्यासान् च प्रबन्धयतु',
      tabs: {
        profile: 'व्यक्तित्व',
        healthInfo: 'स्वास्थ्य सूचना',
        notifications: 'सूचनाः',
        privacy: 'गोपनीयता',
        appearance: 'रूपम्',
        language: 'भाषा',
        about: 'विषये',
      },
      profile: {
        basicInfo: 'मूलभूत सूचना',
        changePhoto: 'चित्रं परिवर्तयतु',
        fullName: 'पूर्ण नाम',
        emailAddress: 'विद्युत् पत्र पता',
        phoneNumber: 'दूरभाष संख्या',
        dateOfBirth: 'जन्म दिनाङ्कः',
        gender: 'लिङ्गम्',
        location: 'स्थानम्',
        occupation: 'व्यवसायः',
        maritalStatus: 'वैवाहिक स्थितिः',
        bio: 'जीवनी',
        healthGoals: 'स्वास्थ्य लक्ष्याणि',
        saveChanges: 'परिवर्तनानि सुरक्षितं कुर्वन्तु',
        genderOptions: {
          female: 'स्त्री',
          male: 'पुरुषः',
          other: 'अन्यत्',
          preferNotToSay: 'न वक्तुम् इच्छति',
        },
        maritalOptions: {
          single: 'अविवाहितः',
          married: 'विवाहितः',
          divorced: 'विवाह विच्छेदः',
          widowed: 'विधुरः/विधवा',
        },
      },
      health: {
        title: 'स्वास्थ्य सूचना',
        physicalInfo: 'शारीरिक सूचना',
        height: 'उच्चता (सेमी)',
        weight: 'भारः (किग्रा)',
        bloodGroup: 'रुधिर वर्गः',
        constitution: 'आयुर्वेदिक प्रकृतिः',
        emergencyContact: 'आपातकालीन सम्पर्कः',
        emergencyContactName: 'आपातकालीन सम्पर्क नाम',
        emergencyContactNumber: 'आपातकालीन सम्पर्क संख्या',
        lifestyle: 'जीवनशैली स्वास्थ्य प्राथमिकताः च',
        dietaryPreferences: 'आहार प्राथमिकताः',
        allergies: 'दुष्प्रभावाः',
        currentMedications: 'वर्तमान औषधानि',
        chronicConditions: 'चिरकालीन रोगाः',
        exerciseFrequency: 'व्यायाम आवृत्तिः',
        sleepHours: 'निद्रा घण्टाः',
        stressLevel: 'तनाव स्तरः',
        smokingStatus: 'धूम्रपान स्थितिः',
        alcoholConsumption: 'मद्य सेवनम्',
        waterIntake: 'जल सेवनम् (लिटर/दिनम्)',
        constitutionOptions: {
          vata: 'वातः',
          pitta: 'पित्तम्',
          kapha: 'कफः',
          vataPitta: 'वात-पित्तम्',
          pittaKapha: 'पित्त-कफः',
          vataKapha: 'वात-कफः',
          tridoshic: 'त्रिदोषिकः',
        },
        dietOptions: {
          vegetarian: 'शाकाहारी',
          vegan: 'शुद्ध शाकाहारी',
          nonVegetarian: 'मांसाहारी',
          jain: 'जैनः',
          keto: 'कीटो',
          paleo: 'प्यालियो',
        },
        exerciseOptions: {
          sedentary: 'गतिहीनः',
          light: 'लघुः',
          moderate: 'मध्यमः',
          active: 'सक्रियः',
          veryActive: 'अत्यन्त सक्रियः',
        },
        smokingOptions: {
          never: 'कदापि न',
          former: 'पूर्वम्',
          occasional: 'कदाचित्',
          regular: 'नियमितम्',
        },
        alcoholOptions: {
          never: 'कदापि न',
          occasional: 'कदाचित्',
          moderate: 'मध्यमम्',
          regular: 'नियमितम्',
        },
        stressOptions: {
          low: 'न्यूनः',
          moderate: 'मध्यमः',
          high: 'उच्चः',
        },
      },
      notifications: {
        title: 'सूचना प्राथमिकताः',
        emailNotifications: 'विद्युत् पत्र सूचनाः',
        pushNotifications: 'पुश सूचनाः',
        scanReminders: 'स्कैन स्मारकाः',
        dailyTips: 'दैनिक सुझावाः',
        communityUpdates: 'समुदाय अद्यतनानि',
        marketingEmails: 'विपणन विद्युत् पत्राणि',
        weeklyDigest: 'साप्ताहिक सारांशः',
        appointmentReminders: 'नियुक्ति स्मारकाः',
        notificationUpdated: 'सूचना प्राथमिकता अद्यतनम्',
      },
      privacy: {
        title: 'गोपनीयता विन्यासाः',
        profileVisibility: 'व्यक्तित्व दृश्यता',
        showHealthData: 'स्वास्थ्य डेटा दर्शयतु',
        allowMessageRequests: 'संदेश निवेदनानाम् अनुमतिः',
        showActivity: 'गतिविधिं दर्शयतु',
        dataSharing: 'डेटा साझाकरणम्',
        analyticsOptOut: 'विश्लेषण निर्गमम्',
        privacyUpdated: 'गोपनीयता विन्यासः अद्यतनः',
        visibilityOptions: {
          public: 'सार्वजनिकम्',
          friends: 'मित्राणि केवलम्',
          private: 'निजम्',
        },
      },
      appearance: {
        title: 'रूप विन्यासाः',
        theme: 'विषयः',
        darkMode: 'तम मोड',
        lightMode: 'प्रकाश मोड',
        systemDefault: 'सिस्टम मूलम्',
      },
      languageSettings: {
        title: 'भाषा विन्यासाः',
        currentLanguage: 'वर्तमान भाषा',
        selectLanguage: 'भाषा चिनोतु',
      },
      about: {
        title: 'स्वास्थवेदस्य विषये',
        version: 'संस्करणम्',
        buildInfo: 'निर्माण सूचना',
        support: 'सहायता',
        privacy: 'गोपनीयता नीतिः',
        terms: 'सेवा शर्ताः',
        feedback: 'प्रतिक्रिया प्रेषयतु',
      },
    },
    
    // Marketplace
    marketplace: {
      title: 'स्वास्थ्वेदा वाणिज्य स्थल 🛒',
      subtitle: 'प्रामाणिक आयुर्वेदिक औषधि, पूरक आहार वा कल्याण उत्पादानि अन्वेषणम् कुर्वन्तु',
      wishlist: 'इच्छा सूची',
      cart: 'रथ',
      searchPlaceholder: 'उत्पादानि अन्वेषणम्...',
      category: 'वर्गः',
      sortBy: 'क्रमीकरणम्',
      mostPopular: 'अत्यधिक लोकप्रियः',
      highestRated: 'उच्चतम मूल्याङ्कितः',
      priceLowToHigh: 'मूल्यम्: न्यूनात् उच्चम्',
      priceHighToLow: 'मूल्यम्: उच्चात् न्यूनम्',
      addToCart: 'रथे योजयतु',
      outOfStock: 'भण्डारे नास्ति',
      organic: 'प्राकृतिकः',
      bestseller: 'सर्वोत्तम विक्रयः',
      authenticProducts: 'प्रामाणिक उत्पादाः',
      organicCertified: '100% प्राकृतिकः',
      freeShipping: 'निःशुल्क परिवहनम्',
      returns: '30 दिवस वापसी',
      noProductsFound: 'न उत्पादाः प्राप्ताः',
      noProductsMessage: 'यत् भवान् अन्वेषयति तत् प्राप्तुं स्व अन्वेषणं वा फिल्टर समायोजनस्य प्रयत्नं कुर्वन्तु।',
      clearFilters: 'फिल्टर स्पष्टं कुर्वन्तु',
      addedToCart: 'रथे योजितम्!',
      removedFromWishlist: 'इच्छा सूचितो निष्कासितम्',
      addedToWishlist: 'इच्छा सूचौ योजितम्',
      categories: {
        allProducts: 'सर्वाणि उत्पादाः',
        herbsPowders: 'औषधि चूर्णाः च',
        essentialOils: 'आवश्यक तैलानि',
        supplements: 'पूरक आहाराः',
        herbalTeas: 'औषधि चायाः',
        booksGuides: 'ग्रन्थाः मार्गदर्शिकाः च',
      },
    },
    
    // Knowledge Hub
    knowledgeHub: {
      title: 'ज्ञान केन्द्रम् 📚',
      subtitle: 'आयुर्वेदिक स्वास्थ्य कल्याणे च प्राचीन ज्ञान आधुनिक दृष्टि च अन्वेषणम् कुर्वन्तु',
      totalArticles: 'कुल लेखाः',
      totalViews: 'कुल दर्शनानि',
      bookmarked: 'बुकमार्क कृताः',
      thisWeek: 'अस्मिन् सप्ताहे',
      searchPlaceholder: 'लेखाः, विषयाः वा टैगाः अन्वेषणम्...',
      category: 'वर्गः',
      type: 'प्रकारः',
      sortBy: 'क्रमीकरणम्',
      featuredContent: 'विशिष्ट सामग्री ⭐',
      allArticles: 'सर्वे लेखाः',
      noArticlesFound: 'न लेखाः प्राप्ताः',
      noArticlesMessage: 'प्रासंगिक सामग्री प्राप्तुं स्व अन्वेषणं वा फिल्टर समायोजनस्य प्रयत्नं कुर्वन्तु।',
      clearFilters: 'फिल्टर स्पष्टं कुर्वन्तु',
      addedToBookmarks: 'बुकमार्के योजितम्',
      removedFromBookmarks: 'बुकमार्कतो निष्कासितम्',
      readMore: 'अधिकं पठतु',
      watch: 'पश्यतु',
      categories: {
        allTopics: 'सर्वे विषयाः',
        dietNutrition: 'आहार पोषणम् च',
        yogaMeditation: 'योग ध्यानम् च',
        herbsRemedies: 'औषधि उपचाराः च',
        lifestyle: 'जीवनशैली',
        ayurvedicPhilosophy: 'आयुर्वेदिक दर्शनम्',
      },
      types: {
        allTypes: 'सर्वे प्रकाराः',
        articles: 'लेखाः',
        videos: 'वीडियो',
        guides: 'मार्गदर्शिकाः',
        recipes: 'पाकविधयः',
      },
      sort: {
        latest: 'नवीनतमः',
        popular: 'अत्यधिक लोकप्रियः',
        liked: 'अत्यधिक प्रियः',
        oldest: 'पुरातनः',
      },
      difficulty: {
        beginner: 'आरम्भकः',
        intermediate: 'मध्यमः',
        advanced: 'उन्नतः',
      },
      timeAgo: {
        yesterday: 'गतकाल्यः',
        daysAgo: 'दिनानि पूर्वम्',
        weeksAgo: 'सप्ताहाः पूर्वम्',
        monthsAgo: 'मासाः पूर्वम्',
      },
    },
  }
};