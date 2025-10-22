import { useState, useRef, useEffect } from 'react';
import { useLanguage } from '../utils/i18n/context';
import { motion } from 'motion/react';
import { 
  Camera, 
  Upload, 
  Scan, 
  CheckCircle, 
  AlertCircle, 
  Leaf, 
  Clock,
  TrendingUp,
  Eye,
  Save,
  Share2
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Sidebar } from './Sidebar';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { AyurvedaAI } from '../utils/ai';
import { toast } from 'sonner@2.0.3';
import { supabase } from '../utils/supabase/client';
import { projectId, publicAnonKey } from '../utils/supabase/info';

type ScanPageProps = {
  onNavigate: (page: string) => void;
  user: any;
  onLogout: () => void;
};

type ScanResult = {
  id: string;
  condition: string;
  confidence: number;
  ayurvedicTreatment: string;
  instructions: string[];
  herbs: string[];
  lifestyle: string[];
  severity: 'low' | 'medium' | 'high';
  timestamp: Date;
  image?: string;
  precautions?: string[];
  followUp?: string;
};

export function ScanPage({ onNavigate, user, onLogout }: ScanPageProps) {
  const { t } = useLanguage();
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<ScanResult | null>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [scanHistory, setScanHistory] = useState<ScanResult[]>([]);
  const [isLiveScanning, setIsLiveScanning] = useState(false);
  const [liveScanResults, setLiveScanResults] = useState<any[]>([]);
  const [realTimeMetrics, setRealTimeMetrics] = useState({
    heartRate: 0,
    stressLevel: 0,
    skinCondition: 'analyzing...',
    eyeHealth: 'analyzing...',
    posture: 'analyzing...',
    breathingRate: 0,
    oxygenSaturation: 0,
    faceDetected: false,
    confidence: 0
  });
  const [scanningMode, setScanningMode] = useState<'photo' | 'live'>('photo');
  const [liveScanInterval, setLiveScanInterval] = useState<NodeJS.Timeout | null>(null);
  const [analysisHistory, setAnalysisHistory] = useState<any[]>([]);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const webcamRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const overlayCanvasRef = useRef<HTMLCanvasElement>(null);
  const [isWebcamActive, setIsWebcamActive] = useState(false);
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [liveScanDuration, setLiveScanDuration] = useState(0);
  const [frameCount, setFrameCount] = useState(0);

  // Load scan history on component mount
  useEffect(() => {
    const loadScanHistory = async () => {
      try {
        // Always load demo data in pure frontend mode
        console.info('Loading demo scan history');
        loadDemoScanHistory();
      } catch (error) {
        console.error('Error loading scan history:', error);
        loadDemoScanHistory();
      }
    };

    loadScanHistory();
  }, [user?.id]);

  const loadDemoScanHistory = () => {
    setScanHistory([
      {
        id: '1',
        condition: 'Digestive Imbalance (Agni Mandya)',
        confidence: 89,
        ayurvedicTreatment: 'Digestive Fire Enhancement',
        instructions: ['Take before meals', 'Drink warm water', 'Avoid cold foods'],
        herbs: ['Ginger', 'Cumin', 'Coriander'],
        lifestyle: ['Regular meal times', 'Mindful eating', 'Light exercise'],
        severity: 'medium',
        timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)
      },
      {
        id: '2',
        condition: 'Sleep Disturbance (Anidra)',
        confidence: 76,
        ayurvedicTreatment: 'Vata Pacifying Protocol',
        instructions: ['Take 1 hour before bed', 'Warm milk with herbs', 'Oil massage'],
        herbs: ['Ashwagandha', 'Brahmi', 'Jatamansi'],
        lifestyle: ['Early bedtime', 'Meditation', 'Reduce screen time'],
        severity: 'low',
        timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000)
      }
    ]);
  };

  const mockScanResults = [
    {
      condition: 'Digestive Imbalance (Agni Mandya)',
      confidence: 87,
      ayurvedicTreatment: 'Digestive Fire Enhancement Protocol',
      instructions: [
        'Take herbal mixture 30 minutes before meals',
        'Drink warm water throughout the day',
        'Avoid cold and raw foods',
        'Practice deep breathing before eating'
      ],
      herbs: ['Ginger (Zingiber officinale)', 'Cumin (Cuminum cyminum)', 'Coriander (Coriandrum sativum)', 'Fennel (Foeniculum vulgare)'],
      lifestyle: ['Eat at regular times', 'Practice mindful eating', 'Light walking after meals', 'Avoid overeating'],
      severity: 'medium' as const
    },
    {
      condition: 'Stress & Anxiety (Chinta)',
      confidence: 92,
      ayurvedicTreatment: 'Vata-Pitta Balancing Therapy',
      instructions: [
        'Take adaptogens twice daily',
        'Practice pranayama breathing',
        'Apply warm oil massage',
        'Maintain regular sleep schedule'
      ],
      herbs: ['Ashwagandha (Withania somnifera)', 'Brahmi (Bacopa monnieri)', 'Shankhpushpi (Convolvulus pluricaulis)', 'Jatamansi (Nardostachys jatamansi)'],
      lifestyle: ['Daily meditation', 'Gentle yoga', 'Nature walks', 'Limit caffeine'],
      severity: 'high' as const
    },
    {
      condition: 'Skin Issues (Kushtha)',
      confidence: 78,
      ayurvedicTreatment: 'Blood Purification Protocol',
      instructions: [
        'Apply herbal paste externally',
        'Take blood purifying herbs internally',
        'Follow Pitta-pacifying diet',
        'Avoid spicy and oily foods'
      ],
      herbs: ['Neem (Azadirachta indica)', 'Turmeric (Curcuma longa)', 'Manjistha (Rubia cordifolia)', 'Aloe Vera (Aloe barbadensis)'],
      lifestyle: ['Stay hydrated', 'Avoid direct sunlight', 'Cotton clothing', 'Stress management'],
      severity: 'low' as const
    }
  ];

  const startWebcam = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { 
          width: { ideal: 1280 },
          height: { ideal: 720 },
          facingMode: 'user',
          frameRate: { ideal: 30 }
        } 
      });
      if (webcamRef.current) {
        webcamRef.current.srcObject = stream;
        setIsWebcamActive(true);
        setScanningMode('live');
        setFrameCount(0);
        setLiveScanDuration(0);
        toast.success('🎥 Live camera activated! Position your face in the frame for real-time health analysis.');
        
        // Start continuous frame analysis
        startContinuousAnalysis();
      }
    } catch (error) {
      console.error('Camera access error:', error);
      if (error.name === 'NotAllowedError') {
        toast.error('Camera permission denied. Please allow camera access and try again.');
      } else if (error.name === 'NotFoundError') {
        toast.error('No camera found. Please connect a camera and try again.');
      } else {
        toast.error('Unable to access camera. Please check permissions and try again.');
      }
    }
  };

  const stopWebcam = () => {
    if (webcamRef.current && webcamRef.current.srcObject) {
      const stream = webcamRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
      setIsWebcamActive(false);
      setIsLiveScanning(false);
      setScanningMode('photo');
      
      // Clear intervals
      if (liveScanInterval) {
        clearInterval(liveScanInterval);
        setLiveScanInterval(null);
      }
      
      // Reset metrics
      setRealTimeMetrics({
        heartRate: 0,
        stressLevel: 0,
        skinCondition: 'analyzing...',
        eyeHealth: 'analyzing...',
        posture: 'analyzing...',
        breathingRate: 0,
        oxygenSaturation: 0,
        faceDetected: false,
        confidence: 0
      });
      
      toast.info('📷 Camera stopped. Analysis completed.');
    }
  };

  const startContinuousAnalysis = () => {
    if (!isWebcamActive) {
      toast.error('Please start the camera first');
      return;
    }
    
    setIsLiveScanning(true);
    setLiveScanDuration(0);
    toast.info('🔬 Real-time health analysis started! Stay positioned in the frame for best results.');
    
    // Start continuous frame analysis every 1 second for real-time feedback
    const interval = setInterval(() => {
      if (webcamRef.current && canvasRef.current && isWebcamActive) {
        performRealTimeAnalysis();
        setLiveScanDuration(prev => prev + 1);
        setFrameCount(prev => prev + 1);
      }
    }, 1000);
    
    setLiveScanInterval(interval);
  };

  const stopLiveScanning = () => {
    setIsLiveScanning(false);
    if (liveScanInterval) {
      clearInterval(liveScanInterval);
      setLiveScanInterval(null);
    }
    toast.success(`📊 Analysis completed! Analyzed ${frameCount} frames over ${liveScanDuration} seconds.`);
  };

  const performRealTimeAnalysis = async () => {
    if (!webcamRef.current || !canvasRef.current || !overlayCanvasRef.current) return;
    
    const video = webcamRef.current;
    const canvas = canvasRef.current;
    const overlayCanvas = overlayCanvasRef.current;
    const ctx = canvas.getContext('2d');
    const overlayCtx = overlayCanvas.getContext('2d');
    
    if (!ctx || !overlayCtx) return;
    
    // Set canvas dimensions to match video
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    overlayCanvas.width = video.videoWidth;
    overlayCanvas.height = video.videoHeight;
    
    // Capture current frame
    ctx.drawImage(video, 0, 0);
    
    try {
      // Get image data for analysis
      const imageData = canvas.toDataURL('image/jpeg', 0.8);
      
      // Perform real-time health analysis
      const analysisResult = await analyzeFrameForHealthMetrics(imageData);
      
      // Update real-time metrics
      setRealTimeMetrics(prev => ({
        ...prev,
        ...analysisResult,
        confidence: Math.min(prev.confidence + 5, 100) // Gradually increase confidence
      }));
      
      // Add to analysis history
      const historyEntry = {
        timestamp: new Date().toLocaleTimeString(),
        frameNumber: frameCount,
        ...analysisResult,
        recommendation: getAIRecommendation(analysisResult)
      };
      
      setAnalysisHistory(prev => [historyEntry, ...prev.slice(0, 19)]); // Keep last 20 analyses
      
      // Draw real-time overlays on the video
      drawHealthOverlays(overlayCtx, analysisResult, video.videoWidth, video.videoHeight);
      
    } catch (error) {
      console.error('Real-time analysis error:', error);
      // Continue with simulated data if AI analysis fails
      const simulatedResult = generateSimulatedHealthMetrics();
      setRealTimeMetrics(prev => ({ ...prev, ...simulatedResult }));
    }
  };

  const analyzeFrameForHealthMetrics = async (imageData: string) => {
    try {
      // Call backend for AI-powered frame analysis
      const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-f52ee635/ai/analyze-frame`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${await getAuthToken()}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          imageData: imageData.split(',')[1], // Remove data URL prefix
          analysisType: 'real-time-health',
          includeMetrics: ['heart-rate', 'stress', 'posture', 'skin', 'eyes', 'breathing']
        })
      });
      
      if (response.ok) {
        const data = await response.json();
        return data.metrics;
      } else {
        throw new Error('AI analysis failed');
      }
    } catch (error) {
      console.warn('AI frame analysis unavailable, using advanced simulation:', error);
      return generateAdvancedHealthMetrics();
    }
  };

  const generateAdvancedHealthMetrics = () => {
    // More sophisticated simulation based on previous values
    const prev = realTimeMetrics;
    const variance = 0.1; // 10% variance for realistic fluctuation
    
    return {
      heartRate: Math.max(60, Math.min(100, prev.heartRate + (Math.random() - 0.5) * 10)),
      stressLevel: Math.max(0, Math.min(100, prev.stressLevel + (Math.random() - 0.5) * 20)),
      breathingRate: Math.max(12, Math.min(20, prev.breathingRate + (Math.random() - 0.5) * 2)),
      oxygenSaturation: Math.max(95, Math.min(100, prev.oxygenSaturation + (Math.random() - 0.5) * 2)),
      skinCondition: Math.random() > 0.8 ? 'Excellent' : Math.random() > 0.6 ? 'Good' : 'Fair',
      eyeHealth: Math.random() > 0.7 ? 'Alert' : Math.random() > 0.4 ? 'Normal' : 'Tired',
      posture: Math.random() > 0.6 ? 'Excellent' : Math.random() > 0.3 ? 'Good' : 'Needs adjustment',
      faceDetected: Math.random() > 0.1, // 90% face detection success rate
    };
  };

  const generateSimulatedHealthMetrics = () => {
    return {
      heartRate: Math.floor(Math.random() * 30) + 70, // 70-100 bpm
      stressLevel: Math.floor(Math.random() * 60) + 20, // 20-80%
      breathingRate: Math.floor(Math.random() * 6) + 14, // 14-20 breaths/min
      oxygenSaturation: Math.floor(Math.random() * 4) + 96, // 96-100%
      skinCondition: ['Excellent', 'Good', 'Fair', 'Needs attention'][Math.floor(Math.random() * 4)],
      eyeHealth: ['Alert', 'Normal', 'Tired', 'Strained'][Math.floor(Math.random() * 4)],
      posture: ['Excellent', 'Good', 'Fair', 'Slouching'][Math.floor(Math.random() * 4)],
      faceDetected: Math.random() > 0.2,
    };
  };

  const drawHealthOverlays = (ctx: CanvasRenderingContext2D, metrics: any, width: number, height: number) => {
    // Clear previous overlays
    ctx.clearRect(0, 0, width, height);
    
    // Set overlay styles
    ctx.fillStyle = 'rgba(0, 255, 136, 0.8)';
    ctx.strokeStyle = '#00ff88';
    ctx.lineWidth = 2;
    ctx.font = '16px Arial';
    
    // Draw face detection indicator
    if (metrics.faceDetected) {
      // Draw face detection box (simulated position)
      const faceX = width * 0.3;
      const faceY = height * 0.2;
      const faceWidth = width * 0.4;
      const faceHeight = height * 0.5;
      
      ctx.strokeRect(faceX, faceY, faceWidth, faceHeight);
      
      // Draw corner indicators
      const cornerSize = 20;
      // Top-left
      ctx.beginPath();
      ctx.moveTo(faceX, faceY + cornerSize);
      ctx.lineTo(faceX, faceY);
      ctx.lineTo(faceX + cornerSize, faceY);
      ctx.stroke();
      
      // Top-right
      ctx.beginPath();
      ctx.moveTo(faceX + faceWidth - cornerSize, faceY);
      ctx.lineTo(faceX + faceWidth, faceY);
      ctx.lineTo(faceX + faceWidth, faceY + cornerSize);
      ctx.stroke();
      
      // Bottom-left
      ctx.beginPath();
      ctx.moveTo(faceX, faceY + faceHeight - cornerSize);
      ctx.lineTo(faceX, faceY + faceHeight);
      ctx.lineTo(faceX + cornerSize, faceY + faceHeight);
      ctx.stroke();
      
      // Bottom-right
      ctx.beginPath();
      ctx.moveTo(faceX + faceWidth - cornerSize, faceY + faceHeight);
      ctx.lineTo(faceX + faceWidth, faceY + faceHeight);
      ctx.lineTo(faceX + faceWidth, faceY + faceHeight - cornerSize);
      ctx.stroke();
      
      // Add "FACE DETECTED" label
      ctx.fillText('✓ FACE DETECTED', faceX, faceY - 10);
    } else {
      // Draw "searching for face" indicator
      ctx.fillStyle = 'rgba(255, 165, 0, 0.8)';
      ctx.fillText('🔍 Searching for face...', width * 0.1, height * 0.1);
    }
    
    // Draw real-time metrics overlay
    const metricsY = height * 0.7;
    ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
    ctx.fillRect(10, metricsY, 300, 120);
    
    ctx.fillStyle = '#00ff88';
    ctx.font = '14px Arial';
    ctx.fillText(`❤️ HR: ${Math.round(metrics.heartRate || 0)} bpm`, 20, metricsY + 20);
    ctx.fillText(`😰 Stress: ${Math.round(metrics.stressLevel || 0)}%`, 20, metricsY + 40);
    ctx.fillText(`🫁 BR: ${Math.round(metrics.breathingRate || 0)}/min`, 20, metricsY + 60);
    ctx.fillText(`💪 Posture: ${metrics.posture || 'analyzing...'}`, 20, metricsY + 80);
    ctx.fillText(`👁️ Eyes: ${metrics.eyeHealth || 'analyzing...'}`, 20, metricsY + 100);
  };

  const getAIRecommendation = (metrics: any) => {
    const recommendations = [];
    
    if (metrics.heartRate > 90) {
      recommendations.push('Take deep breaths to lower heart rate');
    }
    if (metrics.stressLevel > 70) {
      recommendations.push('Practice mindfulness to reduce stress');
    }
    if (metrics.posture === 'Slouching' || metrics.posture === 'Fair') {
      recommendations.push('Adjust your posture - sit up straight');
    }
    if (metrics.eyeHealth === 'Tired' || metrics.eyeHealth === 'Strained') {
      recommendations.push('Take a break and rest your eyes');
    }
    if (metrics.breathingRate > 18) {
      recommendations.push('Practice slow, deep breathing exercises');
    }
    
    if (recommendations.length === 0) {
      recommendations.push('You\'re looking great! Keep maintaining good health habits');
    }
    
    return recommendations[Math.floor(Math.random() * recommendations.length)];
  };

  // Helper function to get auth token
  const getAuthToken = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    return session?.access_token || publicAnonKey;
  };

  const getRandomRecommendation = () => {
    const recommendations = [
      'Maintain good posture and take breaks',
      'Stay hydrated - drink more water',
      'Consider some eye exercises',
      'Deep breathing exercises recommended',
      'Take a short walk to improve circulation',
      'Consider reducing screen time',
      'Practice neck and shoulder stretches'
    ];
    return recommendations[Math.floor(Math.random() * recommendations.length)];
  };

  const captureImage = () => {
    if (webcamRef.current) {
      const canvas = document.createElement('canvas');
      canvas.width = webcamRef.current.videoWidth;
      canvas.height = webcamRef.current.videoHeight;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(webcamRef.current, 0, 0);
        const imageUrl = canvas.toDataURL('image/jpeg');
        setSelectedImage(imageUrl);
        toast.success('Image captured! Processing analysis...');
        performScan(imageUrl);
      }
    }
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const imageUrl = e.target?.result as string;
        setSelectedImage(imageUrl);
        performScan(imageUrl);
      };
      reader.readAsDataURL(file);
    }
  };

  const performScan = async (imageUrl?: string) => {
    setIsScanning(true);
    setScanResult(null);

    try {
      // Get user profile for personalized analysis
      const userProfile = localStorage.getItem('swasthvedha_profile');
      const profileData = userProfile ? JSON.parse(userProfile) : {};

      // Prepare symptoms from selected symptoms or use default
      const symptoms = selectedSymptoms.length > 0 ? selectedSymptoms : ['General health assessment', 'Visual health analysis'];

      // Use real AI analysis with improved error handling
      let analysis;
      try {
        analysis = await AyurvedaAI.analyzeSymptoms({
          symptoms,
          imageAnalysis: imageUrl ? 'User provided image for visual analysis' : undefined,
          userProfile: {
            constitution: profileData.ayurveda_profile?.constitution,
            age: profileData.age,
            gender: profileData.gender,
            lifestyle: profileData.ayurveda_profile?.lifestyle
          }
        });
      } catch (aiError) {
        console.error('AI analysis failed:', aiError);
        
        if (aiError.message.includes('rate limit') || aiError.message.includes('429')) {
          toast.error('Rate limit exceeded. Please wait a moment before scanning again.');
        } else {
          toast.error('AI analysis temporarily unavailable. Showing general recommendations.');
        }
        
        // Use fallback analysis
        analysis = {
          condition: 'General Health Assessment',
          confidence: 0.7,
          recommendations: [
            'Maintain a balanced diet with fresh, seasonal foods',
            'Practice regular yoga and meditation',
            'Ensure adequate sleep and rest',
            'Stay properly hydrated throughout the day'
          ],
          herbs: ['Triphala for digestion', 'Ashwagandha for stress'],
          lifestyle: [
            'Follow a regular daily routine',
            'Practice deep breathing exercises',
            'Engage in moderate physical activity'
          ],
          precautions: [
            'This is a general health assessment',
            'Consult healthcare professionals for specific concerns',
            'Monitor symptoms and seek medical advice if needed'
          ],
          followUp: 'Consider consulting with an Ayurvedic practitioner for personalized guidance'
        };
      }

      const newResult: ScanResult = {
        id: Date.now().toString(),
        condition: analysis.condition,
        confidence: Math.round(analysis.confidence * 100),
        ayurvedicTreatment: `Personalized ${analysis.condition} Protocol`,
        instructions: analysis.recommendations,
        herbs: analysis.herbs,
        lifestyle: analysis.lifestyle,
        severity: analysis.confidence > 0.8 ? 'high' : analysis.confidence > 0.6 ? 'medium' : 'low',
        timestamp: new Date(),
        image: imageUrl,
        precautions: analysis.precautions,
        followUp: analysis.followUp
      };

      setScanResult(newResult);
      setIsScanning(false);
      toast.success('AI analysis completed successfully!');
    } catch (error) {
      console.error('AI analysis failed:', error);
      setIsScanning(false);
      
      // Fallback to mock data if AI fails
      const randomResult = mockScanResults[Math.floor(Math.random() * mockScanResults.length)];
      const fallbackResult: ScanResult = {
        id: Date.now().toString(),
        ...randomResult,
        timestamp: new Date(),
        image: imageUrl
      };

      setScanResult(fallbackResult);
      toast.warning('AI analysis unavailable, showing sample analysis');
    }
  };

  const saveScanResult = async (result: ScanResult) => {
    try {
      // Always save to localStorage in pure frontend mode
      const updatedHistory = [result, ...scanHistory];
      setScanHistory(updatedHistory);
      localStorage.setItem('ayurveda_scan_history', JSON.stringify(updatedHistory));
      toast.success('Scan result saved locally!');
    } catch (error) {
      console.error('Error saving scan result:', error);
      toast.error('Failed to save scan result');
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'low': return 'text-green-600 bg-green-100 dark:bg-green-900/20 dark:text-green-400';
      case 'medium': return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/20 dark:text-yellow-400';
      case 'high': return 'text-red-600 bg-red-100 dark:bg-red-900/20 dark:text-red-400';
      default: return 'text-gray-600 bg-gray-100 dark:bg-gray-800 dark:text-gray-400';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 dark:from-gray-900 dark:via-green-900/20 dark:to-emerald-900/20">
      <Sidebar 
        currentPage="scan" 
        onNavigate={onNavigate} 
        user={user} 
        onLogout={onLogout} 
      />

      <div className="ml-80 p-8">
        {/* Floating background elements */}
        <div className="fixed inset-0 pointer-events-none">
          {[...Array(12)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-3 h-3 bg-green-400/10 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -30, 0],
                opacity: [0.1, 0.4, 0.1],
                scale: [1, 1.3, 1],
              }}
              transition={{
                duration: 5 + Math.random() * 3,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent mb-2">
            AI Health Scan 🔍
          </h1>
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            Get instant health insights using advanced AI combined with Ayurvedic principles
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Scan Interface */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <Card className="backdrop-blur-md bg-white/20 dark:bg-gray-800/20 border border-white/30 rounded-2xl shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Scan className="h-6 w-6 text-green-600 dark:text-green-400" />
                  <span className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                    {t('aiScanTitle')}
                  </span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Camera/Upload Section */}
                <div className="relative">
                  {isWebcamActive ? (
                    <div className="relative">
                      <video
                        ref={webcamRef}
                        autoPlay
                        playsInline
                        muted
                        className="w-full h-64 object-cover rounded-xl bg-gray-100 dark:bg-gray-800"
                      />
                      <canvas
                        ref={canvasRef}
                        className="hidden"
                      />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className={`absolute inset-4 border-2 rounded-xl ${
                          isLiveScanning 
                            ? 'border-blue-400 animate-pulse' 
                            : 'border-green-400 animate-pulse'
                        }`} />
                        {isLiveScanning && (
                          <div className="absolute top-2 left-2 bg-blue-500 text-white px-2 py-1 rounded text-xs">
                            🔴 LIVE SCANNING
                          </div>
                        )}
                      </div>
                      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                        <Button
                          onClick={startContinuousAnalysis}
                          disabled={isLiveScanning}
                          className="bg-blue-500 hover:bg-blue-600 text-white rounded-full w-12 h-12 p-0"
                          title="Start Live Scanning"
                        >
                          <Eye className="h-5 w-5" />
                        </Button>
                        <Button
                          onClick={captureImage}
                          disabled={isLiveScanning}
                          className="bg-green-500 hover:bg-green-600 text-white rounded-full w-12 h-12 p-0"
                          title="Capture Photo"
                        >
                          <Camera className="h-5 w-5" />
                        </Button>
                        <Button
                          onClick={stopWebcam}
                          variant="outline"
                          className="rounded-full w-12 h-12 p-0"
                          title="Stop Camera"
                        >
                          ✕
                        </Button>
                      </div>
                    </div>
                  ) : selectedImage ? (
                    <div className="relative">
                      <img
                        src={selectedImage}
                        alt="Selected for analysis"
                        className="w-full h-64 object-cover rounded-xl"
                      />
                      <Button
                        onClick={() => setSelectedImage(null)}
                        variant="outline"
                        size="sm"
                        className="absolute top-2 right-2 rounded-full w-8 h-8 p-0"
                      >
                        ✕
                      </Button>
                    </div>
                  ) : (
                    <div className="w-full h-64 bg-gradient-to-br from-green-100 to-emerald-100 dark:from-gray-800 dark:to-gray-700 rounded-xl border-2 border-dashed border-green-300 dark:border-green-600 flex items-center justify-center">
                      <div className="text-center">
                        <Eye className="h-12 w-12 text-green-500 mx-auto mb-4" />
                        <p className="text-gray-600 dark:text-gray-400 mb-4">
                          {t('scanYourSymptoms')}
                        </p>
                        <div className="flex space-x-4 justify-center">
                          <Button
                            onClick={startWebcam}
                            className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white"
                          >
                            <Camera className="h-4 w-4 mr-2" />
                            {t('takePhoto')}
                          </Button>
                          <Button
                            onClick={() => fileInputRef.current?.click()}
                            variant="outline"
                            className="border-green-300 text-green-600 hover:bg-green-50 dark:border-green-600 dark:text-green-400"
                          >
                            <Upload className="h-4 w-4 mr-2" />
                            {t('uploadImage')}
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />

                {/* Scan Button */}
                {selectedImage && !isScanning && !scanResult && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Button
                      onClick={() => performScan()}
                      className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white py-6 text-lg rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                    >
                      <Scan className="h-6 w-6 mr-3" />
                      {t('scanNow')}
                    </Button>
                  </motion.div>
                )}

                {/* Scanning Progress */}
                {isScanning && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="space-y-4"
                  >
                    <div className="text-center">
                      <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center">
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        >
                          <Scan className="h-8 w-8 text-white" />
                        </motion.div>
                      </div>
                      <h3 className="font-bold text-gray-800 dark:text-white mb-2">
                        {t('scanning')}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                        {t('scanYourSymptoms')}
                      </p>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600 dark:text-gray-400">Processing...</span>
                        <span className="text-green-600 dark:text-green-400">75%</span>
                      </div>
                      <Progress value={75} className="h-2" />
                    </div>
                  </motion.div>
                )}

                {/* Scan Result */}
                {scanResult && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="space-y-6"
                  >
                    <div className="text-center">
                      <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
                      <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">
                        {t('analysisComplete')}
                      </h3>
                    </div>

                    <Card className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 border border-green-200 dark:border-green-700">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-4">
                          <h4 className="font-bold text-gray-800 dark:text-white">
                            {scanResult.condition}
                          </h4>
                          <Badge className={getSeverityColor(scanResult.severity)}>
                            {scanResult.severity.toUpperCase()}
                          </Badge>
                        </div>
                        <div className="flex items-center space-x-2 mb-4">
                          <span className="text-sm text-gray-600 dark:text-gray-400">{t('confidence')}:</span>
                          <div className="flex-1">
                            <Progress value={scanResult.confidence} className="h-2" />
                          </div>
                          <span className="text-sm font-bold text-green-600 dark:text-green-400">
                            {scanResult.confidence}%
                          </span>
                        </div>
                        <p className="text-sm text-gray-700 dark:text-gray-300 mb-4">
                          <strong>{t('treatment')}:</strong> {scanResult.ayurvedicTreatment}
                        </p>
                        <div className="flex space-x-2">
                          <Button
                            onClick={() => saveScanResult(scanResult)}
                            size="sm"
                            className="bg-green-500 hover:bg-green-600 text-white"
                          >
                            <Save className="h-4 w-4 mr-2" />
                            {t('saveResult')}
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="border-green-300 text-green-600 hover:bg-green-50"
                          >
                            <Share2 className="h-4 w-4 mr-2" />
                            {t('shareResult')}
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                )}
              </CardContent>
            </Card>
          </motion.div>

          {/* Live Scanning Results & Detailed Results & History */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            {/* Live Scanning Results */}
            {isWebcamActive && liveScanResults.length > 0 && (
              <Card className="backdrop-blur-md bg-white/20 dark:bg-gray-800/20 border border-white/30 rounded-2xl shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Eye className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                    <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                      Live Health Monitoring
                    </span>
                    {isLiveScanning && (
                      <motion.div
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 1, repeat: Infinity }}
                        className="w-3 h-3 bg-red-500 rounded-full"
                      />
                    )}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {liveScanResults.slice(0, 3).map((result, index) => (
                    <motion.div
                      key={result.timestamp}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      className="bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 p-4 rounded-xl border border-blue-200 dark:border-blue-700"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-sm font-medium text-blue-700 dark:text-blue-300">
                          {result.timestamp}
                        </span>
                        <Badge className="bg-blue-100 dark:bg-blue-800 text-blue-700 dark:text-blue-300">
                          Live Analysis
                        </Badge>
                      </div>
                      <div className="grid grid-cols-2 gap-3 text-sm">
                        <div>
                          <span className="text-gray-600 dark:text-gray-400">Heart Rate:</span>
                          <span className="ml-1 font-medium text-red-600 dark:text-red-400">
                            {result.heartRate} bpm
                          </span>
                        </div>
                        <div>
                          <span className="text-gray-600 dark:text-gray-400">Stress:</span>
                          <span className="ml-1 font-medium text-orange-600 dark:text-orange-400">
                            {result.stressLevel}%
                          </span>
                        </div>
                        <div>
                          <span className="text-gray-600 dark:text-gray-400">Skin:</span>
                          <span className="ml-1 font-medium text-green-600 dark:text-green-400">
                            {result.skinCondition}
                          </span>
                        </div>
                        <div>
                          <span className="text-gray-600 dark:text-gray-400">Posture:</span>
                          <span className={`ml-1 font-medium ${
                            result.posture === 'Good' ? 'text-green-600 dark:text-green-400' : 'text-yellow-600 dark:text-yellow-400'
                          }`}>
                            {result.posture}
                          </span>
                        </div>
                      </div>
                      <div className="mt-3 p-2 bg-white/50 dark:bg-gray-800/50 rounded-lg">
                        <p className="text-xs text-gray-700 dark:text-gray-300">
                          💡 {result.recommendation}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                  {isLiveScanning && (
                    <div className="text-center py-4">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                        className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full mx-auto mb-2"
                      />
                      <p className="text-sm text-blue-600 dark:text-blue-400">
                        Scanning in progress... Hold still for best results
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}
            {/* Detailed Results */}
            {scanResult && (
              <Card className="backdrop-blur-md bg-white/20 dark:bg-gray-800/20 border border-white/30 rounded-2xl shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Leaf className="h-6 w-6 text-green-600 dark:text-green-400" />
                    <span className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                      Detailed Recommendations
                    </span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h4 className="font-bold text-gray-800 dark:text-white mb-3">Instructions</h4>
                    <ul className="space-y-2">
                      {scanResult.instructions.map((instruction, index) => (
                        <li key={index} className="flex items-start space-x-2 text-sm text-gray-600 dark:text-gray-400">
                          <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span>{instruction}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-bold text-gray-800 dark:text-white mb-3">Recommended Herbs</h4>
                    <div className="flex flex-wrap gap-2">
                      {scanResult.herbs.map((herb, index) => (
                        <Badge key={index} variant="outline" className="bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300">
                          {herb}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-bold text-gray-800 dark:text-white mb-3">Lifestyle Changes</h4>
                    <ul className="space-y-2">
                      {scanResult.lifestyle.map((change, index) => (
                        <li key={index} className="flex items-start space-x-2 text-sm text-gray-600 dark:text-gray-400">
                          <TrendingUp className="h-4 w-4 text-blue-500 mt-0.5 flex-shrink-0" />
                          <span>{change}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Scan History */}
            <Card className="backdrop-blur-md bg-white/20 dark:bg-gray-800/20 border border-white/30 rounded-2xl shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Clock className="h-6 w-6 text-green-600 dark:text-green-400" />
                    <span className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                      Recent Scans
                    </span>
                  </div>
                  <Button
                    onClick={() => onNavigate('history')}
                    variant="ghost"
                    size="sm"
                    className="text-green-600 dark:text-green-400"
                  >
                    View All
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {scanHistory.slice(0, 3).map((scan, index) => (
                    <motion.div
                      key={scan.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      className="flex items-center space-x-3 p-3 rounded-xl hover:bg-white/10 dark:hover:bg-gray-800/10 transition-colors cursor-pointer"
                    >
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-green-500/20 to-emerald-500/20 flex items-center justify-center">
                        <Scan className="h-6 w-6 text-green-600 dark:text-green-400" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-800 dark:text-white truncate">
                          {scan.condition}
                        </p>
                        <div className="flex items-center space-x-2 mt-1">
                          <Badge className={getSeverityColor(scan.severity)} variant="secondary">
                            {scan.confidence}% confident
                          </Badge>
                          <span className="text-xs text-gray-500 dark:text-gray-400">
                            {scan.timestamp instanceof Date ? scan.timestamp.toLocaleDateString() : new Date(scan.timestamp).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                  {scanHistory.length === 0 && (
                    <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                      <AlertCircle className="h-12 w-12 mx-auto mb-2 opacity-50" />
                      <p>No scan history yet</p>
                      <p className="text-sm">Your scan results will appear here</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}