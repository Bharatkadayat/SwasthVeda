import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowRight,
  ArrowLeft,
  User,
  Calendar,
  Weight,
  AlertTriangle,
  Thermometer,
  Brain,
  Heart,
  Activity,
  Clock,
  MapPin,
  Pill,
  Cigarette,
  Wine,
  Utensils,
  Shield,
  FileText,
  Download,
  MessageSquare,
  CheckCircle,
  AlertCircle,
  Info,
  Star,
  TrendingUp,
  Eye,
  Stethoscope
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Checkbox } from './ui/checkbox';
import { Slider } from './ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Separator } from './ui/separator';
import { Sidebar } from './Sidebar';
import { AyurvedaAI } from '../utils/ai';
import { toast } from 'sonner@2.0.3';

type SymptomCheckerPageProps = {
  onNavigate: (page: string) => void;
  user: any;
  onLogout: () => void;
};

type Demographics = {
  age: number | null;
  gender: 'male' | 'female' | 'other' | null;
  weight: number | null;
  height: number | null;
  preExistingConditions: string[];
  occupation: string;
  exerciseFrequency: string;
  stressLevel: number;
};

type Symptom = {
  id: string;
  name: string;
  category: string;
  severity: number;
  duration: string;
  description: string;
  clarifications: Record<string, any>;
};

type LifestyleFactors = {
  smoking: 'never' | 'former' | 'current' | null;
  alcohol: 'never' | 'occasional' | 'regular' | 'heavy' | null;
  diet: string[];
  allergies: string[];
  medications: string[];
  recentTravel: boolean;
  travelLocation: string;
  sleepHours: number;
  waterIntake: number;
  mentalHealth: string;
};

type AssessmentPhase = 
  | 'greeting'
  | 'demographics' 
  | 'lifestyle'
  | 'symptom-input' 
  | 'symptom-clarification' 
  | 'final-questions'
  | 'analysis' 
  | 'results' 
  | 'summary';

const enhancedSymptoms = [
  { name: 'Fever', category: 'General', relatedSymptoms: ['Chills', 'Body aches', 'Sweating', 'Fatigue', 'Loss of appetite', 'Dehydration'] },
  { name: 'Headache', category: 'Neurological', relatedSymptoms: ['Nausea', 'Light sensitivity', 'Neck stiffness', 'Eye strain', 'Dizziness', 'Confusion'] },
  { name: 'Cough', category: 'Respiratory', relatedSymptoms: ['Sore throat', 'Shortness of breath', 'Chest pain', 'Runny nose', 'Congestion', 'Voice changes'] },
  { name: 'Digestive issues', category: 'Digestive', relatedSymptoms: ['Nausea', 'Vomiting', 'Diarrhea', 'Constipation', 'Bloating', 'Gas', 'Heartburn'] },
  { name: 'Fatigue', category: 'General', relatedSymptoms: ['Weakness', 'Difficulty concentrating', 'Sleep problems', 'Low energy', 'Brain fog', 'Mood changes'] },
  { name: 'Anxiety/Stress', category: 'Mental Health', relatedSymptoms: ['Worry', 'Restlessness', 'Rapid heartbeat', 'Sweating', 'Difficulty sleeping', 'Panic attacks'] },
  { name: 'Sleep problems', category: 'Sleep', relatedSymptoms: ['Insomnia', 'Restless sleep', 'Early waking', 'Fatigue', 'Mood changes', 'Difficulty concentrating'] },
  { name: 'Pain (muscles/joints)', category: 'Musculoskeletal', relatedSymptoms: ['Stiffness', 'Swelling', 'Limited mobility', 'Muscle aches', 'Redness', 'Warmth'] },
  { name: 'Skin issues', category: 'Dermatological', relatedSymptoms: ['Itching', 'Redness', 'Swelling', 'Dryness', 'Burning sensation', 'Rash'] },
  { name: 'Eye/Vision problems', category: 'Ophthalmological', relatedSymptoms: ['Blurred vision', 'Eye pain', 'Redness', 'Discharge', 'Light sensitivity', 'Dry eyes'] },
  { name: 'Cardiovascular symptoms', category: 'Cardiovascular', relatedSymptoms: ['Chest pain', 'Heart palpitations', 'Dizziness', 'Shortness of breath', 'Swelling', 'Cold extremities'] },
  { name: 'Women\'s health concerns', category: 'Reproductive', relatedSymptoms: ['Irregular periods', 'Pelvic pain', 'Mood swings', 'Breast tenderness', 'Hot flashes', 'Discharge'] }
];

