import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import { createClient } from "npm:@supabase/supabase-js";
import * as kv from "./kv_store.tsx";

console.log('🚀 SwasthVedha Backend Starting...');

const app = new Hono();

// Initialize Supabase client
const supabase = createClient(
  Deno.env.get('SUPABASE_URL')!,
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
);

console.log('🔗 Supabase client initialized');

// ============================================================================
// GLOBAL MIDDLEWARE (CORS ONLY - NO AUTHENTICATION)
// ============================================================================

// Universal CORS handler - must be first
app.use('*', cors({
  origin: '*',
  allowHeaders: ['Content-Type', 'Authorization'],
  allowMethods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  exposeHeaders: ['Content-Length'],
  maxAge: 600,
  credentials: false
}));

// Logger middleware
app.use('*', logger((message) => {
  console.log(`🌐 ${message}`);
}));

// ============================================================================
// PUBLIC ENDPOINTS - NO AUTHENTICATION REQUIRED
// ============================================================================

console.log('📡 Setting up public endpoints...');

// Root health check (most basic endpoint)
app.get('/make-server-f52ee635', (c) => {
  console.log('🏠 Root endpoint accessed');
  return c.json({
    service: 'SwasthVedha Backend API',
    status: 'online',
    timestamp: new Date().toISOString(),
    message: 'Welcome to SwasthVedha Backend',
    version: '1.0.0'
  });
});

// Health check endpoint
app.get('/make-server-f52ee635/health', (c) => {
  console.log('💚 Health check endpoint accessed - PUBLIC');
  return c.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    message: 'SwasthVedha backend is running successfully',
    version: '1.0.0',
    auth_required: false,
    environment: 'Supabase Edge Functions',
    uptime: 'running'
  });
});

// Test endpoint
app.get('/make-server-f52ee635/test', (c) => {
  console.log('🧪 Test endpoint accessed - PUBLIC');
  return c.json({
    message: 'Backend test successful!',
    timestamp: new Date().toISOString(),
    server: 'SwasthVedha API v1.0',
    auth_required: false,
    environment: 'Supabase Edge Functions',
    test_data: {
      random_number: Math.floor(Math.random() * 1000),
      user_agent: 'Edge Function'
    }
  });
});

// Status endpoint
app.get('/make-server-f52ee635/status', (c) => {
  console.log('📊 Status endpoint accessed - PUBLIC');
  return c.json({
    service: 'SwasthVedha Backend API',
    status: 'operational',
    timestamp: new Date().toISOString(),
    version: '1.0.0',
    auth_required: false,
    environment: 'Supabase Edge Functions',
    endpoints: {
      public: [
        'GET /',
        'GET /health', 
        'GET /test',
        'GET /status'
      ],
      authenticated: [
        'POST /auth/signup',
        'GET /auth/profile',
        'PUT /auth/profile',
        'POST /ai/*',
        'GET /ai/*'
      ]
    },
    features: [
      'Authentication',
      'AI Analysis',
      'Health Tracking',
      'User Profiles'
    ]
  });
});

// Ping endpoint for connectivity testing
app.get('/make-server-f52ee635/ping', (c) => {
  console.log('🏓 Ping endpoint accessed - PUBLIC');
  return c.json({
    message: 'pong',
    timestamp: new Date().toISOString(),
    auth_required: false
  });
});

// AI configuration check endpoint
app.get('/make-server-f52ee635/ai-config', (c) => {
  console.log('🤖 AI configuration check - PUBLIC');
  const googleApiKey = Deno.env.get('GOOGLE_AI_API_KEY');
  const openaiApiKey = Deno.env.get('OPENAI_API_KEY');
  
  return c.json({
    ai_services: {
      google_ai: {
        available: !!googleApiKey,
        key_length: googleApiKey ? googleApiKey.length : 0,
        key_prefix: googleApiKey ? googleApiKey.substring(0, 6) + '...' : 'not set'
      },
      openai: {
        available: !!openaiApiKey,
        key_length: openaiApiKey ? openaiApiKey.length : 0,
        key_prefix: openaiApiKey ? openaiApiKey.substring(0, 6) + '...' : 'not set'
      }
    },
    primary_service: googleApiKey ? 'Google AI' : (openaiApiKey ? 'OpenAI' : 'None'),
    timestamp: new Date().toISOString()
  });
});

