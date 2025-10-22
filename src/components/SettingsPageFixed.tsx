import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Settings, 
  User, 
  Bell, 
  Shield, 
  Moon, 
  Sun, 
  Globe, 
  Camera,
  Save,
  Mail,
  Phone,
  Calendar,
  MapPin,
  Edit,
  Heart,
  Activity,
  Scale,
  Droplets,
  Clock,
  Coffee,
  Cigarette,
  Shield as Insurance,
  Info,
  Ruler,
  Weight,
  CheckCircle
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Switch } from './ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import { Separator } from './ui/separator';
import { Sidebar } from './Sidebar';
import { toast } from 'sonner@2.0.3';
import { useLanguage } from '../utils/i18n/context';
import { LanguageSwitcher } from './LanguageSwitcher';
import { languages } from '../utils/i18n/languages';

type SettingsPageProps = {
  onNavigate: (page: string) => void;
  user: any;
  onLogout: () => void;
  isDarkMode: boolean;
  onToggleTheme: () => void;
};

export function SettingsPage({ onNavigate, user, onLogout, isDarkMode, onToggleTheme }: SettingsPageProps) {
  const { language, setLanguage, t } = useLanguage();
  const [activeTab, setActiveTab] = useState('profile');
  const [isEdited, setIsEdited] = useState(false);
  
  const [profileData, setProfileData] = useState({
    fullName: user?.name || user?.displayName || 'Priya Sharma',
    email: user?.email || 'priya.sharma@example.com',
    phone: '+91 9876543210',
    dateOfBirth: '1990-05-15',
    gender: 'female',
    location: 'Bengaluru, Karnataka',
    bio: 'Passionate about holistic wellness and Ayurvedic lifestyle. Always learning and sharing knowledge with the community.',
    constitution: 'Vata-Pitta',
    healthGoals: 'Stress management, Better sleep, Digestive health',
    
    // Enhanced profile fields
    height: '165',
    weight: '60',
    bloodGroup: 'O+',
    emergencyContact: '+91 9876543211',
    emergencyContactName: 'Family Member',
    occupation: 'Software Engineer',
    maritalStatus: 'single',
    dietaryPreferences: 'vegetarian',
    allergies: '',
    currentMedications: '',
    chronicConditions: '',
    previousSurgeries: '',
    familyMedicalHistory: '',
    smokingStatus: 'never',
    alcoholConsumption: 'never',
    exerciseFrequency: 'moderate',
    sleepHours: '7-8',
    stressLevel: 'moderate',
    waterIntake: '2-3',
    mentalHealthHistory: '',
    ayurvedicPractitioner: '',
    preferredLanguage: 'english',
    healthInsurance: '',
    insuranceProvider: ''
  });

  const [notificationSettings, setNotificationSettings] = useState({
    emailNotifications: true,
    pushNotifications: true,
    scanReminders: true,
    dailyTips: true,
    communityUpdates: false,
    marketingEmails: false,
    weeklyDigest: true,
    appointmentReminders: true
  });

  const [privacySettings, setPrivacySettings] = useState({
    profileVisibility: 'public',
    showHealthData: false,
    allowMessageRequests: true,
    showActivity: true,
    dataSharing: false,
    analyticsOptOut: false
  });

  const handleProfileChange = (field: string, value: string) => {
    setProfileData(prev => ({ ...prev, [field]: value }));
    setIsEdited(true);
  };

  const handleNotificationChange = (setting: string, value: boolean) => {
    setNotificationSettings(prev => ({ ...prev, [setting]: value }));
    localStorage.setItem('swasthvedha_notifications', JSON.stringify({...notificationSettings, [setting]: value}));
    toast.success('Notification settings updated');
  };

  const handlePrivacyChange = (setting: string, value: boolean | string) => {
    setPrivacySettings(prev => ({ ...prev, [setting]: value }));
    localStorage.setItem('swasthvedha_privacy', JSON.stringify({...privacySettings, [setting]: value}));
    toast.success('Privacy settings updated');
  };

  const handleSaveProfile = () => {
    try {
      // Save to localStorage in pure frontend mode
      const userData = {
        ...user,
        name: profileData.fullName,
        displayName: profileData.fullName,
        phone: profileData.phone,
        date_of_birth: profileData.dateOfBirth,
        gender: profileData.gender,
        location: profileData.location,
        bio: profileData.bio,
        constitution: profileData.constitution,
        height: profileData.height,
        weight: profileData.weight,
        blood_group: profileData.bloodGroup,
        emergency_contact: profileData.emergencyContact,
        emergency_contact_name: profileData.emergencyContactName,
        occupation: profileData.occupation,
        marital_status: profileData.maritalStatus,
        dietary_preferences: profileData.dietaryPreferences,
        allergies: profileData.allergies,
        current_medications: profileData.currentMedications,
        chronic_conditions: profileData.chronicConditions,
        previous_surgeries: profileData.previousSurgeries,
        family_medical_history: profileData.familyMedicalHistory,
        smoking_status: profileData.smokingStatus,
        alcohol_consumption: profileData.alcoholConsumption,
        exercise_frequency: profileData.exerciseFrequency,
        sleep_hours: profileData.sleepHours,
        stress_level: profileData.stressLevel,
        water_intake: profileData.waterIntake,
        mental_health_history: profileData.mentalHealthHistory,
        ayurvedic_practitioner: profileData.ayurvedicPractitioner,
        preferred_language: profileData.preferredLanguage,
        health_insurance: profileData.healthInsurance,
        insurance_provider: profileData.insuranceProvider
      };

      localStorage.setItem('swasthvedha_user', JSON.stringify(userData));
      localStorage.setItem('swasthvedha_profile', JSON.stringify(profileData));
      
      setIsEdited(false);
      toast.success('Profile updated successfully!');
    } catch (error) {
      console.error('Profile update error:', error);
      toast.error('Failed to update profile. Please try again.');
    }
  };

  const handleAvatarChange = () => {
    toast.success('Avatar upload feature coming soon!');
  };

  const settingsTabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'health', label: 'Health Info', icon: Heart },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'privacy', label: 'Privacy', icon: Shield },
    { id: 'appearance', label: 'Appearance', icon: isDarkMode ? Moon : Sun },
    { id: 'language', label: 'Language', icon: Globe },
    { id: 'about', label: 'About', icon: Info }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 dark:from-gray-900 dark:via-green-900/20 dark:to-emerald-900/20">
      <Sidebar 
        currentPage="settings" 
        onNavigate={onNavigate} 
        user={user} 
        onLogout={onLogout} 
      />

      <div className="ml-80 p-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent mb-2">
            Settings ⚙️
          </h1>
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            Manage your preferences and account settings
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Tabs */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-1"
          >
            <Card className="backdrop-blur-md bg-white/20 dark:bg-gray-800/20 border border-white/30 rounded-2xl shadow-lg">
              <CardContent className="p-6">
                <nav className="space-y-2">
                  {settingsTabs.map((tab) => (
                    <motion.button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                        activeTab === tab.id
                          ? 'bg-gradient-to-r from-green-500/20 to-emerald-500/20 text-green-600 dark:text-green-400 shadow-md'
                          : 'text-gray-600 dark:text-gray-400 hover:bg-white/10 dark:hover:bg-gray-800/10 hover:text-green-600 dark:hover:text-green-400'
                      }`}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <tab.icon className="h-5 w-5" />
                      <span className="font-medium">{tab.label}</span>
                    </motion.button>
                  ))}
                </nav>
              </CardContent>
            </Card>
          </motion.div>

          {/* Main Content */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-3"
          >
            {/* Pure Frontend Mode Indicator */}
            <Card className="ayur-glass-card mb-6">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span>Pure Frontend Mode</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  SwasthVedha is running in pure frontend mode with local data storage. 
                  All your data is stored locally in your browser.
                </p>
              </CardContent>
            </Card>

            {/* Profile Tab */}
            {activeTab === 'profile' && (
              <Card className="backdrop-blur-md bg-white/20 dark:bg-gray-800/20 border border-white/30 rounded-2xl shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <User className="h-6 w-6 text-green-600 dark:text-green-400" />
                    <span>Basic Information</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Avatar Section */}
                  <div className="flex items-center space-x-6">
                    <div className="relative">
                      <Avatar className="h-24 w-24">
                        <AvatarImage src={user?.avatar} alt={user?.name || user?.displayName} />
                        <AvatarFallback className="text-2xl bg-gradient-to-r from-green-500 to-emerald-500 text-white">
                          {(user?.name || user?.displayName || profileData.fullName)?.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <Button
                        size="sm"
                        onClick={handleAvatarChange}
                        className="absolute -bottom-2 -right-2 w-8 h-8 p-0 rounded-full bg-green-500 hover:bg-green-600 text-white"
                      >
                        <Camera className="h-4 w-4" />
                      </Button>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-800 dark:text-white">
                        {profileData.fullName}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400">
                        {profileData.constitution} Constitution
                      </p>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleAvatarChange}
                        className="mt-2 border-green-300 text-green-600 hover:bg-green-50 dark:border-green-600 dark:text-green-400"
                      >
                        <Edit className="h-4 w-4 mr-2" />
                        Change Photo
                      </Button>
                    </div>
                  </div>

                  <Separator />

                  {/* Basic Information */}
                  <div className="space-y-6">
                    <h4 className="text-lg font-semibold text-gray-800 dark:text-white">Basic Information</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="fullName">Full Name</Label>
                        <Input
                          id="fullName"
                          value={profileData.fullName}
                          onChange={(e) => handleProfileChange('fullName', e.target.value)}
                          className="backdrop-blur-sm bg-white/50 dark:bg-gray-800/50 border-white/30"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="email">Email Address</Label>
                        <div className="relative">
                          <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                          <Input
                            id="email"
                            value={profileData.email}
                            onChange={(e) => handleProfileChange('email', e.target.value)}
                            className="pl-10 backdrop-blur-sm bg-white/50 dark:bg-gray-800/50 border-white/30"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number</Label>
                        <div className="relative">
                          <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                          <Input
                            id="phone"
                            value={profileData.phone}
                            onChange={(e) => handleProfileChange('phone', e.target.value)}
                            className="pl-10 backdrop-blur-sm bg-white/50 dark:bg-gray-800/50 border-white/30"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="dateOfBirth">Date of Birth</Label>
                        <div className="relative">
                          <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                          <Input
                            id="dateOfBirth"
                            type="date"
                            value={profileData.dateOfBirth}
                            onChange={(e) => handleProfileChange('dateOfBirth', e.target.value)}
                            className="pl-10 backdrop-blur-sm bg-white/50 dark:bg-gray-800/50 border-white/30"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="gender">Gender</Label>
                        <Select
                          value={profileData.gender}
                          onValueChange={(value) => handleProfileChange('gender', value)}
                        >
                          <SelectTrigger className="backdrop-blur-sm bg-white/50 dark:bg-gray-800/50 border-white/30">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="female">Female</SelectItem>
                            <SelectItem value="male">Male</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                            <SelectItem value="prefer-not-to-say">Prefer not to say</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="location">Location</Label>
                        <div className="relative">
                          <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                          <Input
                            id="location"
                            value={profileData.location}
                            onChange={(e) => handleProfileChange('location', e.target.value)}
                            className="pl-10 backdrop-blur-sm bg-white/50 dark:bg-gray-800/50 border-white/30"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="bio">Bio</Label>
                      <Textarea
                        id="bio"
                        value={profileData.bio}
                        onChange={(e) => handleProfileChange('bio', e.target.value)}
                        rows={3}
                        className="backdrop-blur-sm bg-white/50 dark:bg-gray-800/50 border-white/30"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="healthGoals">Health Goals</Label>
                      <Textarea
                        id="healthGoals"
                        value={profileData.healthGoals}
                        onChange={(e) => handleProfileChange('healthGoals', e.target.value)}
                        rows={2}
                        className="backdrop-blur-sm bg-white/50 dark:bg-gray-800/50 border-white/30"
                      />
                    </div>
                  </div>

                  {isEdited && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex justify-end"
                    >
                      <Button
                        onClick={handleSaveProfile}
                        className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white"
                      >
                        <Save className="h-4 w-4 mr-2" />
                        Save Changes
                      </Button>
                    </motion.div>
                  )}
                </CardContent>
              </Card>
            )}

            {/* Health Information Tab */}
            {activeTab === 'health' && (
              <Card className="backdrop-blur-md bg-white/20 dark:bg-gray-800/20 border border-white/30 rounded-2xl shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Heart className="h-6 w-6 text-green-600 dark:text-green-400" />
                    <span>Health Information</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-8">
                  {/* Physical Information */}
                  <div className="space-y-6">
                    <h4 className="text-lg font-semibold text-gray-800 dark:text-white flex items-center">
                      <Scale className="h-5 w-5 mr-2" />
                      Physical Information
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="height">Height (cm)</Label>
                        <Input
                          id="height"
                          type="number"
                          value={profileData.height}
                          onChange={(e) => handleProfileChange('height', e.target.value)}
                          className="backdrop-blur-sm bg-white/50 dark:bg-gray-800/50 border-white/30"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="weight">Weight (kg)</Label>
                        <Input
                          id="weight"
                          type="number"
                          value={profileData.weight}
                          onChange={(e) => handleProfileChange('weight', e.target.value)}
                          className="backdrop-blur-sm bg-white/50 dark:bg-gray-800/50 border-white/30"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="bloodGroup">Blood Group</Label>
                        <Select
                          value={profileData.bloodGroup}
                          onValueChange={(value) => handleProfileChange('bloodGroup', value)}
                        >
                          <SelectTrigger className="backdrop-blur-sm bg-white/50 dark:bg-gray-800/50 border-white/30">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="A+">A+</SelectItem>
                            <SelectItem value="A-">A-</SelectItem>
                            <SelectItem value="B+">B+</SelectItem>
                            <SelectItem value="B-">B-</SelectItem>
                            <SelectItem value="AB+">AB+</SelectItem>
                            <SelectItem value="AB-">AB-</SelectItem>
                            <SelectItem value="O+">O+</SelectItem>
                            <SelectItem value="O-">O-</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="constitution">Ayurvedic Constitution</Label>
                        <Select
                          value={profileData.constitution}
                          onValueChange={(value) => handleProfileChange('constitution', value)}
                        >
                          <SelectTrigger className="backdrop-blur-sm bg-white/50 dark:bg-gray-800/50 border-white/30">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Vata">Vata</SelectItem>
                            <SelectItem value="Pitta">Pitta</SelectItem>
                            <SelectItem value="Kapha">Kapha</SelectItem>
                            <SelectItem value="Vata-Pitta">Vata-Pitta</SelectItem>
                            <SelectItem value="Pitta-Kapha">Pitta-Kapha</SelectItem>
                            <SelectItem value="Vata-Kapha">Vata-Kapha</SelectItem>
                            <SelectItem value="Tridoshic">Tridoshic</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Notifications Tab */}
            {activeTab === 'notifications' && (
              <Card className="backdrop-blur-md bg-white/20 dark:bg-gray-800/20 border border-white/30 rounded-2xl shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Bell className="h-6 w-6 text-green-600 dark:text-green-400" />
                    <span>Notification Preferences</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {Object.entries(notificationSettings).map(([key, value]) => (
                    <div key={key} className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label className="text-base">
                          {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                        </Label>
                        <div className="text-sm text-muted-foreground">
                          Receive notifications for {key.toLowerCase().replace(/([A-Z])/g, ' $1')}
                        </div>
                      </div>
                      <Switch
                        checked={value}
                        onCheckedChange={(checked) => handleNotificationChange(key, checked)}
                      />
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}

            {/* Appearance Tab */}
            {activeTab === 'appearance' && (
              <Card className="backdrop-blur-md bg-white/20 dark:bg-gray-800/20 border border-white/30 rounded-2xl shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    {isDarkMode ? <Moon className="h-6 w-6 text-green-600 dark:text-green-400" /> : <Sun className="h-6 w-6 text-green-600 dark:text-green-400" />}
                    <span>Appearance</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label className="text-base">Dark Mode</Label>
                      <div className="text-sm text-muted-foreground">
                        Switch between light and dark themes
                      </div>
                    </div>
                    <Switch
                      checked={isDarkMode}
                      onCheckedChange={onToggleTheme}
                    />
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Language Tab */}
            {activeTab === 'language' && (
              <Card className="backdrop-blur-md bg-white/20 dark:bg-gray-800/20 border border-white/30 rounded-2xl shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Globe className="h-6 w-6 text-green-600 dark:text-green-400" />
                    <span>Language Settings</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <Label className="text-base">Select Language</Label>
                    <LanguageSwitcher />
                    <div className="text-sm text-muted-foreground">
                      Current language: {languages.find(lang => lang.code === language)?.name}
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* About Tab */}
            {activeTab === 'about' && (
              <Card className="backdrop-blur-md bg-white/20 dark:bg-gray-800/20 border border-white/30 rounded-2xl shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Info className="h-6 w-6 text-green-600 dark:text-green-400" />
                    <span>About SwasthVedha</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div>
                      <h3 className="font-semibold text-lg">SwasthVedha</h3>
                      <p className="text-sm text-muted-foreground">Version 1.0.0</p>
                    </div>
                    <div>
                      <p className="text-sm">
                        SwasthVedha is an AI-powered Ayurvedic healthcare platform that combines ancient wisdom 
                        with modern technology to provide personalized health insights and recommendations.
                      </p>
                    </div>
                    <div>
                      <h4 className="font-medium">Developer</h4>
                      <p className="text-sm text-muted-foreground">BMSIT Student Project</p>
                    </div>
                    <div>
                      <h4 className="font-medium">Contact</h4>
                      <p className="text-sm text-muted-foreground">support@swasthvedha.in</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}