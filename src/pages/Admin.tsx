import { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Settings, 
  Layers, 
  MessageSquare, 
  LogOut, 
  Save, 
  Plus, 
  Trash2, 
  Image as ImageIcon,
  CheckCircle,
  ListTodo,
  AlertCircle,
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  User,
  Users,
  Briefcase,
  Star,
  Palette,
  Moon,
  Sun,
  Bell,
  MessageCircle,
  Check,
  X,
  Sliders,
  Send,
  ChevronDown,
  RefreshCw
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip as RechartsTooltip, 
  ResponsiveContainer, 
  LineChart, 
  Line,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts';
import { generateInquiryReply, generateWeddingStory } from '../services/geminiService';
import { 
  format, 
  addMonths, 
  subMonths, 
  startOfMonth, 
  endOfMonth, 
  startOfWeek, 
  endOfWeek, 
  isSameMonth, 
  isSameDay, 
  addDays, 
  eachDayOfInterval 
} from 'date-fns';
import { useApp } from '../context/AppContext';

const SidebarItem = ({ icon: Icon, label, active, onClick }) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center space-x-4 px-8 py-4 transition-all duration-300 border-l-4 ${
      active 
      ? 'bg-brand-cream/5 text-[#fdfcfb] border-brand-accent font-bold shadow-sm' 
      : 'text-[#9c8e84] border-transparent hover:text-[#fdfcfb] hover:bg-brand-cream/5 font-medium'
    }`}
  >
    <Icon size={18} className={`transition-colors ${active ? 'text-brand-accent' : 'text-[#8c7f76]'}`} />
    <span className="text-[11px] uppercase tracking-[0.25em] font-sans">{label}</span>
  </button>
);

const SectionHeader = ({ title, description }) => (
  <div className="mb-10">
    <h2 className="text-3xl md:text-4xl font-serif font-medium text-brand-brown dark:text-brand-cream tracking-tight mb-2.5">{title}</h2>
    <div className="flex items-center space-x-3">
        <div className="h-[1px] w-10 bg-brand-accent/40" />
        <p className="text-[10px] uppercase tracking-[0.25em] text-brand-accent font-bold opacity-80">{description}</p>
    </div>
  </div>
);

const InputGroup = ({ label, value, onChange, type = "text", placeholder = "" }) => (
  <div className="space-y-1.5 flex flex-col">
    <label className="text-[10px] md:text-[11px] uppercase tracking-[0.2em] font-bold text-brand-accent font-sans">{label}</label>
    <input 
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="bg-white dark:bg-slate-900 border border-brand-accent/20 rounded-lg px-4 py-3.5 text-sm dark:text-white focus:outline-none focus:ring-1 focus:ring-brand-brown focus:border-brand-brown transition-all font-light text-brand-text placeholder-brand-accent/40 shadow-sm"
    />
  </div>
);

const TextAreaGroup = ({ label, value, onChange, placeholder = "" }) => (
  <div className="space-y-1.5 flex flex-col">
    <label className="text-[10px] md:text-[11px] uppercase tracking-[0.2em] font-bold text-brand-accent font-sans">{label}</label>
    <textarea 
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      rows={4}
      className="bg-white dark:bg-slate-900 border border-brand-accent/20 rounded-lg px-4 py-3.5 text-sm dark:text-white focus:outline-none focus:ring-1 focus:ring-brand-brown focus:border-brand-brown transition-all font-light text-brand-text placeholder-brand-accent/40 shadow-sm resize-none leading-relaxed"
    />
  </div>
);

const ToggleSwitch = ({ label, active, onToggle }) => (
  <div className="flex items-center justify-between py-2">
    <span className="text-xs font-semibold uppercase tracking-wider text-brand-brown dark:text-brand-cream">{label}</span>
    <button 
      onClick={onToggle}
      className={`w-12 h-6 rounded-full transition-colors relative cursor-pointer ${active ? 'bg-brand-brown' : 'bg-gray-200 dark:bg-slate-800'}`}
    >
      <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${active ? 'left-7 font-sans' : 'left-1 font-sans'}`} />
    </button>
  </div>
);

