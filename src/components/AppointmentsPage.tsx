import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Calendar, 
  Clock, 
  User, 
  Phone, 
  Video, 
  MapPin, 
  Plus,
  Search,
  Filter,
  CheckCircle,
  XCircle,
  AlertCircle,
  Star,
  Award
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from './ui/dialog';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import { Sidebar } from './Sidebar';
import { toast } from 'sonner@2.0.3';

type AppointmentsPageProps = {
  onNavigate: (page: string) => void;
  user: any;
  onLogout: () => void;
};

type Appointment = {
  id: string;
  doctorName: string;
  doctorSpecialty: string;
  doctorAvatar: string;
  doctorRating: number;
  date: Date;
  time: string;
  duration: number;
  type: 'video' | 'phone' | 'in-person';
  status: 'upcoming' | 'completed' | 'cancelled';
  location?: string;
  notes?: string;
  symptoms: string[];
  prescription?: string;
  followUp?: Date;
};

type Doctor = {
  id: string;
  name: string;
  specialty: string;
  avatar: string;
  rating: number;
  experience: number;
  consultationFee: number;
  languages: string[];
  availability: string[];
  qualifications: string[];
  isOnline: boolean;
};

export function AppointmentsPage({ onNavigate, user, onLogout }: AppointmentsPageProps) {
  const [activeTab, setActiveTab] = useState('upcoming');
  const [showBookingDialog, setShowBookingDialog] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('all');
  
  const [bookingForm, setBookingForm] = useState({
    date: '',
    time: '',
    type: 'video',
    symptoms: '',
    notes: ''
  });

  const appointments: Appointment[] = [
    {
      id: '1',
      doctorName: 'Dr. Priya Sharma',
      doctorSpecialty: 'General Ayurveda',
      doctorAvatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=64&h=64&fit=crop&crop=face',
      doctorRating: 4.9,
      date: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
      time: '10:00 AM',
      duration: 45,
      type: 'video',
      status: 'upcoming',
      symptoms: ['Digestive issues', 'Low energy'],
      notes: 'Follow-up consultation for digestive health'
    },
    {
      id: '2',
      doctorName: 'Dr. Rakesh Gupta',
      doctorSpecialty: 'Panchakarma Specialist',
      doctorAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=64&h=64&fit=crop&crop=face',
      doctorRating: 4.8,
      date: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
      time: '2:30 PM',
      duration: 60,
      type: 'in-person',
      status: 'upcoming',
      location: 'Wellness Center, Downtown',
      symptoms: ['Joint pain', 'Stress'],
      notes: 'Detox consultation and treatment planning'
    },
    {
      id: '3',
      doctorName: 'Dr. Anjali Mehta',
      doctorSpecialty: 'Women\'s Health',
      doctorAvatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=64&h=64&fit=crop&crop=face',
      doctorRating: 4.7,
      date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
      time: '11:00 AM',
      duration: 30,
      type: 'video',
      status: 'completed',
      symptoms: ['Hormonal imbalance'],
      prescription: 'Ashwagandha 500mg twice daily, Shatavari powder 1 tsp with warm milk',
      followUp: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
    }
  ];

  const doctors: Doctor[] = [
    {
      id: '1',
      name: 'Dr. Priya Sharma',
      specialty: 'General Ayurveda',
      avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=64&h=64&fit=crop&crop=face',
      rating: 4.9,
      experience: 15,
      consultationFee: 1500,
      languages: ['English', 'Hindi', 'Sanskrit'],
      availability: ['Mon-Fri: 9AM-6PM', 'Sat: 9AM-2PM'],
      qualifications: ['BAMS', 'MD Ayurveda', 'PhD Panchakarma'],
      isOnline: true
    },
    {
      id: '2',
      name: 'Dr. Rakesh Gupta',
      specialty: 'Panchakarma Specialist',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=64&h=64&fit=crop&crop=face',
      rating: 4.8,
      experience: 20,
      consultationFee: 2000,
      languages: ['English', 'Hindi'],
      availability: ['Tue-Sat: 10AM-5PM'],
      qualifications: ['BAMS', 'MD Panchakarma', 'Diploma in Yoga'],
      isOnline: false
    },
    {
      id: '3',
      name: 'Dr. Anjali Mehta',
      specialty: 'Women\'s Health',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=64&h=64&fit=crop&crop=face',
      rating: 4.7,
      experience: 12,
      consultationFee: 1800,
      languages: ['English', 'Hindi', 'Gujarati'],
      availability: ['Mon-Wed-Fri: 9AM-4PM'],
      qualifications: ['BAMS', 'MD Streeroga', 'Diploma in Nutrition'],
      isOnline: true
    },
    {
      id: '4',
      name: 'Dr. Suresh Patel',
      specialty: 'Respiratory & Skin',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=64&h=64&fit=crop&crop=face',
      rating: 4.6,
      experience: 18,
      consultationFee: 1700,
      languages: ['English', 'Hindi', 'Marathi'],
      availability: ['Mon-Thu: 8AM-3PM', 'Fri: 8AM-12PM'],
      qualifications: ['BAMS', 'MD Kayachikitsa', 'Fellowship in Pulmonology'],
      isOnline: true
    }
  ];

  const specialties = [
    { id: 'all', name: 'All Specialties' },
    { id: 'general', name: 'General Ayurveda' },
    { id: 'panchakarma', name: 'Panchakarma' },
    { id: 'womens-health', name: 'Women\'s Health' },
    { id: 'respiratory', name: 'Respiratory & Skin' },
    { id: 'digestive', name: 'Digestive Health' },
    { id: 'mental-health', name: 'Mental Health' }
  ];

  const filteredAppointments = appointments.filter(appointment => {
    if (activeTab === 'upcoming') return appointment.status === 'upcoming';
    if (activeTab === 'completed') return appointment.status === 'completed';
    if (activeTab === 'cancelled') return appointment.status === 'cancelled';
    return true;
  });

  const filteredDoctors = doctors.filter(doctor => {
    const matchesSearch = doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doctor.specialty.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSpecialty = selectedSpecialty === 'all' || 
                            doctor.specialty.toLowerCase().includes(selectedSpecialty.replace('-', ' '));
    return matchesSearch && matchesSpecialty;
  });

  const handleBookAppointment = () => {
    if (!selectedDoctor || !bookingForm.date || !bookingForm.time) {
      toast.error('Please fill in all required fields');
      return;
    }

    toast.success('Appointment booked successfully!');
    setShowBookingDialog(false);
    setSelectedDoctor(null);
    setBookingForm({ date: '', time: '', type: 'video', symptoms: '', notes: '' });
  };

  const handleCancelAppointment = (appointmentId: string) => {
    toast.success('Appointment cancelled successfully');
  };

  const handleRescheduleAppointment = (appointmentId: string) => {
    toast.success('Appointment rescheduled successfully');
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'upcoming': return 'text-blue-600 bg-blue-100 dark:bg-blue-900/20 dark:text-blue-400';
      case 'completed': return 'text-green-600 bg-green-100 dark:bg-green-900/20 dark:text-green-400';
      case 'cancelled': return 'text-red-600 bg-red-100 dark:bg-red-900/20 dark:text-red-400';
      default: return 'text-gray-600 bg-gray-100 dark:bg-gray-800 dark:text-gray-400';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'upcoming': return AlertCircle;
      case 'completed': return CheckCircle;
      case 'cancelled': return XCircle;
      default: return Clock;
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'video': return Video;
      case 'phone': return Phone;
      case 'in-person': return MapPin;
      default: return Video;
    }
  };

  const formatDate = (date: Date | string) => {
    const targetDate = date instanceof Date ? date : new Date(date);
    return targetDate.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 dark:from-gray-900 dark:via-green-900/20 dark:to-emerald-900/20">
      <Sidebar 
        currentPage="appointments" 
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
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent mb-2">
                Appointments 📅
              </h1>
              <p className="text-gray-600 dark:text-gray-400 text-lg">
                Schedule consultations with experienced Ayurvedic practitioners
              </p>
            </div>
            <Dialog open={showBookingDialog} onOpenChange={setShowBookingDialog}>
              <DialogTrigger asChild>
                <Button className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white shadow-lg">
                  <Plus className="h-5 w-5 mr-2" />
                  Book Appointment
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>Book New Appointment</DialogTitle>
                  <DialogDescription>
                    Choose a doctor and schedule your consultation with experienced Ayurvedic practitioners.
                  </DialogDescription>
                </DialogHeader>
                
                {!selectedDoctor ? (
                  // Doctor Selection
                  <div className="space-y-6">
                    <div className="flex gap-4 items-center">
                      <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <Input
                          placeholder="Search doctors..."
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          className="pl-10"
                        />
                      </div>
                      <Select value={selectedSpecialty} onValueChange={setSelectedSpecialty}>
                        <SelectTrigger className="w-48">
                          <SelectValue placeholder="Specialty" />
                        </SelectTrigger>
                        <SelectContent>
                          {specialties.map(specialty => (
                            <SelectItem key={specialty.id} value={specialty.id}>
                              {specialty.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-96 overflow-y-auto">
                      {filteredDoctors.map((doctor) => (
                        <Card key={doctor.id} className="cursor-pointer hover:shadow-lg transition-shadow">
                          <CardContent className="p-4">
                            <div className="flex items-start space-x-4">
                              <div className="relative">
                                <Avatar className="h-16 w-16">
                                  <AvatarImage src={doctor.avatar} alt={doctor.name} />
                                  <AvatarFallback>{doctor.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                                {doctor.isOnline && (
                                  <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-white"></div>
                                )}
                              </div>
                              <div className="flex-1">
                                <div className="flex items-center justify-between mb-2">
                                  <h3 className="font-bold text-gray-800 dark:text-white">{doctor.name}</h3>
                                  <Badge className="bg-green-100 text-green-600">
                                    <Star className="h-3 w-3 mr-1" />
                                    {doctor.rating}
                                  </Badge>
                                </div>
                                <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{doctor.specialty}</p>
                                <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">
                                  {doctor.experience} years experience
                                </p>
                                <div className="flex items-center justify-between">
                                  <span className="text-sm font-medium text-green-600 dark:text-green-400">
                                    ₹{doctor.consultationFee.toLocaleString('en-IN')}
                                  </span>
                                  <Button
                                    size="sm"
                                    onClick={() => setSelectedDoctor(doctor)}
                                    className="bg-green-500 hover:bg-green-600 text-white"
                                  >
                                    Select
                                  </Button>
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                ) : (
                  // Booking Form
                  <div className="space-y-6">
                    <div className="flex items-center space-x-4 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={selectedDoctor.avatar} alt={selectedDoctor.name} />
                        <AvatarFallback>{selectedDoctor.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <h3 className="font-bold text-gray-800 dark:text-white">{selectedDoctor.name}</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{selectedDoctor.specialty}</p>
                        <p className="text-sm text-green-600 dark:text-green-400">
                          Consultation Fee: ₹{selectedDoctor.consultationFee.toLocaleString('en-IN')}
                        </p>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setSelectedDoctor(null)}
                        className="ml-auto"
                      >
                        Change Doctor
                      </Button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="date">Preferred Date *</Label>
                        <Input
                          id="date"
                          type="date"
                          value={bookingForm.date}
                          onChange={(e) => setBookingForm(prev => ({ ...prev, date: e.target.value }))}
                          min={new Date().toISOString().split('T')[0]}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="time">Preferred Time *</Label>
                        <Select
                          value={bookingForm.time}
                          onValueChange={(value) => setBookingForm(prev => ({ ...prev, time: value }))}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select time" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="9:00 AM">9:00 AM</SelectItem>
                            <SelectItem value="10:00 AM">10:00 AM</SelectItem>
                            <SelectItem value="11:00 AM">11:00 AM</SelectItem>
                            <SelectItem value="2:00 PM">2:00 PM</SelectItem>
                            <SelectItem value="3:00 PM">3:00 PM</SelectItem>
                            <SelectItem value="4:00 PM">4:00 PM</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="type">Consultation Type</Label>
                        <Select
                          value={bookingForm.type}
                          onValueChange={(value) => setBookingForm(prev => ({ ...prev, type: value }))}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="video">Video Call</SelectItem>
                            <SelectItem value="phone">Phone Call</SelectItem>
                            <SelectItem value="in-person">In-Person</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="symptoms">Main Symptoms/Concerns</Label>
                      <Textarea
                        id="symptoms"
                        placeholder="Describe your main health concerns..."
                        value={bookingForm.symptoms}
                        onChange={(e) => setBookingForm(prev => ({ ...prev, symptoms: e.target.value }))}
                        rows={3}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="notes">Additional Notes</Label>
                      <Textarea
                        id="notes"
                        placeholder="Any additional information for the doctor..."
                        value={bookingForm.notes}
                        onChange={(e) => setBookingForm(prev => ({ ...prev, notes: e.target.value }))}
                        rows={2}
                      />
                    </div>

                    <div className="flex justify-end space-x-2 pt-4">
                      <Button variant="outline" onClick={() => setShowBookingDialog(false)}>
                        Cancel
                      </Button>
                      <Button onClick={handleBookAppointment} className="bg-gradient-to-r from-green-500 to-emerald-500 text-white">
                        Book Appointment
                      </Button>
                    </div>
                  </div>
                )}
              </DialogContent>
            </Dialog>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8"
        >
          <Card className="backdrop-blur-md bg-white/20 dark:bg-gray-800/20 border border-white/30 rounded-2xl shadow-lg">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 text-white flex items-center justify-center">
                <Calendar className="h-6 w-6" />
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Total Appointments</p>
              <p className="text-2xl font-bold text-gray-800 dark:text-white">{appointments.length}</p>
            </CardContent>
          </Card>

          <Card className="backdrop-blur-md bg-white/20 dark:bg-gray-800/20 border border-white/30 rounded-2xl shadow-lg">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 text-white flex items-center justify-center">
                <CheckCircle className="h-6 w-6" />
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Completed</p>
              <p className="text-2xl font-bold text-gray-800 dark:text-white">
                {appointments.filter(a => a.status === 'completed').length}
              </p>
            </CardContent>
          </Card>

          <Card className="backdrop-blur-md bg-white/20 dark:bg-gray-800/20 border border-white/30 rounded-2xl shadow-lg">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-gradient-to-r from-orange-500 to-red-500 text-white flex items-center justify-center">
                <AlertCircle className="h-6 w-6" />
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Upcoming</p>
              <p className="text-2xl font-bold text-gray-800 dark:text-white">
                {appointments.filter(a => a.status === 'upcoming').length}
              </p>
            </CardContent>
          </Card>

          <Card className="backdrop-blur-md bg-white/20 dark:bg-gray-800/20 border border-white/30 rounded-2xl shadow-lg">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-gradient-to-r from-purple-500 to-violet-500 text-white flex items-center justify-center">
                <User className="h-6 w-6" />
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Doctors</p>
              <p className="text-2xl font-bold text-gray-800 dark:text-white">{doctors.length}</p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-8"
        >
          <Card className="backdrop-blur-md bg-white/20 dark:bg-gray-800/20 border border-white/30 rounded-2xl shadow-lg">
            <CardContent className="p-6">
              <div className="flex space-x-2">
                {[
                  { id: 'upcoming', label: 'Upcoming', count: appointments.filter(a => a.status === 'upcoming').length },
                  { id: 'completed', label: 'Completed', count: appointments.filter(a => a.status === 'completed').length },
                  { id: 'cancelled', label: 'Cancelled', count: appointments.filter(a => a.status === 'cancelled').length }
                ].map((tab) => (
                  <Button
                    key={tab.id}
                    variant={activeTab === tab.id ? "default" : "ghost"}
                    onClick={() => setActiveTab(tab.id)}
                    className={activeTab === tab.id 
                      ? "bg-gradient-to-r from-green-500 to-emerald-500 text-white" 
                      : "text-gray-600 dark:text-gray-400 hover:text-green-600 dark:hover:text-green-400"
                    }
                  >
                    {tab.label}
                    <Badge variant="secondary" className="ml-2">
                      {tab.count}
                    </Badge>
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Appointments List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="space-y-6"
        >
          {filteredAppointments.length > 0 ? (
            filteredAppointments.map((appointment, index) => {
              const StatusIcon = getStatusIcon(appointment.status);
              const TypeIcon = getTypeIcon(appointment.type);
              
              return (
                <motion.div
                  key={appointment.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  whileHover={{ y: -2 }}
                >
                  <Card className="backdrop-blur-md bg-white/20 dark:bg-gray-800/20 border border-white/30 hover:bg-white/30 dark:hover:bg-gray-800/30 transition-all duration-300 rounded-2xl shadow-lg hover:shadow-xl">
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <Avatar className="h-16 w-16">
                          <AvatarImage src={appointment.doctorAvatar} alt={appointment.doctorName} />
                          <AvatarFallback>{appointment.doctorName.charAt(0)}</AvatarFallback>
                        </Avatar>

                        <div className="flex-1">
                          <div className="flex items-start justify-between mb-3">
                            <div>
                              <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-1">
                                {appointment.doctorName}
                              </h3>
                              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                                {appointment.doctorSpecialty}
                              </p>
                              <div className="flex items-center space-x-1 mb-2">
                                <Star className="h-4 w-4 text-yellow-400 fill-current" />
                                <span className="text-sm text-gray-600 dark:text-gray-400">
                                  {appointment.doctorRating}
                                </span>
                              </div>
                            </div>
                            <Badge className={getStatusColor(appointment.status)}>
                              <StatusIcon className="h-3 w-3 mr-1" />
                              {appointment.status}
                            </Badge>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                            <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                              <Calendar className="h-4 w-4" />
                              <span>{formatDate(appointment.date)}</span>
                            </div>
                            <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                              <Clock className="h-4 w-4" />
                              <span>{appointment.time} ({appointment.duration} min)</span>
                            </div>
                            <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                              <TypeIcon className="h-4 w-4" />
                              <span className="capitalize">{appointment.type.replace('-', ' ')}</span>
                            </div>
                          </div>

                          {appointment.location && (
                            <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400 mb-4">
                              <MapPin className="h-4 w-4" />
                              <span>{appointment.location}</span>
                            </div>
                          )}

                          <div className="mb-4">
                            <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                              Symptoms/Concerns:
                            </h4>
                            <div className="flex flex-wrap gap-2">
                              {appointment.symptoms.map((symptom, i) => (
                                <Badge key={i} variant="outline" className="text-xs bg-blue-50 dark:bg-blue-900/20">
                                  {symptom}
                                </Badge>
                              ))}
                            </div>
                          </div>

                          {appointment.notes && (
                            <div className="mb-4">
                              <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                Notes:
                              </h4>
                              <p className="text-sm text-gray-600 dark:text-gray-400">
                                {appointment.notes}
                              </p>
                            </div>
                          )}

                          {appointment.prescription && (
                            <div className="mb-4 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                              <h4 className="text-sm font-medium text-green-700 dark:text-green-300 mb-1">
                                Prescription:
                              </h4>
                              <p className="text-sm text-green-600 dark:text-green-400">
                                {appointment.prescription}
                              </p>
                            </div>
                          )}

                          <div className="flex items-center justify-between">
                            <div className="flex space-x-2">
                              {appointment.status === 'upcoming' && (
                                <>
                                  <Button 
                                    size="sm" 
                                    variant="outline" 
                                    onClick={() => handleCancelAppointment(appointment.id)}
                                    className="text-red-600 border-red-300 hover:bg-red-50"
                                  >
                                    Cancel
                                  </Button>
                                  <Button 
                                    size="sm" 
                                    variant="outline" 
                                    onClick={() => handleRescheduleAppointment(appointment.id)}
                                    className="text-blue-600 border-blue-300 hover:bg-blue-50"
                                  >
                                    Reschedule
                                  </Button>
                                </>
                              )}
                              {appointment.status === 'completed' && appointment.followUp && (
                                <Button size="sm" className="bg-green-500 hover:bg-green-600 text-white">
                                  Book Follow-up
                                </Button>
                              )}
                            </div>
                            
                            {appointment.followUp && (
                              <div className="text-sm text-gray-500 dark:text-gray-400">
                                Follow-up: {appointment.followUp.toLocaleDateString()}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })
          ) : (
            <Card className="backdrop-blur-md bg-white/20 dark:bg-gray-800/20 border border-white/30 rounded-2xl shadow-lg">
              <CardContent className="p-12 text-center">
                <Calendar className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">
                  No {activeTab} appointments
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  {activeTab === 'upcoming' 
                    ? 'Schedule your first consultation with our experienced practitioners.'
                    : `You don't have any ${activeTab} appointments yet.`
                  }
                </p>
                {activeTab === 'upcoming' && (
                  <Button
                    onClick={() => setShowBookingDialog(true)}
                    className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Book Your First Appointment
                  </Button>
                )}
              </CardContent>
            </Card>
          )}
        </motion.div>
      </div>
    </div>
  );
}