// AI health check endpoint
app.get('/make-server-f52ee635/ai-health', async (c) => {
  console.log('🔍 AI health check - PUBLIC');
  const googleApiKey = Deno.env.get('GOOGLE_AI_API_KEY');
  const openaiApiKey = Deno.env.get('OPENAI_API_KEY');
  
  const healthStatus = {
    google_ai: { available: false, working: false, error: null },
    openai: { available: false, working: false, error: null },
    overall_status: 'offline',
    timestamp: new Date().toISOString()
  };
  
  // Test Google AI if available
  if (googleApiKey) {
    healthStatus.google_ai.available = true;
    try {
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${googleApiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: 'Hello' }] }],
          generationConfig: { maxOutputTokens: 10 }
        })
      });
      
      if (response.ok) {
        healthStatus.google_ai.working = true;
      } else {
        const errorText = await response.text();
        healthStatus.google_ai.error = `${response.status}: ${errorText.substring(0, 100)}...`;
      }
    } catch (error) {
      healthStatus.google_ai.error = error.message;
    }
  }
  
  // Test OpenAI if available
  if (openaiApiKey) {
    healthStatus.openai.available = true;
    try {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${openaiApiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          model: 'gpt-3.5-turbo',
          messages: [{ role: 'user', content: 'Hello' }],
          max_tokens: 5
        })
      });
      
      if (response.ok) {
        healthStatus.openai.working = true;
      } else {
        const errorText = await response.text();
        healthStatus.openai.error = `${response.status}: ${errorText.substring(0, 100)}...`;
      }
    } catch (error) {
      healthStatus.openai.error = error.message;
    }
  }
  
  // Determine overall status
  if (healthStatus.google_ai.working || healthStatus.openai.working) {
    healthStatus.overall_status = 'operational';
  } else if (healthStatus.google_ai.available || healthStatus.openai.available) {
    healthStatus.overall_status = 'degraded';
  } else {
    healthStatus.overall_status = 'no-api-keys';
  }
  
  return c.json(healthStatus);
});

console.log('✅ Public endpoints configured');

// ============================================================================
// AUTHENTICATION HELPER
// ============================================================================
async function authenticateUser(c: any) {
  const authHeader = c.req.header('Authorization');
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null;
  }
  
  const token = authHeader.split(' ')[1];
  
  // Check if it's the anon key (for demo mode)
  const anonKey = Deno.env.get('SUPABASE_ANON_KEY');
  if (token === anonKey) {
    // Return a demo user for AI endpoints
    return {
      id: 'demo-user',
      email: 'demo@swasthvedha.com',
      user_metadata: { name: 'Demo User' }
    };
  }
  
  try {
    const { data: { user }, error } = await supabase.auth.getUser(token);
    if (error || !user) {
      console.log('Auth error:', error);
      return null;
    }
    return user;
  } catch (error) {
    console.log('Auth exception:', error);
    return null;
  }
}

console.log('🔐 Authentication helper configured');

// ============================================================================
// AUTHENTICATED ENDPOINTS
// ============================================================================

console.log('🔒 Setting up authenticated endpoints...');

// Test KV store endpoint (requires auth)
app.post("/make-server-f52ee635/test-kv", async (c) => {
  const user = await authenticateUser(c);
  if (!user) {
    return c.json({ error: "Unauthorized" }, 401);
  }

  try {
    const testData = await c.req.json();
    const testKey = `test:${user.id}:${Date.now()}`;
    
    // Test write
    await kv.set(testKey, testData);
    console.log('KV Test: Data written to', testKey);
    
    // Test read
    const retrievedData = await kv.get(testKey);
    console.log('KV Test: Data retrieved:', retrievedData);
    
    // Clean up test data
    await kv.del(testKey);
    console.log('KV Test: Test data cleaned up');
    
    return c.json({
      message: "KV store test successful!",
      testKey,
      originalData: testData,
      retrievedData,
      user: {
        id: user.id,
        email: user.email
      }
    });
  } catch (error) {
    console.error('KV Test error:', error);
    return c.json({ error: `KV test failed: ${error}` }, 500);
  }
});

// ========================================
// AUTHENTICATION ROUTES
// ========================================

// Sign up endpoint
app.post("/make-server-f52ee635/auth/signup", async (c) => {
  try {
    const { email, password, name } = await c.req.json();
    
    if (!email || !password || !name) {
      return c.json({ error: "Email, password, and name are required" }, 400);
    }

    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      user_metadata: { name },
      // Automatically confirm the user's email since an email server hasn't been configured.
      email_confirm: true
    });

    if (error) {
      console.log('Signup error:', error);
      return c.json({ error: error.message }, 400);
    }

    // Store additional user data in KV store
    const userData = {
      id: data.user.id,
      email: data.user.email,
      name,
      created_at: new Date().toISOString(),
      profile_completed: false,
      ayurveda_profile: null
    };

    await kv.set(`user:${data.user.id}`, userData);

    return c.json({ 
      user: {
        id: data.user.id,
        email: data.user.email,
        name
      },
      message: "User created successfully" 
    });
  } catch (error) {
    console.log('Signup exception:', error);
    return c.json({ error: "Internal server error during signup" }, 500);
  }
});

