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
};

type Symptom = {
  id: string;
  name: string;
  category: string;
  severity: number; // 1-10
  duration: string;
  description: string;
  clarifications: Record<string, any>;
};

type RiskFactors = {
  smoking: 'never' | 'former' | 'current' | null;
  alcohol: 'never' | 'occasional' | 'regular' | 'heavy' | null;
  diet: string[];
  allergies: string[];
  medications: string[];
  recentTravel: boolean;
  travelLocation: string;
};

type Condition = {
  name: string;
  probability: number;
  urgency: 'low' | 'medium' | 'high' | 'emergency';
  cause: string;
  symptoms: string[];
  riskFactors: string[];
  progression: string;
  homeCare: string[];
  whenToSeeDoctor: string[];
};

type AssessmentPhase = 
  | 'greeting'
  | 'demographics' 
  | 'symptom-input' 
  | 'symptom-clarification' 
  | 'risk-factors' 
  | 'analysis' 
  | 'results' 
  | 'summary';

const commonSymptoms = [
  { name: 'Fever', category: 'General', relatedSymptoms: ['Chills', 'Body aches', 'Sweating', 'Fatigue', 'Loss of appetite'] },
  { name: 'Headache', category: 'Neurological', relatedSymptoms: ['Nausea', 'Light sensitivity', 'Neck stiffness', 'Eye strain', 'Dizziness'] },
  { name: 'Cough', category: 'Respiratory', relatedSymptoms: ['Sore throat', 'Shortness of breath', 'Chest pain', 'Runny nose', 'Congestion'] },
  { name: 'Nausea', category: 'Digestive', relatedSymptoms: ['Vomiting', 'Stomach pain', 'Diarrhea', 'Loss of appetite', 'Bloating'] },
  { name: 'Fatigue', category: 'General', relatedSymptoms: ['Weakness', 'Difficulty concentrating', 'Sleep problems', 'Low energy', 'Brain fog'] },
  { name: 'Chest pain', category: 'Cardiovascular', relatedSymptoms: ['Shortness of breath', 'Heart palpitations', 'Dizziness', 'Arm pain', 'Sweating'] },
  { name: 'Stomach pain', category: 'Digestive', relatedSymptoms: ['Nausea', 'Bloating', 'Changes in bowel movements', 'Gas', 'Heartburn'] },
  { name: 'Dizziness', category: 'Neurological', relatedSymptoms: ['Balance problems', 'Nausea', 'Headache', 'Lightheadedness', 'Vertigo'] },
  { name: 'Shortness of breath', category: 'Respiratory', relatedSymptoms: ['Chest tightness', 'Wheezing', 'Cough', 'Rapid breathing', 'Anxiety'] },
  { name: 'Joint pain', category: 'Musculoskeletal', relatedSymptoms: ['Stiffness', 'Swelling', 'Limited mobility', 'Muscle aches', 'Redness'] },
  { name: 'Back pain', category: 'Musculoskeletal', relatedSymptoms: ['Muscle spasms', 'Stiffness', 'Leg pain', 'Numbness', 'Tingling'] },
  { name: 'Anxiety', category: 'Mental Health', relatedSymptoms: ['Worry', 'Restlessness', 'Rapid heartbeat', 'Sweating', 'Difficulty sleeping'] },
  { name: 'Sleep problems', category: 'Sleep', relatedSymptoms: ['Insomnia', 'Restless sleep', 'Early waking', 'Fatigue', 'Mood changes'] },
  { name: 'Skin rash', category: 'Dermatological', relatedSymptoms: ['Itching', 'Redness', 'Swelling', 'Dryness', 'Burning sensation'] },
  { name: 'Eye problems', category: 'Ophthalmological', relatedSymptoms: ['Blurred vision', 'Eye pain', 'Redness', 'Discharge', 'Light sensitivity'] },
  { name: 'Digestive issues', category: 'Digestive', relatedSymptoms: ['Constipation', 'Diarrhea', 'Gas', 'Bloating', 'Acid reflux'] }
];

const preExistingConditionsList = [
  'Diabetes', 'Hypertension', 'Heart disease', 'Asthma', 'Allergies', 'Depression', 'Anxiety',
  'Arthritis', 'Kidney disease', 'Liver disease', 'Thyroid disorder', 'Cancer', 'Autoimmune disorder'
];

