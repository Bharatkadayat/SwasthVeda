import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { 
  Play, 
  Shield, 
  Users, 
  Award, 
  Star, 
  ArrowRight, 
  CheckCircle, 
  X,
  Leaf,
  Scan,
  Upload,
  TrendingUp,
  ShoppingBag,
  MessageCircle,
  Calendar,
  BookOpen,
  Stethoscope,
  Brain,
  Heart,
  Mail,
  Phone,
  MapPin,
  Send,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Sparkles,
  Zap,
  Globe,
  Lock,
  Target,
  Layers,
  Atom,
  Waves
} from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { toast } from 'sonner@2.0.3';
import { useLanguage } from '../utils/i18n/context';
import bharatImage from 'figma:asset/8afc2bbfc79326bc0bddbfc81f7e8413568245ca.png';
import chinmayImage from 'figma:asset/e4e8a6ce102c08b1927130bc6bc652d1cb4a1889.png';
import gauravImage from 'figma:asset/c5add90b82d235f4065b8722dcca524422b86833.png';

type LandingPageProps = {
  onNavigate: (page: string) => void;
  onLogin: (userData: any) => void;
  isDarkMode: boolean;
  onToggleTheme: () => void;
};

type ModalType = 
  | 'about' 
  | 'features' 
  | 'scan' 
  | 'resources' 
  | 'contact' 
  | 'team' 
  | 'privacy' 
  | null;

const teamMembers = [
  {
    name: 'Bharat Bahadur Kadayat',
    usn: '1BY23AI028',
    email: '1BY23AI028@bmsit.in',
    phone: '8660476472',
    image: bharatImage
  },
  {
    name: 'Chethan A',
    usn: '1BY23AI036', 
    email: '1BY23AI036@bmsit.in',
    phone: '9901617887',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&crop=face'
  },
  {
    name: 'Chinmay DM',
    usn: '1BY23AI039',
    email: '1BY23AI039@bmsit.in', 
    phone: '8217414874',
    image: chinmayImage
  },
  {
    name: 'Gaurav Nayak K',
    usn: '1BY23AI054',
    email: '1BY23AI054@bmsit.in',
    phone: '9481627161', 
    image: gauravImage
  }
];

const mentor = {
  name: 'Bhavika Rajora',
  role: 'Project Mentor / Guide',
  image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=200&h=200&fit=crop&crop=face'
};

const features = [
  {
    icon: Scan,
    title: 'AI Live Scan',
    definition: 'Real-time AI diagnostic tool that analyzes symptoms or images to provide instant health insights.',
    color: 'from-blue-500 to-cyan-500',
    bgColor: 'from-blue-500/20 to-cyan-500/20'
  },
  {
    icon: Upload,
    title: 'Upload Photos for AI Guidance', 
    definition: 'Users can upload images (skin, eyes, etc.) for AI-assisted health assessment.',
    color: 'from-green-500 to-emerald-500',
    bgColor: 'from-green-500/20 to-emerald-500/20'
  },
  {
    icon: TrendingUp,
    title: 'Wellness Tracker',
    definition: 'Monitors daily health metrics like diet, exercise, sleep, and other wellness activities.',
    color: 'from-purple-500 to-pink-500',
    bgColor: 'from-purple-500/20 to-pink-500/20'
  },
  {
    icon: ShoppingBag,
    title: 'Ayurveda Marketplace & Remedies',
    definition: 'Offers curated Ayurvedic products, herbal remedies, and wellness solutions.',
    color: 'from-orange-500 to-red-500',
    bgColor: 'from-orange-500/20 to-red-500/20'
  },
  {
    icon: MessageCircle,
    title: 'Community Support', 
    definition: 'Connect with experts and peers to discuss health topics and remedies.',
    color: 'from-pink-500 to-rose-500',
    bgColor: 'from-pink-500/20 to-rose-500/20'
  },
  {
    icon: Calendar,
    title: 'Appointment Management',
    definition: 'Book, cancel, and reschedule appointments with health experts.',
    color: 'from-indigo-500 to-blue-500',
    bgColor: 'from-indigo-500/20 to-blue-500/20'
  }
];