export default function Admin() {
  const { 
    services, addService, deleteService, toggleService, updateService, 
    portfolio, addPortfolioItem, deletePortfolioItem, updatePortfolioItem,
    inquiries, deleteInquiry, updateInquiryStatus,
    clients, addClient, updateClient, deleteClient,
    vendors, addVendor, updateVendor, deleteVendor,
    tasks, addTask, toggleTask, deleteTask,
    testimonials, addTestimonial, deleteTestimonial, updateTestimonial,
    analyticsData
  } = useApp();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSaving, setIsSaving] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [aiDraft, setAiDraft] = useState('');
  const [isAiModalOpen, setIsAiModalOpen] = useState(false);
  const [saveStatus, setSaveStatus] = useState(null);
  
  // --- Notifications & WhatsApp Alert Reminder System ---
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [notificationConfigTab, setNotificationConfigTab] = useState('alerts'); // 'alerts' | 'templates'
  const [notificationTemplate, setNotificationTemplate] = useState('Gentle Reminder {client}, your wedding event "{title}" is in {days} days! We have scheduled everything. Looking forward to making it magical!');
  
  const [notifications, setNotifications] = useState([
    {
      id: "notif-1",
      title: "Roy & Sharma Grand Wedding",
      client: "Aman Roy",
      daysLeft: 5,
      eventDate: "May 28, 2026",
      phone: "+91 98765 43210",
      type: "WhatsApp Reminder (5 Days)",
      status: "WhatsApp Alert Scheduled",
      statusColor: "text-amber-600 bg-amber-50 border-amber-200",
      description: "Auto-trigger scheduled to send a WhatsApp check to confirm final decoration selection.",
      sent: false,
      read: false,
    },
    {
      id: "notif-2",
      title: "Malhotra & Verma Sunset Ceremony",
      client: "Deepak Malhotra",
      daysLeft: 3,
      eventDate: "May 26, 2026",
      phone: "+91 91234 56789",
      type: "WhatsApp Reminder (3 Days)",
      status: "WhatsApp Message Sent Successfully",
      statusColor: "text-green-600 bg-green-50 border-green-200",
      description: "WhatsApp ping delivered to Deepak Malhotra (+91 91234 56789) today with template tracking ID: #WHA-2831.",
      sent: true,
      read: false,
    },
    {
      id: "notif-3",
      title: "Kapoor Lawn Gala & Reception",
      client: "Ritu Kapoor",
      daysLeft: 5,
      eventDate: "May 28, 2026",
      phone: "+91 88776 65544",
      type: "WhatsApp Reminder (5 Days)",
      status: "WhatsApp Alert Sent Successfully",
      statusColor: "text-green-600 bg-green-50 border-green-200",
      description: "WhatsApp ping delivered to Ritu Kapoor (+91 88776 65544) today with template tracking ID: #WHA-2742.",
      sent: true,
      read: true,
    },
    {
      id: "notif-4",
      title: "Siddharth & Meera Forest Wedding",
      client: "Siddharth Sen",
      daysLeft: 12,
      eventDate: "June 04, 2026",
      phone: "+91 70012 34567",
      type: "Upcoming Event Prep",
      status: "Auto-alerts Scheduled (5d & 3d prior)",
      statusColor: "text-blue-500 bg-blue-50 border-blue-100",
      description: "Auto-alerts will queue the 5-day alert to +91 70012 34567 on May 30 and 3-day alert on June 01, sending templates.",
      sent: false,
      read: true,
    }
  ]);

  const [toastMessage, setToastMessage] = useState(null);

  const triggerManualWhatsApp = (notif) => {
    setToastMessage({
      title: "WhatsApp Dispatch Launched!",
      body: `Sending WhatsApp alert reminder to ${notif.client} (${notif.phone}) for event "${notif.title}".`
    });
    
    setNotifications(prev => prev.map(n => {
      if (n.id === notif.id) {
        return {
          ...n,
          status: "WhatsApp Alert Sent Successfully",
          statusColor: "text-green-600 bg-green-50 border-green-200",
          sent: true,
          description: `Manual override alert sent successfully to cell ${notif.phone} template tracking ID: #WHA-MANUAL.`
        };
      }
      return n;
    }));

    // Add to dispatch audit log
    const now = new Date();
    const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;
    setDispatchLogs(prev => [
      { time: timeStr, msg: `Manual Alert Override: Dispatched notice template to ${notif.client} (${notif.phone}) for "${notif.title}" - Status: Delivered` },
      ...prev
    ]);

    setTimeout(() => {
      setToastMessage(null);
    }, 4500);
  };

  const markNotificationRead = (id) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const markAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };
  
  // Custom manual alert dispatch state variables
  const [customPhone, setCustomPhone] = useState('');
  const [customClientName, setCustomClientName] = useState('');
  const [customEventTitle, setCustomEventTitle] = useState('');
  const [customMessage, setCustomMessage] = useState('');

  const handleSendCustomWhatsApp = () => {
    if (!customPhone || !customMessage) {
      setToastMessage({
        title: "Validation Failure",
        body: "Target Phone Number and Custom Message content are strictly required."
      });
      setTimeout(() => setToastMessage(null), 3500);
      return;
    }

    const newNotif = {
      id: `custom-notif-${Date.now()}`,
      title: customEventTitle || "Direct Priority Update",
      client: customClientName || "Custom Recipient",
      daysLeft: 0,
      eventDate: "Direct Ping",
      phone: customPhone,
      type: "Manual WhatsApp Dispatch",
      status: "WhatsApp Message Sent Successfully",
      statusColor: "text-green-600 bg-green-50 border-green-200",
      description: customMessage,
      sent: true,
      read: true,
    };

    setNotifications(prev => [newNotif, ...prev]);
    
    // Add to dispatch audit log
    const now = new Date();
    const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;
    setDispatchLogs(prev => [
      { time: timeStr, msg: `Manual WhatsApp Direct Dispatch: Sent priority text to ${newNotif.client} (${newNotif.phone}) - Success [ID: #${Date.now().toString().slice(-4)}]` },
      ...prev
    ]);

    setToastMessage({
      title: "WhatsApp Dispatch Successful!",
      body: `Custom message transmitted to ${newNotif.client} at ${newNotif.phone}.`
    });

    // Reset inputs
    setCustomPhone('');
    setCustomClientName('');
    setCustomEventTitle('');
    setCustomMessage('');

    setTimeout(() => {
      setToastMessage(null);
    }, 4500);
  };
  
  // Real-time WhatsApp Dispatch Audit Logs
  const [dispatchLogs, setDispatchLogs] = useState([
    { time: "14:22:15", msg: "WhatsApp Cloud Auth handshake established successfully." },
    { time: "14:23:40", msg: "Meta Webhook Listener configured to capture user reply triggers." }
  ]);

  // Sync / Scan active Schedule Events to generate target triggers dynamically
  const syncScheduleAlerts = () => {
    // Reference date for simulation tracking: May 23, 2026
    const referenceDate = new Date(2026, 4, 23);
    
    if (!events || events.length === 0) {
      setToastMessage({
        title: "No Events Found",
        body: "Create some wedding bookings in the Schedule tab first to scan!"
      });
      setTimeout(() => setToastMessage(null), 3500);
      return;
    }

    const newlyBuiltAlerts = events.map((event, index) => {
      const eventDate = new Date(event.date);
      const timeDiff = eventDate.getTime() - referenceDate.getTime();
      let daysDiff = Math.ceil(timeDiff / (1000 * 3600 * 24));
      
      // If historical date, simulate future relative offset for elegant mockup flow
      if (daysDiff <= 0 || isNaN(daysDiff)) {
        daysDiff = ((index + 1) * 3) + 2; 
      }

      // Generate dynamic content from user's current format pattern
      const formattedMsg = notificationTemplate
        .replace(/{client}/g, event.client || "Client")
        .replace(/{title}/g, event.title || "Wedding Event")
        .replace(/{days}/g, String(daysDiff));

      const phoneList = ["+91 98765 43210", "+91 91234 56789", "+91 88776 65544", "+91 70012 34567"];
      const selectedPhone = phoneList[index % phoneList.length];

      return {
        id: `sync-notif-${event.id}-${Date.now()}`,
        title: event.title,
        client: event.client,
        daysLeft: daysDiff,
        eventDate: isNaN(eventDate.getTime()) ? "June 12, 2026" : format(eventDate, "MMMM dd, yyyy"),
        phone: selectedPhone,
        type: daysDiff <= 3 ? "WhatsApp Reminder (3 Days)" : "WhatsApp Reminder (5 Days)",
        status: "Auto-Alert Scheduled",
        statusColor: "text-amber-600 bg-amber-50 border-amber-200",
        description: formattedMsg,
        sent: false,
        read: false,
      };
    });

    setNotifications(prev => {
      // Retain non-synced manual records, overwrite older synced ones
      const nonSynced = prev.filter(n => !n.id.startsWith("sync-notif-"));
      return [...newlyBuiltAlerts, ...nonSynced];
    });

    const now = new Date();
    const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;
    setDispatchLogs(prev => [
      { time: timeStr, msg: `Calendar Scan: Generated ${newlyBuiltAlerts.length} pending automated triggers based on live schedule bookings.` },
      ...prev
    ]);

    setToastMessage({
      title: "Calendar Scanned Successfully!",
      body: `Configured customized reminders for ${newlyBuiltAlerts.length} client timelines matching your active template.`
    });

    setTimeout(() => {
      setToastMessage(null);
    }, 4500);
  };

  

  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
 
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isServiceModalOpen, setIsServiceModalOpen] = useState(false);
  const [isPortfolioModalOpen, setIsPortfolioModalOpen] = useState(false);
  const [isClientModalOpen, setIsClientModalOpen] = useState(false);
  const [isVendorModalOpen, setIsVendorModalOpen] = useState(false);
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [isTestimonialModalOpen, setIsTestimonialModalOpen] = useState(false);
  
  const [editingServiceId, setEditingServiceId] = useState(null);
  const [editingPortfolioId, setEditingPortfolioId] = useState(null);
  const [editingClientId, setEditingClientId] = useState(null);
  const [editingVendorId, setEditingVendorId] = useState(null);
  const [editingTestimonialId, setEditingTestimonialId] = useState(null);

  const [newService, setNewService] = useState({ title: '', img: '' });
  const [newPortfolioItem, setNewPortfolioItem] = useState({ title: '', year: '', img: '' });
  const [newClient, setNewClient] = useState({ name: '', email: '', phone: '', weddingDate: '', budget: '', status: 'Active' });
  const [newVendor, setNewVendor] = useState({ name: '', category: '', contact: '', email: '', status: 'Active' });
  const [newTask, setNewTask] = useState({ text: '', dueDate: '', client: '' });
  const [newTestimonial, setNewTestimonial] = useState({ name: '', text: '', loc: '', rating: 5 });
  const [newEvent, setNewEvent] = useState({
    title: '',
    client: '',
    location: '',
    time: '12:00 PM',
    status: 'Confirmed'
  });

  const [events, setEvents] = useState([
    { 
      id: 1, 
      date: new Date(2024, 4, 15), 
      title: "Johnson & Steward Wedding", 
      client: "Gerald Johnson",
      location: "Oakwood Gardens",
      time: "02:00 PM",
      status: "Confirmed"
    },
    { 
      id: 2, 
      date: new Date(2024, 5, 10), 
      title: "Smith Anniversary", 
      client: "Mark Smith",
      location: "The Grand Hall",
      time: "06:30 PM",
      status: "Tentative"
    }
  ]);

  const handlePortfolioAction = () => {
    if (!newPortfolioItem.title || !newPortfolioItem.img) return;
    
    if (editingPortfolioId) {
      updatePortfolioItem(editingPortfolioId, newPortfolioItem);
    } else {
      addPortfolioItem(newPortfolioItem);
    }
    
    setNewPortfolioItem({ title: '', year: '', img: '' });
    setEditingPortfolioId(null);
    setIsPortfolioModalOpen(false);
    setSaveStatus('success');
    setTimeout(() => setSaveStatus(null), 3000);
  };

  const handleClientAction = () => {
    if (!newClient.name || !newClient.email) return;
    const clientData = {
      ...newClient,
      budget: Number(newClient.budget) || 0,
      paid: Number(newClient.paid) || 0
    };
    if (editingClientId) updateClient(editingClientId, clientData);
    else addClient(clientData);
    setIsClientModalOpen(false);
    setNewClient({ name: '', email: '', phone: '', weddingDate: '', budget: 0, paid: 0, status: 'Active' });
    setEditingClientId(null);
    setSaveStatus('success');
    setTimeout(() => setSaveStatus(null), 3000);
  };

  const handleVendorAction = () => {
    if (!newVendor.name || !newVendor.category) return;
    if (editingVendorId) updateVendor(editingVendorId, newVendor);
    else addVendor(newVendor);
    setIsVendorModalOpen(false);
    setNewVendor({ name: '', category: '', contact: '', email: '', status: 'Active' });
    setEditingVendorId(null);
    setSaveStatus('success');
    setTimeout(() => setSaveStatus(null), 3000);
  };

  const openPortfolioEdit = (item) => {
    setNewPortfolioItem({ title: item.title, year: item.year, img: item.img });
    setEditingPortfolioId(item.id);
    setIsPortfolioModalOpen(true);
  };

  const openClientEdit = (client) => {
    setNewClient({ ...client });
    setEditingClientId(client.id);
    setIsClientModalOpen(true);
  };

  const openVendorEdit = (vendor) => {
    setNewVendor({ ...vendor });
    setEditingVendorId(vendor.id);
    setIsVendorModalOpen(true);
  };

  const handleTestimonialAction = () => {
    if (!newTestimonial.name || !newTestimonial.text) return;
    if (editingTestimonialId) updateTestimonial(editingTestimonialId, newTestimonial);
    else addTestimonial(newTestimonial);
    setIsTestimonialModalOpen(false);
    setNewTestimonial({ name: '', text: '', loc: '', rating: 5 });
    setEditingTestimonialId(null);
    setSaveStatus('success');
    setTimeout(() => setSaveStatus(null), 3000);
  };

  const openTestimonialEdit = (item) => {
    setNewTestimonial({ ...item });
    setEditingTestimonialId(item.id);
    setIsTestimonialModalOpen(true);
  };

  const handleTaskAction = () => {
    if (!newTask.text) return;
    addTask(newTask);
    setNewTask({ text: '', dueDate: '', client: '' });
    setIsTaskModalOpen(false);
    setSaveStatus('success');
    setTimeout(() => setSaveStatus(null), 3000);
  };

  const handleServiceAction = () => {
    if (!newService.title || !newService.img) return;
    
    if (editingServiceId) {
      updateService(editingServiceId, newService);
    } else {
      addService(newService);
    }
    
    setNewService({ title: '', img: '' });
    setEditingServiceId(null);
    setIsServiceModalOpen(false);
    setSaveStatus('success');
    setTimeout(() => setSaveStatus(null), 3000);
  };

  const openServiceEdit = (service) => {
    setNewService({ title: service.title, img: service.img });
    setEditingServiceId(service.id);
    setIsServiceModalOpen(true);
  };

  const handleAddEvent = () => {
    if (!newEvent.title) return;
    const event = {
      ...newEvent,
      id: Date.now(),
      date: selectedDate
    };
    setEvents([...events, event]);
    setIsModalOpen(false);
    setNewEvent({ title: '', client: '', location: '', time: '12:00 PM', status: 'Confirmed' });
    setSaveStatus('success');
    setTimeout(() => setSaveStatus(null), 3000);
  };

  const markAsBusy = () => {
    const busyEvent = {
      id: Date.now(),
      date: selectedDate,
      title: "Date Blocked",
      client: "System",
      location: "N/A",
      time: "All Day",
      status: "Busy"
    };
    setEvents([...events, busyEvent]);
    setSaveStatus('success');
    setTimeout(() => setSaveStatus(null), 3000);
  };

  const deleteEvent = (id) => {
    setEvents(events.filter(e => e.id !== id));
  };

  const handleGenerateReply = async (inquiry) => {
    setIsGenerating(true);
    const reply = await generateInquiryReply({
      name: inquiry.name,
      service: inquiry.service,
      message: inquiry.message
    });
    setAiDraft(reply);
    setIsGenerating(false);
    setIsAiModalOpen(true);
  };

  const handleGenerateStory = async () => {
    setIsGenerating(true);
    const story = await generateWeddingStory({
      title: newPortfolioItem.title,
      year: newPortfolioItem.year
    });
    setNewPortfolioItem({ ...newPortfolioItem, description: story });
    setIsGenerating(false);
  };

  // Mock data state
  const [heroData, setHeroData] = useState({
    title: "TURNING YOUR WEDDING DREAMS INTO ULTIMATE REALITY",
    subtitle: "Crafting every detail to shape your perfect wedding day.",
    bgImage: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=2069"
  });

  const handleSave = () => {
    setIsSaving(true);
    // Simulate API call
    setTimeout(() => {
      setIsSaving(false);
      setSaveStatus('success');
      setTimeout(() => setSaveStatus(null), 3000);
    }, 1500);
  };

  const renderCalendar = () => {
    const monthStart = startOfMonth(currentMonth);
    const monthEnd = endOfMonth(monthStart);
    const startDate = startOfWeek(monthStart);
    const endDate = endOfWeek(monthEnd);

    const dateFormat = "d";
    const rows = [];
    let days = [];
    let day = startDate;
    let formattedDate = "";

    while (day <= endDate) {
      for (let i = 0; i < 7; i++) {
        formattedDate = format(day, dateFormat);
        const cloneDay = day;
        const hasEvent = events.some(e => isSameDay(e.date, cloneDay));
        const event = events.find(e => isSameDay(e.date, cloneDay));

        days.push(
          <div
            key={day.toString()}
            className={`h-24 p-3 border border-brand-accent/10 flex flex-col items-start justify-between transition-all cursor-pointer hover:bg-brand-cream/35 ${
              !isSameMonth(day, monthStart) ? "bg-brand-cream/10 text-brand-accent/40" : "text-brand-brown"
            } ${isSameDay(day, selectedDate) ? "bg-brand-cream/70 ring-2 ring-brand-brown ring-inset" : ""}`}
            onClick={() => setSelectedDate(cloneDay)}
          >
            <span className={`text-[11px] font-sans font-bold ${isSameDay(day, selectedDate) ? "text-brand-brown" : "text-brand-accent"}`}>{formattedDate}</span>
            {hasEvent && (
              <div className={`w-full p-1.5 text-[8px] font-bold tracking-wider uppercase rounded-lg truncate ${
                  event.status === 'Confirmed' ? 'bg-[#f4efe8] text-brand-brown border border-brand-accent/10' : 
                  event.status === 'Busy' ? 'bg-red-50 text-red-700 border border-red-100' :
                  'bg-[#fdfcfb] text-brand-accent border border-brand-accent/10'
              }`}>
                {event.status === 'Busy' ? 'BLOCK' : event.title}
              </div>
            )}
          </div>
        );
        day = addDays(day, 1);
      }
      rows.push(
        <div className="grid grid-cols-7" key={day.toString()}>
          {days}
        </div>
      );
      days = [];
    }

    return (
      <div className="bg-white border border-brand-accent/15 rounded-xl shadow-sm overflow-hidden transition-colors">
        <div className="flex items-center justify-between p-6 border-b border-brand-accent/10">
           <h3 className="text-xl font-serif font-semibold text-brand-brown capitalize">{format(currentMonth, "MMMM yyyy")}</h3>
           <div className="flex space-x-2">
              <button 
                onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
                className="p-2 hover:bg-brand-cream rounded-full transition-colors text-brand-brown cursor-pointer"
                ><ChevronLeft size={16} /></button>
              <button 
                onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
                className="p-2 hover:bg-brand-cream rounded-full transition-colors text-brand-brown cursor-pointer"
                ><ChevronRight size={16} /></button>
           </div>
        </div>
        <div className="grid grid-cols-7 bg-[#FAF8F5] border-b border-brand-accent/10">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(d => (
            <div key={d} className="py-3 text-[10px] text-center uppercase tracking-[0.2em] font-bold text-brand-accent">
              {d}
            </div>
          ))}
        </div>
        {rows}
      </div>
    );
  };

  const renderContent = () => {
    switch(activeTab) {
      case 'dashboard':
        return (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-12">
            <SectionHeader title="Dashboard Overview" description="Analytics & performance data" />
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                { label: 'Annual Revenue', value: '$' + (analyticsData.monthlyBookings.reduce((acc, curr) => acc + curr.revenue, 0) / 1000).toFixed(1) + 'k', change: '+15%', icon: Briefcase },
                { label: 'Upcoming Events', value: events.length, change: 'Next 30 days', icon: CalendarIcon },
                { label: 'Satisfaction', value: '4.9', change: 'from 24 reviews', icon: Star },
                { label: 'New Inquiries', value: inquiries.filter(i => i.status === 'New').length, change: 'Last 7 days', icon: MessageSquare },
              ].map((stat, i) => (
                <div key={i} className="bg-white border border-brand-accent/15 p-8 rounded-xl shadow-sm transition-all hover:shadow-[0_6px_24px_rgba(107,91,78,0.06)] group">
                  <div className="flex justify-between items-start mb-6">
                    <div className="p-3 bg-brand-brown/5 rounded-xl group-hover:scale-110 transition-transform">
                        <stat.icon className="text-brand-brown/80" size={18} />
                    </div>
                    {stat.change && (
                        <span className="text-[9px] bg-emerald-50 text-emerald-700 border border-emerald-100 px-2.5 py-1 rounded-full font-bold uppercase tracking-wider font-sans">{stat.change}</span>
                    )}
                  </div>
                  <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-brand-accent/80 font-sans mb-1.5">{stat.label}</p>
                  <p className="text-3xl font-serif text-brand-brown font-medium tracking-tight">{stat.value}</p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white p-10 border border-brand-accent/15 rounded-xl shadow-sm transition-colors">
                <div className="flex items-center justify-between mb-10">
                  <h3 className="text-sm uppercase tracking-[0.25em] font-extrabold text-brand-brown font-sans">Booking Trends & Revenue</h3>
                  <span className="text-[10px] text-brand-accent font-bold uppercase tracking-widest font-sans">Monthly performance</span>
                </div>
                <div className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={analyticsData.monthlyBookings} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                      <XAxis 
                        dataKey="name" 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{fontSize: 10, fill: '#64748b', fontFamily: 'Montserrat', fontWeight: 600}} 
                      />
                      <YAxis 
                        yAxisId="left"
                        orientation="left"
                        axisLine={false} 
                        tickLine={false} 
                        tick={{fontSize: 10, fill: '#4f46e5', fontFamily: 'Montserrat', fontWeight: 600}} 
                        label={{ value: 'Bookings', angle: -90, position: 'insideLeft', style: { fontSize: '9px', textTransform: 'uppercase', letterSpacing: '0.1em', fill: '#4f46e5', fontWeight: 700 } }}
                      />
                      <YAxis 
                        yAxisId="right"
                        orientation="right"
                        axisLine={false} 
                        tickLine={false} 
                        tick={{fontSize: 10, fill: '#10b981', fontFamily: 'Montserrat', fontWeight: 600}} 
                        tickFormatter={(val) => `$${val / 1000}k`}
                        label={{ value: 'Revenue', angle: 90, position: 'insideRight', style: { fontSize: '9px', textTransform: 'uppercase', letterSpacing: '0.1em', fill: '#10b981', fontWeight: 700 } }}
                      />
                      <RechartsTooltip 
                        contentStyle={{ border: '1px solid #e2e8f0', backgroundColor: '#ffffff', boxShadow: '0 10px 25px rgba(0, 0, 0, 0.05)', borderRadius: '12px', fontSize: '11px', fontFamily: 'Montserrat', fontWeight: 600 }}
                      />
                      <Legend 
                        verticalAlign="top" 
                        height={40} 
                        iconType="circle" 
                        wrapperStyle={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 700, fontFamily: 'Montserrat' }} 
                      />
                      <Bar yAxisId="left" dataKey="bookings" name="Monthly Bookings" fill="#4f46e5" radius={[4, 4, 0, 0]} barSize={16} />
                      <Bar yAxisId="right" dataKey="revenue" name="Revenue Earned" fill="#10b981" radius={[4, 4, 0, 0]} barSize={16} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="bg-white p-10 border border-brand-accent/15 rounded-xl shadow-sm transition-colors">
                <div className="flex items-center justify-between mb-10">
                  <h3 className="text-sm uppercase tracking-[0.25em] font-extrabold text-brand-brown font-sans">Service Demand</h3>
                  <span className="text-[10px] text-brand-accent font-bold uppercase tracking-widest font-sans">Market share</span>
                </div>
                <div className="h-[300px] w-full flex items-center justify-between">
                  <ResponsiveContainer width="60%" height="100%">
                    <PieChart>
                      <Pie
                        data={analyticsData.serviceDemand}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {analyticsData.serviceDemand.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={['#3b82f6', '#10b981', '#06b6d4', '#8b5cf6'][index % 4]} />
                        ))}
                      </Pie>
                      <RechartsTooltip 
                        contentStyle={{ border: '1px solid #e2e8f0', backgroundColor: '#ffffff', boxShadow: '0 10px 25px rgba(0, 0, 0, 0.05)', borderRadius: '12px', fontSize: '11px', fontFamily: 'Montserrat', fontWeight: 600 }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="space-y-4 pr-4 w-[40%]">
                    {analyticsData.serviceDemand.map((item, i) => (
                      <div key={i} className="flex items-center space-x-3">
                        <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{backgroundColor: ['#3b82f6', '#10b981', '#06b6d4', '#8b5cf6'][i % 4]}} />
                        <div className="flex flex-col">
                          <span className="text-[9px] uppercase tracking-wider font-extrabold text-brand-brown font-sans truncate pr-2" title={item.name}>{item.name}</span>
                          <span className="text-[10px] text-brand-accent font-extrabold font-sans">{item.value}%</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-[#211b18] text-[#fcfbfa] p-12 rounded-xl relative overflow-hidden shadow-lg border border-brand-brown/10">
                <div className="relative z-10 max-w-xl">
                    <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-[#c2b0a1] mb-2 font-sans">Next Celebration Event</p>
                    <h3 className="text-3xl font-serif mb-5 italic font-light text-[#fcfbfa]">{events[0].title}</h3>
                    <div className="flex flex-wrap gap-y-3 gap-x-8 text-[11px] uppercase tracking-[0.2em] font-semibold text-brand-accent/90 mb-8 font-sans">
                        <span className="flex items-center space-x-2"><Clock size={13} className="text-brand-accent/80" /> <span>{format(events[0].date, "MMM dd, yyyy")} • {events[0].time}</span></span>
                        <span className="flex items-center space-x-2"><MapPin size={13} className="text-brand-accent/80" /> <span>{events[0].location}</span></span>
                    </div>
                    <button className="bg-[#fcfbfa] hover:bg-[#6b5b4e] text-brand-brown hover:text-white px-8 py-3.5 text-[10.5px] uppercase tracking-[0.25em] font-bold transition-all rounded-full cursor-pointer shadow-lg active:scale-95 border border-transparent hover:border-[#fcfbfa]/20 font-sans">
                        Manage Event
                    </button>
                </div>
                <div className="absolute top-1/2 right-12 -translate-y-1/2 opacity-5 scale-125 pointer-events-none select-none hidden md:block">
                     <span className="text-[150px] font-serif leading-none italic font-bold">Bloom</span>
                </div>
            </div>
          </motion.div>
        );

      case 'content':
        return (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-12">
             <SectionHeader title="Hero Section" description="Manage your homepage main banner" />
             
             <div className="grid md:grid-cols-2 gap-8 items-start">
                <div className="space-y-6 bg-white p-8 border border-brand-accent/15 rounded-xl shadow-sm transition-colors">
                    <InputGroup 
                        label="Hero Title" 
                        value={heroData.title} 
                        onChange={(val) => setHeroData({...heroData, title: val})} 
                    />
                    <TextAreaGroup 
                        label="Hero Subtitle" 
                        value={heroData.subtitle} 
                        onChange={(val) => setHeroData({...heroData, subtitle: val})} 
                    />
                    <InputGroup 
                        label="Hero Image URL" 
                        value={heroData.bgImage} 
                        onChange={(val) => setHeroData({...heroData, bgImage: val})} 
                    />
                </div>
                
                <div className="space-y-4">
                    <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-brand-accent/80 font-sans">Live Cover Preview</label>
                    <div className="relative aspect-video border-4 border-white shadow-xl rounded-xl overflow-hidden bg-brand-cream/40">
                        <img src={heroData.bgImage} alt="" className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-black/35 flex items-center justify-center p-4">
                            <div className="text-center text-[#fdfcfb]">
                                <h3 className="text-sm font-serif leading-tight mb-2 tracking-wide uppercase font-semibold text-[#fdfcfb]">{heroData.title}</h3>
                                <p className="text-[8px] uppercase tracking-widest opacity-80 font-semibold font-sans">{heroData.subtitle}</p>
                            </div>
                         </div>
                    </div>
                </div>
             </div>

             <SectionHeader title="Services" description="Toggle visibility or edit service categories" />
             <div className="bg-white p-8 border border-brand-accent/15 rounded-xl shadow-sm space-y-4 transition-colors">
                {services.map((service) => (
                    <div key={service.id} className="flex items-center justify-between p-4 border-b border-brand-accent/5 last:border-0 hover:bg-brand-cream/35 transition-all">
                        <div className="flex items-center space-x-4">
                            <div className="w-12 h-12 bg-brand-cream border border-brand-accent/10 rounded-lg overflow-hidden flex items-center justify-center shrink-0">
                                <img src={service.img} alt="" className="w-full h-full object-cover" onError={(e) => { (e.target as HTMLImageElement).src = 'https://via.placeholder.com/40'; }} />
                            </div>
                            <span className="text-sm font-semibold text-brand-brown font-serif">{service.title}</span>
                        </div>
                      <div className="flex items-center space-x-6">
                        <button 
                          onClick={() => openServiceEdit(service)}
                          className="p-1.5 text-brand-accent hover:text-brand-brown transition-colors cursor-pointer rounded-full"
                          title="Edit Service"
                        >
                          <Settings size={15} />
                        </button>
                        <ToggleSwitch 
                          label={service.title}
                          active={service.active} 
                          onToggle={() => toggleService(service.id)} 
                        />
                        <button 
                          onClick={() => deleteService(service.id)}
                          className="text-brand-accent/55 hover:text-red-500 transition-colors cursor-pointer p-1.5"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </div>
                  ))}
                  <button 
                    onClick={() => {
                        setEditingServiceId(null);
                        setNewService({ title: '', img: '' });
                        setIsServiceModalOpen(true);
                    }}
                    className="w-full py-4 border-2 border-dashed border-brand-accent/20 rounded-xl text-brand-accent hover:text-brand-brown hover:border-brand-brown transition-all flex items-center justify-center space-x-2.5 text-xs uppercase tracking-widest font-bold cursor-pointer font-sans bg-brand-cream/10"
                  >
                    <Plus size={15} />
                    <span>Add New Service</span>
                  </button>
                </div>
              </motion.div>
            );

      case 'gallery':
        return (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-12">
             <SectionHeader title="Portfolio Gallery" description="Manage wedding showcases on your public profile" />
             
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {portfolio.map((item) => (
                    <div key={item.id} className="bg-white border border-brand-accent/15 rounded-xl overflow-hidden shadow-sm hover:shadow-[0_8px_30px_rgba(107,91,78,0.06)] transition-all group flex flex-col justify-between">
                        <div className="aspect-[4/3] relative overflow-hidden bg-brand-cream/20">
                            <img src={item.img} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                            <div className="absolute inset-0 bg-brand-brown/40 backdrop-blur-[1px] opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-4">
                                <button 
                                    onClick={() => openPortfolioEdit(item)}
                                    className="p-3 bg-white hover:bg-black text-brand-brown hover:text-white transition-all transform translate-y-2 group-hover:translate-y-0 duration-300 rounded-full cursor-pointer shadow-md"
                                >
                                    <Settings size={16} />
                                </button>
                                <button 
                                    onClick={() => deletePortfolioItem(item.id)}
                                    className="p-3 bg-white text-red-500 hover:bg-red-600 hover:text-white transition-all transform translate-y-2 group-hover:translate-y-0 duration-300 delay-75 rounded-full cursor-pointer shadow-md"
                                >
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        </div>
                        <div className="p-6">
                            <h4 className="font-serif text-lg font-semibold text-brand-brown mb-2 tracking-tight line-clamp-1">{item.title}</h4>
                            <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-brand-accent font-sans">{item.year}</p>
                        </div>
                    </div>
                ))}
                
                <button 
                    onClick={() => {
                        setEditingPortfolioId(null);
                        setNewPortfolioItem({ title: '', year: '', img: '' });
                        setIsPortfolioModalOpen(true);
                    }}
                    className="aspect-square border-2 border-dashed border-brand-accent/20 rounded-xl flex flex-col items-center justify-center text-brand-accent hover:text-brand-brown hover:border-brand-brown transition-all space-y-4 cursor-pointer bg-brand-cream/5"
                >
                    <Plus size={40} className="w-10 h-10 shrink-0 text-brand-accent" strokeWidth={1.5} />
                    <span className="text-[10px] uppercase tracking-[0.25em] font-sans font-extrabold text-[#8c7460]">Add Wedding Project</span>
                </button>
             </div>
          </motion.div>
        );

      case 'schedule':
        const selectedDateEvents = events.filter(e => isSameDay(e.date, selectedDate));
        
        return (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-12">
                 <SectionHeader title="Event Calendar" description="Manage your booking availability and scheduled weddings" />
                 
                 <div className="grid md:grid-cols-12 gap-8 items-start">
                    <div className="md:col-span-8">
                        {renderCalendar()}
                    </div>
                    
                    <div className="md:col-span-4 space-y-6">
                        <div className="bg-white p-6 border border-brand-accent/15 rounded-xl shadow-sm">
                            <h4 className="text-xs uppercase tracking-[0.2em] font-bold text-brand-brown border-b border-brand-cream pb-4 mb-4 font-sans">
                                {format(selectedDate, "MMM dd, yyyy")}
                            </h4>
                            
                            {selectedDateEvents.length > 0 ? (
                                <div className="space-y-6">
                                    {selectedDateEvents.map(event => (
                                        <div key={event.id} className="space-y-4">
                                            <div className="space-y-1">
                                                <h5 className="text-lg font-serif font-semibold text-brand-brown">{event.title}</h5>
                                                <p className="text-[10px] uppercase tracking-wider font-bold text-[#bfa18f] italic">{event.status}</p>
                                            </div>
                                            
                                            <div className="space-y-3 text-xs text-brand-accent font-medium font-sans">
                                                <div className="flex items-center space-x-2.5">
                                                    <User size={13} className="text-brand-accent shrink-0"/>
                                                    <span className="text-brand-brown/85">{event.client}</span>
                                                </div>
                                                <div className="flex items-center space-x-2.5">
                                                    <Clock size={13} className="text-brand-accent shrink-0"/>
                                                    <span className="text-brand-brown/85">{event.time}</span>
                                                </div>
                                                <div className="flex items-center space-x-2.5">
                                                    <MapPin size={13} className="text-brand-accent shrink-0"/>
                                                    <span className="text-brand-brown/85">{event.location}</span>
                                                </div>
                                            </div>
                                            
                                            <div className="pt-4 flex border-t border-brand-cream space-x-2.5">
                                                <button className="flex-1 bg-brand-cream/30 hover:bg-brand-cream text-brand-brown py-2.5 text-[8px] uppercase tracking-widest font-extrabold font-sans transition-colors rounded-lg cursor-pointer">Edit</button>
                                                <button 
                                                    onClick={() => deleteEvent(event.id)}
                                                    className="flex-1 bg-red-50 text-red-500 hover:bg-red-100 py-2.5 text-[8px] uppercase tracking-widest font-extrabold font-sans transition-colors rounded-lg cursor-pointer"
                                                >
                                                    Delete
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="py-12 text-center text-brand-accent">
                                    <CalendarIcon size={32} className="mx-auto mb-3 opacity-30 text-brand-accent" />
                                    <p className="text-[10px] uppercase tracking-widest font-bold">No events scheduled</p>
                                    <button 
                                        onClick={markAsBusy}
                                        className="mt-4 text-brand-brown text-[8px] uppercase tracking-widest font-extrabold hover:underline cursor-pointer"
                                    >
                                        Mark Busy
                                    </button>
                                </div>
                            )}
                        </div>
                        
                        <button 
                            onClick={() => setIsModalOpen(true)}
                            className="w-full bg-brand-brown text-white py-4 text-[10px] uppercase tracking-[0.2em] font-extrabold hover:bg-black transition-colors flex items-center justify-center space-x-2 rounded-xl shadow-sm cursor-pointer"
                        >
                            <Plus size={14} />
                            <span>Create New Event</span>
                        </button>
                    </div>
                 </div>
            </motion.div>
        );

      case 'inquiries':
        return (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-12">
             <SectionHeader title="Wedding Inquiries" description="Manage new booking requests from your website" />
             
             <div className="bg-white border border-brand-accent/15 rounded-xl shadow-sm overflow-hidden transition-colors">
                <table className="w-full text-left border-collapse">
                    <thead className="bg-[#FAF8F5] border-b border-brand-accent/10">
                        <tr>
                            <th className="p-6 text-[10px] uppercase tracking-[0.2em] font-extrabold text-brand-brown">Client Name / Details</th>
                            <th className="p-6 text-[10px] uppercase tracking-[0.2em] font-extrabold text-brand-brown">Requested Date</th>
                            <th className="p-6 text-[10px] uppercase tracking-[0.2em] font-extrabold text-brand-brown">Service Interest</th>
                            <th className="p-6 text-[10px] uppercase tracking-[0.2em] font-extrabold text-brand-brown">Lead Status</th>
                            <th className="p-6 text-[10px] uppercase tracking-[0.2em] font-extrabold text-brand-brown">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-brand-cream/40">
                        {inquiries.map((inquiry) => (
                            <tr key={inquiry.id} className="hover:bg-brand-cream/20 transition-all">
                                <td className="p-6">
                                    <div className="flex flex-col">
                                        <span className="font-semibold text-sm text-brand-brown font-serif">{inquiry.name}</span>
                                        <span className="text-[10px] text-brand-accent font-sans mt-0.5">{inquiry.email}</span>
                                    </div>
                                </td>
                                <td className="p-6">
                                    <div className="flex items-center space-x-2 text-xs text-brand-brown font-medium">
                                        <CalendarIcon size={12} className="text-brand-accent shrink-0" />
                                        <span>{inquiry.date}</span>
                                    </div>
                                </td>
                                <td className="p-6">
                                    <span className="text-[9px] bg-brand-cream/80 text-brand-brown border border-brand-accent/10 px-2.5 py-1 rounded-lg font-bold uppercase tracking-widest font-sans">
                                        {inquiry.service}
                                    </span>
                                </td>
                                <td className="p-6">
                                    <select 
                                        value={inquiry.status}
                                        onChange={(e) => updateInquiryStatus(inquiry.id, e.target.value)}
                                        className="text-[10px] font-bold uppercase tracking-widest bg-brand-cream/20 border border-brand-accent/10 focus:border-brand-brown focus:ring-1 focus:ring-brand-brown rounded-lg py-1 px-2.5 cursor-pointer text-brand-brown font-sans"
                                    >
                                        <option value="New">New</option>
                                        <option value="Contacted">Contacted</option>
                                        <option value="Booked">Booked</option>
                                        <option value="Archived">Archived</option>
                                    </select>
                                </td>
                                <td className="p-6">
                                    <div className="flex space-x-4">
                                        <button 
                                            onClick={() => handleGenerateReply(inquiry)}
                                            className={`transition-colors p-1 rounded-full cursor-pointer ${isGenerating ? 'text-gray-300' : 'text-brand-accent hover:text-brand-brown'}`} 
                                            disabled={isGenerating}
                                            title="AI Smart Reply"
                                        >
                                            <Star size={15} className={isGenerating ? "animate-pulse" : ""} />
                                        </button>
                                        <button className="text-brand-accent hover:text-brand-brown transition-colors p-1 rounded-full cursor-pointer" title="View Detail">
                                            <MessageSquare size={15} />
                                        </button>
                                        <button 
                                            onClick={() => deleteInquiry(inquiry.id)}
                                            className="text-brand-accent/50 hover:text-red-500 transition-colors p-1 rounded-full cursor-pointer"
                                        >
                                            <Trash2 size={15} />
                                        </button>
                                    </div>
                                </td>
                             </tr>
                        ))}
                    </tbody>
                </table>
             </div>
          </motion.div>
        );

      case 'tasks':
        return (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <SectionHeader title="Task Checklist" description="Stay organized with wedding planning milestones" />
              <button 
                onClick={() => setIsTaskModalOpen(true)}
                className="bg-brand-brown text-[#fdfcfb] px-8 py-3.5 text-[10px] uppercase tracking-[0.2em] font-extrabold hover:bg-black transition-all shadow-sm rounded-xl cursor-pointer flex items-center space-x-2"
              >
                <Plus size={14} />
                <span>New Strategy</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="md:col-span-2 space-y-4">
                {tasks.map((task) => (
                  <div 
                    key={task.id} 
                    className={`bg-white p-6 border border-brand-accent/15 rounded-xl flex items-center justify-between group transition-all hover:shadow-[0_4px_20px_rgba(107,91,78,0.03)] ${task.completed ? 'opacity-55' : ''}`}
                  >
                    <div className="flex items-center space-x-4">
                      <button 
                        onClick={() => toggleTask(task.id)}
                        className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all cursor-pointer ${task.completed ? 'bg-brand-brown border-brand-brown text-white' : 'border-brand-accent/30 hover:border-brand-brown'}`}
                      >
                        {task.completed && <CheckCircle size={14} className="text-white" />}
                      </button>
                      <div>
                        <p className={`text-sm font-semibold text-brand-brown font-serif ${task.completed ? 'line-through opacity-70' : ''}`}>{task.text}</p>
                        <div className="flex items-center space-x-3 mt-1.5 font-sans">
                          <span className="text-[9px] uppercase font-extrabold tracking-widest text-[#a68e7a]">{task.client}</span>
                          <span className="text-[9px] text-brand-accent/70 font-bold">Due: {task.dueDate}</span>
                        </div>
                      </div>
                    </div>
                    <button 
                      onClick={() => deleteTask(task.id)}
                      className="text-brand-accent/50 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity p-1 cursor-pointer"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                ))}

                {tasks.length === 0 && (
                  <div className="py-20 text-center border border-dashed border-brand-accent/20 bg-brand-cream/5 rounded-2xl">
                    <ListTodo size={40} className="mx-auto text-brand-accent opacity-45 mb-4" />
                    <p className="text-brand-accent text-sm italic font-serif">All caught up! No pending tasks.</p>
                  </div>
                )}
              </div>

              <div className="space-y-6">
                <div className="bg-brand-cream/25 p-8 border border-brand-accent/10 rounded-xl">
                  <h4 className="text-xs uppercase tracking-[0.22em] font-extrabold text-brand-brown mb-6 font-sans">Efficiency Stats</h4>
                  <div className="space-y-6">
                    <div>
                      <div className="flex justify-between text-[10px] uppercase tracking-widest font-extrabold text-brand-accent mb-2.5">
                        <span>Completion Rate</span>
                        <span>{tasks.length > 0 ? Math.round((tasks.filter(t => t.completed).length / tasks.length) * 100) : 0}%</span>
                      </div>
                      <div className="h-1.5 bg-brand-cream/80 w-full rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-brand-brown transition-all duration-1000" 
                          style={{ width: `${tasks.length > 0 ? (tasks.filter(t => t.completed).length / tasks.length) * 100 : 0}%` }}
                        />
                      </div>
                    </div>
                    <div className="flex justify-between items-center py-4 border-t border-brand-accent/10">
                      <span className="text-[10px] uppercase tracking-widest font-extrabold text-brand-accent">Overdue Tasks</span>
                      <span className="text-xl font-serif font-bold text-red-500">0</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        );

      case 'clients':
        return (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <SectionHeader title="Clients" description="Manage your active and past wedding couples" />
              <button 
                onClick={() => {
                  setEditingClientId(null);
                  setNewClient({ name: '', email: '', phone: '', weddingDate: '', budget: '', status: 'Active' });
                  setIsClientModalOpen(true);
                }}
                className="bg-brand-brown hover:bg-black text-[#fdfcfb] px-8 py-3.5 text-[10px] uppercase tracking-[0.25em] font-bold transition-all shadow-md hover:shadow-brand-brown/10 flex items-center space-x-2 rounded-full cursor-pointer font-sans"
              >
                <Plus size={14} />
                <span>Onboard Client</span>
              </button>
            </div>

            <div className="bg-white border border-brand-accent/15 rounded-xl shadow-sm overflow-hidden transition-all">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead className="bg-[#fcfbfa] border-b border-brand-accent/15">
                            <tr>
                                <th className="p-6 text-[10px] uppercase tracking-[0.25em] font-bold text-brand-brown/80 font-sans">Couple</th>
                                <th className="p-6 text-[10px] uppercase tracking-[0.25em] font-bold text-brand-brown/80 font-sans">Wedding Date</th>
                                <th className="p-6 text-[10px] uppercase tracking-[0.25em] font-bold text-brand-brown/80 font-sans">Budget & Investment</th>
                                <th className="p-6 text-[10px] uppercase tracking-[0.25em] font-bold text-brand-brown/80 font-sans">Status</th>
                                <th className="p-6 text-[10px] uppercase tracking-[0.25em] font-bold text-brand-brown/80 font-sans text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-brand-accent/10">
                            {clients.map((client) => (
                                <tr key={client.id} className="hover:bg-brand-cream/30 transition-colors">
                                    <td className="p-6">
                                        <div className="flex flex-col">
                                            <span className="font-semibold text-brand-brown text-sm font-serif">{client.name}</span>
                                            <span className="text-[10px] text-brand-accent font-semibold mt-0.5 font-sans">{client.email}</span>
                                        </div>
                                    </td>
                                    <td className="p-6 text-sm text-brand-brown/80 font-sans font-medium">{client.weddingDate}</td>
                                    <td className="p-6">
                                        <div className="flex flex-col w-40">
                                            <div className="flex justify-between text-[8px] uppercase tracking-wider font-bold mb-1.5 text-brand-brown/70 font-sans">
                                                <span>Paid</span>
                                                <span>{Math.round(((client.paid || 0) / (client.budget || 1)) * 100)}%</span>
                                            </div>
                                            <div className="h-1.5 bg-brand-accent/10 rounded-full overflow-hidden w-full">
                                                <div 
                                                    className="h-full bg-brand-brown rounded-full" 
                                                    style={{ width: `${Math.min(100, ((client.paid || 0) / (client.budget || 1)) * 100)}%` }}
                                                />
                                            </div>
                                            <span className="text-[10px] text-brand-accent mt-1.5 font-bold font-sans">${(client.paid || 0).toLocaleString()} / ${(client.budget || 0).toLocaleString()}</span>
                                        </div>
                                    </td>
                                    <td className="p-6">
                                        <span className={`text-[9px] uppercase font-bold tracking-widest px-3 py-1 rounded-full border ${client.status === 'Active' ? 'bg-emerald-50 text-emerald-700 border-emerald-200/40' : 'bg-gray-50 text-gray-500 border-gray-200/40'} font-sans`}>
                                          {client.status}
                                        </span>
                                    </td>
                                    <td className="p-6">
                                        <div className="flex space-x-2.5 justify-end">
                                            <button onClick={() => openClientEdit(client)} className="text-brand-accent hover:text-brand-brown transition-colors cursor-pointer p-1.5 hover:bg-brand-brown/5 rounded-full">
                                                <Settings size={15} />
                                            </button>
                                            <button onClick={() => deleteClient(client.id)} className="text-brand-accent/55 hover:text-red-600 transition-colors cursor-pointer p-1.5 hover:bg-red-50 rounded-full">
                                                <Trash2 size={15} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
          </motion.div>
        );

      case 'vendors':
        return (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <SectionHeader title="Vendors" description="Your professional network of service providers" />
              <button 
                onClick={() => {
                  setEditingVendorId(null);
                  setNewVendor({ name: '', category: '', contact: '', email: '', status: 'Active' });
                  setIsVendorModalOpen(true);
                }}
                className="bg-brand-brown hover:bg-black text-[#fdfcfb] px-8 py-3.5 text-[10px] uppercase tracking-[0.25em] font-bold transition-all shadow-md hover:shadow-brand-brown/10 flex items-center space-x-2 rounded-full cursor-pointer font-sans"
              >
                <Plus size={14} />
                <span>Add Vendor</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {vendors.map((vendor) => (
                <div key={vendor.id} className="bg-white border border-brand-accent/15 p-8 rounded-xl shadow-sm group hover:shadow-[0_8px_30px_rgba(107,91,78,0.06)] transition-all flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-6">
                      <div className="max-w-[70%]">
                        <h4 className="font-serif text-xl font-medium text-brand-brown mb-2.5 tracking-tight truncate" title={vendor.name}>{vendor.name}</h4>
                        <span className="text-[9px] uppercase font-bold tracking-[0.15em] text-brand-accent bg-brand-cream border border-brand-accent/10 px-3 py-1 rounded-full font-sans">{vendor.category}</span>
                      </div>
                      <div className="flex space-x-1 opacity-40 group-hover:opacity-100 transition-opacity">
                        <button onClick={() => openVendorEdit(vendor)} className="p-1.5 text-brand-accent hover:text-brand-brown transition-colors cursor-pointer rounded-full hover:bg-brand-brown/5"><Settings size={14} /></button>
                        <button onClick={() => deleteVendor(vendor.id)} className="p-1.5 text-brand-accent/55 hover:text-red-500 transition-colors cursor-pointer rounded-full hover:bg-red-50"><Trash2 size={14} /></button>
                      </div>
                    </div>
                    <div className="space-y-2 text-[11px] text-brand-brown/70 font-medium font-sans border-t border-brand-accent/5 pt-4">
                      <div className="flex items-center space-x-2.5">
                        <User size={13} className="text-brand-accent/60 shrink-0" />
                        <span>{vendor.contact}</span>
                      </div>
                      <div className="flex items-center space-x-2.5">
                        <MessageSquare size={13} className="text-brand-accent/60 shrink-0" />
                        <span className="truncate">{vendor.email}</span>
                      </div>
                    </div>
                  </div>
                  <div className="mt-8 pt-5 border-t border-brand-accent/10 flex justify-between items-center text-[10px] font-sans">
                    <span className={`uppercase font-bold tracking-[0.15em] ${vendor.status === 'Preferred' ? 'text-brand-brown font-extrabold underline decoration-brand-accent underline-offset-4' : 'text-brand-accent/75'}`}>
                      {vendor.status}
                    </span>
                    <button className="uppercase font-bold tracking-[0.15em] text-brand-accent hover:text-brand-brown transition-colors cursor-pointer">View Contract</button>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        );

      case 'reviews':
        return (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <SectionHeader title="Client Testimonials" description="Manage what couples are saying about you" />
              <button 
                onClick={() => {
                  setEditingTestimonialId(null);
                  setNewTestimonial({ name: '', text: '', loc: '', rating: 5 });
                  setIsTestimonialModalOpen(true);
                }}
                className="bg-brand-brown hover:bg-black text-[#fdfcfb] px-8 py-3.5 text-[10px] uppercase tracking-[0.25em] font-bold transition-all shadow-md hover:shadow-brand-brown/10 flex items-center space-x-2 rounded-full cursor-pointer font-sans"
              >
                <Plus size={14} />
                <span>Add Testimonial</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {testimonials.map((t) => (
                <div key={t.id} className="bg-white border border-brand-accent/15 p-10 rounded-xl shadow-sm relative group transition-all hover:shadow-[0_8px_30px_rgba(107,91,78,0.06)] hover:-translate-y-0.5 flex flex-col justify-between">
                  <div>
                    <div className="flex space-x-1 mb-6">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={13} className={i < t.rating ? "fill-brand-brown text-brand-brown" : "text-gray-200"} />
                      ))}
                    </div>
                    <p className="text-brand-brown/80 text-[15px] italic leading-relaxed mb-8 font-serif">"{t.text}"</p>
                  </div>
                  <div className="flex justify-between items-end border-t border-brand-accent/10 pt-6">
                    <div>
                      <h4 className="font-serif text-lg font-medium text-brand-brown tracking-tight">{t.name}</h4>
                      <p className="text-[10px] uppercase tracking-[0.25em] font-bold text-brand-accent/80 mt-1 font-sans">{t.loc}</p>
                    </div>
                    <div className="flex space-x-1 opacity-0 group-hover:opacity-100 transition-all translate-x-2 group-hover:translate-x-0">
                      <button onClick={() => openTestimonialEdit(t)} className="p-1.5 text-brand-accent hover:text-brand-brown transition-colors cursor-pointer rounded-full hover:bg-brand-brown/5"><Settings size={14} /></button>
                      <button onClick={() => deleteTestimonial(t.id)} className="p-1.5 text-brand-accent/55 hover:text-red-500 transition-colors cursor-pointer rounded-full hover:bg-red-50"><Trash2 size={14} /></button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        );

      default:
        return (
            <div className="h-[60vh] flex flex-col items-center justify-center text-center">
                 <AlertCircle size={40} className="text-brand-accent/30 mb-4 animate-bounce" />
                 <h3 className="text-xl font-serif text-brand-brown/60 italic font-medium">This section is under construction</h3>
                 <p className="text-[10px] uppercase tracking-[0.2em] text-brand-accent mt-2 font-sans font-bold">Backend integration required for full functionality</p>
            </div>
        );
    }
  };

  return (
    <div className={`min-h-screen bg-brand-cream/40 flex transition-colors duration-500`}>
      {/* Sidebar */}
      <aside className="w-72 bg-[#191512] border-r border-brand-brown/20 flex flex-col justify-between py-12 transition-colors shrink-0">
        <div>
          <div className="px-8 mb-16">
            <div className="text-2xl font-serif tracking-tighter flex flex-col text-[#fdfcfb]">
              <span className="leading-none uppercase font-bold tracking-tight">BLOOM</span>
              <span className="text-[0.55em] tracking-[0.35em] mt-[-0.15em] italic font-light ml-4 text-brand-accent lowercase font-serif">bliss</span>
            </div>
            <p className="text-[10px] uppercase tracking-[0.3em] text-brand-accent font-bold mt-4 opacity-50 font-sans">ADMIN CONTROL</p>
          </div>

          <nav className="space-y-1.5">
            <SidebarItem 
              icon={ImageIcon} 
              label="Gallery" 
              active={activeTab === 'gallery'} 
              onClick={() => setActiveTab('gallery')} 
            />
            <SidebarItem 
              icon={Users} 
              label="Clients" 
              active={activeTab === 'clients'} 
              onClick={() => setActiveTab('clients')} 
            />
            <SidebarItem 
              icon={Briefcase} 
              label="Vendors" 
              active={activeTab === 'vendors'} 
              onClick={() => setActiveTab('vendors')} 
            />
            <SidebarItem 
              icon={ListTodo} 
              label="Tasks" 
              active={activeTab === 'tasks'} 
              onClick={() => setActiveTab('tasks')} 
            />
            <SidebarItem 
              icon={MessageSquare} 
              label="Inquiries" 
              active={activeTab === 'inquiries'} 
              onClick={() => setActiveTab('inquiries')} 
            />
            <SidebarItem 
              icon={LayoutDashboard} 
              label="Dashboard" 
              active={activeTab === 'dashboard'} 
              onClick={() => setActiveTab('dashboard')} 
            />
            <SidebarItem 
              icon={CalendarIcon} 
              label="Schedule" 
              active={activeTab === 'schedule'} 
              onClick={() => setActiveTab('schedule')} 
            />
            <SidebarItem 
              icon={Layers} 
              label="Content Mgmt" 
              active={activeTab === 'content'} 
              onClick={() => setActiveTab('content')} 
            />
            <SidebarItem 
              icon={MessageSquare} 
              label="Reviews" 
              active={activeTab === 'reviews'} 
              onClick={() => setActiveTab('reviews')} 
            />
            <SidebarItem 
              icon={Settings} 
              label="Settings" 
              active={activeTab === 'settings'} 
              onClick={() => setActiveTab('settings')} 
            />
          </nav>
        </div>

        <div className="px-6 text-center">
          <a href="/" className="text-[10px] uppercase tracking-[0.25em] font-bold text-brand-accent hover:text-[#fdfcfb] block mb-6 transition-colors">← Back to Site</a>
          <button className="w-full flex items-center space-x-4 px-6 py-4 text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-all rounded-xl font-sans cursor-pointer justify-center md:justify-start">
            <LogOut size={16} />
            <span className="text-xs uppercase tracking-widest font-bold">Log Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col relative h-screen overflow-y-auto transition-colors duration-500 bg-brand-cream/20">
        {/* Top Navbar */}
        <header className="sticky top-0 z-50 bg-[#fdfcfb]/90 backdrop-blur-md px-12 py-5 flex justify-between items-center border-b border-brand-accent/15 transition-colors">
           <div className="flex items-center space-x-3">
                <span className="w-2 h-2 rounded-full bg-brand-accent animate-pulse" />
                <span className="text-[10px] uppercase tracking-[0.25em] font-semibold text-brand-brown/70">Control Center Active</span>
           </div>
           
           <div className="flex items-center space-x-6">
                 {/* Notification Icon & Dropdown Drawer */}
                 <div className="relative">
                     <button
                         onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
                         className="relative p-2.5 bg-white border border-brand-accent/15 hover:border-brand-brown/40 text-brand-brown hover:bg-brand-cream/10 transition-all rounded-full cursor-pointer flex items-center justify-center shadow-sm"
                         title="Milestone Reminders & WhatsApp Alerts"
                     >
                         <Bell size={16} />
                         {notifications.filter(n => !n.read).length > 0 && (
                             <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white rounded-full text-[9px] font-extrabold flex items-center justify-center shadow-sm border border-white">
                                 {notifications.filter(n => !n.read).length}
                             </span>
                         )}
                     </button>
                     
                     <AnimatePresence>
                         {isNotificationsOpen && (
                             <>
                                 <div className="fixed inset-0 z-40" onClick={() => setIsNotificationsOpen(false)} />
                                 <motion.div
                                     initial={{ opacity: 0, y: 15, scale: 0.95 }}
                                     animate={{ opacity: 1, y: 0, scale: 1 }}
                                     exit={{ opacity: 0, y: 15, scale: 0.95 }}
                                     className="absolute right-0 mt-3 w-[450px] bg-white border border-brand-accent/20 rounded-2xl shadow-xl z-50 overflow-hidden font-sans text-brand-brown"
                                 >
                                     {/* Header */}
                                     <div className="p-4 bg-brand-cream/30 border-b border-brand-accent/10 flex items-center justify-between">
                                         <div>
                                             <h4 className="text-xs uppercase tracking-widest font-extrabold text-brand-brown">Milestones & Alerts</h4>
                                             <p className="text-[10px] text-brand-accent font-semibold uppercase tracking-wider mt-0.5">WhatsApp integration scheduler</p>
                                         </div>
                                         <div className="flex items-center space-x-2">
                                             <button 
                                                 onClick={markAllNotificationsRead}
                                                 className="text-[9px] uppercase tracking-widest font-bold text-brand-brown hover:underline cursor-pointer"
                                             >
                                                 Mark All Read
                                             </button>
                                             <button 
                                                 onClick={() => setIsNotificationsOpen(false)}
                                                 className="text-brand-accent hover:text-brand-brown p-1 rounded hover:bg-brand-cream/20 cursor-pointer"
                                             >
                                                 <X size={14} />
                                             </button>
                                         </div>
                                     </div>

                                     {/* Navigation tabs within Notification Panel */}
                                     <div className="flex border-b border-brand-accent/10 bg-[#FAF8F5] text-[9px] uppercase tracking-wider font-extrabold">
                                         <button 
                                             onClick={() => setNotificationConfigTab('alerts')}
                                             className={`flex-1 py-3 text-center border-b-2 hover:bg-brand-cream/10 transition-colors ${notificationConfigTab === 'alerts' ? 'border-brand-brown text-brand-brown' : 'border-transparent text-brand-accent'}`}
                                         >
                                             Upcoming Alerts
                                         </button>
                                         <button 
                                             onClick={() => setNotificationConfigTab('direct')}
                                             className={`flex-1 py-3 text-center border-b-2 hover:bg-brand-cream/10 transition-colors ${notificationConfigTab === 'direct' ? 'border-brand-brown text-brand-brown' : 'border-transparent text-brand-accent'}`}
                                         >
                                             Direct WhatsApp
                                         </button>
                                         <button 
                                             onClick={() => setNotificationConfigTab('templates')}
                                             className={`flex-1 py-3 text-center border-b-2 hover:bg-brand-cream/10 transition-colors ${notificationConfigTab === 'templates' ? 'border-brand-brown text-brand-brown' : 'border-transparent text-brand-accent'}`}
                                         >
                                             Configure Auto Templates
                                         </button>
                                     </div>

                                     {/* Tab Contents */}
                                     <div className="max-h-[380px] overflow-y-auto divide-y divide-brand-cream/40">
                                         {notificationConfigTab === 'alerts' && (
                                             <div className="p-2.5 bg-[#FAF8F5]/95 backdrop-blur-sm border-b border-brand-accent/10 flex items-center justify-between sticky top-0 z-10">
                                                 <span className="text-[9px] font-extrabold uppercase text-[#a68e7a] tracking-wider">Dynamic Schedule Auto-Tracker</span>
                                                 <button 
                                                     type="button"
                                                     onClick={syncScheduleAlerts}
                                                     className="flex items-center space-x-1.5 px-2.5 py-1.5 bg-brand-brown hover:bg-black text-[#fdfcfb] rounded-lg text-[8px] font-extrabold uppercase tracking-widest transition-colors cursor-pointer shadow-sm hover:scale-[1.02] active:scale-95"
                                                     title="Scans the wedding calendar scheduler and generates WhatsApp pre-alert logs dynamically!"
                                                 >
                                                     <RefreshCw size={8} />
                                                     <span>Sync Event Reminders</span>
                                                 </button>
                                             </div>
                                         )}
                                         {notificationConfigTab === 'alerts' ? (
                                             notifications.length > 0 ? (
                                                 notifications.map(notif => (
                                                     <div 
                                                         key={notif.id} 
                                                         onClick={() => markNotificationRead(notif.id)}
                                                         className={`p-4 hover:bg-brand-cream/5 transition-colors flex flex-col space-y-2 ${!notif.read ? 'bg-brand-cream/15' : ''}`}
                                                     >
                                                         <div className="flex items-start justify-between gap-2">
                                                             <div className="space-y-0.5">
                                                                 <div className="flex items-center space-x-1.5 flex-wrap gap-y-1">
                                                                     <span className="font-serif font-bold text-xs text-brand-brown">{notif.title}</span>
                                                                     {!notif.read && <span className="w-1.5 h-1.5 rounded-full bg-red-500 shrink-0 animate-pulse" />}
                                                                 </div>
                                                                 <p className="text-[10px] text-brand-accent font-medium">Date: {notif.eventDate} {notif.daysLeft > 0 ? `(${notif.daysLeft} days left)` : '(Direct Ping)'}</p>
                                                             </div>
                                                             <span className={`text-[8px] uppercase font-extrabold px-2 py-0.5 rounded-full border ${notif.statusColor} shrink-0`}>
                                                                 {notif.status}
                                                             </span>
                                                         </div>
                                                         
                                                         <p className="text-[11px] font-medium text-brand-brown/80 leading-relaxed bg-white/50 p-2 border border-brand-accent/5 rounded-lg">
                                                             {notif.description}
                                                         </p>

                                                         <div className="flex items-center justify-between text-[9px] border-t border-brand-cream/20 pt-2 mt-1">
                                                             <div className="flex items-center space-x-1.5 text-brand-accent font-semibold">
                                                                 <MessageCircle size={10} className="text-brand-accent" />
                                                                 <span>Target: {notif.phone} ({notif.client})</span>
                                                             </div>
                                                             {!notif.sent && (
                                                                 <button
                                                                     onClick={(e) => {
                                                                         e.stopPropagation();
                                                                         triggerManualWhatsApp(notif);
                                                                     }}
                                                                     className="bg-brand-brown hover:bg-black text-white px-2 py-1 rounded text-[8px] uppercase tracking-widest font-extrabold flex items-center space-x-1 cursor-pointer"
                                                                 >
                                                                     <Send size={8} />
                                                                     <span>Send Alert Now</span>
                                                                 </button>
                                                             )}
                                                         </div>
                                                     </div>
                                                 ))
                                             ) : (
                                                 <div className="p-8 text-center text-brand-accent">
                                                     <p className="text-xs font-bold uppercase tracking-widest">No notifications yet.</p>
                                                 </div>
                                             )
                                         ) : notificationConfigTab === 'direct' ? (
                                             <div className="p-4 space-y-4 text-xs font-sans text-brand-brown bg-white">
                                                 <div className="space-y-1">
                                                     <span className="text-[10px] uppercase tracking-widest font-extrabold text-brand-brown block">Quick Preset Presets</span>
                                                     <div className="flex flex-wrap gap-1.5 pt-1">
                                                         <button 
                                                             onClick={() => {
                                                                 setCustomClientName("Rohit Sharma");
                                                                 setCustomPhone("+91 99912 34567");
                                                                 setCustomEventTitle("Grand Lawn Decor Confirmation");
                                                                 setCustomMessage("Dear Rohit, this is a quick update from the design panel. We require your final approval on the theme selection by tonight.");
                                                             }}
                                                             className="text-[8px] font-extrabold uppercase border border-brand-accent/15 bg-brand-cream/10 px-2 py-1 rounded-md text-brand-brown hover:bg-brand-cream/30 transition-all cursor-pointer"
                                                         >
                                                             🚨 Urgent Decor Change
                                                         </button>
                                                         <button 
                                                             onClick={() => {
                                                                 setCustomClientName("Aman Verma");
                                                                 setCustomPhone("+91 95450 12345");
                                                                 setCustomEventTitle("Pre-Wedding Catering Sign-off");
                                                                 setCustomMessage("Hello Aman, caterer vendor checklist is outstanding. Please review your personalized food menu options soon.");
                                                             }}
                                                             className="text-[8px] font-extrabold uppercase border border-brand-accent/15 bg-brand-cream/10 px-2 py-1 rounded-md text-brand-brown hover:bg-brand-cream/30 transition-all cursor-pointer"
                                                         >
                                                             🍽️ Catering Sign-off
                                                         </button>
                                                     </div>
                                                 </div>

                                                 <div className="grid grid-cols-2 gap-3 pt-1">
                                                     <div className="space-y-1">
                                                         <label className="text-[9px] uppercase tracking-widest font-extrabold text-[#a68e7a] block">Target Mobile Number *</label>
                                                         <input 
                                                             type="text"
                                                             required
                                                             value={customPhone}
                                                             onChange={(e) => setCustomPhone(e.target.value)}
                                                             placeholder="+91 98765 43210"
                                                             className="w-full bg-[#FAF8F5] border border-brand-accent/15 rounded-lg p-2 text-xs text-brand-brown focus:ring-1 focus:ring-brand-brown focus:border-brand-brown focus:outline-none transition-all"
                                                         />
                                                     </div>
                                                     <div className="space-y-1">
                                                         <label className="text-[9px] uppercase tracking-widest font-extrabold text-[#a68e7a] block">Recipient Name</label>
                                                         <input 
                                                             type="text"
                                                             value={customClientName}
                                                             onChange={(e) => setCustomClientName(e.target.value)}
                                                             placeholder="eg: Aman Roy (Father)"
                                                             className="w-full bg-[#FAF8F5] border border-brand-accent/15 rounded-lg p-2 text-xs text-brand-brown focus:ring-1 focus:ring-brand-brown focus:border-brand-brown focus:outline-none transition-all"
                                                         />
                                                     </div>
                                                 </div>

                                                 <div className="space-y-1">
                                                     <label className="text-[9px] uppercase tracking-widest font-extrabold text-[#a68e7a] block">Wedding Event Name (Optional)</label>
                                                     <input 
                                                         type="text"
                                                         value={customEventTitle}
                                                         onChange={(e) => setCustomEventTitle(e.target.value)}
                                                         placeholder="eg: Roy & Sharma Wedding Reception"
                                                         className="w-full bg-[#FAF8F5] border border-brand-accent/15 rounded-lg p-2 text-xs text-brand-brown focus:ring-1 focus:ring-brand-brown focus:border-brand-brown focus:outline-none transition-all"
                                                     />
                                                 </div>

                                                 <div className="space-y-1.5">
                                                     <div className="flex justify-between items-center">
                                                         <label className="text-[9px] uppercase tracking-widest font-extrabold text-[#a68e7a] block">Your Custom Message *</label>
                                                         <span className="text-[8px] text-brand-accent font-bold uppercase">{customMessage.length} characters</span>
                                                     </div>
                                                     <textarea 
                                                         required
                                                         value={customMessage}
                                                         onChange={(e) => setCustomMessage(e.target.value)}
                                                         rows={3}
                                                         placeholder="Write priority message text or select from presets..."
                                                         className="w-full bg-[#FAF8F5] border border-brand-accent/15 rounded-lg p-2.5 text-xs text-brand-brown focus:ring-1 focus:ring-brand-brown focus:border-brand-brown focus:outline-none transition-all"
                                                     />
                                                 </div>

                                                 <button 
                                                     type="button"
                                                     onClick={handleSendCustomWhatsApp}
                                                     className="w-full bg-brand-brown hover:bg-black text-[#fdfcfb] py-3 text-[10px] uppercase tracking-[0.15em] font-extrabold rounded-lg transition-colors flex items-center justify-center space-x-2 cursor-pointer shadow-sm"
                                                 >
                                                     <Send size={11} />
                                                     <span>Instant WhatsApp Dispatch</span>
                                                 </button>
                                             </div>
                                         ) : (
                                             <div className="p-4 space-y-4 text-xs font-sans text-brand-brown">
                                                 <div className="space-y-1.5">
                                                     <label className="text-[9px] uppercase tracking-widest font-extrabold text-brand-accent">WhatsApp API Gateway</label>
                                                     <div className="flex items-center space-x-2 bg-green-50 text-green-700 border border-green-200 p-2.5 rounded-xl font-bold">
                                                         <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-ping shrink-0" />
                                                         <span>WhatsApp Cloud Portal Protocol - Connected & Standing By</span>
                                                     </div>
                                                 </div>

                                                 <div className="space-y-1.5">
                                                     <label className="text-[10px] uppercase tracking-widest font-extrabold text-brand-accent">Automated WhatsApp Alert Triggers</label>
                                                     <div className="grid grid-cols-2 gap-2 text-[10px] text-brand-brown/80">
                                                         <div className="p-2 border border-brand-accent/10 rounded-lg bg-[#FAF8F5]">
                                                             <span className="font-extrabold text-brand-brown">5 Days Prior</span>
                                                             <p className="text-[9px] text-brand-accent mt-0.5">Automated prompt queued</p>
                                                         </div>
                                                         <div className="p-2 border border-brand-accent/10 rounded-lg bg-[#FAF8F5]">
                                                             <span className="font-extrabold text-brand-brown">3 Days Prior</span>
                                                             <p className="text-[9px] text-brand-accent mt-0.5">Automated prompt queued</p>
                                                         </div>
                                                     </div>
                                                 </div>

                                                 <div className="space-y-1.5">
                                                     <div className="flex justify-between items-center">
                                                         <label className="text-[10px] uppercase tracking-widest font-extrabold text-brand-accent">WhatsApp Message Template</label>
                                                         <span className="text-[8px] uppercase tracking-widest text-[#a68e7a] font-bold">Variables Active</span>
                                                     </div>
                                                     <textarea
                                                         value={notificationTemplate}
                                                         onChange={(e) => setNotificationTemplate(e.target.value)}
                                                         rows={4}
                                                         className="w-full bg-brand-cream/5 border border-brand-accent/15 rounded-xl p-3 text-xs text-brand-brown focus:outline-none focus:ring-1 focus:ring-brand-brown focus:border-brand-brown transition-all"
                                                         placeholder="Gentle Reminder {client}, your wedding event '{title}' is in {days} days!"
                                                     />
                                                     <span className="text-[9px] text-brand-accent block italic font-medium leading-normal">
                                                         Use {"{client}"}, {"{title}"}, or {"{days}"} to pass booking details automatically during WhatsApp push transmission.
                                                     </span>
                                                 </div>

                                                 <button 
                                                     onClick={() => {
                                                         setToastMessage({
                                                             title: "Template Saved Successfully",
                                                             body: "The WhatsApp dispatch template has been verified and stored."
                                                         });
                                                         setTimeout(() => setToastMessage(null), 3500);
                                                     }}
                                                     className="w-full bg-brand-brown cursor-pointer text-white py-2.5 text-[9px] uppercase tracking-widest font-extrabold rounded-lg hover:bg-black transition-colors"
                                                 >
                                                     Save & Register WhatsApp Template
                                                 </button>
                                             </div>
                                         )}
                                     </div>

                                     {/* Live audit trials terminal console */}
                                     <div className="bg-[#121212] px-4 py-3 text-[10px] font-mono border-t border-brand-accent/20">
                                         <div className="flex justify-between items-center text-[9px] uppercase tracking-wider font-extrabold text-green-400 mb-1.5 border-b border-green-500/15 pb-1">
                                             <span>🤖 WhatsApp Dispatch Audit Trails</span>
                                             <span className="animate-pulse">● Connected</span>
                                         </div>
                                         <div className="max-h-[75px] overflow-y-auto space-y-1 text-gray-300 pr-1 select-text">
                                             {dispatchLogs.map((log, idx) => (
                                                 <div key={idx} className="flex items-start space-x-1 font-light leading-relaxed">
                                                     <span className="text-gray-500 shrink-0 font-medium font-mono">[{log.time}]</span>
                                                     <span className="break-all font-sans text-[10px]">{log.msg}</span>
                                                 </div>
                                             ))}
                                         </div>
                                     </div>

                                     {/* Footer info strip */}
                                     <div className="p-3 bg-brand-cream/20 text-center text-[9px] text-brand-accent font-semibold border-t border-brand-accent/10 uppercase tracking-wider">
                                         🟢 Secure SMS & WhatsApp Gateway Active
                                     </div>
                                 </motion.div>
                             </>
                         )}
                     </AnimatePresence>
                 </div>

                 <button 
                     onClick={handleSave}
                     disabled={isSaving}
                     className="bg-brand-brown hover:bg-black text-[#fdfcfb] px-8 py-3.5 text-[10px] uppercase tracking-[0.4em] font-bold transition-all shadow-md hover:shadow-brand-brown/10 flex items-center justify-center space-x-3 cursor-pointer rounded-full"
                 >
                     {isSaving ? <Clock size={12} className="animate-spin" /> : <Save size={12} />}
                     <span>{isSaving ? 'Processing...' : 'Deploy Updates'}</span>
                 </button>
           </div>
        </header>

        <div className="px-12 py-16 max-w-6xl">
            {renderContent()}
        </div>

        {/* Global Modals */}
        <AnimatePresence>
            {isTestimonialModalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
                    <motion.div 
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                        onClick={() => setIsTestimonialModalOpen(false)}
                    />
                    <motion.div 
                        initial={{ scale: 0.9, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.9, opacity: 0, y: 20 }}
                        className="relative bg-white dark:bg-slate-900 w-full max-w-md p-10 arch-top overflow-hidden shadow-2xl transition-colors"
                    >
                        <h3 className="text-2xl font-serif mb-6 dark:text-white">{editingTestimonialId ? 'Edit Testimonial' : 'New Testimonial'}</h3>
                        <div className="space-y-6">
                            <InputGroup label="Couple Name" value={newTestimonial.name} onChange={(v) => setNewTestimonial({...newTestimonial, name: v})} />
                            <InputGroup label="Location" value={newTestimonial.loc} onChange={(v) => setNewTestimonial({...newTestimonial, loc: v})} />
                            <TextAreaGroup label="Testimonial Text" value={newTestimonial.text} onChange={(v) => setNewTestimonial({...newTestimonial, text: v})} />
                            <div className="space-y-2">
                                <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Rating</label>
                                <div className="flex space-x-2">
                                    {[1,2,3,4,5].map(star => (
                                        <button 
                                            key={star} 
                                            onClick={() => setNewTestimonial({...newTestimonial, rating: star})}
                                            className="focus:outline-none"
                                        >
                                            <Star size={20} className={star <= newTestimonial.rating ? "fill-brand-brown text-brand-brown" : "text-gray-200"} />
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                        <div className="mt-12 flex space-x-4">
                            <button onClick={() => setIsTestimonialModalOpen(false)} className="flex-1 py-4 text-[10px] uppercase font-bold text-gray-400">Cancel</button>
                            <button onClick={handleTestimonialAction} className="flex-1 bg-brand-brown text-white py-4 text-[10px] uppercase font-bold">{editingTestimonialId ? 'Update' : 'Add Testimonial'}</button>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>

        <AnimatePresence>
            {isTaskModalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
                    <motion.div 
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                        onClick={() => setIsTaskModalOpen(false)}
                    />
                    <motion.div 
                        initial={{ scale: 0.9, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.9, opacity: 0, y: 20 }}
                        className="relative bg-white dark:bg-slate-900 w-full max-w-md p-10 arch-top overflow-hidden shadow-2xl transition-colors"
                    >
                        <h3 className="text-2xl font-serif mb-6 dark:text-white">New Planning Task</h3>
                        <div className="space-y-6">
                            <InputGroup label="Task Description" value={newTask.text} onChange={(v) => setNewTask({...newTask, text: v})} placeholder="e.g., Book photographer" />
                            <InputGroup label="Associated Client" value={newTask.client} onChange={(v) => setNewTask({...newTask, client: v})} placeholder="e.g., Gerald & Erica" />
                            <InputGroup label="Due Date" type="date" value={newTask.dueDate} onChange={(v) => setNewTask({...newTask, dueDate: v})} />
                        </div>
                        <div className="mt-12 flex space-x-4">
                            <button onClick={() => setIsTaskModalOpen(false)} className="flex-1 py-4 text-[10px] uppercase font-bold text-gray-400">Cancel</button>
                            <button onClick={handleTaskAction} className="flex-1 bg-brand-brown text-white py-4 text-[10px] uppercase font-bold">Add Task</button>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>

        <AnimatePresence>
            {isClientModalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
                    <motion.div 
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                        onClick={() => setIsClientModalOpen(false)}
                    />
                    <motion.div 
                        initial={{ scale: 0.9, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.9, opacity: 0, y: 20 }}
                        className="relative bg-white dark:bg-slate-900 w-full max-w-md p-10 arch-top overflow-hidden shadow-2xl transition-colors"
                    >
                        <h3 className="text-2xl font-serif mb-6 dark:text-white">{editingClientId ? 'Edit Client' : 'Add New Client'}</h3>
                        <div className="space-y-6">
                            <InputGroup label="Couple Names" value={newClient.name} onChange={(v) => setNewClient({...newClient, name: v})} />
                            <InputGroup label="Email" value={newClient.email} onChange={(v) => setNewClient({...newClient, email: v})} />
                            <div className="grid grid-cols-2 gap-4">
                                <InputGroup label="Budget ($)" type="number" value={newClient.budget} onChange={(v) => setNewClient({...newClient, budget: v})} />
                                <InputGroup label="Paid ($)" type="number" value={newClient.paid} onChange={(v) => setNewClient({...newClient, paid: v})} />
                            </div>
                            <InputGroup label="Wedding Date" type="date" value={newClient.weddingDate} onChange={(v) => setNewClient({...newClient, weddingDate: v})} />
                        </div>
                        <div className="mt-12 flex space-x-4">
                            <button onClick={() => setIsClientModalOpen(false)} className="flex-1 py-4 text-[10px] uppercase font-bold text-gray-400">Cancel</button>
                            <button onClick={handleClientAction} className="flex-1 bg-brand-brown text-white py-4 text-[10px] uppercase font-bold">{editingClientId ? 'Update' : 'Add Client'}</button>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>

        <AnimatePresence>
            {isVendorModalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
                    <motion.div 
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                        onClick={() => setIsVendorModalOpen(false)}
                    />
                    <motion.div 
                        initial={{ scale: 0.9, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.9, opacity: 0, y: 20 }}
                        className="relative bg-white dark:bg-slate-900 w-full max-w-md p-10 arch-top overflow-hidden shadow-2xl transition-colors"
                    >
                        <h3 className="text-2xl font-serif mb-6 dark:text-white">{editingVendorId ? 'Edit Vendor' : 'Add New Vendor'}</h3>
                        <div className="space-y-6">
                            <InputGroup label="Business Name" value={newVendor.name} onChange={(v) => setNewVendor({...newVendor, name: v})} />
                            <InputGroup label="Category" value={newVendor.category} onChange={(v) => setNewVendor({...newVendor, category: v})} />
                            <InputGroup label="Main Contact" value={newVendor.contact} onChange={(v) => setNewVendor({...newVendor, contact: v})} />
                            <InputGroup label="Email" value={newVendor.email} onChange={(v) => setNewVendor({...newVendor, email: v})} />
                        </div>
                        <div className="mt-12 flex space-x-4">
                            <button onClick={() => setIsVendorModalOpen(false)} className="flex-1 py-4 text-[10px] uppercase font-bold text-gray-400">Cancel</button>
                            <button onClick={handleVendorAction} className="flex-1 bg-brand-brown text-white py-4 text-[10px] uppercase font-bold">{editingVendorId ? 'Update' : 'Add Vendor'}</button>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>

        <AnimatePresence>
            {isModalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
                    <motion.div 
                        initial={{ opacity: 0 }} 
                        animate={{ opacity: 1 }} 
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                        onClick={() => setIsModalOpen(false)}
                    />
                    <motion.div 
                        initial={{ scale: 0.9, opacity: 0, y: 20 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0.9, opacity: 0, y: 20 }}
                        className="relative bg-white dark:bg-slate-900 w-full max-w-md p-10 arch-top overflow-hidden shadow-2xl transition-all"
                    >
                        <div className="mb-8">
                            <h3 className="text-2xl font-serif mb-1 dark:text-white">New Event</h3>
                            <p className="text-[10px] uppercase tracking-widest text-brand-accent font-bold">Scheduled for {format(selectedDate, "MMMM dd, yyyy")}</p>
                        </div>
                        
                        <div className="space-y-6">
                            <InputGroup 
                                label="Event Title" 
                                placeholder="e.g., Miller & Davis Ceremony"
                                value={newEvent.title}
                                onChange={(val) => setNewEvent({...newEvent, title: val})}
                            />
                            <InputGroup 
                                label="Client Name" 
                                placeholder="John Doe"
                                value={newEvent.client}
                                onChange={(val) => setNewEvent({...newEvent, client: val})}
                            />
                            <div className="grid grid-cols-2 gap-4">
                                <InputGroup 
                                    label="Time" 
                                    value={newEvent.time}
                                    onChange={(val) => setNewEvent({...newEvent, time: val})}
                                />
                                <div className="space-y-2 flex flex-col">
                                    <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Status</label>
                                    <select 
                                        value={newEvent.status}
                                        onChange={(e) => setNewEvent({...newEvent, status: e.target.value})}
                                        className="bg-white border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-brand-brown"
                                    >
                                        <option>Confirmed</option>
                                        <option>Tentative</option>
                                        <option>Busy</option>
                                    </select>
                                </div>
                            </div>
                            <InputGroup 
                                label="Location" 
                                value={newEvent.location}
                                onChange={(val) => setNewEvent({...newEvent, location: val})}
                            />
                        </div>
                        
                        <div className="mt-12 flex space-x-4">
                            <button 
                                onClick={() => setIsModalOpen(false)}
                                className="flex-1 py-4 text-[10px] uppercase tracking-widest font-bold text-gray-400 hover:text-black transition-colors"
                            >
                                Cancel
                            </button>
                            <button 
                                onClick={handleAddEvent}
                                className="flex-1 bg-brand-brown text-white py-4 text-[10px] uppercase tracking-widest font-bold hover:bg-black transition-colors"
                            >
                                Create Event
                            </button>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>

        <AnimatePresence>
            {isPortfolioModalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
                    <motion.div 
                        initial={{ opacity: 0 }} 
                        animate={{ opacity: 1 }} 
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                        onClick={() => {
                            setIsPortfolioModalOpen(false);
                            setEditingPortfolioId(null);
                            setNewPortfolioItem({ title: '', year: '', img: '' });
                        }}
                    />
                    <motion.div 
                        initial={{ scale: 0.9, opacity: 0, y: 20 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0.9, opacity: 0, y: 20 }}
                        className="relative bg-white dark:bg-slate-900 w-full max-w-md p-10 arch-top overflow-hidden shadow-2xl transition-all"
                    >
                        <div className="mb-8">
                            <h3 className="text-2xl font-serif mb-1 dark:text-white">{editingPortfolioId ? 'Edit Wedding' : 'New Wedding Project'}</h3>
                            <p className="text-[10px] uppercase tracking-widest text-brand-accent font-bold">
                                {editingPortfolioId ? 'Update project details' : 'Add a new wedding to your gallery'}
                            </p>
                        </div>
                        
                        <div className="space-y-6">
                            <InputGroup 
                                label="Wedding Names" 
                                placeholder="e.g., Gerald & Erica"
                                value={newPortfolioItem.title}
                                onChange={(val) => setNewPortfolioItem({...newPortfolioItem, title: val})}
                            />
                            <div className="flex items-end space-x-4">
                                <div className="flex-1">
                                    <InputGroup 
                                        label="Year" 
                                        placeholder="2024"
                                        value={newPortfolioItem.year}
                                        onChange={(val) => setNewPortfolioItem({...newPortfolioItem, year: val})}
                                    />
                                </div>
                                <button 
                                    onClick={handleGenerateStory}
                                    disabled={isGenerating || !newPortfolioItem.title}
                                    className="bg-brand-cream text-brand-brown px-4 py-3 text-[10px] uppercase font-bold border border-brand-brown/20 flex items-center space-x-2 h-[46px]"
                                >
                                    <Star size={12} className={isGenerating ? "animate-spin" : ""} />
                                    <span>AI Story</span>
                                </button>
                            </div>
                            <TextAreaGroup 
                                label="Wedding Story"
                                placeholder="Describe the wedding day..."
                                value={newPortfolioItem.description || ''}
                                onChange={(val) => setNewPortfolioItem({...newPortfolioItem, description: val})}
                            />
                            <InputGroup 
                                label="Cover Image URL" 
                                placeholder="https://images.unsplash.com/..."
                                value={newPortfolioItem.img}
                                onChange={(val) => setNewPortfolioItem({...newPortfolioItem, img: val})}
                            />
                            {newPortfolioItem.img && (
                                <div className="aspect-square w-full border border-gray-100 overflow-hidden">
                                    <img src={newPortfolioItem.img} alt="" className="w-full h-full object-cover" />
                                </div>
                            )}
                        </div>
                        
                        <div className="mt-12 flex space-x-4">
                            <button 
                                onClick={() => {
                                    setIsPortfolioModalOpen(false);
                                    setEditingPortfolioId(null);
                                    setNewPortfolioItem({ title: '', year: '', img: '' });
                                }}
                                className="flex-1 py-4 text-[10px] uppercase tracking-widest font-bold text-gray-400 hover:text-black transition-colors"
                            >
                                Cancel
                            </button>
                            <button 
                                onClick={handlePortfolioAction}
                                className="flex-1 bg-brand-brown text-white py-4 text-[10px] uppercase tracking-widest font-bold hover:bg-black transition-colors"
                            >
                                {editingPortfolioId ? 'Update Project' : 'Add to Gallery'}
                            </button>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>

        <AnimatePresence>
            {isServiceModalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
                    <motion.div 
                        initial={{ opacity: 0 }} 
                        animate={{ opacity: 1 }} 
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                        onClick={() => {
                            setIsServiceModalOpen(false);
                            setEditingServiceId(null);
                            setNewService({ title: '', img: '' });
                        }}
                    />
                    <motion.div 
                        initial={{ scale: 0.9, opacity: 0, y: 20 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0.9, opacity: 0, y: 20 }}
                        className="relative bg-white dark:bg-slate-900 w-full max-w-md p-10 arch-top overflow-hidden shadow-2xl transition-all"
                    >
                        <div className="mb-8">
                            <h3 className="text-2xl font-serif mb-1 dark:text-white">{editingServiceId ? 'Edit Service' : 'Add New Service'}</h3>
                            <p className="text-[10px] uppercase tracking-widest text-brand-accent font-bold">
                                {editingServiceId ? 'Update your service category' : 'Create a new service category'}
                            </p>
                        </div>
                        
                        <div className="space-y-6">
                            <InputGroup 
                                label="Service Title" 
                                placeholder="e.g., Floral Design"
                                value={newService.title}
                                onChange={(val) => setNewService({...newService, title: val})}
                            />
                            <InputGroup 
                                label="Image URL" 
                                placeholder="https://images.unsplash.com/..."
                                value={newService.img}
                                onChange={(val) => setNewService({...newService, img: val})}
                            />
                            {newService.img && (
                                <div className="aspect-video w-full border border-gray-100 overflow-hidden relative group">
                                    <img src={newService.img} alt="" className="w-full h-full object-cover" />
                                </div>
                            )}
                        </div>
                        
                        <div className="mt-12 flex space-x-4">
                            <button 
                                onClick={() => {
                                    setIsServiceModalOpen(false);
                                    setEditingServiceId(null);
                                    setNewService({ title: '', img: '' });
                                }}
                                className="flex-1 py-4 text-[10px] uppercase tracking-widest font-bold text-gray-400 hover:text-black transition-colors"
                            >
                                Cancel
                            </button>
                            <button 
                                onClick={handleServiceAction}
                                className="flex-1 bg-brand-brown text-white py-4 text-[10px] uppercase tracking-widest font-bold hover:bg-black transition-colors"
                            >
                                {editingServiceId ? 'Update Service' : 'Add Service'}
                            </button>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>

        {/* Global Save Notification */}
        <AnimatePresence>
            {saveStatus === 'success' && (
                <motion.div 
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 50 }}
                    className="fixed bottom-12 right-12 bg-black text-white px-8 py-4 rounded-lg shadow-2xl flex items-center space-x-4 z-[999]"
                >
                    <CheckCircle className="text-green-400" size={20} />
                    <span className="text-sm font-medium">Changes saved successfully!</span>
                </motion.div>
            )}
        </AnimatePresence>

        {/* Dynamic WhatsApp Notification Toast */}
        <AnimatePresence>
          {toastMessage && (
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 50, scale: 0.9 }}
              className="fixed bottom-12 right-12 z-[999] bg-[#121212] text-white rounded-2xl p-5 shadow-2xl max-w-sm border border-neutral-800 font-sans"
            >
              <div className="flex items-start space-x-3.5">
                <div className="p-2.5 bg-green-500/10 text-green-400 rounded-xl border border-green-500/20 flex items-center justify-center shrink-0">
                  <MessageCircle size={20} />
                </div>
                <div className="space-y-1.5 flex-1 min-w-0">
                  <h4 className="text-xs uppercase tracking-widest font-extrabold text-green-400">{toastMessage.title}</h4>
                  <p className="text-gray-200 text-xs font-semibold leading-relaxed break-words">{toastMessage.body}</p>
                  <p className="text-[10px] text-gray-400 font-bold tracking-wider pt-0.5">via WhatsApp API Connection • Active</p>
                </div>
                <button 
                  onClick={() => setToastMessage(null)}
                  className="text-gray-400 hover:text-white transition-colors cursor-pointer shrink-0"
                >
                  <X size={15} />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
        <AnimatePresence>
            {isAiModalOpen && (
                <div className="fixed inset-0 z-[110] flex items-center justify-center px-4">
                    <motion.div 
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                        onClick={() => setIsAiModalOpen(false)}
                    />
                    <motion.div 
                        initial={{ scale: 0.9, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.9, opacity: 0, y: 20 }}
                        className="relative bg-white dark:bg-slate-900 w-full max-w-2xl p-10 arch-top overflow-hidden shadow-2xl"
                    >
                        <div className="flex items-center space-x-3 mb-6">
                            <Star className="text-brand-brown fill-brand-brown" size={24} />
                            <h3 className="text-2xl font-serif dark:text-white">AI Smart Reply Draft</h3>
                        </div>
                        <div className="bg-brand-cream/30 p-8 border border-brand-brown/10 rounded-lg mb-8">
                            <p className="text-sm text-brand-brown leading-relaxed whitespace-pre-wrap font-serif italic text-lg">
                                {aiDraft}
                            </p>
                        </div>
                        <div className="flex justify-between items-center">
                            <p className="text-[10px] text-gray-400 italic">* This is an AI-generated draft. Review and edit before sending.</p>
                            <div className="flex space-x-4">
                                <button onClick={() => setIsAiModalOpen(false)} className="px-8 py-3 text-[10px] uppercase font-bold text-gray-400">Close</button>
                                <button 
                                    onClick={() => {
                                        navigator.clipboard.writeText(aiDraft);
                                        setSaveStatus('success');
                                        setTimeout(() => setSaveStatus(null), 2000);
                                    }}
                                    className="bg-brand-brown text-white px-8 py-3 text-[10px] uppercase font-bold hover:bg-black transition-colors"
                                >
                                    Copy Draft
                                </button>
                            </div>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    </div>
  );
}
