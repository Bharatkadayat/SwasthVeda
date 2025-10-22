import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  MessageCircle, 
  X, 
  Send, 
  Minimize2, 
  Maximize2,
  Leaf,
  Bot,
  User,
  Sparkles,
  HelpCircle,
  Heart,
  Brain
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { AyurvedaAI } from '../utils/ai';
import { ScrollArea } from './ui/scroll-area';
import { toast } from 'sonner@2.0.3';

type FloatingChatbotProps = {
  onNavigate?: (page: string) => void;
};

type Message = {
  id: string;
  text: string;
  isBot: boolean;
  timestamp: Date;
  type?: 'text' | 'suggestion' | 'remedy';
  context?: string; // To track conversation context
};

const ayurvedicGreetings = [
  "Namaste 🌿 I'm your SwasthVedha Health Assistant. How can I help you today?",
  "Welcome to SwasthVedha! 🙏 I'm here to guide you through your wellness journey with ancient Ayurvedic wisdom.",
  "Greetings! 🌱 Let me assist you with natural health solutions and Ayurvedic insights through SwasthVedha."
];

const quickSuggestions = [
  { icon: "🤒", text: "I have symptoms to discuss", category: "symptoms" },
  { icon: "🌿", text: "Tell me about Ayurvedic remedies", category: "remedies" },
  { icon: "🧘", text: "What's my dosha type?", category: "dosha" },
  { icon: "💪", text: "Create a wellness plan for me", category: "wellness" },
  { icon: "❓", text: "How does SwasthVedha work?", category: "faq" }
];

const contextualSuggestions = {
  symptoms: [
    "What are the best herbs for headaches?",
    "How can I improve my digestion naturally?",
    "What helps with stress and anxiety?"
  ],
  remedies: [
    "Which herbs are good for immunity?",
    "Natural remedies for better sleep",
    "Ayurvedic skincare tips"
  ],
  wellness: [
    "Daily routine for balanced health",
    "Foods for my body type",
    "Exercise recommendations"
  ],
  dosha: [
    "How do I balance my Vata dosha?",
    "What foods suit Pitta constitution?",
    "Lifestyle tips for Kapha types"
  ]
};

const mockResponses = {
  symptoms: [
    "I'd be happy to help you understand your symptoms better! 🌿 For a comprehensive analysis, I recommend using our Symptom Checker feature. Would you like me to guide you there?",
    "Based on Ayurvedic principles, symptoms often indicate imbalances in your doshas (Vata, Pitta, Kapha). Can you describe what you're experiencing in more detail?",
    "Let's explore your symptoms together. Remember, this is for informational purposes - always consult with a healthcare professional for medical concerns.",
    "🔍 **Symptom Analysis Available** \n\nI can help you understand your symptoms through an Ayurvedic lens. Common patterns include:\n\n• **Vata imbalance**: Anxiety, insomnia, digestive issues\n• **Pitta imbalance**: Inflammation, acidity, irritability\n• **Kapha imbalance**: Congestion, lethargy, weight gain\n\nWhat specific symptoms are you experiencing?"
  ],
  remedies: [
    "Ayurveda offers wonderful natural remedies! 🌿 Some popular ones include:\n\n• Turmeric for inflammation\n• Ginger for digestion\n• Ashwagandha for stress\n• Tulsi for respiratory health\n\nWhat specific area would you like to focus on?",
    "Traditional Ayurvedic remedies work by balancing your unique constitution. Would you like to know about herbs for specific conditions or general wellness?",
    "Our Remedies Library has extensive information on natural treatments. I can also recommend personalized herbs based on your dosha type!"
  ],
  faq: [
    "Great question! Our platform combines AI technology with traditional Ayurvedic wisdom to provide personalized health insights. Here's what you can do:\n\n• AI Scan for instant analysis\n• Symptom Checker for condition insights\n• Browse our Marketplace for authentic products\n• Join our Community Forum\n• Track your wellness journey",
    "AyurvedAI is designed to make ancient wisdom accessible through modern technology. You can scan symptoms, get personalized recommendations, and learn about natural remedies - all backed by centuries of Ayurvedic knowledge!",
    "Think of me as your digital Ayurvedic consultant! I can help you understand symptoms, suggest natural remedies, and guide you through our platform's features. What would you like to explore first?"
  ],
  wellness: [
    "Daily Ayurvedic wellness tips for a balanced life:\n\n🌅 Wake up early (before 6 AM)\n🚰 Drink warm water first thing\n🧘 Practice pranayama breathing\n🥗 Eat according to your dosha\n🌙 Sleep by 10 PM\n\nWhich area interests you most?",
    "According to Ayurveda, wellness comes from balancing mind, body, and spirit. Simple daily practices like oil pulling, meditation, and eating seasonal foods can make a huge difference!",
    "Let's create a personalized wellness routine for you! Would you like tips for better digestion, improved sleep, stress management, or overall vitality?"
  ],
  general: [
    "I'm here to help with all things Ayurveda and wellness through SwasthVedha! You can ask me about symptoms, natural remedies, platform features, or daily health tips. What interests you most?",
    "As your SwasthVedha assistant, I can guide you through symptom analysis, recommend natural treatments, explain doshas, or help you navigate our platform. How can I assist you today?",
    "Feel free to ask me anything about Ayurvedic medicine, natural health solutions, or how to use SwasthVedha effectively. I'm here to help! 🌿"
  ],
  backend: [
    "I notice the backend needs deployment to enable full AI features! 🚀\\n\\nTo get the most out of SwasthVedha, run this command in your terminal:\\n\\n`supabase functions deploy server`\\n\\nThis will activate:\\n• AI symptom analysis with OpenAI\\n• Data persistence and user profiles\\n• Personalized wellness recommendations\\n• Real-time health tracking\\n\\nWould you like me to take you to the detailed deployment guide?",
    "The SwasthVedha backend is currently offline, which means AI features are using fallback responses. For the full experience with OpenAI-powered analysis, you'll need to deploy the Edge Functions.\\n\\n💡 Quick deploy: `supabase functions deploy server`\\n\\nI can guide you through the complete process!",
    "Ready to unlock the full power of SwasthVedha? 🌟\\n\\nDeploy the backend with:\\n`supabase functions deploy server`\\n\\nThis enables:\\n✅ Real AI analysis\\n✅ Data storage\\n✅ User profiles\\n✅ Health tracking\\n\\nNeed step-by-step instructions?"
  ]
};