// Get user profile endpoint
app.get("/make-server-f52ee635/auth/profile", async (c) => {
  const user = await authenticateUser(c);
  if (!user) {
    return c.json({ error: "Unauthorized" }, 401);
  }

  try {
    let userData = await kv.get(`user:${user.id}`);
    
    // If user doesn't exist (OAuth users), create a basic profile
    if (!userData) {
      userData = {
        id: user.id,
        email: user.email,
        name: user.user_metadata?.full_name || user.user_metadata?.name || 'User',
        avatar: user.user_metadata?.avatar_url || user.user_metadata?.picture,
        created_at: new Date().toISOString(),
        profile_completed: false,
        ayurveda_profile: null,
        oauth_provider: user.app_metadata?.provider || 'email'
      };
      
      // Save the new profile
      await kv.set(`user:${user.id}`, userData);
      console.log('Created profile for OAuth user:', user.id);
    }

    return c.json({ user: userData });
  } catch (error) {
    console.log('Profile fetch error:', error);
    return c.json({ error: "Failed to fetch user profile" }, 500);
  }
});

// Update user profile endpoint
app.put("/make-server-f52ee635/auth/profile", async (c) => {
  const user = await authenticateUser(c);
  if (!user) {
    return c.json({ error: "Unauthorized" }, 401);
  }

  try {
    const updates = await c.req.json();
    const existingUser = await kv.get(`user:${user.id}`);
    
    if (!existingUser) {
      return c.json({ error: "User not found" }, 404);
    }

    const updatedUser = {
      ...existingUser,
      ...updates,
      updated_at: new Date().toISOString()
    };

    await kv.set(`user:${user.id}`, updatedUser);
    
    return c.json({ user: updatedUser, message: "Profile updated successfully" });
  } catch (error) {
    console.log('Profile update error:', error);
    return c.json({ error: "Failed to update profile" }, 500);
  }
});

// ========================================
// HEALTH DATA ROUTES
// ========================================

// Save health scan result
app.post("/make-server-f52ee635/health/scan", async (c) => {
  const user = await authenticateUser(c);
  if (!user) {
    return c.json({ error: "Unauthorized" }, 401);
  }

  try {
    const { scanType, results, imageUrl, symptoms } = await c.req.json();
    
    const scanData = {
      id: crypto.randomUUID(),
      user_id: user.id,
      scan_type: scanType,
      results,
      image_url: imageUrl,
      symptoms,
      created_at: new Date().toISOString()
    };

    await kv.set(`scan:${scanData.id}`, scanData);
    
    // Add to user's scan history
    const userScans = await kv.get(`user_scans:${user.id}`) || [];
    userScans.unshift(scanData.id);
    await kv.set(`user_scans:${user.id}`, userScans.slice(0, 50)); // Keep last 50 scans

    return c.json({ scan: scanData, message: "Scan saved successfully" });
  } catch (error) {
    console.log('Scan save error:', error);
    return c.json({ error: "Failed to save scan" }, 500);
  }
});

// Get user's scan history
app.get("/make-server-f52ee635/health/scans", async (c) => {
  const user = await authenticateUser(c);
  if (!user) {
    return c.json({ error: "Unauthorized" }, 401);
  }

  try {
    const scanIds = await kv.get(`user_scans:${user.id}`) || [];
    const scans = [];
    
    for (const scanId of scanIds) {
      const scan = await kv.get(`scan:${scanId}`);
      if (scan) {
        scans.push(scan);
      }
    }

    return c.json({ scans });
  } catch (error) {
    console.log('Scan history error:', error);
    return c.json({ error: "Failed to fetch scan history" }, 500);
  }
});

// ========================================
// WELLNESS TRACKER ROUTES
// ========================================

// Save wellness tracking data
app.post("/make-server-f52ee635/wellness/track", async (c) => {
  const user = await authenticateUser(c);
  if (!user) {
    return c.json({ error: "Unauthorized" }, 401);
  }

  try {
    const trackingData = await c.req.json();
    const date = new Date().toISOString().split('T')[0]; // YYYY-MM-DD format
    
    const wellnessEntry = {
      user_id: user.id,
      date,
      ...trackingData,
      created_at: new Date().toISOString()
    };

    await kv.set(`wellness:${user.id}:${date}`, wellnessEntry);
    
    return c.json({ entry: wellnessEntry, message: "Wellness data saved successfully" });
  } catch (error) {
    console.log('Wellness tracking error:', error);
    return c.json({ error: "Failed to save wellness data" }, 500);
  }
});

// Get wellness data for a date range
app.get("/make-server-f52ee635/wellness/data", async (c) => {
  const user = await authenticateUser(c);
  if (!user) {
    return c.json({ error: "Unauthorized" }, 401);
  }

  try {
    const startDate = c.req.query('start_date') || new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
    const endDate = c.req.query('end_date') || new Date().toISOString().split('T')[0];
    
    const wellnessData = await kv.getByPrefix(`wellness:${user.id}:`);
    
    // Filter by date range
    const filteredData = wellnessData.filter(entry => {
      const entryDate = entry.date;
      return entryDate >= startDate && entryDate <= endDate;
    });

    return c.json({ data: filteredData });
  } catch (error) {
    console.log('Wellness data fetch error:', error);
    return c.json({ error: "Failed to fetch wellness data" }, 500);
  }
});

// ========================================
// FORUM ROUTES
// ========================================

