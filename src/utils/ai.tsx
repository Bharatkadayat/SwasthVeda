// SwasthVedha AI integration - Backend API client
import { projectId, publicAnonKey } from './supabase/info';
import { supabase } from './supabase/client';

const API_BASE_URL = `https://${projectId}.supabase.co/functions/v1/make-server-f52ee635`;

// Get authorization token from Supabase session
async function getAuthToken(): Promise<string> {
  try {
    const { data: { session } } = await supabase.auth.getSession();
    if (session?.access_token) {
      console.log('Using Supabase access token for auth:', { 
        hasToken: true, 
        userId: session.user.id,
        tokenPrefix: session.access_token.substring(0, 10) + '...'
      });
      return session.access_token;
    }
  } catch (error) {
    console.error('Error getting Supabase session:', error);
  }
  
  console.log('Using public anon key for auth (no session)');
  return publicAnonKey;
}

// Make authenticated API request
async function makeAuthenticatedRequest(endpoint: string, options: RequestInit = {}): Promise<Response> {
  const token = await getAuthToken();
  const fullUrl = `${API_BASE_URL}${endpoint}`;
  
  console.log('Making API request:', {
    url: fullUrl,
    method: options.method || 'GET',
    hasToken: !!token,
    tokenPrefix: token ? token.substring(0, 10) + '...' : 'none'
  });
  
  const response = await fetch(fullUrl, {
    ...options,
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
      ...options.headers,
    },
  });

  console.log('API response:', {
    url: fullUrl,
    status: response.status,
    statusText: response.statusText,
    ok: response.ok
  });

  return response;
}

// Handle API errors with user-friendly messages
function handleAPIError(error: any, fallbackMessage: string): never {
  console.error('API Error Details:', {
    message: error.message,
    status: error.status,
    response: error.response
  });
  
  // AI API quota exceeded (works for both Google AI and OpenAI)
  if (error.message.includes('insufficient_quota') || 
      error.message.includes('exceeded your current quota') ||
      error.message.includes('billing details') ||
      error.message.includes('quota exceeded')) {
    
    // Determine which API has the issue
    const apiName = error.message.includes('Google AI') ? 'Google AI' : 
                   error.message.includes('OpenAI') ? 'OpenAI' : 'AI API';
    
    throw new Error(`🚨 ${apiName} quota exceeded. The AI features are temporarily using fallback responses. Please check your ${apiName} billing dashboard or upgrade your plan to restore full AI functionality.`);
  }
  
  // General rate limiting
  if (error.message.includes('429') || error.message.includes('rate limit')) {
    throw new Error('Rate limit exceeded. Please wait a moment before trying again.');
  }
  
  // Authentication issues
  if (error.message.includes('401') || error.message.includes('Unauthorized')) {
    throw new Error('Authentication issue. The demo is using public access - this should work. Please try refreshing the page.');
  }
  
  // Server errors
  if (error.message.includes('500') || error.message.includes('Internal server error')) {
    throw new Error('Service temporarily unavailable. Please try again later.');
  }
  
  // Network/connection errors
  if (error.message.includes('Failed to fetch') || error.message.includes('network')) {
    throw new Error('Connection issue detected. Using fallback responses for now.');
  }
  
  throw new Error(`${fallbackMessage} (${error.message})`);
}

interface AyurvedaAnalysisRequest {
  symptoms: string[];
  imageAnalysis?: string;
  userProfile?: {
    constitution?: string;
    age?: number;
    gender?: string;
    lifestyle?: string;
  };
}

interface AyurvedaAnalysisResponse {
  condition: string;
  confidence: number;
  recommendations: string[];
  herbs: string[];
  lifestyle: string[];
  precautions: string[];
  followUp: string;
}