export function FloatingChatbot({ onNavigate }: FloatingChatbotProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [conversationContext, setConversationContext] = useState<string[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      // Add initial greeting with personalization
      const greeting = ayurvedicGreetings[Math.floor(Math.random() * ayurvedicGreetings.length)];
      addBotMessage(greeting);
      
      // Add a helpful tip after the greeting
      setTimeout(() => {
        const tips = [
          "✨ Pro tip: You can ask me about symptoms, remedies, wellness routines, or dosha types!",
          "🌟 I can help you navigate SwasthVedha's features - just ask what you're looking for!",
          "🧠 Try asking about specific health concerns or Ayurvedic practices you're curious about!"
        ];
        const randomTip = tips[Math.floor(Math.random() * tips.length)];
        addBotMessage(randomTip, 'text', 'introduction');
      }, 2000);
    }
  }, [isOpen]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const addBotMessage = (text: string, type: 'text' | 'suggestion' | 'remedy' = 'text', context?: string) => {
    const message: Message = {
      id: Date.now().toString(),
      text,
      isBot: true,
      timestamp: new Date(),
      type,
      context
    };
    setMessages(prev => [...prev, message]);
    
    // Update conversation context
    if (context) {
      setConversationContext(prev => [...prev.slice(-4), context]); // Keep last 5 contexts
    }
  };

  const addUserMessage = (text: string) => {
    const message: Message = {
      id: Date.now().toString(),
      text,
      isBot: false,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, message]);
  };

  const getResponseCategory = (message: string): keyof typeof mockResponses => {
    const lowerMessage = message.toLowerCase();
    
    if (lowerMessage.includes('deploy') || lowerMessage.includes('backend') || lowerMessage.includes('ai not working') || lowerMessage.includes('offline') || lowerMessage.includes('server')) {
      return 'backend';
    }
    if (lowerMessage.includes('symptom') || lowerMessage.includes('pain') || lowerMessage.includes('sick') || lowerMessage.includes('hurt') || lowerMessage.includes('feel')) {
      return 'symptoms';
    }
    if (lowerMessage.includes('remedy') || lowerMessage.includes('herb') || lowerMessage.includes('natural') || lowerMessage.includes('cure') || lowerMessage.includes('treatment')) {
      return 'remedies';
    }
    if (lowerMessage.includes('how') || lowerMessage.includes('what') || lowerMessage.includes('platform') || lowerMessage.includes('work') || lowerMessage.includes('help')) {
      return 'faq';
    }
    if (lowerMessage.includes('wellness') || lowerMessage.includes('tips') || lowerMessage.includes('daily') || lowerMessage.includes('routine') || lowerMessage.includes('lifestyle')) {
      return 'wellness';
    }
    
    return 'general';
  };

  const addContextualFollowUp = (userMessage: string, aiResponse: string) => {
    const messageLower = userMessage.toLowerCase();
    
    // Don't add follow-up if response is an error message
    if (aiResponse.includes('wait a moment') || aiResponse.includes('API quota')) {
      return;
    }
    
    const category = getResponseCategory(userMessage);
    
    // Add contextual suggestions based on conversation
    if (category === 'symptoms' && !aiResponse.includes('Symptom Checker')) {
      addBotMessage("💡 Would you like me to guide you to our advanced Symptom Checker for a more detailed analysis?", 'suggestion');
      
      // Add related questions
      setTimeout(() => {
        const suggestions = contextualSuggestions.symptoms;
        const randomSuggestion = suggestions[Math.floor(Math.random() * suggestions.length)];
        addBotMessage(`You might also ask: "${randomSuggestion}"`, 'suggestion');
      }, 2000);
      
    } else if (messageLower.includes('dosha') && !aiResponse.includes('constitution')) {
      addBotMessage("🧘 Interested in discovering your Ayurvedic constitution? Try our comprehensive Dosha Assessment!", 'suggestion');
      
    } else if (category === 'wellness' || messageLower.includes('routine')) {
      addBotMessage("🌟 Ready to create a personalized Wellness Plan? I can help you get started!", 'suggestion');
      
    } else if (category === 'remedies') {
      setTimeout(() => {
        addBotMessage("🛒 Explore our Marketplace for authentic Ayurvedic products and herbs mentioned above!", 'suggestion');
      }, 2000);
    }
  };

  const addNavigationSuggestions = (category: keyof typeof mockResponses) => {
    switch (category) {
      case 'symptoms':
        addBotMessage("🔍 Try our Symptom Checker for detailed analysis, or visit the Remedies section for natural solutions.", 'suggestion');
        break;
      case 'remedies':
        addBotMessage("🌿 Explore our Marketplace for authentic Ayurvedic products, or check the Knowledge Hub for detailed remedy information.", 'suggestion');
        break;
      case 'wellness':
        addBotMessage("📊 Create your personalized Wellness Plan or track your progress with our Health Tracker.", 'suggestion');
        break;
      case 'backend':
        addBotMessage("📋 Visit the Deployment Guide for step-by-step backend setup instructions.", 'suggestion');
        break;
      default:
        addBotMessage("🌟 Explore our features: Symptom Checker, Dosha Assessment, Wellness Plans, or browse the Knowledge Hub!", 'suggestion');
    }
  };

  const handleSendMessage = async (message?: string) => {
    const messageToSend = message || inputValue.trim();
    if (!messageToSend) return;

    addUserMessage(messageToSend);
    setInputValue('');
    setIsTyping(true);

    try {
      // Add slight delay for better UX
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Create context-aware question for AI
      const contextualQuestion = conversationContext.length > 0 
        ? `Previous conversation context: ${conversationContext.join(', ')}. Current question: ${messageToSend}`
        : messageToSend;
      
      // Use AI for more intelligent responses with proper error handling
      const aiResponse = await AyurvedaAI.getAyurvedicAdvice(contextualQuestion);
      
      setIsTyping(false);
      
      // Determine context from the question
      const questionContext = getResponseCategory(messageToSend);
      addBotMessage(aiResponse, 'text', questionContext);
      
      // Optionally add follow-up suggestions based on response content
      setTimeout(() => {
        addContextualFollowUp(messageToSend, aiResponse);
      }, 1500);
      
    } catch (error) {
      console.error('AI response failed, using fallback:', error);
      
      // Show appropriate error message
      if (error.message.includes('rate limit') || error.message.includes('Too many requests')) {
        setIsTyping(false);
        addBotMessage(
          "I appreciate your questions! 🙏 To ensure quality responses, please wait a moment before asking another question. In the meantime, you can explore our other features like the symptom checker or wellness tracker.",
          'text'
        );
        toast.warning('Please wait before sending another message', {
          description: 'Rate limit reached for AI responses'
        });
        return;
      }
      
      // Handle quota exceeded errors
      if (error.message.includes('quota exceeded') || error.message.includes('insufficient_quota')) {
        setIsTyping(false);
        addBotMessage(
          "🚨 **AI Service Notice**\n\nThe AI service is currently experiencing quota limitations. I'm using my knowledge base to help you instead!\n\n💡 I can still assist with:\n• General Ayurvedic guidance\n• Feature navigation\n• Health tips and recommendations\n\nWhat would you like to know about?",
          'text'
        );
        toast.warning('AI quota exceeded - using knowledge base', {
          description: 'Fallback responses are still helpful!'
        });
        return;
      }
      
      // Fallback to categorized responses if AI fails
      setTimeout(() => {
        const category = getResponseCategory(messageToSend);
        const responses = mockResponses[category];
        const response = responses[Math.floor(Math.random() * responses.length)];
        
        setIsTyping(false);
        addBotMessage(response, 'text');
        
        // Add helpful navigation options
        setTimeout(() => {
          addNavigationSuggestions(category);
        }, 1000);
        
        toast.info('Using knowledge base response', {
          description: 'AI is temporarily unavailable'
        });
      }, 1000);
    }
  };

  const handleSuggestionClick = (suggestion: any) => {
    if (suggestion.category === 'backend') {
      // For backend questions, provide the response and offer to navigate to deploy guide
      addUserMessage(suggestion.text);
      setIsTyping(true);
      setTimeout(() => {
        const response = mockResponses.backend[0];
        setIsTyping(false);
        addBotMessage(response, 'text');
        
        // Add navigation button
        setTimeout(() => {
          addBotMessage("Would you like me to take you to the detailed deployment guide? 📋", 'suggestion');
        }, 1000);
      }, 800);
    } else {
      handleSendMessage(suggestion.text);
    }
  };

  const handleMessageAction = (action: string) => {
    switch (action) {
      case 'symptom-checker':
        onNavigate?.('symptom-checker');
        setIsOpen(false);
        toast.success('Opening Symptom Checker...');
        break;
      case 'dosha-assessment':
        onNavigate?.('dosha-assessment');
        setIsOpen(false);
        toast.success('Opening Dosha Assessment...');
        break;
      case 'wellness-plan':
        onNavigate?.('wellness-plan');
        setIsOpen(false);
        toast.success('Opening Wellness Plan...');
        break;
      case 'marketplace':
        onNavigate?.('marketplace');
        setIsOpen(false);
        toast.success('Opening Marketplace...');
        break;
      case 'knowledge':
        onNavigate?.('knowledge');
        setIsOpen(false);
        toast.success('Opening Knowledge Hub...');
        break;
      case 'deploy-guide':
        onNavigate?.('deploy-guide');
        setIsOpen(false);
        toast.success('Opening Deployment Guide...');
        break;
      default:
        toast.info('Feature not available');
    }
  };

  const handleDeployGuideNavigation = () => {
    onNavigate('deploy-guide');
    setIsOpen(false);
    toast.success('Opening deployment guide...');
  };

  const toggleChat = () => {
    setIsOpen(!isOpen);
    if (!isOpen) {
      setIsMinimized(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const clearChat = () => {
    setMessages([]);
    setConversationContext([]);
    // Add fresh greeting
    setTimeout(() => {
      const greeting = "Chat cleared! 🧹 How can I help you with your wellness journey today?";
      addBotMessage(greeting);
    }, 100);
  };

  const getContextualPlaceholder = () => {
    const lastContext = conversationContext[conversationContext.length - 1];
    
    switch (lastContext) {
      case 'symptoms':
        return "Tell me more about your symptoms...";
      case 'remedies':
        return "Which remedy interests you?";
      case 'wellness':
        return "What wellness area would you like to focus on?";
      case 'dosha':
        return "Ask about your dosha or constitution...";
      default:
        return "Ask about symptoms, remedies, or wellness tips...";
    }
  };

  return (
    <>
      {/* Floating Chat Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            className="fixed bottom-6 right-6 z-50"
          >
            <motion.button
              onClick={toggleChat}
              className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <div className="relative">
                <MessageCircle className="h-8 w-8" />
                {/* Notification pulse */}
                <motion.div
                  animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute -top-1 -right-1 w-3 h-3 bg-white rounded-full"
                />
              </div>
            </motion.button>
            
            {/* Tooltip */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="absolute bottom-full right-0 mb-2 px-3 py-1 bg-gray-800 text-white text-sm rounded-lg whitespace-nowrap"
            >
              Chat with AI Assistant 🌿
              <div className="absolute top-full right-4 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-800" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ scale: 0.8, opacity: 0, y: 20 }}
            animate={{ 
              scale: 1, 
              opacity: 1, 
              y: 0,
              height: isMinimized ? 60 : 600,
              width: isMinimized ? 300 : 400
            }}
            exit={{ scale: 0.8, opacity: 0, y: 20 }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-6 right-6 z-50 bg-white/95 dark:bg-gray-900/95 backdrop-blur-md border border-white/30 rounded-2xl shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-green-500 to-emerald-500 p-4 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                  <Leaf className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-white">SwasthVedha AI Assistant</h3>
                  <p className="text-xs text-green-100">
                    {isTyping ? (
                      <span className="flex items-center gap-1">
                        <motion.div
                          animate={{ opacity: [0.5, 1, 0.5] }}
                          transition={{ duration: 1, repeat: Infinity }}
                          className="w-2 h-2 bg-green-200 rounded-full"
                        />
                        Thinking...
                      </span>
                    ) : (
                      <span className="flex items-center gap-1">
                        <div className="w-2 h-2 bg-green-300 rounded-full" />
                        Online • {messages.length} messages
                      </span>
                    )}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Button
                  onClick={() => setIsMinimized(!isMinimized)}
                  variant="ghost"
                  size="sm"
                  className="text-white hover:bg-white/20 w-8 h-8 p-0"
                >
                  {isMinimized ? <Maximize2 className="h-4 w-4" /> : <Minimize2 className="h-4 w-4" />}
                </Button>
                <Button
                  onClick={toggleChat}
                  variant="ghost"
                  size="sm"
                  className="text-white hover:bg-white/20 w-8 h-8 p-0"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Chat Content */}
            {!isMinimized && (
              <div className="flex flex-col h-[520px]">
                {/* Messages */}
                <ScrollArea className="flex-1 p-4">
                  <div className="space-y-4">
                    {messages.map((message) => (
                      <motion.div
                        key={message.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`flex ${message.isBot ? 'justify-start' : 'justify-end'}`}
                      >
                        <div className={`flex items-start space-x-2 max-w-[80%] ${message.isBot ? '' : 'flex-row-reverse space-x-reverse'}`}>
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                            message.isBot 
                              ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white' 
                              : 'bg-blue-500 text-white'
                          }`}>
                            {message.isBot ? <Bot className="h-4 w-4" /> : <User className="h-4 w-4" />}
                          </div>
                          <div className={`p-3 rounded-2xl ${
                            message.isBot
                              ? 'bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200'
                              : 'bg-gradient-to-r from-blue-500 to-blue-600 text-white'
                          }`}>
                            <div className="text-sm whitespace-pre-line">{message.text}</div>
                            
                            {/* Action buttons for suggestion messages */}
                            {message.type === 'suggestion' && message.isBot && (
                              <div className="flex flex-wrap gap-1 mt-2">
                                {message.text.includes('Symptom Checker') && (
                                  <Button
                                    onClick={() => handleMessageAction('symptom-checker')}
                                    size="sm"
                                    variant="outline"
                                    className="text-xs h-6 px-2 bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-700 text-blue-700 dark:text-blue-300"
                                  >
                                    Open Symptom Checker
                                  </Button>
                                )}
                                {message.text.includes('Dosha Assessment') && (
                                  <Button
                                    onClick={() => handleMessageAction('dosha-assessment')}
                                    size="sm"
                                    variant="outline"
                                    className="text-xs h-6 px-2 bg-purple-50 dark:bg-purple-900/20 border-purple-200 dark:border-purple-700 text-purple-700 dark:text-purple-300"
                                  >
                                    Take Dosha Test
                                  </Button>
                                )}
                                {message.text.includes('Wellness Plan') && (
                                  <Button
                                    onClick={() => handleMessageAction('wellness-plan')}
                                    size="sm"
                                    variant="outline"
                                    className="text-xs h-6 px-2 bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-700 text-green-700 dark:text-green-300"
                                  >
                                    Create Plan
                                  </Button>
                                )}
                                {message.text.includes('Marketplace') && (
                                  <Button
                                    onClick={() => handleMessageAction('marketplace')}
                                    size="sm"
                                    variant="outline"
                                    className="text-xs h-6 px-2 bg-orange-50 dark:bg-orange-900/20 border-orange-200 dark:border-orange-700 text-orange-700 dark:text-orange-300"
                                  >
                                    Browse Products
                                  </Button>
                                )}
                                {message.text.includes('Knowledge Hub') && (
                                  <Button
                                    onClick={() => handleMessageAction('knowledge')}
                                    size="sm"
                                    variant="outline"
                                    className="text-xs h-6 px-2 bg-indigo-50 dark:bg-indigo-900/20 border-indigo-200 dark:border-indigo-700 text-indigo-700 dark:text-indigo-300"
                                  >
                                    Explore Knowledge
                                  </Button>
                                )}
                                {message.text.includes('deployment guide') && (
                                  <Button
                                    onClick={() => handleMessageAction('deploy-guide')}
                                    size="sm"
                                    variant="outline"
                                    className="text-xs h-6 px-2 bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-700 text-yellow-700 dark:text-yellow-300"
                                  >
                                    Deployment Guide
                                  </Button>
                                )}
                              </div>
                            )}
                            
                            <p className="text-xs opacity-70 mt-1">
                              {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    ))}

                    {/* Typing indicator */}
                    {isTyping && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex justify-start"
                      >
                        <div className="flex items-start space-x-2">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 text-white flex items-center justify-center">
                            <Bot className="h-4 w-4" />
                          </div>
                          <div className="bg-gray-100 dark:bg-gray-800 p-3 rounded-2xl">
                            <div className="flex space-x-1">
                              {[0, 1, 2].map((i) => (
                                <motion.div
                                  key={i}
                                  animate={{ y: [0, -5, 0] }}
                                  transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.2 }}
                                  className="w-2 h-2 bg-green-500 rounded-full"
                                />
                              ))}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {/* Quick suggestions (only show when no messages or after bot message) */}
                    {messages.length <= 1 && !isTyping && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        className="space-y-2"
                      >
                        <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
                          Quick suggestions:
                        </p>
                        <div className="grid grid-cols-1 gap-2">
                          {quickSuggestions.map((suggestion, index) => (
                            <Button
                              key={index}
                              onClick={() => handleSuggestionClick(suggestion)}
                              variant="outline"
                              size="sm"
                              className="bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-700 text-green-700 dark:text-green-300 hover:bg-green-100 dark:hover:bg-green-900/30 text-left justify-start h-auto py-2"
                            >
                              <span className="mr-2">{suggestion.icon}</span>
                              <span className="text-xs">{suggestion.text}</span>
                            </Button>
                          ))}
                        </div>
                      </motion.div>
                    )}

                    <div ref={messagesEndRef} />
                  </div>
                </ScrollArea>

                {/* Input */}
                <div className="p-4 border-t border-gray-200 dark:border-gray-700">
                  <div className="flex items-center space-x-2">
                    <div className="flex-1 relative">
                      <Input
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyPress={handleKeyPress}
                        placeholder="Ask about symptoms, remedies, or wellness tips..."
                        className="bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700 focus:border-green-400 dark:focus:border-green-500 pr-10"
                        disabled={isTyping}
                      />
                      {inputValue && (
                        <div className="absolute right-2 top-1/2 transform -translate-y-1/2">
                          <Sparkles className="h-4 w-4 text-green-500" />
                        </div>
                      )}
                    </div>
                    <Button
                      onClick={() => handleSendMessage()}
                      disabled={!inputValue.trim() || isTyping}
                      className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white w-10 h-10 p-0"
                    >
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                  <div className="flex flex-wrap gap-1 mt-3">
                    <Button 
                      onClick={() => onNavigate('dosha-assessment')}
                      variant="outline"
                      size="sm"
                      className="text-xs bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-700 text-blue-700 dark:text-blue-300 hover:bg-blue-100 dark:hover:bg-blue-900/30"
                    >
                      Dosha Test
                    </Button>
                    <Button 
                      onClick={() => onNavigate('wellness-plan')}
                      variant="outline"
                      size="sm"
                      className="text-xs bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-700 text-green-700 dark:text-green-300 hover:bg-green-100 dark:hover:bg-green-900/30"
                    >
                      Wellness Plan
                    </Button>
                    <Button 
                      onClick={() => onNavigate('ai-analytics')}
                      variant="outline"
                      size="sm"
                      className="text-xs bg-purple-50 dark:bg-purple-900/20 border-purple-200 dark:border-purple-700 text-purple-700 dark:text-purple-300 hover:bg-purple-100 dark:hover:bg-purple-900/30"
                    >
                      AI Analytics
                    </Button>
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 text-center">
                    AI assistant for informational purposes only
                  </p>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}