// Create forum post
app.post("/make-server-f52ee635/forum/posts", async (c) => {
  const user = await authenticateUser(c);
  if (!user) {
    return c.json({ error: "Unauthorized" }, 401);
  }

  try {
    const { title, content, category, tags } = await c.req.json();
    const userData = await kv.get(`user:${user.id}`);
    
    const post = {
      id: crypto.randomUUID(),
      title,
      content,
      category,
      tags: tags || [],
      author: {
        id: user.id,
        name: userData?.name || 'Anonymous',
        email: user.email
      },
      likes: 0,
      comments: 0,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };

    await kv.set(`forum_post:${post.id}`, post);
    
    // Add to posts index
    const posts = await kv.get('forum_posts_index') || [];
    posts.unshift(post.id);
    await kv.set('forum_posts_index', posts.slice(0, 1000)); // Keep last 1000 posts

    return c.json({ post, message: "Post created successfully" });
  } catch (error) {
    console.log('Forum post creation error:', error);
    return c.json({ error: "Failed to create post" }, 500);
  }
});

// Get forum posts
app.get("/make-server-f52ee635/forum/posts", async (c) => {
  try {
    const category = c.req.query('category');
    const limit = parseInt(c.req.query('limit') || '20');
    const offset = parseInt(c.req.query('offset') || '0');
    
    const postIds = await kv.get('forum_posts_index') || [];
    const posts = [];
    
    let count = 0;
    let skipped = 0;
    
    for (const postId of postIds) {
      if (count >= limit) break;
      if (skipped < offset) {
        skipped++;
        continue;
      }
      
      const post = await kv.get(`forum_post:${postId}`);
      if (post && (!category || post.category === category)) {
        posts.push(post);
        count++;
      }
    }

    return c.json({ posts, total: postIds.length });
  } catch (error) {
    console.log('Forum posts fetch error:', error);
    return c.json({ error: "Failed to fetch posts" }, 500);
  }
});

// ========================================
// MARKETPLACE ROUTES
// ========================================

// Get marketplace products
app.get("/make-server-f52ee635/marketplace/products", async (c) => {
  try {
    const category = c.req.query('category');
    const search = c.req.query('search');
    const limit = parseInt(c.req.query('limit') || '20');
    
    // For demo, return mock products (in real app, this would come from a products database)
    const mockProducts = [
      {
        id: '1',
        name: 'Organic Turmeric Powder',
        description: 'Pure organic turmeric powder with high curcumin content',
        price: 299,
        currency: '₹',
        category: 'herbs',
        image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=400',
        rating: 4.5,
        reviews: 128,
        inStock: true
      },
      {
        id: '2',
        name: 'Ashwagandha Capsules',
        description: 'Premium quality Ashwagandha extract capsules for stress relief',
        price: 599,
        currency: '₹',
        category: 'supplements',
        image: 'https://images.unsplash.com/photo-1584308972272-9e4e7685e80f?w=400',
        rating: 4.7,
        reviews: 89,
        inStock: true
      },
      {
        id: '3',
        name: 'Ayurvedic Herbal Tea',
        description: 'Blend of traditional herbs for digestive health',
        price: 199,
        currency: '₹',
        category: 'teas',
        image: 'https://images.unsplash.com/photo-1556881284-d705ab6be9df?w=400',
        rating: 4.3,
        reviews: 45,
        inStock: true
      }
    ];

    let filteredProducts = mockProducts;
    
    if (category) {
      filteredProducts = filteredProducts.filter(p => p.category === category);
    }
    
    if (search) {
      filteredProducts = filteredProducts.filter(p => 
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.description.toLowerCase().includes(search.toLowerCase())
      );
    }

    return c.json({ 
      products: filteredProducts.slice(0, limit),
      total: filteredProducts.length 
    });
  } catch (error) {
    console.log('Products fetch error:', error);
    return c.json({ error: "Failed to fetch products" }, 500);
  }
});

// Add to cart
app.post("/make-server-f52ee635/marketplace/cart", async (c) => {
  const user = await authenticateUser(c);
  if (!user) {
    return c.json({ error: "Unauthorized" }, 401);
  }

  try {
    const { productId, quantity = 1 } = await c.req.json();
    
    const cart = await kv.get(`cart:${user.id}`) || { items: [], updated_at: null };
    
    const existingItemIndex = cart.items.findIndex(item => item.productId === productId);
    
    if (existingItemIndex >= 0) {
      cart.items[existingItemIndex].quantity += quantity;
    } else {
      cart.items.push({ productId, quantity, added_at: new Date().toISOString() });
    }
    
    cart.updated_at = new Date().toISOString();
    await kv.set(`cart:${user.id}`, cart);

    return c.json({ cart, message: "Item added to cart successfully" });
  } catch (error) {
    console.log('Cart add error:', error);
    return c.json({ error: "Failed to add item to cart" }, 500);
  }
});