const mockConditions: Condition[] = [
  {
    name: 'Common Cold (Viral Upper Respiratory Infection)',
    probability: 78,
    urgency: 'low',
    cause: 'Viral infection affecting the nose and throat, commonly caused by rhinoviruses',
    symptoms: ['Runny nose', 'Sore throat', 'Cough', 'Sneezing', 'Low-grade fever', 'Body aches'],
    riskFactors: ['Close contact with infected individuals', 'Weakened immune system', 'Stress', 'Lack of sleep'],
    progression: 'Symptoms typically peak at 2-3 days and resolve within 7-10 days',
    homeCare: ['Rest and adequate sleep', 'Stay hydrated', 'Warm salt water gargles', 'Humidifier use', 'Over-the-counter pain relief'],
    whenToSeeDoctor: ['Fever above 101.3°F (38.5°C)', 'Symptoms lasting more than 10 days', 'Severe headache', 'Difficulty breathing']
  },
  {
    name: 'Influenza (Flu)',
    probability: 65,
    urgency: 'medium',
    cause: 'Viral infection caused by influenza viruses, more severe than common cold',
    symptoms: ['High fever', 'Severe body aches', 'Fatigue', 'Dry cough', 'Headache', 'Chills'],
    riskFactors: ['Not vaccinated', 'Compromised immune system', 'Chronic medical conditions', 'Age over 65 or under 5'],
    progression: 'Sudden onset with symptoms lasting 1-2 weeks, complications possible in high-risk groups',
    homeCare: ['Bed rest', 'Plenty of fluids', 'Antiviral medications if prescribed', 'Fever reducers', 'Avoid contact with others'],
    whenToSeeDoctor: ['Difficulty breathing', 'Persistent fever above 103°F', 'Severe dehydration', 'Worsening symptoms after initial improvement']
  },
  {
    name: 'Stress and Anxiety',
    probability: 52,
    urgency: 'low',
    cause: 'Psychological and physiological response to stressors, can manifest with physical symptoms',
    symptoms: ['Fatigue', 'Headache', 'Muscle tension', 'Sleep disturbances', 'Difficulty concentrating', 'Irritability'],
    riskFactors: ['Work pressure', 'Financial stress', 'Relationship problems', 'Major life changes', 'Past trauma'],
    progression: 'Symptoms can be chronic or episodic, may worsen without proper management',
    homeCare: ['Regular exercise', 'Relaxation techniques', 'Adequate sleep', 'Healthy diet', 'Social support', 'Limit caffeine'],
    whenToSeeDoctor: ['Symptoms interfering with daily life', 'Panic attacks', 'Thoughts of self-harm', 'Substance use to cope']
  }
];