const faqs = [
  {
    question: 'What is SwasthVedha?',
    answer: 'SwasthVedha is an AI-powered Ayurveda healthcare platform that combines traditional Indian medicine with modern artificial intelligence to provide personalized health insights, remedies, and wellness guidance.'
  },
  {
    question: 'How does AI Live Scan work?',
    answer: 'Our AI Live Scan uses advanced computer vision and machine learning algorithms to analyze images or real-time video feeds, identifying potential health indicators and providing instant feedback based on Ayurvedic principles.'
  },
  {
    question: 'How are Ayurvedic remedies integrated?',
    answer: 'Our platform combines AI analysis with authentic Ayurvedic knowledge, suggesting natural remedies, herbs, lifestyle changes, and treatments based on your unique constitution (Prakriti) and current health status.'
  },
  {
    question: 'Is my personal data safe?',
    answer: 'Yes, we prioritize your privacy and security. All health data is encrypted and stored securely. We follow strict data protection guidelines and never share your personal information without consent.'
  },
  {
    question: 'Do I need an account?',
    answer: 'While you can browse some features without an account, creating one allows you to save your health assessments, track progress, book appointments, and receive personalized recommendations.'
  },
  {
    question: 'Can I access SwasthVedha on mobile?',
    answer: 'Yes, SwasthVedha is fully responsive and works seamlessly on all devices including smartphones, tablets, and desktops. We also have plans for a dedicated mobile app.'
  },
  {
    question: 'How do I contact support?',
    answer: 'You can reach us through the contact form, email us at kadayatbhjarat9848@gmail.com, call us at 8660476472, or visit us at BMSIT Institute of Technology, CTC.'
  }
];