// Get user's cart
app.get("/make-server-f52ee635/marketplace/cart", async (c) => {
  const user = await authenticateUser(c);
  if (!user) {
    return c.json({ error: "Unauthorized" }, 401);
  }

  try {
    const cart = await kv.get(`cart:${user.id}`) || { items: [], updated_at: null };
    return c.json({ cart });
  } catch (error) {
    console.log('Cart fetch error:', error);
    return c.json({ error: "Failed to fetch cart" }, 500);
  }
});

// ========================================
// APPOINTMENTS ROUTES
// ========================================

// Book appointment
app.post("/make-server-f52ee635/appointments", async (c) => {
  const user = await authenticateUser(c);
  if (!user) {
    return c.json({ error: "Unauthorized" }, 401);
  }

  try {
    const { doctorId, date, time, type, symptoms, notes } = await c.req.json();
    const userData = await kv.get(`user:${user.id}`);
    
    const appointment = {
      id: crypto.randomUUID(),
      user_id: user.id,
      user_name: userData?.name || 'Unknown',
      doctor_id: doctorId,
      date,
      time,
      type,
      symptoms,
      notes,
      status: 'scheduled',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };

    await kv.set(`appointment:${appointment.id}`, appointment);
    
    // Add to user's appointments
    const userAppointments = await kv.get(`user_appointments:${user.id}`) || [];
    userAppointments.unshift(appointment.id);
    await kv.set(`user_appointments:${user.id}`, userAppointments);

    return c.json({ appointment, message: "Appointment booked successfully" });
  } catch (error) {
    console.log('Appointment booking error:', error);
    return c.json({ error: "Failed to book appointment" }, 500);
  }
});

// Get user's appointments
app.get("/make-server-f52ee635/appointments", async (c) => {
  const user = await authenticateUser(c);
  if (!user) {
    return c.json({ error: "Unauthorized" }, 401);
  }

  try {
    const appointmentIds = await kv.get(`user_appointments:${user.id}`) || [];
    const appointments = [];
    
    for (const appointmentId of appointmentIds) {
      const appointment = await kv.get(`appointment:${appointmentId}`);
      if (appointment) {
        appointments.push(appointment);
      }
    }

    return c.json({ appointments });
  } catch (error) {
    console.log('Appointments fetch error:', error);
    return c.json({ error: "Failed to fetch appointments" }, 500);
  }
});

// ========================================
// AI ENDPOINTS WITH RATE LIMITING
// ========================================

// Rate limiting state
const rateLimitStore = new Map();
const requestQueue: Array<{ 
  resolve: (value: any) => void, 
  reject: (reason: any) => void,
  request: () => Promise<any>
}> = [];
let isProcessingQueue = false;

// Rate limiting helper
function checkRateLimit(userId: string): boolean {
  const now = Date.now();
  const userKey = `rate_limit:${userId}`;
  const userRequests = rateLimitStore.get(userKey) || [];
  
  // Remove requests older than 1 minute
  const validRequests = userRequests.filter((timestamp: number) => now - timestamp < 60000);
  
  // Allow max 10 requests per minute per user
  if (validRequests.length >= 10) {
    return false;
  }
  
  validRequests.push(now);
  rateLimitStore.set(userKey, validRequests);
  return true;
}

// Queue processor with exponential backoff
async function processQueue() {
  if (isProcessingQueue || requestQueue.length === 0) return;
  
  isProcessingQueue = true;
  
  while (requestQueue.length > 0) {
    const { resolve, reject, request } = requestQueue.shift()!;
    
    try {
      const result = await request();
      resolve(result);
      
      // Wait 2 seconds between requests to avoid rate limits
      await new Promise(resolve => setTimeout(resolve, 2000));
    } catch (error) {
      // Check if it's a rate limit error (429)
      if (error.message.includes('429') || error.message.includes('rate limit')) {
        console.log('Rate limit hit, waiting before retry...');
        // Exponential backoff: wait 5 seconds and retry
        await new Promise(resolve => setTimeout(resolve, 5000));
        requestQueue.unshift({ resolve, reject, request });
        continue;
      }
      reject(error);
    }
  }
  
  isProcessingQueue = false;
}