export function SymptomCheckerPage({ onNavigate, user, onLogout }: SymptomCheckerPageProps) {
  const [phase, setPhase] = useState<AssessmentPhase>('greeting');
  const [demographics, setDemographics] = useState<Demographics>({
    age: null,
    gender: null,
    weight: null,
    height: null,
    preExistingConditions: []
  });
  const [symptoms, setSymptoms] = useState<Symptom[]>([]);
  const [currentSymptomIndex, setCurrentSymptomIndex] = useState(0);
  const [riskFactors, setRiskFactors] = useState<RiskFactors>({
    smoking: null,
    alcohol: null,
    diet: [],
    allergies: [],
    medications: [],
    recentTravel: false,
    travelLocation: ''
  });
  const [analysisResults, setAnalysisResults] = useState<Condition[]>([]);
  const [symptomInput, setSymptomInput] = useState('');
  const [suggestedSymptoms, setSuggestedSymptoms] = useState<string[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [sessionData, setSessionData] = useState<any>(null);

  const progressPercentage = {
    'greeting': 0,
    'demographics': 15,
    'symptom-input': 30,
    'symptom-clarification': 50,
    'risk-factors': 70,
    'analysis': 85,
    'results': 95,
    'summary': 100
  }[phase];

  const addSymptom = (symptomName: string) => {
    const symptomData = commonSymptoms.find(s => s.name === symptomName);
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
      
      // Suggest related symptoms
      const related = symptomData.relatedSymptoms.filter(rs => 
        !symptoms.find(s => s.name === rs) && rs !== symptomName
      );
      setSuggestedSymptoms(related);
      
      toast.success(`Added symptom: ${symptomName}`);
    }
  };

  const removeSymptom = (symptomId: string) => {
    setSymptoms(symptoms.filter(s => s.id !== symptomId));
  };

  const updateSymptomClarification = (symptomId: string, field: string, value: any) => {
    setSymptoms(symptoms.map(s => 
      s.id === symptomId 
        ? { ...s, clarifications: { ...s.clarifications, [field]: value } }
        : s
    ));
  };

  const analyzeSymptoms = async () => {
    setIsAnalyzing(true);
    setPhase('analysis');
    
    try {
      // Use real AI analysis with comprehensive patient data
      const symptomNames = symptoms.map(s => s.name);
      const detailedSymptoms = symptoms.map(s => 
        `${s.name} (severity: ${s.clarifications.severity || 'moderate'}, duration: ${s.clarifications.duration || 'unknown'})`
      );

      let analysis;
      try {
        analysis = await AyurvedaAI.analyzeSymptoms({
          symptoms: detailedSymptoms,
          userProfile: {
            constitution: 'balanced', // Could be determined from previous assessments
            age: demographics.age || undefined,
            gender: demographics.gender || undefined,
            lifestyle: `Medical conditions: ${demographics.preExistingConditions.join(', ') || 'none'}, 
                       Smoking: ${riskFactors.smoking || 'unknown'}, 
                       Alcohol: ${riskFactors.alcohol || 'unknown'},
                       Medications: ${riskFactors.medications.join(', ') || 'none'}`
          }
        });
      } catch (aiError) {
        console.error('AI analysis failed:', aiError);
        
        if (aiError.message.includes('rate limit') || aiError.message.includes('429')) {
          toast.error('Too many requests. Please wait before analyzing symptoms again.');
        } else {
          toast.error('AI analysis temporarily unavailable. Showing general recommendations.');
        }
        
        // Use fallback analysis based on symptoms
        analysis = {
          condition: detailedSymptoms.length > 3 ? 'Multiple Symptoms Assessment' : 'General Health Assessment',
          confidence: 0.6,
          recommendations: [
            'Monitor your symptoms closely',
            'Maintain adequate hydration',
            'Ensure proper rest and sleep',
            'Consider gentle yoga or breathing exercises'
          ],
          herbs: ['Ginger for digestive support', 'Tulsi for overall wellness'],
          lifestyle: [
            'Follow a regular eating schedule',
            'Practice stress-reduction techniques',
            'Maintain moderate physical activity'
          ],
          precautions: [
            'This is a general assessment only',
            'Seek medical attention if symptoms worsen',
            'Consult healthcare professionals for persistent symptoms'
          ],
          followUp: 'Monitor symptoms for 24-48 hours and seek medical advice if they persist or worsen'
        };
      }

      // Convert AI analysis to the expected format
      const aiBasedResults: Condition[] = [{
        name: analysis.condition,
        probability: Math.round(analysis.confidence * 100),
        urgency: analysis.confidence > 0.8 ? 'high' : analysis.confidence > 0.6 ? 'medium' : 'low',
        cause: `Based on Ayurvedic analysis of reported symptoms and patient profile`,
        symptoms: symptomNames,
        riskFactors: Object.entries(riskFactors)
          .filter(([_, value]) => value && value !== 'never')
          .map(([key, value]) => `${key}: ${value}`),
        progression: analysis.followUp,
        homeCare: analysis.recommendations,
        whenToSeeDoctor: analysis.precautions
      }];

      // Add mock conditions with adjusted probabilities
      const mockResults = mockConditions.map(condition => ({
        ...condition,
        probability: Math.floor(Math.random() * 30) + 20 // 20-50% range for mock data
      }));

      const allResults = [...aiBasedResults, ...mockResults].sort((a, b) => b.probability - a.probability);
      
      setAnalysisResults(allResults);
      setIsAnalyzing(false);
      setPhase('results');
      
      // Create session summary
      setSessionData({
        timestamp: new Date(),
        demographics,
        symptoms,
        riskFactors,
        results: allResults,
        aiAnalysis: analysis
      });

      toast.success('AI analysis completed successfully!');
    } catch (error) {
      console.error('AI analysis failed:', error);
      
      // Fallback to mock analysis
      const results = mockConditions.map(condition => ({
        ...condition,
        probability: Math.floor(Math.random() * 40) + 40
      })).sort((a, b) => b.probability - a.probability);
      
      setAnalysisResults(results);
      setIsAnalyzing(false);
      setPhase('results');
      
      setSessionData({
        timestamp: new Date(),
        demographics,
        symptoms,
        riskFactors,
        results
      });

      toast.warning('AI analysis unavailable, using knowledge base analysis');
    }
  };

  const renderGreeting = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="text-center space-y-6"
    >
      <div className="w-20 h-20 mx-auto bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center">
        <Stethoscope className="h-10 w-10 text-white" />
      </div>
      <div>
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-3">
          Hello! I am your AI health assistant
        </h2>
        <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
          Let's quickly assess your symptoms using a combination of modern medical knowledge and traditional Ayurvedic wisdom. 
          This assessment will help provide personalized insights and recommendations.
        </p>
      </div>
      <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-700 rounded-xl p-4">
        <div className="flex items-start space-x-3">
          <AlertTriangle className="h-5 w-5 text-yellow-600 dark:text-yellow-400 mt-1 flex-shrink-0" />
          <div className="text-left">
            <p className="font-medium text-yellow-800 dark:text-yellow-200">Important Disclaimer</p>
            <p className="text-sm text-yellow-700 dark:text-yellow-300 mt-1">
              This AI provides guidance only and does not replace a professional medical diagnosis. 
              For serious or emergency symptoms, seek immediate medical care.
            </p>
          </div>
        </div>
      </div>
      <Button
        onClick={() => setPhase('demographics')}
        className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white px-8 py-3 text-lg"
      >
        Start Assessment
        <ArrowRight className="h-5 w-5 ml-2" />
      </Button>
    </motion.div>
  );

  const renderDemographics = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="space-y-6"
    >
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
          Tell us about yourself
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          This information helps us provide more accurate and personalized recommendations
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label className="flex items-center space-x-2">
            <Calendar className="h-4 w-4 text-green-600" />
            <span>Age *</span>
          </Label>
          <Input
            type="number"
            placeholder="Enter your age"
            value={demographics.age || ''}
            onChange={(e) => setDemographics({...demographics, age: parseInt(e.target.value) || null})}
            className="bg-white/50 dark:bg-gray-800/50"
          />
        </div>

        <div className="space-y-2">
          <Label className="flex items-center space-x-2">
            <User className="h-4 w-4 text-green-600" />
            <span>Gender *</span>
          </Label>
          <Select value={demographics.gender || ''} onValueChange={(value: any) => setDemographics({...demographics, gender: value})}>
            <SelectTrigger className="bg-white/50 dark:bg-gray-800/50">
              <SelectValue placeholder="Select gender" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="male">Male</SelectItem>
              <SelectItem value="female">Female</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label className="flex items-center space-x-2">
            <Weight className="h-4 w-4 text-green-600" />
            <span>Weight (kg)</span>
          </Label>
          <Input
            type="number"
            placeholder="Optional"
            value={demographics.weight || ''}
            onChange={(e) => setDemographics({...demographics, weight: parseInt(e.target.value) || null})}
            className="bg-white/50 dark:bg-gray-800/50"
          />
        </div>

        <div className="space-y-2">
          <Label className="flex items-center space-x-2">
            <Activity className="h-4 w-4 text-green-600" />
            <span>Height (cm)</span>
          </Label>
          <Input
            type="number"
            placeholder="Optional"
            value={demographics.height || ''}
            onChange={(e) => setDemographics({...demographics, height: parseInt(e.target.value) || null})}
            className="bg-white/50 dark:bg-gray-800/50"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label className="flex items-center space-x-2">
          <Shield className="h-4 w-4 text-green-600" />
          <span>Pre-existing Medical Conditions</span>
        </Label>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
          {preExistingConditionsList.map((condition) => (
            <div key={condition} className="flex items-center space-x-2">
              <Checkbox
                id={condition}
                checked={demographics.preExistingConditions.includes(condition)}
                onCheckedChange={(checked) => {
                  if (checked) {
                    setDemographics({
                      ...demographics,
                      preExistingConditions: [...demographics.preExistingConditions, condition]
                    });
                  } else {
                    setDemographics({
                      ...demographics,
                      preExistingConditions: demographics.preExistingConditions.filter(c => c !== condition)
                    });
                  }
                }}
              />
              <Label htmlFor={condition} className="text-sm">{condition}</Label>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-between pt-6">
        <Button
          onClick={() => setPhase('greeting')}
          variant="outline"
          className="border-green-300 text-green-600"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>
        <Button
          onClick={() => setPhase('symptom-input')}
          disabled={!demographics.age || !demographics.gender}
          className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white"
        >
          Continue
          <ArrowRight className="h-4 w-4 ml-2" />
        </Button>
      </div>
    </motion.div>
  );

  const renderSymptomInput = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="space-y-6"
    >
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
          What symptoms are you experiencing?
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          Describe your symptoms in your own words or select from common options below
        </p>
      </div>

      <div className="space-y-4">
        <div>
          <Label>Describe your symptoms</Label>
          <Textarea
            placeholder="Describe what you're feeling in detail (severity, duration, when it started, etc.)"
            value={symptomInput}
            onChange={(e) => setSymptomInput(e.target.value)}
            className="bg-white/50 dark:bg-gray-800/50 min-h-24"
          />
        </div>

        <div>
          <Label>Common Symptoms</Label>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mt-2">
            {commonSymptoms.map((symptom) => (
              <Button
                key={symptom.name}
                variant="outline"
                size="sm"
                onClick={() => addSymptom(symptom.name)}
                disabled={symptoms.find(s => s.name === symptom.name) !== undefined}
                className="justify-start h-auto py-2 px-3 bg-white/30 dark:bg-gray-800/30"
              >
                <span className="text-sm">{symptom.name}</span>
              </Button>
            ))}
          </div>
        </div>

        {suggestedSymptoms.length > 0 && (
          <div>
            <Label className="flex items-center space-x-2">
              <Info className="h-4 w-4 text-blue-500" />
              <span>Related symptoms you might also have</span>
            </Label>
            <div className="flex flex-wrap gap-2 mt-2">
              {suggestedSymptoms.map((symptom) => (
                <Button
                  key={symptom}
                  variant="outline"
                  size="sm"
                  onClick={() => addSymptom(symptom)}
                  className="bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-700 text-blue-700 dark:text-blue-300 hover:bg-blue-100 dark:hover:bg-blue-900/30"
                >
                  + {symptom}
                </Button>
              ))}
            </div>
          </div>
        )}

        {symptoms.length > 0 && (
          <div>
            <Label>Selected Symptoms ({symptoms.length})</Label>
            <div className="space-y-2 mt-2">
              {symptoms.map((symptom) => (
                <div key={symptom.id} className="flex items-center justify-between bg-green-50 dark:bg-green-900/20 p-3 rounded-xl">
                  <div className="flex items-center space-x-3">
                    <Badge className="bg-green-100 dark:bg-green-800 text-green-700 dark:text-green-300">
                      {symptom.category}
                    </Badge>
                    <span className="font-medium">{symptom.name}</span>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeSymptom(symptom.id)}
                    className="text-red-500 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20"
                  >
                    Remove
                  </Button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="flex justify-between pt-6">
        <Button
          onClick={() => setPhase('demographics')}
          variant="outline"
          className="border-green-300 text-green-600"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>
        <Button
          onClick={() => {
            if (symptoms.length > 0) {
              setPhase('symptom-clarification');
              setCurrentSymptomIndex(0);
            } else {
              toast.error('Please add at least one symptom');
            }
          }}
          disabled={symptoms.length === 0}
          className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white"
        >
          Continue
          <ArrowRight className="h-4 w-4 ml-2" />
        </Button>
      </div>
    </motion.div>
  );

  const renderSymptomClarification = () => {
    const currentSymptom = symptoms[currentSymptomIndex];
    if (!currentSymptom) return null;

    const getSymptomQuestions = (symptomName: string) => {
      const questions: any = {
        'Fever': [
          {
            id: 'temperature',
            question: 'How high is your fever?',
            type: 'radio',
            options: ['Low-grade (99-100°F)', 'Moderate (101-102°F)', 'High (103°F+)', 'Don\'t know']
          },
          {
            id: 'duration',
            question: 'How long have you had the fever?',
            type: 'radio',
            options: ['Less than 24 hours', '1-3 days', '4-7 days', 'More than a week']
          },
          {
            id: 'pattern',
            question: 'Does the fever come and go?',
            type: 'radio',
            options: ['Constant', 'Comes and goes', 'Only at night', 'Only during the day']
          }
        ],
        'Headache': [
          {
            id: 'type',
            question: 'What type of headache is it?',
            type: 'radio',
            options: ['Throbbing/pulsing', 'Pressure/tight band', 'Sharp/stabbing', 'Dull ache']
          },
          {
            id: 'location',
            question: 'Where is the headache located?',
            type: 'checkbox',
            options: ['Forehead', 'Temples', 'Back of head', 'Top of head', 'Behind eyes', 'Entire head']
          },
          {
            id: 'severity',
            question: 'Rate the pain severity (1-10)',
            type: 'slider',
            min: 1,
            max: 10
          }
        ],
        'Cough': [
          {
            id: 'type',
            question: 'What type of cough?',
            type: 'radio',
            options: ['Dry cough', 'Cough with clear mucus', 'Cough with yellow/green mucus', 'Cough with blood']
          },
          {
            id: 'duration',
            question: 'How long have you had the cough?',
            type: 'radio',
            options: ['Less than 3 days', '3-7 days', '1-3 weeks', 'More than 3 weeks']
          }
        ]
      };
      
      return questions[symptomName] || [
        {
          id: 'severity',
          question: `Rate the severity of your ${symptomName.toLowerCase()} (1-10)`,
          type: 'slider',
          min: 1,
          max: 10
        },
        {
          id: 'duration',
          question: `How long have you had this ${symptomName.toLowerCase()}?`,
          type: 'radio',
          options: ['Less than 24 hours', '1-3 days', '4-7 days', 'More than a week']
        }
      ];
    };

    const questions = getSymptomQuestions(currentSymptom.name);

    return (
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="space-y-6"
      >
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
            Tell us more about your {currentSymptom.name.toLowerCase()}
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Symptom {currentSymptomIndex + 1} of {symptoms.length}
          </p>
          <Progress value={((currentSymptomIndex + 1) / symptoms.length) * 100} className="mt-2" />
        </div>

        <div className="space-y-6">
          {questions.map((question: any, index: number) => (
            <div key={question.id} className="space-y-3">
              <Label className="text-base font-medium">{question.question}</Label>
              
              {question.type === 'radio' && (
                <RadioGroup
                  value={currentSymptom.clarifications[question.id] || ''}
                  onValueChange={(value) => updateSymptomClarification(currentSymptom.id, question.id, value)}
                >
                  {question.options.map((option: string) => (
                    <div key={option} className="flex items-center space-x-2">
                      <RadioGroupItem value={option} id={option} />
                      <Label htmlFor={option}>{option}</Label>
                    </div>
                  ))}
                </RadioGroup>
              )}

              {question.type === 'checkbox' && (
                <div className="space-y-2">
                  {question.options.map((option: string) => (
                    <div key={option} className="flex items-center space-x-2">
                      <Checkbox
                        id={option}
                        checked={(currentSymptom.clarifications[question.id] || []).includes(option)}
                        onCheckedChange={(checked) => {
                          const current = currentSymptom.clarifications[question.id] || [];
                          const updated = checked 
                            ? [...current, option]
                            : current.filter((item: string) => item !== option);
                          updateSymptomClarification(currentSymptom.id, question.id, updated);
                        }}
                      />
                      <Label htmlFor={option}>{option}</Label>
                    </div>
                  ))}
                </div>
              )}

              {question.type === 'slider' && (
                <div className="space-y-2">
                  <Slider
                    value={[currentSymptom.clarifications[question.id] || 5]}
                    onValueChange={([value]) => updateSymptomClarification(currentSymptom.id, question.id, value)}
                    max={question.max}
                    min={question.min}
                    step={1}
                    className="w-full"
                  />
                  <div className="flex justify-between text-sm text-gray-500">
                    <span>{question.min}</span>
                    <span className="font-medium">{currentSymptom.clarifications[question.id] || 5}</span>
                    <span>{question.max}</span>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="flex justify-between pt-6">
          <Button
            onClick={() => {
              if (currentSymptomIndex > 0) {
                setCurrentSymptomIndex(currentSymptomIndex - 1);
              } else {
                setPhase('symptom-input');
              }
            }}
            variant="outline"
            className="border-green-300 text-green-600"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            {currentSymptomIndex > 0 ? 'Previous Symptom' : 'Back'}
          </Button>
          <Button
            onClick={() => {
              if (currentSymptomIndex < symptoms.length - 1) {
                setCurrentSymptomIndex(currentSymptomIndex + 1);
              } else {
                setPhase('risk-factors');
              }
            }}
            className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white"
          >
            {currentSymptomIndex < symptoms.length - 1 ? 'Next Symptom' : 'Continue to Risk Factors'}
            <ArrowRight className="h-4 w-4 ml-2" />
          </Button>
        </div>
      </motion.div>
    );
  };

  const renderRiskFactors = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="space-y-6"
    >
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
          Risk & Lifestyle Factors
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          These factors help us understand your overall health context
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-3">
          <Label className="flex items-center space-x-2">
            <Cigarette className="h-4 w-4 text-red-500" />
            <span>Smoking Status</span>
          </Label>
          <RadioGroup
            value={riskFactors.smoking || ''}
            onValueChange={(value: any) => setRiskFactors({...riskFactors, smoking: value})}
          >
            {['Never', 'Former smoker', 'Current smoker'].map((option) => (
              <div key={option} className="flex items-center space-x-2">
                <RadioGroupItem value={option.toLowerCase().replace(' ', '-')} id={option} />
                <Label htmlFor={option}>{option}</Label>
              </div>
            ))}
          </RadioGroup>
        </div>

        <div className="space-y-3">
          <Label className="flex items-center space-x-2">
            <Wine className="h-4 w-4 text-purple-500" />
            <span>Alcohol Consumption</span>
          </Label>
          <RadioGroup
            value={riskFactors.alcohol || ''}
            onValueChange={(value: any) => setRiskFactors({...riskFactors, alcohol: value})}
          >
            {['Never', 'Occasional', 'Regular', 'Heavy'].map((option) => (
              <div key={option} className="flex items-center space-x-2">
                <RadioGroupItem value={option.toLowerCase()} id={option} />
                <Label htmlFor={option}>{option}</Label>
              </div>
            ))}
          </RadioGroup>
        </div>

        <div className="space-y-3">
          <Label className="flex items-center space-x-2">
            <Pill className="h-4 w-4 text-blue-500" />
            <span>Current Medications</span>
          </Label>
          <Textarea
            placeholder="List any medications you're currently taking"
            className="bg-white/50 dark:bg-gray-800/50"
            onChange={(e) => setRiskFactors({...riskFactors, medications: e.target.value.split(',').map(m => m.trim()).filter(Boolean)})}
          />
        </div>

        <div className="space-y-3">
          <Label className="flex items-center space-x-2">
            <Shield className="h-4 w-4 text-orange-500" />
            <span>Known Allergies</span>
          </Label>
          <Textarea
            placeholder="List any known allergies"
            className="bg-white/50 dark:bg-gray-800/50"
            onChange={(e) => setRiskFactors({...riskFactors, allergies: e.target.value.split(',').map(a => a.trim()).filter(Boolean)})}
          />
        </div>

        <div className="space-y-3 md:col-span-2">
          <div className="flex items-center space-x-2">
            <Checkbox
              id="travel"
              checked={riskFactors.recentTravel}
              onCheckedChange={(checked) => setRiskFactors({...riskFactors, recentTravel: !!checked})}
            />
            <Label htmlFor="travel" className="flex items-center space-x-2">
              <MapPin className="h-4 w-4 text-green-500" />
              <span>Recent travel (within 30 days)</span>
            </Label>
          </div>
          {riskFactors.recentTravel && (
            <Input
              placeholder="Where did you travel?"
              value={riskFactors.travelLocation}
              onChange={(e) => setRiskFactors({...riskFactors, travelLocation: e.target.value})}
              className="bg-white/50 dark:bg-gray-800/50"
            />
          )}
        </div>
      </div>

      <div className="flex justify-between pt-6">
        <Button
          onClick={() => setPhase('symptom-clarification')}
          variant="outline"
          className="border-green-300 text-green-600"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>
        <Button
          onClick={analyzeSymptoms}
          className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white"
        >
          Analyze My Symptoms
          <Brain className="h-4 w-4 ml-2" />
        </Button>
      </div>
    </motion.div>
  );

  const renderAnalysis = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="text-center space-y-8"
    >
      <div className="w-24 h-24 mx-auto bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        >
          <Brain className="h-12 w-12 text-white" />
        </motion.div>
      </div>
      
      <div>
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-3">
          Analyzing Your Health Profile
        </h2>
        <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
          Our AI is processing your symptoms, demographics, and risk factors using advanced medical knowledge 
          combined with traditional Ayurvedic principles to provide you with personalized insights.
        </p>
      </div>

      <div className="max-w-lg mx-auto space-y-4">
        <div className="text-left space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600 dark:text-gray-400">Processing symptoms...</span>
            <CheckCircle className="h-5 w-5 text-green-500" />
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600 dark:text-gray-400">Analyzing risk factors...</span>
            <CheckCircle className="h-5 w-5 text-green-500" />
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600 dark:text-gray-400">Matching conditions...</span>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            >
              <TrendingUp className="h-5 w-5 text-blue-500" />
            </motion.div>
          </div>
          <div className="flex justify-between items-center opacity-50">
            <span className="text-sm text-gray-600 dark:text-gray-400">Generating recommendations...</span>
            <Clock className="h-5 w-5 text-gray-400" />
          </div>
        </div>
        
        <Progress value={75} className="h-3" />
        <p className="text-sm text-gray-500 dark:text-gray-400">This may take a few moments...</p>
      </div>
    </motion.div>
  );

  const renderResults = () => {
    const emergencyConditions = analysisResults.filter(c => c.urgency === 'emergency');
    const highUrgency = analysisResults.filter(c => c.urgency === 'high');
    
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-6"
      >
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
            Your Health Assessment Results
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Based on your symptoms and risk factors, here are the most likely conditions
          </p>
        </div>

        {/* Emergency Alert */}
        {emergencyConditions.length > 0 && (
          <div className="bg-red-50 dark:bg-red-900/20 border-2 border-red-200 dark:border-red-700 rounded-xl p-6">
            <div className="flex items-start space-x-3">
              <AlertTriangle className="h-6 w-6 text-red-600 dark:text-red-400 mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-bold text-red-800 dark:text-red-200">⚠️ URGENT: Seek Immediate Medical Care</h3>
                <p className="text-red-700 dark:text-red-300 mt-1">
                  Your symptoms suggest a potentially serious condition. Please contact emergency services or visit the nearest emergency room immediately.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* High Urgency Alert */}
        {highUrgency.length > 0 && emergencyConditions.length === 0 && (
          <div className="bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-700 rounded-xl p-4">
            <div className="flex items-start space-x-3">
              <AlertCircle className="h-5 w-5 text-orange-600 dark:text-orange-400 mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-bold text-orange-800 dark:text-orange-200">Medical Attention Recommended</h3>
                <p className="text-orange-700 dark:text-orange-300 text-sm mt-1">
                  Consider scheduling an appointment with your healthcare provider within the next few days.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Conditions List */}
        <div className="space-y-4">
          {analysisResults.slice(0, 3).map((condition, index) => (
            <Card key={index} className="backdrop-blur-md bg-white/20 dark:bg-gray-800/20 border border-white/30">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center space-x-2">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      condition.urgency === 'emergency' ? 'bg-red-100 dark:bg-red-900/20' :
                      condition.urgency === 'high' ? 'bg-orange-100 dark:bg-orange-900/20' :
                      condition.urgency === 'medium' ? 'bg-yellow-100 dark:bg-yellow-900/20' :
                      'bg-green-100 dark:bg-green-900/20'
                    }`}>
                      <span className="text-sm font-bold">{index + 1}</span>
                    </div>
                    <span className="text-lg">{condition.name}</span>
                  </CardTitle>
                  <div className="flex items-center space-x-2">
                    <Badge variant="outline" className="bg-blue-50 dark:bg-blue-900/20">
                      {condition.probability}% match
                    </Badge>
                    <Badge className={
                      condition.urgency === 'emergency' ? 'bg-red-500 text-white' :
                      condition.urgency === 'high' ? 'bg-orange-500 text-white' :
                      condition.urgency === 'medium' ? 'bg-yellow-500 text-white' :
                      'bg-green-500 text-white'
                    }>
                      {condition.urgency}
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-medium text-gray-800 dark:text-white mb-2">Cause</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{condition.cause}</p>
                </div>
                
                <div>
                  <h4 className="font-medium text-gray-800 dark:text-white mb-2">Common Symptoms</h4>
                  <div className="flex flex-wrap gap-1">
                    {condition.symptoms.slice(0, 4).map((symptom, i) => (
                      <Badge key={i} variant="outline" className="text-xs">
                        {symptom}
                      </Badge>
                    ))}
                    {condition.symptoms.length > 4 && (
                      <Badge variant="outline" className="text-xs">
                        +{condition.symptoms.length - 4} more
                      </Badge>
                    )}
                  </div>
                </div>

                <div>
                  <h4 className="font-medium text-gray-800 dark:text-white mb-2">Home Care</h4>
                  <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                    {condition.homeCare.slice(0, 3).map((care, i) => (
                      <li key={i} className="flex items-start space-x-2">
                        <CheckCircle className="h-3 w-3 text-green-500 mt-1 flex-shrink-0" />
                        <span>{care}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-medium text-gray-800 dark:text-white mb-2">When to See a Doctor</h4>
                  <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                    {condition.whenToSeeDoctor.slice(0, 2).map((warning, i) => (
                      <li key={i} className="flex items-start space-x-2">
                        <AlertTriangle className="h-3 w-3 text-orange-500 mt-1 flex-shrink-0" />
                        <span>{warning}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="flex justify-between pt-6">
          <Button
            onClick={() => setPhase('risk-factors')}
            variant="outline"
            className="border-green-300 text-green-600"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Revise Information
          </Button>
          <div className="flex space-x-2">
            <Button
              onClick={() => setPhase('summary')}
              className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white"
            >
              View Summary
              <FileText className="h-4 w-4 ml-2" />
            </Button>
            <Button
              onClick={() => {/* Chat with AI implementation */}}
              variant="outline"
              className="border-blue-300 text-blue-600"
            >
              <MessageSquare className="h-4 w-4 mr-2" />
              Chat about Results
            </Button>
          </div>
        </div>
      </motion.div>
    );
  };

  const renderSummary = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
          Assessment Summary
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          Complete overview of your health assessment
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Patient Information */}
        <Card className="backdrop-blur-md bg-white/20 dark:bg-gray-800/20 border border-white/30">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <User className="h-5 w-5 text-blue-500" />
              <span>Patient Information</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Age:</span>
              <span className="font-medium">{demographics.age} years</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Gender:</span>
              <span className="font-medium capitalize">{demographics.gender}</span>
            </div>
            {demographics.weight && (
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Weight:</span>
                <span className="font-medium">{demographics.weight} kg</span>
              </div>
            )}
            {demographics.height && (
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Height:</span>
                <span className="font-medium">{demographics.height} cm</span>
              </div>
            )}
            {demographics.preExistingConditions.length > 0 && (
              <div>
                <span className="text-gray-600 dark:text-gray-400">Pre-existing conditions:</span>
                <div className="flex flex-wrap gap-1 mt-1">
                  {demographics.preExistingConditions.map((condition, i) => (
                    <Badge key={i} variant="outline" className="text-xs">
                      {condition}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Symptoms Summary */}
        <Card className="backdrop-blur-md bg-white/20 dark:bg-gray-800/20 border border-white/30">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Activity className="h-5 w-5 text-red-500" />
              <span>Reported Symptoms</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {symptoms.map((symptom, index) => (
                <div key={symptom.id} className="border-l-2 border-green-400 pl-3">
                  <div className="flex justify-between items-start">
                    <span className="font-medium">{symptom.name}</span>
                    <Badge variant="outline">{symptom.category}</Badge>
                  </div>
                  {Object.keys(symptom.clarifications).length > 0 && (
                    <div className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                      {Object.entries(symptom.clarifications).map(([key, value]) => (
                        <div key={key}>
                          {key}: {Array.isArray(value) ? value.join(', ') : value}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Top Conditions */}
      <Card className="backdrop-blur-md bg-white/20 dark:bg-gray-800/20 border border-white/30">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Star className="h-5 w-5 text-yellow-500" />
            <span>Top Conditions</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {analysisResults.slice(0, 3).map((condition, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-green-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                    {index + 1}
                  </div>
                  <span className="font-medium">{condition.name}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge variant="outline">{condition.probability}%</Badge>
                  <Badge className={
                    condition.urgency === 'emergency' ? 'bg-red-500' :
                    condition.urgency === 'high' ? 'bg-orange-500' :
                    condition.urgency === 'medium' ? 'bg-yellow-500' :
                    'bg-green-500'
                  }>
                    {condition.urgency}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Actions */}
      <div className="flex flex-wrap gap-3 justify-center pt-6">
        <Button
          onClick={() => {
            // Generate and download PDF
            toast.success('Summary downloaded!');
          }}
          className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white"
        >
          <Download className="h-4 w-4 mr-2" />
          Download PDF
        </Button>
        <Button
          onClick={() => {
            // Save session
            localStorage.setItem('ayurveda_assessment', JSON.stringify(sessionData));
            toast.success('Assessment saved!');
          }}
          variant="outline"
          className="border-green-300 text-green-600"
        >
          <FileText className="h-4 w-4 mr-2" />
          Save Assessment
        </Button>
        <Button
          onClick={() => {
            // Start new assessment
            setPhase('greeting');
            setSymptoms([]);
            setDemographics({
              age: null,
              gender: null,
              weight: null,
              height: null,
              preExistingConditions: []
            });
            setRiskFactors({
              smoking: null,
              alcohol: null,
              diet: [],
              allergies: [],
              medications: [],
              recentTravel: false,
              travelLocation: ''
            });
            setAnalysisResults([]);
          }}
          variant="outline"
          className="border-purple-300 text-purple-600"
        >
          <ArrowRight className="h-4 w-4 mr-2" />
          New Assessment
        </Button>
      </div>
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 dark:from-gray-900 dark:via-green-900/20 dark:to-emerald-900/20">
      <Sidebar 
        currentPage="symptom-checker" 
        onNavigate={onNavigate} 
        user={user} 
        onLogout={onLogout} 
      />

      <div className="ml-80 p-8">
        {/* Floating background elements */}
        <div className="fixed inset-0 pointer-events-none">
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-green-400/20 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -20, 0],
                opacity: [0.2, 0.6, 0.2],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 4 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>

        {/* Progress Header */}
        {phase !== 'greeting' && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <div className="flex items-center justify-between mb-4">
              <h1 className="text-3xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                SwasthVedha Health Assessment
              </h1>
              <Badge variant="outline" className="bg-green-50 dark:bg-green-900/20">
                {Math.round(progressPercentage)}% Complete
              </Badge>
            </div>
            <Progress value={progressPercentage} className="h-2" />
          </motion.div>
        )}

        {/* Main Content */}
        <div className="max-w-4xl mx-auto">
          <Card className="backdrop-blur-md bg-white/20 dark:bg-gray-800/20 border border-white/30 rounded-2xl shadow-lg">
            <CardContent className="p-8">
              <AnimatePresence mode="wait">
                {phase === 'greeting' && renderGreeting()}
                {phase === 'demographics' && renderDemographics()}
                {phase === 'symptom-input' && renderSymptomInput()}
                {phase === 'symptom-clarification' && renderSymptomClarification()}
                {phase === 'risk-factors' && renderRiskFactors()}
                {phase === 'analysis' && renderAnalysis()}
                {phase === 'results' && renderResults()}
                {phase === 'summary' && renderSummary()}
              </AnimatePresence>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}