export function SymptomCheckerPageEnhanced({ onNavigate, user, onLogout }: SymptomCheckerPageProps) {
  const [phase, setPhase] = useState<AssessmentPhase>('greeting');
  const [demographics, setDemographics] = useState<Demographics>({
    age: null,
    gender: null,
    weight: null,
    height: null,
    preExistingConditions: [],
    occupation: '',
    exerciseFrequency: '',
    stressLevel: 5
  });
  const [symptoms, setSymptoms] = useState<Symptom[]>([]);
  const [lifestyleFactors, setLifestyleFactors] = useState<LifestyleFactors>({
    smoking: null,
    alcohol: null,
    diet: [],
    allergies: [],
    medications: [],
    recentTravel: false,
    travelLocation: '',
    sleepHours: 8,
    waterIntake: 6,
    mentalHealth: ''
  });
  const [currentSymptomIndex, setCurrentSymptomIndex] = useState(0);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResults, setAnalysisResults] = useState<any>(null);
  const [sessionData, setSessionData] = useState<any>(null);

  const progressPercentage = {
    'greeting': 0,
    'demographics': 15,
    'lifestyle': 30,
    'symptom-input': 45,
    'symptom-clarification': 60,
    'final-questions': 75,
    'analysis': 85,
    'results': 95,
    'summary': 100
  }[phase];

  const addSymptom = (symptomName: string) => {
    const symptomData = enhancedSymptoms.find(s => s.name === symptomName);
    if (symptomData && !symptoms.find(s => s.name === symptomName)) {
      const newSymptom: Symptom = {
        id: Date.now().toString(),
        name: symptomName,
        category: symptomData.category,
        severity: 5,
        duration: '',
        description: '',
        clarifications: {}
      };
      setSymptoms([...symptoms, newSymptom]);
      toast.success(`Added symptom: ${symptomName}`);
    }
  };

  const analyzeWithAI = async () => {
    setIsAnalyzing(true);
    setPhase('analysis');
    
    try {
      const detailedSymptoms = symptoms.map(s => 
        `${s.name} (severity: ${s.clarifications.severity || s.severity}/10, duration: ${s.clarifications.duration || 'unknown'})`
      );

      const patientProfile = {
        constitution: 'balanced',
        age: demographics.age || undefined,
        gender: demographics.gender || undefined,
        lifestyle: `
          Occupation: ${demographics.occupation || 'not specified'}
          Exercise: ${demographics.exerciseFrequency || 'not specified'}
          Stress level: ${demographics.stressLevel}/10
          Sleep: ${lifestyleFactors.sleepHours} hours
          Water intake: ${lifestyleFactors.waterIntake} glasses
          Smoking: ${lifestyleFactors.smoking || 'unknown'}
          Alcohol: ${lifestyleFactors.alcohol || 'unknown'}
          Medical conditions: ${demographics.preExistingConditions.join(', ') || 'none'}
          Medications: ${lifestyleFactors.medications.join(', ') || 'none'}
          Allergies: ${lifestyleFactors.allergies.join(', ') || 'none'}
          Mental health: ${lifestyleFactors.mentalHealth || 'not specified'}
        `
      };

      const analysis = await AyurvedaAI.analyzeSymptoms({
        symptoms: detailedSymptoms,
        userProfile: patientProfile
      });

      setAnalysisResults({
        aiAnalysis: analysis,
        patientSummary: {
          demographics,
          lifestyle: lifestyleFactors,
          symptoms,
          timestamp: new Date()
        }
      });

      setIsAnalyzing(false);
      setPhase('results');
      toast.success('Comprehensive AI analysis completed!');
    } catch (error) {
      console.error('AI analysis failed:', error);
      setIsAnalyzing(false);
      toast.error('Analysis failed. Please try again or consult a healthcare provider.');
    }
  };

  const renderGreeting = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="text-center space-y-6 max-w-4xl mx-auto"
    >
      <div className="w-24 h-24 mx-auto bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center">
        <Stethoscope className="h-12 w-12 text-white" />
      </div>
      <div>
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-4">
          Comprehensive Health Assessment
        </h1>
        <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed max-w-3xl mx-auto">
          Welcome to SwasthVedha's advanced AI-powered health assessment. This comprehensive evaluation combines 
          modern medical insights with traditional Ayurvedic wisdom to provide you with personalized health guidance.
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-8">
        <div className="p-6 bg-green-50 dark:bg-green-900/20 rounded-xl">
          <Brain className="h-8 w-8 text-green-600 dark:text-green-400 mx-auto mb-3" />
          <h3 className="font-bold text-gray-800 dark:text-white mb-2">AI-Powered Analysis</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Advanced algorithms analyze your symptoms using medical knowledge
          </p>
        </div>
        <div className="p-6 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
          <Heart className="h-8 w-8 text-blue-600 dark:text-blue-400 mx-auto mb-3" />
          <h3 className="font-bold text-gray-800 dark:text-white mb-2">Holistic Assessment</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Considers lifestyle, stress, and overall well-being factors
          </p>
        </div>
        <div className="p-6 bg-purple-50 dark:bg-purple-900/20 rounded-xl">
          <Shield className="h-8 w-8 text-purple-600 dark:text-purple-400 mx-auto mb-3" />
          <h3 className="font-bold text-gray-800 dark:text-white mb-2">Safe & Private</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Your health information is processed securely and privately
          </p>
        </div>
      </div>

      <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-700 rounded-xl p-6">
        <div className="flex items-start space-x-3">
          <AlertTriangle className="h-6 w-6 text-yellow-600 dark:text-yellow-400 mt-1 flex-shrink-0" />
          <div className="text-left">
            <p className="font-medium text-yellow-800 dark:text-yellow-200 mb-2">Medical Disclaimer</p>
            <p className="text-sm text-yellow-700 dark:text-yellow-300 leading-relaxed">
              This assessment provides educational information and general guidance only. It is not a substitute for 
              professional medical advice, diagnosis, or treatment. For serious symptoms, emergency situations, 
              or persistent health concerns, please consult qualified healthcare professionals immediately.
            </p>
          </div>
        </div>
      </div>

      <Button
        onClick={() => setPhase('demographics')}
        className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white px-8 py-4 text-lg"
      >
        Begin Assessment
        <ArrowRight className="h-5 w-5 ml-2" />
      </Button>
    </motion.div>
  );

  // I'll implement the other phases in the next update to keep this manageable
  const renderCurrentPhase = () => {
    switch (phase) {
      case 'greeting':
        return renderGreeting();
      default:
        return (
          <div className="text-center py-12">
            <p className="text-gray-600 dark:text-gray-400">
              Enhanced assessment phases coming next...
            </p>
            <Button 
              onClick={() => setPhase('greeting')}
              className="mt-4"
            >
              Return to Start
            </Button>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 dark:from-gray-900 dark:via-green-900/20 dark:to-emerald-900/20">
      <Sidebar 
        currentPage="symptom-checker" 
        onNavigate={onNavigate} 
        user={user} 
        onLogout={onLogout} 
      />

      <div className="ml-80 p-8">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-lg font-medium text-gray-800 dark:text-white">
              Health Assessment Progress
            </h2>
            <span className="text-sm text-gray-600 dark:text-gray-400">
              {progressPercentage}% Complete
            </span>
          </div>
          <Progress value={progressPercentage} className="h-2" />
        </div>

        {/* Main Content */}
        <Card className="backdrop-blur-md bg-white/20 dark:bg-gray-800/20 border border-white/30 rounded-2xl shadow-lg">
          <CardContent className="p-8">
            {renderCurrentPhase()}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}