export class AyurvedaAI {
  static async analyzeSymptoms(request: AyurvedaAnalysisRequest): Promise<AyurvedaAnalysisResponse> {
    try {
      const response = await makeAuthenticatedRequest('/ai/analyze-symptoms', {
        method: 'POST',
        body: JSON.stringify(request),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        
        if (response.status === 429) {
          throw new Error(`Rate limit exceeded. Please wait ${errorData.retryAfter || 60} seconds before making another request.`);
        }
        
        throw new Error(errorData.error || `API error: ${response.status}`);
      }

      const data = await response.json();
      
      if (data.warning) {
        console.warn('AI Service Warning:', data.warning);
      }
      
      return data.analysis;
    } catch (error) {
      console.error('Symptoms analysis failed, using fallback response:', error);
      
      // Return intelligent fallback based on symptoms
      const symptoms = request.symptoms || [];
      const hasDigestiveSymptoms = symptoms.some(s => 
        s.toLowerCase().includes('stomach') || 
        s.toLowerCase().includes('digestive') || 
        s.toLowerCase().includes('nausea')
      );
      
      const hasRespiratorySymptoms = symptoms.some(s => 
        s.toLowerCase().includes('cough') || 
        s.toLowerCase().includes('cold') || 
        s.toLowerCase().includes('breathing')
      );
      
      const hasStressSymptoms = symptoms.some(s => 
        s.toLowerCase().includes('stress') || 
        s.toLowerCase().includes('anxiety') || 
        s.toLowerCase().includes('sleep')
      );
      
      // Generate appropriate fallback response
      if (hasDigestiveSymptoms) {
        return {
          condition: "Digestive Imbalance (Agni Mandya)",
          confidence: 0.7,
          recommendations: [
            "Eat warm, cooked foods that are easy to digest",
            "Avoid cold drinks and raw foods",
            "Practice mindful eating without distractions",
            "Take a short walk after meals"
          ],
          herbs: ["Ginger", "Cumin", "Fennel", "Ajwain"],
          lifestyle: [
            "Maintain regular meal times",
            "Chew food thoroughly",
            "Avoid eating late at night",
            "Stay hydrated with warm water"
          ],
          precautions: [
            "Consult an Ayurvedic practitioner if symptoms persist",
            "Avoid spicy and processed foods",
            "Monitor your response to dietary changes"
          ],
          followUp: "Track your symptoms and dietary patterns. Consider consulting an Ayurvedic practitioner for personalized guidance."
        };
      }
      
      if (hasRespiratorySymptoms) {
        return {
          condition: "Respiratory Imbalance (Pranavahasrotas Vikara)",
          confidence: 0.7,
          recommendations: [
            "Practice pranayama (breathing exercises) daily",
            "Use steam inhalation with eucalyptus",
            "Drink warm herbal teas",
            "Keep your throat and chest warm"
          ],
          herbs: ["Tulsi", "Ginger", "Turmeric", "Licorice"],
          lifestyle: [
            "Avoid cold and damp environments",
            "Practice gentle yoga asanas",
            "Maintain good air quality indoors",
            "Get adequate rest"
          ],
          precautions: [
            "Seek medical attention if breathing difficulties worsen",
            "Avoid known allergens",
            "Monitor symptoms closely"
          ],
          followUp: "Continue supportive care and monitor symptoms. Consult healthcare providers if symptoms persist or worsen."
        };
      }
      
      if (hasStressSymptoms) {
        return {
          condition: "Mental Stress (Manasika Dosha)",
          confidence: 0.7,
          recommendations: [
            "Practice daily meditation and mindfulness",
            "Establish a regular sleep schedule",
            "Engage in gentle physical activities",
            "Create a calm, peaceful environment"
          ],
          herbs: ["Ashwagandha", "Brahmi", "Jatamansi", "Shankhpushpi"],
          lifestyle: [
            "Limit screen time before bed",
            "Practice deep breathing exercises",
            "Spend time in nature",
            "Maintain work-life balance"
          ],
          precautions: [
            "Seek professional help if stress becomes overwhelming",
            "Avoid stimulants like caffeine late in the day",
            "Monitor your mental health regularly"
          ],
          followUp: "Continue stress management practices. Consider counseling or therapy if stress levels remain high."
        };
      }
      
      // General fallback
      return {
        condition: "General Health Imbalance",
        confidence: 0.6,
        recommendations: [
          "Follow a balanced daily routine (Dinacharya)",
          "Eat fresh, seasonal foods appropriate for your constitution",
          "Practice yoga and meditation regularly",
          "Ensure adequate sleep and rest"
        ],
        herbs: ["Amla", "Turmeric", "Tulsi", "Triphala"],
        lifestyle: [
          "Wake up early and sleep at a regular time",
          "Stay hydrated throughout the day",
          "Engage in regular physical activity",
          "Practice stress management techniques"
        ],
        precautions: [
          "Consult qualified healthcare providers for persistent symptoms",
          "Make gradual changes to lifestyle and diet",
          "Listen to your body's signals"
        ],
        followUp: "Monitor your overall well-being and consult with Ayurvedic practitioners for personalized guidance."
      };
    }
  }

  static async generatePersonalizedRecommendations(userProfile: any): Promise<string[]> {
    try {
      const response = await makeAuthenticatedRequest('/ai/generate-wellness-plan', {
        method: 'POST',
        body: JSON.stringify({ userProfile }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || `API error: ${response.status}`);
      }

      const data = await response.json();
      
      if (data.warning) {
        console.warn('AI Service Warning:', data.warning);
      }
      
      // Extract recommendations from the wellness plan
      const plan = data.plan;
      const recommendations = [
        ...plan.dailyRoutine.slice(0, 2),
        ...plan.dietPlan.slice(0, 2),
        plan.exerciseRecommendations[0] || 'Practice daily yoga'
      ];
      
      return recommendations;
    } catch (error) {
      console.error('Recommendations generation failed:', error);
      
      // Return fallback recommendations
      return [
        'Start your day with warm water and lemon',
        'Practice 10 minutes of pranayama daily',
        'Eat your largest meal at midday when digestion is strongest',
        'Take a short walk after meals to aid digestion',
        'Wind down with herbal tea before bedtime'
      ];
    }
  }

  static async getAyurvedicAdvice(question: string): Promise<string> {
    try {
      const response = await makeAuthenticatedRequest('/ai/advice', {
        method: 'POST',
        body: JSON.stringify({ question }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        
        if (response.status === 429) {
          throw new Error('Too many requests. Please wait a moment before asking another question.');
        }
        
        throw new Error(errorData.error || `API error: ${response.status}`);
      }

      const data = await response.json();
      
      if (data.warning) {
        console.warn('AI Service Warning:', data.warning);
      }
      
      return data.advice;
    } catch (error) {
      console.error('Ayurvedic advice generation failed:', error);
      
      // Check for specific error types
      if (error.message.includes('insufficient_quota') || error.message.includes('quota')) {
        return '🚨 **AI API Quota Exceeded**\n\nThe AI service is temporarily using pre-written guidance due to API limitations. For full AI functionality, please check your API billing dashboard.\n\n**General Ayurvedic Guidance:**\n• Follow a regular daily routine (Dinacharya)\n• Eat fresh, seasonal foods\n• Practice yoga and meditation\n• Maintain work-life balance\n• Stay hydrated with warm water\n\nFor personalized advice, please consult a qualified Ayurvedic practitioner.';
      }
      
      if (error.message.includes('rate limit') || error.message.includes('Too many requests')) {
        return 'I appreciate your interest in Ayurvedic guidance! To ensure quality responses, please wait a moment before asking another question. In the meantime, focus on maintaining a balanced lifestyle with proper diet, adequate rest, and stress management.';
      }
      
      // Provide intelligent fallback based on common question patterns
      const questionLower = question.toLowerCase();
      
      if (questionLower.includes('diet') || questionLower.includes('food') || questionLower.includes('eat')) {
        return '**Ayurvedic Dietary Guidelines:**\n\n• Eat fresh, warm, and cooked foods\n• Include all six tastes (sweet, sour, salty, pungent, bitter, astringent) in your daily diet\n• Eat your largest meal at midday when digestive fire (Agni) is strongest\n• Avoid cold drinks with meals\n• Chew food thoroughly and eat mindfully\n• Use spices like turmeric, ginger, and cumin to aid digestion\n\nFor personalized dietary recommendations based on your constitution, please consult an Ayurvedic practitioner.';
      }
      
      if (questionLower.includes('sleep') || questionLower.includes('insomnia') || questionLower.includes('rest')) {
        return '**Ayurvedic Sleep Guidelines:**\n\n• Go to bed before 10 PM when Kapha energy supports natural sleep\n• Wake up before sunrise (ideal: 5-6 AM)\n• Avoid screens 1-2 hours before bedtime\n• Create a calming bedtime routine with warm oil massage\n• Keep your bedroom cool, dark, and quiet\n• Avoid heavy meals 3 hours before sleep\n• Practice gentle pranayama or meditation before bed\n\nFor persistent sleep issues, consult with an Ayurvedic practitioner for personalized guidance.';
      }
      
      if (questionLower.includes('stress') || questionLower.includes('anxiety') || questionLower.includes('mental')) {
        return '**Ayurvedic Stress Management:**\n\n• Practice daily meditation (even 5-10 minutes helps)\n• Perform pranayama (breathing exercises) regularly\n• Follow a consistent daily routine\n• Spend time in nature\n• Practice yoga asanas suitable for your constitution\n• Use calming herbs like Ashwagandha or Brahmi (under guidance)\n• Maintain work-life balance\n• Connect with supportive community\n\nFor severe stress or anxiety, please seek professional mental health support alongside Ayurvedic guidance.';
      }
      
      return '**General Ayurvedic Wisdom:**\n\nI apologize that I cannot provide a specific answer right now due to technical limitations. Here are fundamental Ayurvedic principles that benefit everyone:\n\n• **Daily Routine:** Follow a consistent schedule aligned with natural rhythms\n• **Balanced Diet:** Eat fresh, seasonal foods appropriate for your constitution\n• **Regular Exercise:** Practice yoga, walking, or activities you enjoy\n• **Mental Peace:** Incorporate meditation and stress management\n• **Adequate Rest:** Prioritize quality sleep and relaxation\n\nFor personalized guidance, please consult with a qualified Ayurvedic practitioner who can assess your individual constitution and needs.';
    }
  }

  // Generate personalized wellness plan
  static async generateWellnessPlan(userProfile: {
    dosha?: string;
    age?: number;
    concerns?: string[];
    lifestyle?: string;
    goals?: string[];
  }): Promise<{
    dailyRoutine: string[];
    dietPlan: string[];
    exerciseRecommendations: string[];
    mindfulnessPractices: string[];
    seasonalAdjustments: string[];
  }> {
    try {
      const response = await makeAuthenticatedRequest('/ai/generate-wellness-plan', {
        method: 'POST',
        body: JSON.stringify({ userProfile }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        
        if (response.status === 429) {
          throw new Error('Rate limit exceeded. Please wait before generating another wellness plan.');
        }
        
        throw new Error(errorData.error || `API error: ${response.status}`);
      }

      const data = await response.json();
      
      if (data.warning) {
        console.warn('AI Service Warning:', data.warning);
      }
      
      return data.plan;
    } catch (error) {
      console.error('Failed to generate wellness plan:', error);
      
      // Return fallback plan
      return {
        dailyRoutine: [
          "Wake up early (before sunrise if possible)",
          "Drink warm water with lemon",
          "Practice pranayama for 10 minutes",
          "Oil pulling with sesame oil",
          "Light dinner 3 hours before bed"
        ],
        dietPlan: [
          "Eat fresh, seasonal foods",
          "Include all six tastes in meals",
          "Avoid processed and packaged foods",
          "Drink herbal teas throughout the day"
        ],
        exerciseRecommendations: [
          "Daily yoga practice (20-30 minutes)",
          "Walking in nature",
          "Gentle strength training",
          "Swimming or dancing as preferred"
        ],
        mindfulnessPractices: [
          "Daily meditation (10-20 minutes)",
          "Deep breathing exercises",
          "Mindful eating practices",
          "Gratitude journaling"
        ],
        seasonalAdjustments: [
          "Adjust diet according to seasons",
          "Modify exercise intensity based on weather",
          "Use seasonal herbs and spices",
          "Adapt sleep schedule to natural light cycles"
        ]
      };
    }
  }

  // Analyze constitution (Prakriti) based on questionnaire
  static async analyzeConstitution(responses: Record<string, string>): Promise<{
    primaryDosha: string;
    secondaryDosha?: string;
    percentages: { vata: number; pitta: number; kapha: number };
    description: string;
    recommendations: string[];
  }> {
    try {
      const response = await makeAuthenticatedRequest('/ai/analyze-constitution', {
        method: 'POST',
        body: JSON.stringify({ responses }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        
        if (response.status === 429) {
          throw new Error('Rate limit exceeded. Please wait before analyzing constitution again.');
        }
        
        throw new Error(errorData.error || `API error: ${response.status}`);
      }

      const data = await response.json();
      
      if (data.warning) {
        console.warn('AI Service Warning:', data.warning);
      }
      
      return data.constitution;
    } catch (error) {
      console.error('Constitution analysis failed:', error);
      
      // Return balanced constitution as fallback
      return {
        primaryDosha: "Balanced",
        percentages: { vata: 0.33, pitta: 0.33, kapha: 0.34 },
        description: "You have a balanced constitution with equal influence from all three doshas. This is considered ideal in Ayurveda.",
        recommendations: [
          "Maintain regular daily routines",
          "Eat fresh, seasonal foods",
          "Practice yoga and meditation regularly",
          "Get adequate sleep and rest"
        ]
      };
    }
  }

  // Get API status for debugging
  static async getAPIStatus(): Promise<{
    status: string;
    rateLimitRemaining?: number;
    lastError?: string;
  }> {
    try {
      console.log('Testing API health endpoint...');
      const response = await makeAuthenticatedRequest('/health');
      const data = await response.json();
      
      console.log('Health check response:', data);
      
      if (!response.ok) {
        return {
          status: 'error',
          lastError: `API error: ${response.status} - ${data.error || response.statusText}`
        };
      }
      
      return {
        status: 'healthy',
        lastError: undefined
      };
    } catch (error) {
      console.error('Health check failed:', error);
      return {
        status: 'error',
        lastError: error.message
      };
    }
  }

  // Test backend connectivity
  static async testBackendConnection(): Promise<void> {
    console.log('Testing backend connection...');
    const health = await this.getAPIStatus();
    console.log('Backend health status:', health);
    
    if (health.status !== 'healthy') {
      throw new Error(`Backend not available: ${health.lastError}`);
    }
  }
}

export default AyurvedaAI;