// AI API helper with support for both Google AI and OpenAI
async function makeAIRequest(prompt: string, maxTokens: number = 500): Promise<string> {
  // Try Google AI first, then fallback to OpenAI
  const googleApiKey = Deno.env.get('GOOGLE_AI_API_KEY');
  const openaiApiKey = Deno.env.get('OPENAI_API_KEY');
  
  if (!googleApiKey && !openaiApiKey) {
    throw new Error('No AI API key configured. Please set either GOOGLE_AI_API_KEY or OPENAI_API_KEY in environment variables');
  }

  const makeRequest = async (): Promise<string> => {
    // Try Google AI first if available
    if (googleApiKey) {
      try {
        console.log('Using Google AI API for request');
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${googleApiKey}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            contents: [{
              parts: [{
                text: `You are an experienced Ayurvedic practitioner and health advisor for SwasthVedha, a comprehensive AI-powered healthcare platform. Provide authentic, safe, and helpful Ayurvedic guidance based on traditional principles. Always include disclaimers about consulting healthcare professionals for serious conditions. Focus on natural remedies, lifestyle recommendations, and holistic wellness approaches rooted in Ayurvedic traditions. Keep responses patient-friendly and actionable.\n\n${prompt}`
              }]
            }],
            generationConfig: {
              maxOutputTokens: maxTokens,
              temperature: 0.7
            }
          })
        });

        if (response.ok) {
          const data = await response.json();
          const content = data.candidates?.[0]?.content?.parts?.[0]?.text;
          if (content) {
            console.log('Successfully used Google AI API');
            return content;
          }
        } else {
          const errorText = await response.text();
          console.error('Google AI API error:', response.status, response.statusText, errorText);
          
          // Check for specific quota/rate limit errors
          if (response.status === 429) {
            throw new Error('Google AI API rate limit exceeded. Please wait a moment before trying again.');
          }
          if (response.status === 403 && errorText.includes('quota')) {
            throw new Error('Google AI API quota exceeded. Please check your billing details.');
          }
          
          throw new Error(`Google AI API error: ${response.status} ${response.statusText} - ${errorText}`);
        }
      } catch (error) {
        console.error('Google AI request failed:', error);
        if (!openaiApiKey) {
          throw error; // If no OpenAI fallback, throw the Google AI error
        }
        console.log('Falling back to OpenAI API');
      }
    }

    // Fallback to OpenAI if Google AI failed or not available
    if (openaiApiKey) {
      console.log('Using OpenAI API for request');
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${openaiApiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          model: 'gpt-3.5-turbo',
          messages: [
            {
              role: 'system',
              content: `You are an experienced Ayurvedic practitioner and health advisor for SwasthVedha, a comprehensive AI-powered healthcare platform. Provide authentic, safe, and helpful Ayurvedic guidance based on traditional principles. Always include disclaimers about consulting healthcare professionals for serious conditions. Focus on natural remedies, lifestyle recommendations, and holistic wellness approaches rooted in Ayurvedic traditions. Keep responses patient-friendly and actionable.`
            },
            {
              role: 'user',
              content: prompt
            }
          ],
          max_tokens: maxTokens,
          temperature: 0.7
        })
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error('OpenAI API error:', response.status, response.statusText, errorText);
        
        // Check for specific quota/rate limit errors
        if (response.status === 429) {
          throw new Error('OpenAI API rate limit exceeded. Please wait a moment before trying again.');
        }
        if (response.status === 403 && (errorText.includes('quota') || errorText.includes('insufficient_quota'))) {
          throw new Error('OpenAI API quota exceeded. Please check your plan and billing details.');
        }
        
        throw new Error(`OpenAI API error: ${response.status} ${response.statusText} - ${errorText}`);
      }

      const data = await response.json();
      console.log('Successfully used OpenAI API');
      return data.choices[0]?.message?.content || 'I apologize, but I cannot provide a response at the moment. Please try again or consult with a healthcare professional.';
    }

    throw new Error('No working AI API available');
  };

  // Add to queue for rate limiting
  return new Promise((resolve, reject) => {
    requestQueue.push({ resolve, reject, request: makeRequest });
    processQueue();
  });
}