export function LandingPage({ onNavigate, onLogin, isDarkMode, onToggleTheme }: LandingPageProps) {
  const { t, language } = useLanguage();
  const [currentModal, setCurrentModal] = useState<ModalType>(null);
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const heroRef = useRef<HTMLDivElement>(null);
  
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const { scrollY } = useScroll();
  const heroOpacity = useTransform(scrollY, [0, 400], [1, 0.7]);
  const parallaxY = useTransform(scrollY, [0, 1000], [0, -100]);

  // Throttled mouse tracking for better performance
  const throttledMouseMove = useCallback((e: MouseEvent) => {
    setMousePosition({ x: e.clientX, y: e.clientY });
  }, []);

  useEffect(() => {
    let timeoutId: NodeJS.Timeout;
    const handleMouseMove = (e: MouseEvent) => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => throttledMouseMove(e), 16); // ~60fps
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      clearTimeout(timeoutId);
    };
  }, [throttledMouseMove]);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Message sent successfully! We\'ll get back to you soon.');
    setContactForm({ name: '', email: '', subject: '', message: '' });
    setCurrentModal(null);
  };

  const closeModal = () => setCurrentModal(null);

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Optimized Background */}
      <div className="fixed inset-0 z-0">
        {/* Single Static Background Image */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1631690704506-1f83a7dc36b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxheXVydmVkYSUyMG1lZGl0YXRpb24lMjB5b2dhfGVufDF8fHx8MTc1NzI0MzQzNXww&ixlib=rb-4.1.0&q=80&w=1920"
            alt="Ayurveda Background"
            className="w-full h-full object-cover"
            style={{ filter: 'brightness(0.5) saturate(1.2)' }}
          />
        </div>
        
        {/* Simplified Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/50 via-green-800/30 to-teal-900/50"></div>
        
        {/* Reduced Particle System */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(25)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                willChange: 'transform',
              }}
              animate={{
                y: [0, -30, 0],
                opacity: [0.2, 0.8, 0.2],
                scale: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 6 + Math.random() * 4,
                repeat: Infinity,
                delay: Math.random() * 3,
                ease: "easeInOut"
              }}
            >
              <div className={`w-1 h-1 rounded-full ${
                i % 3 === 0 ? 'bg-emerald-400/60' :
                i % 3 === 1 ? 'bg-blue-400/60' :
                'bg-purple-400/60'
              }`}></div>
            </motion.div>
          ))}
        </div>
        
        {/* Simplified Floating Shapes */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full blur-xl opacity-20"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                width: `${120 + Math.random() * 180}px`,
                height: `${120 + Math.random() * 180}px`,
                background: i % 3 === 0 ? 
                  'radial-gradient(circle, rgba(16, 185, 129, 0.3) 0%, transparent 70%)' :
                  i % 3 === 1 ? 'radial-gradient(circle, rgba(59, 130, 246, 0.25) 0%, transparent 70%)' :
                  'radial-gradient(circle, rgba(168, 85, 247, 0.25) 0%, transparent 70%)',
                willChange: 'transform',
              }}
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.2, 0.4, 0.2],
              }}
              transition={{
                duration: 8 + Math.random() * 6,
                repeat: Infinity,
                delay: Math.random() * 4,
                ease: "easeInOut"
              }}
            />
          ))}
        </div>

        {/* Optimized Mouse Following Effect */}
        <motion.div
          className="absolute w-64 h-64 rounded-full pointer-events-none opacity-30"
          style={{
            left: mousePosition.x - 128,
            top: mousePosition.y - 128,
            background: 'radial-gradient(circle, rgba(16, 185, 129, 0.15) 0%, transparent 60%)',
            filter: 'blur(30px)',
            willChange: 'transform',
          }}
          transition={{ type: "spring", damping: 30, stiffness: 200 }}
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10">
        {/* Optimized Header */}
        <motion.header 
          className="fixed top-0 left-0 right-0 z-50 backdrop-blur-lg bg-black/20 border-b border-white/10"
          initial={{ y: -100 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="max-w-7xl mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              {/* Simplified Logo */}
              <motion.div 
                className="flex items-center space-x-3"
                whileHover={{ scale: 1.02 }}
                onClick={() => setCurrentModal(null)}
              >
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-green-500 rounded-2xl flex items-center justify-center shadow-lg">
                  <Leaf className="h-7 w-7 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-white">SwasthVedha</h1>
                  <p className="text-xs text-emerald-200/80">Healthy • Free from illness</p>
                </div>
              </motion.div>

              {/* Simplified Navigation */}
              <nav className="hidden md:flex items-center space-x-8">
                {[
                  { label: t('home'), action: () => setCurrentModal(null) },
                  { label: t('about'), action: () => setCurrentModal('about') },
                  { label: t('features'), action: () => setCurrentModal('features') },
                  { label: t('scan'), action: () => setCurrentModal('scan') },
                  { label: 'Resources', action: () => setCurrentModal('resources') },
                  { label: t('contact'), action: () => setCurrentModal('contact') },
                ].map((item, index) => (
                  <button
                    key={item.label}
                    onClick={item.action}
                    className="text-white/90 hover:text-white transition-colors duration-200 font-medium"
                  >
                    {item.label}
                  </button>
                ))}
              </nav>

              {/* Simplified Auth Buttons */}
              <div className="flex items-center space-x-4">
                <Button
                  variant="ghost"
                  onClick={() => onNavigate('login')}
                  className="text-white/90 hover:text-white hover:bg-white/10"
                >
                  {t('login')}
                </Button>
                <Button
                  onClick={() => onNavigate('signup')}
                  className="bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-600 hover:to-green-600 text-white"
                >
                  {t('getStarted')}
                </Button>
              </div>
            </div>
          </div>
        </motion.header>

        {/* Optimized Hero Section */}
        <motion.section 
          ref={heroRef}
          className="relative min-h-screen flex items-center justify-center pt-20 px-6"
          style={{ opacity: heroOpacity }}
        >
          <div className="max-w-6xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="backdrop-blur-xl bg-white/10 rounded-3xl border border-white/20 p-12 shadow-2xl"
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
              >
                <Badge className="mb-6 bg-emerald-500/20 text-emerald-100 border border-emerald-400/30 px-6 py-2">
                  <Sparkles className="w-4 h-4 mr-2" />
                  {t('aiPoweredAyurveda')}
                </Badge>
                
                <h1 className="text-6xl md:text-8xl font-bold mb-6 leading-tight">
                  <span className="text-white">{t('welcomeTo')}</span>
                  <span className="bg-gradient-to-r from-emerald-300 to-green-200 bg-clip-text text-transparent">
                    {t('appName')}
                  </span>
                </h1>
                
                <p className="text-xl md:text-2xl text-white/80 mb-8 max-w-4xl mx-auto leading-relaxed">
                  {t('heroDescription')}
                </p>

                <div className="flex flex-col sm:flex-row gap-6 justify-center mb-8">
                  <motion.div whileHover={{ scale: 1.05 }}>
                    <Button
                      onClick={() => onNavigate('signup')}
                      size="lg"
                      className="bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-600 hover:to-green-600 text-white text-xl px-12 py-6 rounded-2xl"
                    >
                      {t('startHealthJourney')}
                      <ArrowRight className="ml-3 h-6 w-6" />
                    </Button>
                  </motion.div>
                  
                  <motion.div whileHover={{ scale: 1.05 }}>
                    <Button
                      onClick={() => setCurrentModal('scan')}
                      variant="outline"
                      size="lg"
                      className="backdrop-blur-sm bg-white/10 border-white/30 text-white hover:bg-white/20 text-xl px-12 py-6 rounded-2xl"
                    >
                      <Play className="mr-3 h-6 w-6" />
                      {t('tryAiScan')}
                    </Button>
                  </motion.div>
                </div>

                <div className="flex items-center justify-center space-x-12 text-white/70">
                  {[
                    { icon: Shield, text: 'Secure & Private' },
                    { icon: Users, text: 'Expert Verified' },
                    { icon: Award, text: 'AI-Powered' }
                  ].map((item, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <item.icon className="h-5 w-5 text-emerald-400" />
                      <span>{item.text}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </motion.div>

            {/* Simplified Floating Cards */}
            <div className="absolute top-20 left-8 hidden xl:block" style={{ transform: `translateY(${parallaxY}px)` }}>
              <div className="backdrop-blur-lg bg-white/10 rounded-2xl p-6 border border-white/20">
                <div className="flex items-center space-x-3">
                  <Brain className="h-8 w-8 text-blue-400" />
                  <div>
                    <p className="text-white font-medium">AI Analysis</p>
                    <p className="text-white/60 text-sm">95% Accuracy</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute top-32 right-8 hidden xl:block" style={{ transform: `translateY(${parallaxY}px)` }}>
              <div className="backdrop-blur-lg bg-white/10 rounded-2xl p-6 border border-white/20">
                <div className="flex items-center space-x-3">
                  <Heart className="h-8 w-8 text-red-400" />
                  <div>
                    <p className="text-white font-medium">Wellness Score</p>
                    <p className="text-white/60 text-sm">Excellent</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Optimized Stats Section */}
        <section className="py-20 backdrop-blur-sm bg-white/5">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { number: '10K+', label: 'Health Assessments', icon: Target },
                { number: '500+', label: 'Ayurvedic Remedies', icon: Leaf },
                { number: '95%', label: 'User Satisfaction', icon: Star },
                { number: '24/7', label: 'AI Support', icon: Zap }
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  whileHover={{ scale: 1.05 }}
                  className="text-center backdrop-blur-lg bg-white/10 rounded-2xl p-6 border border-white/20"
                  viewport={{ once: true }}
                >
                  <stat.icon className="h-8 w-8 mx-auto mb-4 text-emerald-400" />
                  <div className="text-4xl font-bold text-white mb-2">{stat.number}</div>
                  <p className="text-white/80">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Optimized Features Section */}
        <section className="py-20 px-6">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
              viewport={{ once: true }}
            >
              <h2 className="text-5xl font-bold text-white mb-6">
                Powerful Features for Your Health Journey
              </h2>
              <p className="text-xl text-white/80 max-w-3xl mx-auto">
                Discover how SwasthVedha combines cutting-edge AI technology with time-tested Ayurvedic wisdom
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.slice(0, 6).map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ scale: 1.02, y: -5 }}
                  className="group"
                  viewport={{ once: true }}
                >
                  <Card className="backdrop-blur-xl bg-white/10 border border-white/20 h-full hover:shadow-xl transition-all duration-300 rounded-2xl">
                    <CardContent className="p-8">
                      <div className={`w-16 h-16 bg-gradient-to-r ${feature.color} rounded-2xl flex items-center justify-center mb-6`}>
                        <feature.icon className="h-8 w-8 text-white" />
                      </div>
                      <h3 className="text-2xl font-bold text-white mb-4">
                        {feature.title}
                      </h3>
                      <p className="text-white/70 mb-6 leading-relaxed">
                        {feature.definition}
                      </p>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setCurrentModal('features')}
                        className="text-emerald-300 hover:text-emerald-200 hover:bg-emerald-500/20 p-0"
                      >
                        Learn more <ExternalLink className="ml-2 h-4 w-4" />
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Optimized CTA Section */}
        <section className="py-20 backdrop-blur-sm bg-gradient-to-r from-emerald-600/20 to-green-600/20">
          <div className="max-w-4xl mx-auto text-center px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="backdrop-blur-xl bg-white/10 rounded-3xl p-12 border border-white/20"
              viewport={{ once: true }}
            >
              <h2 className="text-5xl font-bold text-white mb-6">
                Ready to Transform Your Health?
              </h2>
              <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
                Join thousands of users who have discovered the power of AI-enhanced Ayurveda. 
                Start your personalized wellness journey today.
              </p>
              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <motion.div whileHover={{ scale: 1.05 }}>
                  <Button
                    onClick={() => onNavigate('signup')}
                    size="lg"
                    className="bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-600 hover:to-green-600 text-white text-xl px-12 py-6 rounded-2xl"
                  >
                    Get Started Free
                    <ArrowRight className="ml-3 h-6 w-6" />
                  </Button>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }}>
                  <Button
                    onClick={() => setCurrentModal('about')}
                    variant="outline"
                    size="lg"
                    className="backdrop-blur-sm bg-white/10 border-white/30 text-white hover:bg-white/20 text-xl px-12 py-6 rounded-2xl"
                  >
                    Learn More
                  </Button>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Optimized FAQ Section */}
        <section className="py-20 px-6 backdrop-blur-sm bg-white/5">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
              viewport={{ once: true }}
            >
              <h2 className="text-5xl font-bold text-white mb-6">
                Frequently Asked Questions
              </h2>
              <p className="text-xl text-white/80">
                Everything you need to know about SwasthVedha
              </p>
            </motion.div>

            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl">
                    <CardContent className="p-0">
                      <button
                        onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                        className="w-full p-6 text-left flex items-center justify-between hover:bg-white/5 transition-colors"
                      >
                        <h3 className="text-lg font-medium text-white pr-4">
                          {faq.question}
                        </h3>
                        <motion.div
                          animate={{ rotate: expandedFaq === index ? 180 : 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          <ChevronDown className="h-5 w-5 text-white/60" />
                        </motion.div>
                      </button>
                      <AnimatePresence>
                        {expandedFaq === index && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="overflow-hidden"
                          >
                            <div className="px-6 pb-6">
                              <p className="text-white/70 leading-relaxed">
                                {faq.answer}
                              </p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Optimized Footer */}
        <footer className="py-16 backdrop-blur-sm bg-black/30">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div>
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-emerald-400 to-green-500 rounded-2xl flex items-center justify-center">
                    <Leaf className="h-7 w-7 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">SwasthVedha</h3>
                    <p className="text-sm text-white/60">Healthy • Free from illness</p>
                  </div>
                </div>
                <p className="text-white/70 text-sm">
                  AI-powered Ayurveda healthcare platform making traditional medicine accessible and personalized for modern India.
                </p>
              </div>

              <div>
                <h4 className="font-medium mb-4 text-white">Quick Links</h4>
                <div className="space-y-2">
                  {[
                    { label: 'About Us', action: () => setCurrentModal('team') },
                    { label: 'Features', action: () => setCurrentModal('features') },
                    { label: 'Scan', action: () => setCurrentModal('scan') },
                    { label: 'Resources', action: () => setCurrentModal('resources') },
                    { label: 'Contact', action: () => setCurrentModal('contact') },
                  ].map((link, index) => (
                    <button
                      key={index}
                      onClick={link.action}
                      className="block text-sm text-white/60 hover:text-white transition-colors"
                    >
                      {link.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-medium mb-4 text-white">Legal</h4>
                <div className="space-y-2">
                  <button
                    onClick={() => setCurrentModal('privacy')}
                    className="block text-sm text-white/60 hover:text-white transition-colors"
                  >
                    Privacy Policy
                  </button>
                  <a href="#" className="block text-sm text-white/60 hover:text-white transition-colors">
                    Terms of Service
                  </a>
                </div>
              </div>

              <div>
                <h4 className="font-medium mb-4 text-white">Contact Info</h4>
                <div className="space-y-2 text-sm text-white/60">
                  <p>kadayatbhjarat9848@gmail.com</p>
                  <p>+91 8660476472</p>
                  <p>BMSIT Institute of Technology, CTC</p>
                </div>
              </div>
            </div>

            <div className="border-t border-white/20 mt-8 pt-8 text-center text-sm text-white/60">
              <p>&copy; 2024 SwasthVedha. All rights reserved. Made with ❤️ for India's health.</p>
            </div>
          </div>
        </footer>
      </div>

      {/* Optimized Modals */}
      <AnimatePresence>
        {currentModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 backdrop-blur-lg bg-black/50"
              onClick={closeModal}
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.3 }}
              className="relative backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-8 max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl"
            >
              <button
                onClick={closeModal}
                className="absolute top-4 right-4 p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
              >
                <X className="h-5 w-5 text-white" />
              </button>

              {/* Modal Content */}
              {currentModal === 'about' && (
                <div className="space-y-6">
                  <div className="flex items-center space-x-3 mb-6">
                    <Leaf className="h-8 w-8 text-emerald-400" />
                    <h2 className="text-3xl font-bold text-white">About SwasthVedha</h2>
                  </div>
                  <p className="text-white/80 text-lg">
                    Learn about our AI-powered Ayurveda healthcare platform and mission.
                  </p>
                  
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-xl font-bold mb-3 text-white">Project Name: SwasthVedha</h3>
                      <p className="text-white/80 mb-4">
                        <strong>Meaning:</strong> "Healthy" or "Free from illness" in Sanskrit
                      </p>
                      <p className="text-white/70 mb-4">
                        SwasthVedha is an innovative AI-powered Ayurveda healthcare platform designed to bridge the gap between ancient Indian medical wisdom and modern technology.
                      </p>
                    </div>

                    <div>
                      <h4 className="text-lg font-medium mb-3 text-white">Key Highlights</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {[
                          'AI Live Scan & Photo Analysis',
                          'Comprehensive Wellness Tracker',
                          'Curated Ayurveda Marketplace',
                          'Expert Community Support'
                        ].map((highlight, index) => (
                          <div key={index} className="flex items-center space-x-2">
                            <CheckCircle className="h-5 w-5 text-emerald-400" />
                            <span className="text-white/80">{highlight}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="text-lg font-medium mb-3 text-white">Our Mission</h4>
                      <p className="text-white/70">
                        To make Ayurveda-based healthcare accessible, reliable, and personalized for every individual in India by leveraging artificial intelligence.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {currentModal === 'features' && (
                <div className="space-y-6">
                  <div className="flex items-center space-x-3 mb-6">
                    <Zap className="h-8 w-8 text-blue-400" />
                    <h2 className="text-3xl font-bold text-white">Our Key Features</h2>
                  </div>
                  <p className="text-white/80 text-lg mb-8">
                    Comprehensive feature definitions and capabilities
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {features.map((feature, index) => (
                      <Card key={index} className="backdrop-blur-lg bg-white/5 border border-white/20 rounded-xl">
                        <CardContent className="p-6">
                          <div className={`w-12 h-12 bg-gradient-to-r ${feature.color} rounded-xl flex items-center justify-center mb-4`}>
                            <feature.icon className="h-6 w-6 text-white" />
                          </div>
                          <h3 className="text-lg font-bold mb-2 text-white">{feature.title}</h3>
                          <p className="text-white/70 text-sm">
                            {feature.definition}
                          </p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              )}

              {currentModal === 'scan' && (
                <div className="space-y-6">
                  <div className="flex items-center space-x-3 mb-6">
                    <Scan className="h-8 w-8 text-blue-400" />
                    <h2 className="text-3xl font-bold text-white">AI Live Scan & Photo Upload</h2>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <Card className="backdrop-blur-lg bg-white/5 border border-white/20 rounded-xl">
                      <CardContent className="p-6">
                        <Scan className="h-12 w-12 text-blue-400 mb-4" />
                        <h3 className="text-lg font-bold mb-2 text-white">Real-time AI Analysis</h3>
                        <p className="text-white/70 text-sm mb-4">
                          Use your device camera for instant health assessment. Our AI analyzes visual symptoms and provides immediate insights.
                        </p>
                        <Button onClick={() => { closeModal(); onNavigate('signup'); }} className="w-full">
                          Try Live Scan
                        </Button>
                      </CardContent>
                    </Card>
                    
                    <Card className="backdrop-blur-lg bg-white/5 border border-white/20 rounded-xl">
                      <CardContent className="p-6">
                        <Upload className="h-12 w-12 text-green-400 mb-4" />
                        <h3 className="text-lg font-bold mb-2 text-white">Upload & Analyze</h3>
                        <p className="text-white/70 text-sm mb-4">
                          Upload photos of skin conditions, eye analysis, or other health indicators for AI-powered assessment.
                        </p>
                        <Button variant="outline" onClick={() => { closeModal(); onNavigate('signup'); }} className="w-full">
                          Upload Photos
                        </Button>
                      </CardContent>
                    </Card>
                  </div>
                  
                  <div className="bg-yellow-500/10 border border-yellow-400/30 rounded-xl p-4">
                    <p className="text-sm text-yellow-200">
                      <strong>Disclaimer:</strong> AI analysis is for informational purposes only and does not replace professional medical diagnosis.
                    </p>
                  </div>
                </div>
              )}

              {currentModal === 'resources' && (
                <div className="space-y-6">
                  <div className="flex items-center space-x-3 mb-6">
                    <BookOpen className="h-8 w-8 text-purple-400" />
                    <h2 className="text-3xl font-bold text-white">Health Resources & Ayurvedic Guides</h2>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {[
                      { icon: BookOpen, title: 'Health Articles', description: 'Curated, AI-assisted health articles covering various conditions, treatments, and wellness topics.', color: 'text-blue-400' },
                      { icon: Leaf, title: 'Remedial Guides', description: 'Comprehensive Ayurvedic solutions for common health conditions with step-by-step guidance.', color: 'text-green-400' },
                      { icon: Heart, title: 'Wellness Tips', description: 'Daily habits and Ayurvedic practices for maintaining optimal health and preventing illness.', color: 'text-red-400' },
                      { icon: Brain, title: 'AI Assistance', description: 'Interactive symptom checker and personalized guidance powered by artificial intelligence.', color: 'text-purple-400' }
                    ].map((resource, index) => (
                      <Card key={index} className="backdrop-blur-lg bg-white/5 border border-white/20 rounded-xl">
                        <CardContent className="p-6">
                          <resource.icon className={`h-8 w-8 ${resource.color} mb-3`} />
                          <h3 className="font-bold mb-2 text-white">{resource.title}</h3>
                          <p className="text-sm text-white/70">
                            {resource.description}
                          </p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              )}

              {currentModal === 'contact' && (
                <div className="space-y-6">
                  <div className="flex items-center space-x-3 mb-6">
                    <Mail className="h-8 w-8 text-emerald-400" />
                    <h2 className="text-3xl font-bold text-white">Get in Touch</h2>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <h3 className="text-lg font-medium mb-4 text-white">Contact Information</h3>
                      <div className="space-y-4">
                        {[
                          { icon: Mail, title: 'Email', info: 'kadayatbhjarat9848@gmail.com' },
                          { icon: Phone, title: 'Phone', info: '+91 8660476472' },
                          { icon: MapPin, title: 'Address / Institute', info: 'BMSIT Institute of Technology, CTC' }
                        ].map((contact, index) => (
                          <div key={index} className="flex items-center space-x-3">
                            <contact.icon className="h-5 w-5 text-gray-500" />
                            <div>
                              <p className="font-medium text-white">{contact.title}</p>
                              <p className="text-sm text-white/70">{contact.info}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <form onSubmit={handleContactSubmit} className="space-y-4">
                      <div>
                        <Label htmlFor="name" className="text-white">Name</Label>
                        <Input
                          id="name"
                          value={contactForm.name}
                          onChange={(e) => setContactForm({...contactForm, name: e.target.value})}
                          required
                          className="bg-white/5 border-white/20 text-white placeholder:text-white/50"
                        />
                      </div>
                      <div>
                        <Label htmlFor="email" className="text-white">Email</Label>
                        <Input
                          id="email"
                          type="email"
                          value={contactForm.email}
                          onChange={(e) => setContactForm({...contactForm, email: e.target.value})}
                          required
                          className="bg-white/5 border-white/20 text-white placeholder:text-white/50"
                        />
                      </div>
                      <div>
                        <Label htmlFor="subject" className="text-white">Subject</Label>
                        <Input
                          id="subject"
                          value={contactForm.subject}
                          onChange={(e) => setContactForm({...contactForm, subject: e.target.value})}
                          required
                          className="bg-white/5 border-white/20 text-white placeholder:text-white/50"
                        />
                      </div>
                      <div>
                        <Label htmlFor="message" className="text-white">Message</Label>
                        <Textarea
                          id="message"
                          rows={4}
                          value={contactForm.message}
                          onChange={(e) => setContactForm({...contactForm, message: e.target.value})}
                          required
                          className="bg-white/5 border-white/20 text-white placeholder:text-white/50"
                        />
                      </div>
                      <Button type="submit" className="w-full">
                        <Send className="h-4 w-4 mr-2" />
                        Send Message
                      </Button>
                    </form>
                  </div>
                </div>
              )}

              {currentModal === 'team' && (
                <div className="space-y-8">
                  <div className="flex items-center space-x-3 mb-6">
                    <Users className="h-8 w-8 text-blue-400" />
                    <h2 className="text-3xl font-bold text-white">About Us</h2>
                  </div>
                  <p className="text-white/80 text-lg">Meet the team behind SwasthVedha</p>
                  
                  <div>
                    <h3 className="text-xl font-bold mb-4 text-white">Full Project Description</h3>
                    <p className="text-white/70 mb-4">
                      SwasthVedha represents a groundbreaking fusion of ancient Ayurvedic wisdom and cutting-edge artificial intelligence technology. 
                      Our platform is designed to democratize access to personalized healthcare.
                    </p>
                    
                    <h4 className="text-lg font-medium mb-2 text-white">Mission Statement</h4>
                    <p className="text-white/70 mb-6">
                      To revolutionize healthcare in India by making authentic Ayurvedic medicine accessible, reliable, and personalized through artificial intelligence.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold mb-4 text-white">Team Members</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {teamMembers.map((member, index) => (
                        <Card key={index} className="backdrop-blur-lg bg-white/5 border border-white/20 rounded-xl">
                          <CardContent className="p-4">
                            <div className="flex items-center space-x-4">
                              <img
                                src={member.image}
                                alt={member.name}
                                className="w-16 h-16 rounded-full object-cover"
                              />
                              <div>
                                <h4 className="font-bold text-white">{member.name}</h4>
                                <p className="text-sm text-white/70">{member.usn}</p>
                                <p className="text-sm text-white/70">{member.email}</p>
                                <p className="text-sm text-white/70">+91 {member.phone}</p>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold mb-4 text-white">Project Mentor</h3>
                    <Card className="backdrop-blur-lg bg-white/5 border border-white/20 rounded-xl">
                      <CardContent className="p-6">
                        <div className="flex items-center space-x-4">
                          <img
                            src={mentor.image}
                            alt={mentor.name}
                            className="w-20 h-20 rounded-full object-cover"
                          />
                          <div>
                            <h4 className="text-lg font-bold text-white">{mentor.name}</h4>
                            <p className="text-white/70">{mentor.role}</p>
                            <p className="text-sm text-white/70 mt-2">
                              Guiding the development and ensuring the authenticity of Ayurvedic principles integrated into our AI platform.
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              )}

              {currentModal === 'privacy' && (
                <div className="space-y-6">
                  <div className="flex items-center space-x-3 mb-6">
                    <Shield className="h-8 w-8 text-emerald-400" />
                    <h2 className="text-3xl font-bold text-white">Privacy Policy</h2>
                  </div>
                  <p className="text-white/80 text-lg">How we protect and handle your data</p>
                  
                  <div className="space-y-6 text-sm">
                    {[
                      {
                        title: 'Information We Collect',
                        content: 'We collect information you provide directly to us, such as health assessments, symptoms, and personal preferences. We also collect usage data to improve our services and AI accuracy.'
                      },
                      {
                        title: 'How We Use Your Information',
                        content: 'Your information is used to provide personalized health insights and recommendations, improve our AI algorithms and services, send relevant health tips and updates, and ensure platform security and prevent fraud.'
                      },
                      {
                        title: 'Data Security',
                        content: 'We implement industry-standard security measures to protect your personal and health information. All data is encrypted in transit and at rest, and access is strictly controlled.'
                      },
                      {
                        title: 'Your Rights',
                        content: 'You have the right to access, update, or delete your personal information at any time. You can also opt-out of communications and request data portability.'
                      },
                      {
                        title: 'Contact Us',
                        content: 'If you have any questions about this Privacy Policy, please contact us at kadayatbhjarat9848@gmail.com'
                      }
                    ].map((section, index) => (
                      <div key={index}>
                        <h3 className="font-bold mb-2 text-white">{section.title}</h3>
                        <p className="text-white/70">{section.content}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}