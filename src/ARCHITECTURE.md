# 🏗️ SwasthVedha Architecture

## 🔥 **CURRENT TECH STACK:**

### **🚀 Frontend:**
- **React** + **TypeScript** + **Tailwind CSS v4**
- **Motion/React** (animations)
- **ShadCN/UI** (components)
- **Lucide React** (icons)

### **🔐 Authentication & Database:**
- **Firebase Authentication** (Email/Password + Google OAuth)
- **Firestore Database** (Real-time, flexible documents)
- **Firebase SDK** with custom utilities

### **📁 File Storage:**
- **Supabase Storage** (images, documents, scan results)
- **Signed URLs** for secure file access

### **🎨 Design System:**
- **Glassmorphic theme** with green/earthy colors
- **Neon accents** and natural Ayurveda visuals
- **Dark/Light mode** support
- **Responsive** design

---

## 📊 **DATA ARCHITECTURE:**

### **🔥 Firestore Collections:**

#### **👤 `users`**
```typescript
{
  id: string,
  name: string,
  email: string,
  avatar?: string,
  createdAt: timestamp,
  profileCompleted: boolean,
  ayurvedaProfile: {
    constitution: string,
    healthGoals: string[],
    conditions: string[]
  }
}
```

#### **🔍 `scans`**
```typescript
{
  id: string,
  userId: string,
  scanType: string,
  condition: string,
  confidence: number,
  ayurvedicTreatment: string,
  instructions: string[],
  herbs: string[],
  lifestyle: string[],
  severity: 'low' | 'medium' | 'high',
  imageUrl?: string,
  createdAt: timestamp
}
```

#### **📅 `appointments`**
```typescript
{
  id: string,
  userId: string,
  practitioner: string,
  type: string,
  scheduledAt: timestamp,
  status: 'confirmed' | 'pending' | 'completed',
  notes?: string,
  createdAt: timestamp
}
```

#### **💚 `wellness_tracking`**
```typescript
{
  id: string,
  userId: string,
  date: timestamp,
  sleep_hours: number,
  stress_level: number,
  energy_level: number,
  mood: number,
  notes?: string,
  createdAt: timestamp
}
```

#### **🤖 `ai_recommendations`**
```typescript
{
  id: string,
  userId: string,
  type: string,
  title: string,
  content: string,
  category: string,
  confidence: number,
  createdAt: timestamp
}
```

---

## 🔄 **DATA FLOW:**

### **1. Authentication:**
```
User Input → Firebase Auth → Firestore User Profile → App State
```

### **2. Health Scans:**
```
Image Upload → AI Analysis → Firestore Scan Document → Dashboard Update
```

### **3. File Storage:**
```
File Upload → Supabase Storage → Signed URL → Firestore Reference
```

### **4. Real-time Updates:**
```
Firestore Change → Real-time Listener → Component Re-render
```

---

## 🛠️ **UTILITIES:**

### **🔥 Firebase Utils:**
- `/utils/firebase/config.tsx` - Firebase initialization
- `/utils/firebase/auth.tsx` - Authentication functions  
- `/utils/firebase/firestore.tsx` - Database operations

### **📁 Storage Utils:**
- Supabase storage utilities (kept for file handling)

### **🎨 UI Utils:**
- ShadCN components in `/components/ui/`
- Custom SwasthVedha components in `/components/`

---

## 🎯 **KEY FEATURES:**

### ✅ **WORKING:**
- **Complete authentication** (Email + Google OAuth)
- **Real-time dashboard** with live data
- **AI health scanning** with Firestore persistence
- **Responsive design** with glassmorphic theme
- **Demo mode** for immediate testing
- **Dark/Light mode** support

### 🚧 **IN PROGRESS:**
- Enhanced AI recommendations
- Appointment booking system
- Wellness tracking analytics
- Community forum features

---

## 🔧 **DEPLOYMENT:**

### **Demo Mode:**
- Works immediately with localStorage fallback
- No configuration required for testing

### **Production Mode:**
- Requires Firebase project setup
- Environment variables for Firebase config
- Supabase project for file storage

---

## 📱 **RESPONSIVE DESIGN:**

- **Mobile-first** approach
- **Sidebar** collapses on mobile
- **Touch-friendly** interactions
- **Progressive Web App** ready

---

## 🔐 **SECURITY:**

- **Firebase Auth** handles authentication
- **Firestore rules** protect user data
- **Signed URLs** for secure file access
- **Client-side validation** + server-side rules

---

This architecture provides a robust, scalable foundation for the SwasthVedha healthcare app with modern web technologies and Indian healthcare context. 🇮🇳✨