// Analyze symptoms endpoint
app.post("/make-server-f52ee635/ai/analyze-symptoms", async (c) => {
  const user = await authenticateUser(c);
  if (!user) {
    return c.json({ error: "Unauthorized" }, 401);
  }

  // Check rate limit
  if (!checkRateLimit(user.id)) {
    return c.json({ 
      error: "Rate limit exceeded. Please wait before making another request.",
      retryAfter: 60 
    }, 429);
  }

  try {
    const { symptoms, imageAnalysis, userProfile } = await c.req.json();
    
    let prompt = `As an Ayurvedic practitioner, analyze the following symptoms and provide recommendations:

Symptoms: ${symptoms.join(', ')}`;

    if (imageAnalysis) {
      prompt += `\nImage Analysis: ${imageAnalysis}`;
    }

    if (userProfile) {
      prompt += `\nUser Profile:`;
      if (userProfile.constitution) prompt += `\n- Constitution (Dosha): ${userProfile.constitution}`;
      if (userProfile.age) prompt += `\n- Age: ${userProfile.age}`;
      if (userProfile.gender) prompt += `\n- Gender: ${userProfile.gender}`;
      if (userProfile.lifestyle) prompt += `\n- Lifestyle: ${userProfile.lifestyle}`;
    }

    prompt += `\n\nProvide a detailed Ayurvedic analysis including:
1. Likely condition or imbalance
2. Confidence level (0.1 to 1.0)
3. Ayurvedic recommendations (diet, lifestyle)
4. Herbal remedies
5. Lifestyle modifications
6. Important precautions
7. Follow-up recommendations

Format your response as JSON with the following structure:
{
  "condition": "condition name",
  "confidence": 0.8,
  "recommendations": ["recommendation 1", "recommendation 2"],
  "herbs": ["herb 1", "herb 2"],
  "lifestyle": ["lifestyle change 1", "lifestyle change 2"],
  "precautions": ["precaution 1", "precaution 2"],
  "followUp": "follow-up recommendation"
}

Always include a disclaimer about consulting healthcare professionals.`;

    const response = await makeAIRequest(prompt, 800);
    
    // Extract JSON from response
    const jsonMatch = response.match(/\{[\s\S]*\}/);
    let analysis;
    
    if (jsonMatch) {
      try {
        analysis = JSON.parse(jsonMatch[0]);
      } catch (parseError) {
        console.error('Failed to parse AI response:', parseError);
        throw new Error('Invalid AI response format');
      }
    } else {
      throw new Error('No valid JSON found in AI response');
    }

    const result = {
      condition: analysis.condition || 'General wellness consultation recommended',
      confidence: Math.min(Math.max(analysis.confidence || 0.7, 0.1), 1.0),
      recommendations: analysis.recommendations || ['Maintain balanced diet', 'Practice regular exercise'],
      herbs: analysis.herbs || ['Triphala', 'Ashwagandha'],
      lifestyle: analysis.lifestyle || ['Regular sleep schedule', 'Stress management'],
      precautions: analysis.precautions || ['Consult healthcare provider for persistent symptoms'],
      followUp: analysis.followUp || 'Monitor symptoms and consult if they persist or worsen'
    };

    // Save analysis to user history
    const analysisRecord = {
      id: crypto.randomUUID(),
      user_id: user.id,
      symptoms,
      analysis: result,
      created_at: new Date().toISOString()
    };
    
    await kv.set(`analysis:${analysisRecord.id}`, analysisRecord);
    
    // Add to user's analysis history
    const userAnalyses = await kv.get(`user_analyses:${user.id}`) || [];
    userAnalyses.unshift(analysisRecord.id);
    await kv.set(`user_analyses:${user.id}`, userAnalyses.slice(0, 50));

    return c.json({ analysis: result });
  } catch (error) {
    console.error('AI analysis failed:', error);
    
    // Return fallback response
    const fallbackAnalysis = {
      condition: 'Analysis unavailable',
      confidence: 0.5,
      recommendations: [
        'Maintain a balanced diet with fresh, seasonal foods',
        'Practice regular meditation and yoga',
        'Ensure adequate sleep and rest',
        'Stay properly hydrated'
      ],
      herbs: ['Triphala for digestion', 'Brahmi for mental clarity'],
      lifestyle: [
        'Follow a regular daily routine',
        'Practice stress management techniques',
        'Engage in moderate physical activity'
      ],
      precautions: [
        'This is a general AI analysis and not medical advice',
        'Consult qualified healthcare professionals for proper diagnosis',
        'Do not use as substitute for professional medical consultation'
      ],
      followUp: 'Schedule consultation with qualified Ayurvedic practitioner or healthcare provider'
    };

    return c.json({ 
      analysis: fallbackAnalysis, 
      warning: 'AI analysis temporarily unavailable. Showing general recommendations.' 
    });
  }
});

// Ayurvedic advice endpoint
app.post("/make-server-f52ee635/ai/advice", async (c) => {
  const user = await authenticateUser(c);
  if (!user) {
    return c.json({ error: "Unauthorized" }, 401);
  }

  // Check rate limit
  if (!checkRateLimit(user.id)) {
    return c.json({ 
      error: "Rate limit exceeded. Please wait before making another request.",
      retryAfter: 60 
    }, 429);
  }

  try {
    const { question } = await c.req.json();
    
    const prompt = `As an Ayurvedic advisor, answer this question with traditional wisdom and practical guidance:

Question: ${question}

Provide a helpful, authentic response based on Ayurvedic principles. Include practical tips and always remind about consulting healthcare professionals when needed.`;

    const response = await makeAIRequest(prompt, 400);
    return c.json({ advice: response });
  } catch (error) {
    console.error('Ayurvedic advice generation failed:', error);
    const fallbackAdvice = 'I apologize, but I cannot provide an answer at the moment. Please consult with a qualified Ayurvedic practitioner for personalized guidance. In the meantime, focus on maintaining a balanced lifestyle with proper diet, adequate rest, and stress management.';
    return c.json({ advice: fallbackAdvice, warning: 'AI service temporarily unavailable' });
  }
});

