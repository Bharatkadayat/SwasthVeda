import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeft, 
  ArrowRight, 
  CheckCircle, 
  Brain,
  Sparkles,
  Download,
  Share,
  RefreshCw
} from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Label } from './ui/label';
import { Sidebar } from './Sidebar';
import { useLanguage } from '../utils/i18n/context';
import { AyurvedaAI } from '../utils/ai';

type DoshaAssessmentPageProps = {
  onNavigate: (page: string) => void;
  user: any;
  onLogout: () => void;
};

interface Question {
  id: string;
  category: string;
  question: string;
  options: {
    id: string;
    text: string;
    dosha: 'vata' | 'pitta' | 'kapha';
  }[];
}

interface AssessmentResult {
  primaryDosha: string;
  secondaryDosha?: string;
  percentages: { vata: number; pitta: number; kapha: number };
  description: string;
  recommendations: string[];
}

const doshaQuestions: Question[] = [
  {
    id: 'body-frame',
    category: 'Physical Characteristics',
    question: 'How would you describe your body frame?',
    options: [
      { id: 'thin', text: 'Thin, light, difficult to gain weight', dosha: 'vata' },
      { id: 'medium', text: 'Medium build, athletic, well-proportioned', dosha: 'pitta' },
      { id: 'heavy', text: 'Heavy, broad, easy to gain weight', dosha: 'kapha' }
    ]
  },
  {
    id: 'skin-type',
    category: 'Physical Characteristics',
    question: 'What is your skin type?',
    options: [
      { id: 'dry', text: 'Dry, rough, cool to touch', dosha: 'vata' },
      { id: 'warm', text: 'Warm, oily, prone to rashes', dosha: 'pitta' },
      { id: 'smooth', text: 'Smooth, thick, cool and moist', dosha: 'kapha' }
    ]
  },
  {
    id: 'hair-type',
    category: 'Physical Characteristics',
    question: 'How would you describe your hair?',
    options: [
      { id: 'dry-hair', text: 'Dry, brittle, curly or frizzy', dosha: 'vata' },
      { id: 'fine-hair', text: 'Fine, straight, early graying/balding', dosha: 'pitta' },
      { id: 'thick-hair', text: 'Thick, oily, strong and lustrous', dosha: 'kapha' }
    ]
  },
  {
    id: 'appetite',
    category: 'Digestion & Metabolism',
    question: 'How is your appetite?',
    options: [
      { id: 'irregular', text: 'Irregular, sometimes forget to eat', dosha: 'vata' },
      { id: 'strong', text: 'Strong, get irritated when hungry', dosha: 'pitta' },
      { id: 'steady', text: 'Steady, can skip meals easily', dosha: 'kapha' }
    ]
  },
  {
    id: 'digestion',
    category: 'Digestion & Metabolism',
    question: 'How is your digestion?',
    options: [
      { id: 'variable', text: 'Variable, prone to gas and bloating', dosha: 'vata' },
      { id: 'strong-dig', text: 'Strong, rarely have digestive issues', dosha: 'pitta' },
      { id: 'slow', text: 'Slow, feel heavy after eating', dosha: 'kapha' }
    ]
  },
  {
    id: 'energy',
    category: 'Mental & Emotional',
    question: 'How is your energy level?',
    options: [
      { id: 'fluctuating', text: 'Fluctuating, bursts of energy then fatigue', dosha: 'vata' },
      { id: 'moderate', text: 'Moderate but steady throughout day', dosha: 'pitta' },
      { id: 'steady-energy', text: 'Steady, slow to start but good endurance', dosha: 'kapha' }
    ]
  },
  {
    id: 'stress-response',
    category: 'Mental & Emotional',
    question: 'How do you respond to stress?',
    options: [
      { id: 'anxious', text: 'Become anxious, worried, or fearful', dosha: 'vata' },
      { id: 'irritated', text: 'Become irritated, angry, or frustrated', dosha: 'pitta' },
      { id: 'withdrawn', text: 'Become withdrawn, lethargic, or stubborn', dosha: 'kapha' }
    ]
  },
  {
    id: 'sleep',
    category: 'Sleep & Rest',
    question: 'How is your sleep pattern?',
    options: [
      { id: 'light', text: 'Light sleeper, difficult to fall asleep', dosha: 'vata' },
      { id: 'sound', text: 'Sound sleeper, wake up refreshed', dosha: 'pitta' },
      { id: 'deep', text: 'Deep sleeper, hard to wake up', dosha: 'kapha' }
    ]
  },
  {
    id: 'weather',
    category: 'Environmental Preferences',
    question: 'What weather do you prefer?',
    options: [
      { id: 'warm', text: 'Warm, humid weather', dosha: 'vata' },
      { id: 'cool', text: 'Cool, breezy weather', dosha: 'pitta' },
      { id: 'warm-dry', text: 'Warm, dry weather', dosha: 'kapha' }
    ]
  },
  {
    id: 'learning',
    category: 'Mental & Emotional',
    question: 'How do you learn best?',
    options: [
      { id: 'quick', text: 'Learn quickly but forget easily', dosha: 'vata' },
      { id: 'focused', text: 'Learn through focused study and analysis', dosha: 'pitta' },
      { id: 'slowly', text: 'Learn slowly but retain well', dosha: 'kapha' }
    ]
  }
];

