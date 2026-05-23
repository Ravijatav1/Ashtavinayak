import { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [services, setServices] = useState([
    { id: 1, title: 'Catering', img: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=1080', active: true },
    { id: 2, title: 'Decor', img: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=1080', active: true },
    { id: 3, title: 'Attire', img: 'https://images.unsplash.com/photo-1594462250122-b57551cc761a?auto=format&fit=crop&q=80&w=1080', active: true },
    { id: 4, title: 'Media', img: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=1080', active: true },
    { id: 5, title: 'Music', img: 'https://images.unsplash.com/photo-1514525253361-b83f85df0f5c?auto=format&fit=crop&q=80&w=1080', active: true },
  ]);

  const addService = (service) => {
    setServices([...services, { ...service, id: Date.now(), active: true }]);
  };

  const deleteService = (id) => {
    setServices(services.filter(s => s.id !== id));
  };

  const toggleService = (id) => {
    setServices(services.map(s => s.id === id ? { ...s, active: !s.active } : s));
  };

  const updateService = (id, updatedData) => {
    setServices(services.map(s => s.id === id ? { ...s, ...updatedData } : s));
  };

  const [portfolio, setPortfolio] = useState([
    { id: 1, title: 'Gerald Johnson & Erica Steward', year: '2024', img: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&q=80&w=1974' },
    { id: 2, title: 'Mark Smith & Jane Doe', year: '2023', img: 'https://images.unsplash.com/photo-1546190255-451a91afc548?auto=format&fit=crop&q=80&w=1080' },
    { id: 3, title: 'Arthur & Morgan', year: '2022', img: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&q=80&w=1080' },
    { id: 4, title: 'David Miller & Sophia Anderson', year: '2024', img: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=1080' },
    { id: 5, title: 'Ranveer Singh & Deepika Sen', year: '2023', img: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=1080' },
    { id: 6, title: 'Julius & Christina', year: '2024', img: 'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&q=80&w=1080' },
  ]);

  const addPortfolioItem = (item) => {
    setPortfolio([{ ...item, id: Date.now() }, ...portfolio]);
  };

  const deletePortfolioItem = (id) => {
    setPortfolio(portfolio.filter(p => p.id !== id));
  };

  const updatePortfolioItem = (id, updatedData) => {
    setPortfolio(portfolio.map(p => p.id === id ? { ...p, ...updatedData } : p));
  };

  const [inquiries, setInquiries] = useState([
    { id: 1, name: 'John Doe', email: 'john@example.com', phone: '123456789', date: '2024-08-15', guests: '150', service: 'Full Planning', message: 'Looking for a beautiful outdoor wedding.', status: 'New', createdAt: new Date() }
  ]);

  const [clients, setClients] = useState([
    { id: 1, name: 'Gerald & Erica', email: 'gerald@example.com', phone: '+1 555-0123', weddingDate: '2024-12-15', budget: 45000, paid: 25000, status: 'Active' },
    { id: 2, name: 'Mark & Jane', email: 'mark@example.com', phone: '+1 555-0456', weddingDate: '2024-06-10', budget: 30000, paid: 30000, status: 'Completed' }
  ]);

  const [vendors, setVendors] = useState([
    { id: 1, name: 'Rosewood Florals', category: 'Floral', contact: 'Sarah Rose', email: 'sarah@rosewood.com', status: 'Preferred' },
    { id: 2, name: 'Gourmet Catering Co', category: 'Catering', contact: 'Mike Cook', email: 'mike@gourmet.com', status: 'Active' }
  ]);

  const [analyticsData, setAnalyticsData] = useState({
    monthlyBookings: [
      { name: 'Jan', bookings: 4, revenue: 12000 },
      { name: 'Feb', bookings: 3, revenue: 9000 },
      { name: 'Mar', bookings: 7, revenue: 21000 },
      { name: 'Apr', bookings: 5, revenue: 15000 },
      { name: 'May', bookings: 8, revenue: 24000 },
      { name: 'Jun', bookings: 12, revenue: 36000 },
    ],
    serviceDemand: [
      { name: 'Full Planning', value: 45 },
      { name: 'Decor Only', value: 25 },
      { name: 'Day-of Coord', value: 20 },
      { name: 'Consultation', value: 10 },
    ]
  });

  const addClient = (client) => setClients([...clients, { ...client, id: Date.now(), budget: Number(client.budget) || 0, paid: Number(client.paid) || 0 }]);
  const updateClient = (id, data) => setClients(clients.map(c => c.id === id ? { ...c, ...data, budget: Number(data.budget ?? c.budget), paid: Number(data.paid ?? c.paid) } : c));
  const deleteClient = (id) => setClients(clients.filter(c => c.id !== id));

  const addVendor = (vendor) => setVendors([...vendors, { ...vendor, id: Date.now() }]);
  const updateVendor = (id, data) => setVendors(vendors.map(v => v.id === id ? { ...v, ...data } : v));
  const deleteVendor = (id) => setVendors(vendors.filter(v => v.id !== id));

  const deleteInquiry = (id) => {
    setInquiries(inquiries.filter(i => i.id !== id));
  };

  const updateInquiryStatus = (id, status) => {
    setInquiries(inquiries.map(i => i.id === id ? { ...i, status } : i));
  };

  const [tasks, setTasks] = useState([
    { id: 1, text: 'Confirm floral arrangements', completed: false, dueDate: '2024-05-15', client: 'Gerald & Erica' },
    { id: 2, text: 'Finalize catering menu', completed: true, dueDate: '2024-05-20', client: 'Mark & Jane' },
  ]);

  useEffect(() => {
    // Standard Bloom Bliss Classic Theme
    document.documentElement.style.setProperty('--brand-brown', '#6b5b4e');
    document.documentElement.style.setProperty('--brand-cream', '#fdfcfb');
    document.documentElement.style.setProperty('--brand-accent', '#a68e7a');
    document.documentElement.style.setProperty('--bg-color', '#fdfcfb');
    document.documentElement.style.setProperty('--card-color', '#ffffff');
    document.documentElement.style.setProperty('--sidebar-color', '#ffffff');
    document.documentElement.style.setProperty('--text-color', '#1a1a1a');
  }, []);

  const [testimonials, setTestimonials] = useState([
    { id: 1, name: 'Sarah & James', text: 'The Bloom Bliss team transformed our wedding into a fairy tale. Their attention to detail is unmatched.', loc: 'New York', rating: 5 },
    { id: 2, name: 'Emily & David', text: 'Professional, creative, and so easy to work with. We couldn\'t have asked for a better planning team!', loc: 'Los Angeles', rating: 5 }
  ]);

  const addTask = (task) => setTasks([{ ...task, id: Date.now(), completed: false }, ...tasks]);
  const toggleTask = (id) => setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  const deleteTask = (id) => setTasks(tasks.filter(t => t.id !== id));

  const addTestimonial = (item) => setTestimonials([{ ...item, id: Date.now() }, ...testimonials]);
  const deleteTestimonial = (id) => setTestimonials(testimonials.filter(t => t.id !== id));
  const updateTestimonial = (id, data) => setTestimonials(testimonials.map(t => t.id === id ? { ...t, ...data } : t));

  return (
    <AppContext.Provider value={{ 
      services, addService, deleteService, toggleService, updateService,
      portfolio, addPortfolioItem, deletePortfolioItem, updatePortfolioItem,
      inquiries, deleteInquiry, updateInquiryStatus,
      clients, addClient, updateClient, deleteClient,
      vendors, addVendor, updateVendor, deleteVendor,
      tasks, addTask, toggleTask, deleteTask,
      testimonials, addTestimonial, deleteTestimonial, updateTestimonial,
      analyticsData
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
