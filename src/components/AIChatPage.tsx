import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Send, 
  User, 
  Bot, 
  Sparkles, 
  ArrowLeft,
  Download,
  Share,
  RotateCcw,
  Mic,
  MicOff
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Textarea } from './ui/textarea';
import { Sidebar } from './Sidebar';
import { useLanguage } from '../utils/i18n/context';
import { AyurvedaAI } from '../utils/ai';
import { RateLimitStatus } from './RateLimitStatus';

type AIChatPageProps = {
  onNavigate: (page: string) => void;
  user: any;
  onLogout: () => void;
};

interface ChatMessage {
  id: string;
  text: string;
  isBot: boolean;
  timestamp: Date;
  type?: 'greeting' | 'query' | 'response' | 'recommendation';
}

const suggestedQuestions = [
  "What are the three doshas in Ayurveda?",
  "How can I improve my digestion naturally?", 
  "What foods are good for Vata dosha?",
  "Can you recommend a daily routine for wellness?",
  "What herbs help with stress and anxiety?",
  "How to balance Pitta dosha in summer?"
];

export function AIChatPage({ onNavigate, user, onLogout }: AIChatPageProps) {
  const { t, language } = useLanguage();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [hasRateLimitError, setHasRateLimitError] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    // Load chat history
    loadChatHistory();
    
    // Initial greeting
    if (messages.length === 0) {
      addBotMessage(
        "🙏 Namaste! I'm your AI Ayurveda assistant. How can I help you on your wellness journey today?",
        'greeting'
      );
    }
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const loadChatHistory = () => {
    const savedHistory = localStorage.getItem('swasthvedha_chat_history');
    if (savedHistory) {
      const history = JSON.parse(savedHistory);
      setMessages(history);
    }
  };

  const saveChatHistory = (newMessages: ChatMessage[]) => {
    localStorage.setItem('swasthvedha_chat_history', JSON.stringify(newMessages));
  };

  const addMessage = (text: string, isBot: boolean, type?: string) => {
    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      text,
      isBot,
      timestamp: new Date(),
      type: type as any
    };

    const updatedMessages = [...messages, newMessage];
    setMessages(updatedMessages);
    saveChatHistory(updatedMessages);
    return newMessage;
  };

  const addUserMessage = (text: string) => addMessage(text, false, 'query');
  const addBotMessage = (text: string, type?: string) => addMessage(text, true, type);

  const handleSendMessage = async (message?: string) => {
    const messageToSend = message || inputValue.trim();
    if (!messageToSend) return;

    addUserMessage(messageToSend);
    setInputValue('');
    setIsTyping(true);

    // Resize textarea back to single line
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }

    try {
      const aiResponse = await AyurvedaAI.getAyurvedicAdvice(messageToSend);
      setIsTyping(false);
      addBotMessage(aiResponse, 'response');
    } catch (error) {
      console.error('AI response failed:', error);
      setIsTyping(false);
      
      let errorMessage = "I apologize, but I'm having trouble connecting to my knowledge base right now. Please try again in a moment, or ask a different question.";
      
      if (error.message.includes('rate limit') || error.message.includes('Too many requests')) {
        errorMessage = "I appreciate your interest in learning about Ayurveda! To provide quality responses, please wait a moment before asking another question. This helps ensure I can give you the best possible guidance.";
        setHasRateLimitError(true);
      } else if (error.message.includes('Unauthorized')) {
        errorMessage = "Please log in to continue our conversation. Your personalized Ayurvedic guidance awaits!";
      }
      
      addBotMessage(errorMessage, 'response');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleTextareaChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInputValue(e.target.value);
    
    // Auto-resize textarea
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 120)}px`;
    }
  };

  const clearChat = () => {
    setMessages([]);
    localStorage.removeItem('swasthvedha_chat_history');
    // Add greeting message after clearing
    setTimeout(() => {
      addBotMessage(
        "🙏 Namaste! I'm your AI Ayurveda assistant. How can I help you on your wellness journey today?",
        'greeting'
      );
    }, 500);
  };

  const exportChat = () => {
    const chatData = messages.map(msg => ({
      role: msg.isBot ? 'assistant' : 'user',
      content: msg.text,
      timestamp: msg.timestamp
    }));
    
    const dataStr = JSON.stringify(chatData, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `ayurveda-chat-${new Date().toISOString().split('T')[0]}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  return (
    <div className="min-h-screen w-full ayur-gradient flex">
      <Sidebar 
        onNavigate={onNavigate} 
        currentPage="ai-chat"
        user={user}
        onLogout={onLogout}
      />
      
      <div className="flex-1 ml-64 flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-white/20 backdrop-blur-md bg-white/10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onNavigate('dashboard')}
                className="flex items-center gap-2"
              >
                <ArrowLeft className="h-4 w-4" />
                Back
              </Button>
              
              <div className="flex items-center gap-3">
                <div className="p-3 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-2xl">
                  <Bot className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                    AI Ayurveda Assistant
                  </h1>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Powered by OpenAI • {messages.length} messages
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={exportChat}
                className="text-gray-600 dark:text-gray-400"
              >
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={clearChat}
                className="text-gray-600 dark:text-gray-400"
              >
                <RotateCcw className="h-4 w-4 mr-2" />
                Clear
              </Button>
            </div>
          </div>
        </div>

        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          <AnimatePresence>
            {messages.map((message, index) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ delay: index * 0.1 }}
                className={`flex gap-3 ${message.isBot ? '' : 'flex-row-reverse'}`}
              >
                <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                  message.isBot 
                    ? 'bg-gradient-to-r from-purple-500 to-indigo-500 text-white' 
                    : 'bg-gradient-to-r from-green-500 to-emerald-500 text-white'
                }`}>
                  {message.isBot ? <Bot className="h-4 w-4" /> : <User className="h-4 w-4" />}
                </div>
                
                <div className={`max-w-[80%] ${message.isBot ? '' : 'flex flex-col items-end'}`}>
                  <div className={`p-4 rounded-2xl ${
                    message.isBot
                      ? 'bg-white/70 dark:bg-gray-800/70 backdrop-blur-md border border-white/20'
                      : 'bg-gradient-to-r from-green-500 to-emerald-500 text-white'
                  }`}>
                    <p className={`text-sm ${
                      message.isBot ? 'text-gray-900 dark:text-white' : 'text-white'
                    }`}>
                      {message.text}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                    {message.type && (
                      <Badge variant="secondary" className="text-xs">
                        {message.type}
                      </Badge>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Typing Indicator */}
          {isTyping && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex gap-3"
            >
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-indigo-500 text-white flex items-center justify-center">
                <Bot className="h-4 w-4" />
              </div>
              <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-md border border-white/20 rounded-2xl p-4">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                </div>
              </div>
            </motion.div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Suggested Questions */}
        {messages.length <= 1 && (
          <div className="px-6 pb-4">
            <div className="flex flex-wrap gap-2">
              {suggestedQuestions.map((question, index) => (
                <Button
                  key={index}
                  variant="outline"
                  size="sm"
                  onClick={() => handleSendMessage(question)}
                  className="text-xs bg-white/50 dark:bg-gray-800/50 backdrop-blur-md border-white/30 hover:bg-white/70"
                >
                  {question}
                </Button>
              ))}
            </div>
          </div>
        )}

        {/* Input Area */}
        <div className="p-6 border-t border-white/20 backdrop-blur-md bg-white/10">
          <div className="flex gap-3 items-end">
            <div className="flex-1 relative">
              <Textarea
                ref={textareaRef}
                value={inputValue}
                onChange={handleTextareaChange}
                onKeyPress={handleKeyPress}
                placeholder="Ask anything about Ayurveda..."
                className="resize-none min-h-[44px] max-h-[120px] bg-white/70 dark:bg-gray-800/70 backdrop-blur-md border-white/30 rounded-xl"
                rows={1}
              />
            </div>
            
            <Button
              onClick={() => handleSendMessage()}
              disabled={!inputValue.trim() || isTyping}
              className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white h-11 px-4"
            >
              {isTyping ? (
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <Send className="h-4 w-4" />
              )}
            </Button>
          </div>
          
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 text-center">
            AI responses are for informational purposes only. Consult healthcare professionals for medical advice.
          </p>
        </div>
      </div>
    </div>
  );
}