// Constitution analysis endpoint
app.post("/make-server-f52ee635/ai/analyze-constitution", async (c) => {
  const user = await authenticateUser(c);
  if (!user) {
    return c.json({ error: "Unauthorized" }, 401);
  }

  // Check rate limit
  if (!checkRateLimit(user.id)) {
    return c.json({ 
      error: "Rate limit exceeded. Please wait before making another request.",
      retryAfter: 60 
    }, 429);
  }

  try {
    const { responses } = await c.req.json();
    
    const prompt = `Based on the following constitution analysis responses, determine the Ayurvedic dosha constitution:

${Object.entries(responses).map(([question, answer]) => `${question}: ${answer}`).join('\n')}

Analyze and provide results in JSON format:
{
  "primaryDosha": "Vata|Pitta|Kapha",
  "secondaryDosha": "Vata|Pitta|Kapha or null",
  "percentages": {"vata": 0.4, "pitta": 0.35, "kapha": 0.25},
  "description": "detailed explanation of this constitution",
  "recommendations": ["lifestyle recommendations specific to this constitution"]
}`;

    const response = await makeAIRequest(prompt, 600);
    
    try {
      const analysisResult = JSON.parse(response);
      return c.json({ constitution: analysisResult });
    } catch (parseError) {
      console.error('Failed to parse constitution analysis:', parseError);
      throw new Error('Invalid AI response format');
    }
  } catch (error) {
    console.error('Constitution analysis failed:', error);
    
    // Return balanced constitution as fallback
    const fallbackResult = {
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
    
    return c.json({ 
      constitution: fallbackResult, 
      warning: 'AI analysis temporarily unavailable. Showing balanced constitution.' 
    });
  }
});

// Wellness plan generation endpoint
app.post("/make-server-f52ee635/ai/generate-wellness-plan", async (c) => {
  const user = await authenticateUser(c);
  if (!user) {
    return c.json({ error: "Unauthorized" }, 401);
  }

  // Check rate limit
  if (!checkRateLimit(user.id)) {
    return c.json({ 
      error: "Rate limit exceeded. Please wait before making another request.",
      retryAfter: 60 
    }, 429);
  }

  try {
    const { userProfile } = await c.req.json();
    
    const prompt = `Create a personalized Ayurvedic wellness plan for:
    - Primary Dosha: ${userProfile.dosha || 'Unknown'}
    - Age: ${userProfile.age || 'Not specified'}
    - Health Concerns: ${userProfile.concerns?.join(', ') || 'General wellness'}
    - Lifestyle: ${userProfile.lifestyle || 'Not specified'}
    - Goals: ${userProfile.goals?.join(', ') || 'Overall health improvement'}

    Provide a comprehensive plan with specific, actionable recommendations in JSON format:
    {
      "dailyRoutine": ["morning routine items", "evening routine items"],
      "dietPlan": ["specific dietary recommendations"],
      "exerciseRecommendations": ["suitable exercises and yoga practices"],
      "mindfulnessPractices": ["meditation and breathing techniques"],
      "seasonalAdjustments": ["seasonal lifestyle modifications"]
    }`;

    const response = await makeAIRequest(prompt, 800);
    
    try {
      const wellnessPlan = JSON.parse(response);
      return c.json({ plan: wellnessPlan });
    } catch (parseError) {
      console.error('Failed to parse wellness plan:', parseError);
      throw new Error('Invalid AI response format');
    }
  } catch (error) {
    console.error('Failed to generate wellness plan:', error);
    
    // Return fallback plan
    const fallbackPlan = {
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
    
    return c.json({ 
      plan: fallbackPlan, 
      warning: 'AI service temporarily unavailable. Showing general wellness plan.' 
    });
  }
});

// Get personalized recommendations
app.get("/make-server-f52ee635/ai/recommendations", async (c) => {
  const user = await authenticateUser(c);
  if (!user) {
    return c.json({ error: "Unauthorized" }, 401);
  }

  try {
    const userData = await kv.get(`user:${user.id}`);
    const recentScans = await kv.get(`user_scans:${user.id}`) || [];
    
    // Mock AI recommendations based on user data
    const recommendations = {
      remedies: [
        {
          id: '1',
          title: 'Morning Turmeric Latte',
          description: 'Start your day with this anti-inflammatory drink',
          category: 'beverage',
          ingredients: ['Turmeric', 'Milk', 'Honey', 'Ginger'],
          benefits: ['Reduces inflammation', 'Boosts immunity']
        },
        {
          id: '2',
          title: 'Pranayama Breathing Exercise',
          description: 'Practice this daily for stress relief and mental clarity',
          category: 'exercise',
          duration: '10 minutes',
          benefits: ['Reduces stress', 'Improves focus']
        }
      ],
      products: [
        {
          id: '1',
          name: 'Organic Turmeric Powder',
          reason: 'Based on your recent wellness goals'
        }
      ],
      tips: [
        {
          id: '1',
          title: 'Stay Hydrated',
          description: 'Drink warm water throughout the day for better digestion'
        }
      ]
    };

    return c.json({ recommendations });
  } catch (error) {
    console.log('Recommendations error:', error);
    return c.json({ error: "Failed to fetch recommendations" }, 500);
  }
});

// Error handling middleware
app.onError((err, c) => {
  console.error('Server error:', err);
  return c.json({ error: "Internal server error" }, 500);
});

// 404 handler
app.notFound((c) => {
  return c.json({ error: "Endpoint not found" }, 404);
});

Deno.serve(app.fetch);