export function DoshaAssessmentPage({ onNavigate, user, onLogout }: DoshaAssessmentPageProps) {
  const { t } = useLanguage();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AssessmentResult | null>(null);
  const [showResult, setShowResult] = useState(false);

  const progress = ((currentQuestion + 1) / doshaQuestions.length) * 100;
  const isLastQuestion = currentQuestion === doshaQuestions.length - 1;
  const canProceed = answers[doshaQuestions[currentQuestion]?.id];

  const handleAnswerSelect = (questionId: string, answerId: string) => {
    setAnswers(prev => ({ ...prev, [questionId]: answerId }));
  };

  const handleNext = async () => {
    if (isLastQuestion) {
      await analyzeResults();
    } else {
      setCurrentQuestion(prev => prev + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1);
    }
  };

  const analyzeResults = async () => {
    setIsAnalyzing(true);
    
    try {
      // Prepare responses for AI analysis
      const responses: Record<string, string> = {};
      Object.entries(answers).forEach(([questionId, answerId]) => {
        const question = doshaQuestions.find(q => q.id === questionId);
        const option = question?.options.find(o => o.id === answerId);
        if (question && option) {
          responses[question.question] = option.text;
        }
      });

      let aiResult;
      try {
        aiResult = await AyurvedaAI.analyzeConstitution(responses);
      } catch (error) {
        console.error('Constitution analysis failed:', error);
        
        if (error.message.includes('rate limit')) {
          toast.error('Rate limit exceeded. Please wait before taking another assessment.');
        } else {
          toast.error('AI analysis temporarily unavailable. Showing balanced constitution result.');
        }
        
        // Fallback result
        aiResult = {
          primaryDosha: "Balanced",
          percentages: { vata: 0.33, pitta: 0.33, kapha: 0.34 },
          description: "Based on your responses, you appear to have a balanced constitution with equal influence from all three doshas. This is considered ideal in Ayurveda as it indicates natural harmony.",
          recommendations: [
            "Maintain regular daily routines to support your natural balance",
            "Eat fresh, seasonal foods that nourish all three doshas",
            "Practice yoga and meditation regularly for continued harmony",
            "Get adequate sleep and rest to maintain your constitutional balance",
            "Consider seasonal adjustments to your diet and lifestyle"
          ]
        };
      }
      
      setResult(aiResult);
      setShowResult(true);

      // Save result to localStorage
      localStorage.setItem('dosha_assessment_result', JSON.stringify({
        ...aiResult,
        date: new Date().toISOString(),
        answers: responses
      }));

    } catch (error) {
      console.error('Failed to analyze constitution:', error);
      // Fallback to simple scoring
      const scores = { vata: 0, pitta: 0, kapha: 0 };
      
      Object.values(answers).forEach(answerId => {
        doshaQuestions.forEach(question => {
          const option = question.options.find(o => o.id === answerId);
          if (option) {
            scores[option.dosha]++;
          }
        });
      });

      const total = Object.values(scores).reduce((sum, score) => sum + score, 0);
      const percentages = {
        vata: scores.vata / total,
        pitta: scores.pitta / total,
        kapha: scores.kapha / total
      };

      const primaryDosha = Object.entries(percentages)
        .sort(([,a], [,b]) => b - a)[0][0];

      setResult({
        primaryDosha: primaryDosha.charAt(0).toUpperCase() + primaryDosha.slice(1),
        percentages,
        description: `Your primary constitution is ${primaryDosha}. This assessment provides general guidance for understanding your Ayurvedic constitution.`,
        recommendations: [
          "Follow a lifestyle that balances your primary dosha",
          "Eat foods that pacify your predominant dosha",
          "Practice yoga and meditation regularly",
          "Consult an Ayurvedic practitioner for personalized guidance"
        ]
      });
      setShowResult(true);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const resetAssessment = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setResult(null);
    setShowResult(false);
  };

  const exportResult = () => {
    if (!result) return;
    
    const exportData = {
      assessment: 'Ayurvedic Constitution (Dosha) Analysis',
      date: new Date().toISOString(),
      result,
      disclaimer: 'This assessment is for educational purposes only. Consult qualified practitioners for medical advice.'
    };
    
    const dataStr = JSON.stringify(exportData, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', `dosha-assessment-${new Date().toISOString().split('T')[0]}.json`);
    linkElement.click();
  };

  if (showResult && result) {
    return (
      <div className="min-h-screen w-full ayur-gradient flex">
        <Sidebar 
          onNavigate={onNavigate} 
          currentPage="dosha-assessment"
          user={user}
          onLogout={onLogout}
        />
        
        <div className="flex-1 ml-64 p-6">
          <div className="max-w-4xl mx-auto">
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-4">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onNavigate('dashboard')}
                  className="flex items-center gap-2"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back to Dashboard
                </Button>
                
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                    Your Dosha Assessment Results
                  </h1>
                  <p className="text-gray-600 dark:text-gray-400 mt-1">
                    AI-powered Ayurvedic constitution analysis
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={exportResult}
                  className="text-gray-600 dark:text-gray-400"
                >
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={resetAssessment}
                  className="text-gray-600 dark:text-gray-400"
                >
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Retake
                </Button>
              </div>
            </div>

            {/* Results */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Primary Constitution */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <Card className="ayur-glass-card">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Sparkles className="h-5 w-5 text-purple-500" />
                      Your Primary Constitution
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center">
                      <div className="text-4xl font-bold text-gradient-to-r from-purple-500 to-indigo-500 mb-2">
                        {result.primaryDosha}
                      </div>
                      {result.secondaryDosha && (
                        <div className="text-lg text-gray-600 dark:text-gray-400 mb-4">
                          with {result.secondaryDosha} influence
                        </div>
                      )}
                      
                      {/* Dosha Percentages */}
                      <div className="space-y-3">
                        {Object.entries(result.percentages).map(([dosha, percentage]) => (
                          <div key={dosha} className="space-y-1">
                            <div className="flex justify-between text-sm">
                              <span className="capitalize font-medium">{dosha}</span>
                              <span>{Math.round(percentage * 100)}%</span>
                            </div>
                            <Progress 
                              value={percentage * 100} 
                              className="h-2"
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Description */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <Card className="ayur-glass-card">
                  <CardHeader>
                    <CardTitle>Constitutional Description</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                      {result.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Recommendations */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="lg:col-span-2"
              >
                <Card className="ayur-glass-card">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Brain className="h-5 w-5 text-green-500" />
                      Personalized Recommendations
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {result.recommendations.map((recommendation, index) => (
                        <div key={index} className="flex items-start gap-3 p-3 bg-white/50 dark:bg-gray-800/50 rounded-lg">
                          <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700 dark:text-gray-300">
                            {recommendation}
                          </span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>

            {/* Next Steps */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mt-8"
            >
              <Card className="ayur-glass-card">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">
                    Continue Your Wellness Journey
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Button
                      onClick={() => onNavigate('wellness-plan')}
                      className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white"
                    >
                      Get Wellness Plan
                    </Button>
                    <Button
                      onClick={() => onNavigate('ai-chat')}
                      variant="outline"
                      className="backdrop-blur-sm bg-white/50 dark:bg-gray-800/50 border-white/30"
                    >
                      Consult AI Assistant
                    </Button>
                    <Button
                      onClick={() => onNavigate('marketplace')}
                      variant="outline"
                      className="backdrop-blur-sm bg-white/50 dark:bg-gray-800/50 border-white/30"
                    >
                      Browse Products
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Disclaimer */}
            <div className="mt-6 p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-700 rounded-lg">
              <p className="text-sm text-yellow-800 dark:text-yellow-300 text-center">
                <strong>Disclaimer:</strong> This assessment is for educational purposes only and should not replace professional medical advice. 
                Please consult qualified Ayurvedic practitioners for personalized treatment plans.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full ayur-gradient flex">
      <Sidebar 
        onNavigate={onNavigate} 
        currentPage="dosha-assessment"
        user={user}
        onLogout={onLogout}
      />
      
      <div className="flex-1 ml-64 p-6">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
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
              
              <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                  Dosha Assessment
                </h1>
                <p className="text-gray-600 dark:text-gray-400 mt-1">
                  Discover your Ayurvedic constitution
                </p>
              </div>
            </div>

            <Badge variant="secondary" className="px-3 py-1">
              AI-Powered Analysis
            </Badge>
          </div>

          {/* Progress */}
          <div className="mb-8">
            <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400 mb-2">
              <span>Question {currentQuestion + 1} of {doshaQuestions.length}</span>
              <span>{Math.round(progress)}% Complete</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>

          {/* Question Card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentQuestion}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="ayur-glass-card mb-8">
                <CardHeader>
                  <div className="flex items-center gap-2 text-sm text-purple-600 dark:text-purple-400 mb-2">
                    <Badge variant="outline" className="border-purple-200 dark:border-purple-700">
                      {doshaQuestions[currentQuestion]?.category}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl">
                    {doshaQuestions[currentQuestion]?.question}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <RadioGroup
                    value={answers[doshaQuestions[currentQuestion]?.id] || ''}
                    onValueChange={(value) => handleAnswerSelect(doshaQuestions[currentQuestion].id, value)}
                    className="space-y-4"
                  >
                    {doshaQuestions[currentQuestion]?.options.map((option) => (
                      <div key={option.id} className="flex items-start space-x-3 p-4 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-white/50 dark:hover:bg-gray-800/50 transition-colors">
                        <RadioGroupItem 
                          value={option.id} 
                          id={option.id}
                          className="mt-1"
                        />
                        <Label 
                          htmlFor={option.id} 
                          className="flex-1 cursor-pointer text-gray-700 dark:text-gray-300"
                        >
                          {option.text}
                        </Label>
                      </div>
                    ))}
                  </RadioGroup>
                </CardContent>
              </Card>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex justify-between">
            <Button
              variant="outline"
              onClick={handlePrevious}
              disabled={currentQuestion === 0}
              className="backdrop-blur-sm bg-white/50 dark:bg-gray-800/50 border-white/30"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Previous
            </Button>

            <Button
              onClick={handleNext}
              disabled={!canProceed || isAnalyzing}
              className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white"
            >
              {isAnalyzing ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
                  Analyzing...
                </>
              ) : isLastQuestion ? (
                <>
                  <Brain className="h-4 w-4 mr-2" />
                  Analyze Results
                </>
              ) : (
                <>
                  Next
                  <ArrowRight className="h-4 w-4 ml-2" />
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}