import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  ArrowRight, 
  Calendar, 
  Users, 
  Heart,
  CheckCircle2,
  Menu,
  X
} from 'lucide-react';
import { useApp } from '../context/AppContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
      scrolled || isOpen
        ? 'bg-brand-cream/95 backdrop-blur-md shadow-sm border-b border-brand-accent/10 py-4 px-6 md:px-12 text-brand-brown' 
        : 'bg-brand-cream/95 backdrop-blur-md shadow-sm border-b border-brand-accent/10 py-4 px-6 md:px-12 text-brand-brown'
    }`}>
      <div className="max-w-7xl mx-auto flex justify-between items-center w-full">
        <div className="hidden md:flex space-x-12 text-xs uppercase tracking-widest font-semibold">
          <a href="/#about" className="hover:opacity-60 transition-opacity">About</a>
          <a href="/#services" className="hover:opacity-60 transition-opacity">Services</a>
        </div>
        
        <a href="/" className="text-2xl md:text-3xl font-serif tracking-tighter flex flex-col items-center">
          <span className="leading-none uppercase font-bold text-brand-brown">BLOOM</span>
          <span className="text-[0.45em] tracking-[0.4em] mt-[-0.25em] italic font-light ml-4 text-brand-accent lowercase font-serif">bliss</span>
        </a>

        <div className="hidden md:flex space-x-12 text-xs uppercase tracking-widest font-semibold text-brand-brown">
          <a href="/gallery" className="hover:opacity-60 transition-opacity">Gallery</a>
          <a href="/contact" className="hover:opacity-60 transition-opacity font-bold border-b border-brand-brown/40">Contact</a>
        </div>

        <button className="md:hidden p-1.5 rounded-full hover:bg-black/5 transition-colors text-brand-brown" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden overflow-hidden bg-brand-cream text-brand-brown mt-4 flex flex-col space-y-4 text-center uppercase tracking-[0.2em] text-xs font-bold py-6 rounded-2xl shadow-xl border border-brand-accent/10"
          >
            <a href="/#about" className="py-2 hover:bg-brand-accent/10 transition-colors rounded-lg mx-4" onClick={() => setIsOpen(false)}>About</a>
            <a href="/#services" className="py-2 hover:bg-brand-accent/10 transition-colors rounded-lg mx-4" onClick={() => setIsOpen(false)}>Services</a>
            <a href="/gallery" className="py-2 hover:bg-brand-accent/10 transition-colors rounded-lg mx-4" onClick={() => setIsOpen(false)}>Gallery</a>
            <a href="/contact" className="py-2 hover:bg-brand-accent/10 transition-colors rounded-lg mx-4" onClick={() => setIsOpen(false)}>Contact</a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default function Contact() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    guests: '',
    service: 'Full Planning',
    message: ''
  });
  
  const [submitted, setSubmitted] = useState(false);

  React.useEffect(() => {
    const preselectedCat = sessionStorage.getItem('preselected_service');
    const preselectedSub = sessionStorage.getItem('preselected_subservice');
    if (preselectedCat) {
      setFormState(prev => ({
        ...prev,
        service: preselectedCat,
        message: preselectedSub ? `Hello! I would love to check availability for the "${preselectedSub}" package under the "${preselectedCat}" category.` : prev.message
      }));
      sessionStorage.removeItem('preselected_service');
      sessionStorage.removeItem('preselected_subservice');
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Inquiry submitted:', formState);
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-brand-cream flex flex-col pt-32 px-6 transition-colors duration-500">
        <Navbar />
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-xl mx-auto text-center space-y-8 py-20"
        >
            <div className="w-24 h-24 bg-brand-brown/10 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 size={48} className="text-brand-brown" />
            </div>
            <h1 className="text-5xl font-serif italic text-brand-text">Thank you, {formState.name}</h1>
            <p className="text-brand-brown/60 leading-relaxed">
                We've received your inquiry for your perfect wedding celebration. Our lead consultant will review your details and reach out to you within 24 hours.
            </p>
            <button 
                onClick={() => window.location.href = '/'}
                className="inline-flex items-center space-x-4 bg-brand-brown text-white px-10 py-5 text-[10px] uppercase tracking-[0.4em] font-bold hover:bg-black transition-all shadow-xl"
            >
                <span>Back to Home</span>
                <ArrowRight size={16} />
            </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-cream flex flex-col transition-colors duration-500">
      <Navbar />
      
      {/* Hero Header */}
      <section className="pt-28 pb-12 md:pt-48 md:pb-20 px-6 bg-brand-brown/5 relative overflow-hidden">
        <div className="max-w-7xl mx-auto text-center">
            <motion.h1 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-4xl sm:text-5xl md:text-8xl font-serif italic mb-6 text-brand-text leading-tight"
            >
                Write Your <br className="sm:hidden" /> Love Story
            </motion.h1>
            <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-xs uppercase tracking-[0.4em] font-bold text-brand-accent max-w-sm mx-auto opacity-60 px-4"
            >
                Let's begin the journey of planning your ultimate wedding celebration together.
            </motion.p>
        </div>
        
        {/* Floating Decorative Text */}
        <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 opacity-[0.03] pointer-events-none whitespace-nowrap">
            <span className="text-[100px] md:text-[200px] font-serif italic leading-none text-brand-brown">Consultation</span>
        </div>
      </section>

      <section className="py-12 md:py-24 px-6 max-w-7xl mx-auto w-full">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-20">
            {/* Contact Info */}
            <div className="lg:col-span-4 space-y-12 md:space-y-16">
                <div className="space-y-4">
                    <h2 className="text-2xl md:text-3xl font-serif text-brand-text">Get in touch</h2>
                    <p className="text-xs md:text-sm text-brand-text/60 font-light leading-relaxed">
                        We are currently accepting bookings for 2024 and 2025. Please fill out the form or reach us directly at our studio.
                    </p>
                </div>

                <div className="space-y-8 md:space-y-10">
                    <div className="flex items-start space-x-6 group">
                        <div className="w-12 h-12 border border-brand-brown/20 rounded-full flex items-center justify-center shrink-0 group-hover:bg-brand-brown group-hover:text-white transition-all duration-500">
                            <Mail size={18} strokeWidth={1.5} />
                        </div>
                        <div>
                            <p className="text-[10px] uppercase tracking-widest font-bold text-brand-accent mb-2">Email</p>
                            <p className="font-semibold text-base md:text-lg text-brand-text">hello@bloombliss.com</p>
                        </div>
                    </div>

                    <div className="flex items-start space-x-6 group">
                        <div className="w-12 h-12 border border-brand-brown/20 rounded-full flex items-center justify-center shrink-0 group-hover:bg-brand-brown group-hover:text-white transition-all duration-500">
                            <Phone size={18} strokeWidth={1.5} />
                        </div>
                        <div>
                            <p className="text-[10px] uppercase tracking-widest font-bold text-brand-accent mb-2">Call Us</p>
                            <p className="font-semibold text-base md:text-lg text-brand-text">+1 (555) 482 9283</p>
                        </div>
                    </div>

                    <div className="flex items-start space-x-6 group">
                        <div className="w-12 h-12 border border-brand-brown/20 rounded-full flex items-center justify-center shrink-0 group-hover:bg-brand-brown group-hover:text-white transition-all duration-500">
                            <MapPin size={18} strokeWidth={1.5} />
                        </div>
                        <div>
                            <p className="text-[10px] uppercase tracking-widest font-bold text-brand-accent mb-2">Studio</p>
                            <p className="font-semibold text-base md:text-lg text-brand-text">248 Oakwood Ave, Suite 12<br/>New York, NY 10012</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-8">
                <form 
                    onSubmit={handleSubmit}
                    className="bg-admin-card pt-24 pb-10 px-6 sm:pt-28 sm:pb-12 sm:px-10 md:pt-36 md:pb-14 md:px-14 border border-admin-border shadow-2xl arch-top space-y-6 md:space-y-8 transition-colors"
                >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6 md:gap-y-8">
                        <div className="space-y-1.5 group relative">
                            <label className="text-[10px] md:text-[11px] uppercase tracking-[0.2em] font-bold text-brand-accent flex items-center group-focus-within:text-brand-brown transition-colors">
                                Full Name <span className="text-red-500 ml-1 font-sans">*</span>
                            </label>
                            <input 
                                required
                                type="text" 
                                value={formState.name}
                                onChange={(e) => setFormState({...formState, name: e.target.value})}
                                className="w-full bg-transparent border-b border-brand-accent/30 py-2.5 focus:outline-none focus:border-brand-brown transition-all font-light text-brand-text text-sm placeholder-brand-accent/40"
                                placeholder="Your Name"
                            />
                        </div>
                        <div className="space-y-1.5 group relative">
                            <label className="text-[10px] md:text-[11px] uppercase tracking-[0.2em] font-bold text-brand-accent flex items-center group-focus-within:text-brand-brown transition-colors">
                                Email Address <span className="text-red-500 ml-1 font-sans">*</span>
                            </label>
                            <input 
                                required
                                type="email" 
                                value={formState.email}
                                onChange={(e) => setFormState({...formState, email: e.target.value})}
                                className="w-full bg-transparent border-b border-brand-accent/30 py-2.5 focus:outline-none focus:border-brand-brown transition-all font-light text-brand-text text-sm placeholder-brand-accent/40"
                                placeholder="example@email.com"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6 md:gap-y-8">
                        <div className="space-y-1.5 group relative">
                            <label className="text-[10px] md:text-[11px] uppercase tracking-[0.2em] font-bold text-brand-accent flex items-center group-focus-within:text-brand-brown transition-colors">
                                Phone Number
                            </label>
                            <input 
                                type="tel" 
                                placeholder="+1 (555) 000-0000"
                                value={formState.phone}
                                onChange={(e) => setFormState({...formState, phone: e.target.value})}
                                className="w-full bg-transparent border-b border-brand-accent/30 py-2.5 focus:outline-none focus:border-brand-brown transition-all font-light text-brand-text text-sm placeholder-brand-accent/40"
                            />
                        </div>
                        <div className="space-y-1.5 group relative">
                            <label className="text-[10px] md:text-[11px] uppercase tracking-[0.2em] font-bold text-brand-accent flex items-center group-focus-within:text-brand-brown transition-colors">
                                Planned Date
                            </label>
                            <input 
                                type="text" 
                                placeholder="Month, Year"
                                value={formState.date}
                                onChange={(e) => setFormState({...formState, date: e.target.value})}
                                className="w-full bg-transparent border-b border-brand-accent/30 py-2.5 focus:outline-none focus:border-brand-brown transition-all font-light text-brand-text text-sm placeholder-brand-accent/40"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6 md:gap-y-8">
                        <div className="space-y-1.5 group relative">
                            <label className="text-[10px] md:text-[11px] uppercase tracking-[0.2em] font-bold text-brand-accent flex items-center group-focus-within:text-brand-brown transition-colors">
                                Guest Count
                            </label>
                            <input 
                                type="number" 
                                placeholder="e.g. 150"
                                value={formState.guests}
                                onChange={(e) => setFormState({...formState, guests: e.target.value})}
                                className="w-full bg-transparent border-b border-brand-accent/30 py-2.5 focus:outline-none focus:border-brand-brown transition-all font-light text-brand-text text-sm placeholder-brand-accent/40"
                            />
                        </div>
                    </div>

                    <div className="space-y-3">
                        <label className="text-[10px] md:text-[11px] uppercase tracking-[0.2em] font-bold text-brand-accent">Interest In</label>
                        <div className="flex flex-wrap gap-2 pt-1 md:gap-3">
                            {['Full Planning', 'Day Of Coordination', 'Intimate Wedding', 'Design Only'].map((s) => (
                                <button
                                    key={s}
                                    type="button"
                                    onClick={() => setFormState({...formState, service: s})}
                                    className={`px-3.5 py-2 text-[9px] md:text-[10px] uppercase tracking-wider font-bold border rounded-full transition-all ${
                                        formState.service === s 
                                        ? 'bg-brand-brown text-white border-brand-brown shadow-sm' 
                                        : 'border-brand-accent/20 text-brand-brown/60 hover:border-brand-brown hover:text-brand-brown bg-transparent'
                                    }`}
                                >
                                    {s}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-2 group">
                        <label className="text-[10px] md:text-[11px] uppercase tracking-[0.2em] font-bold text-brand-accent flex items-center group-focus-within:text-brand-brown transition-colors">Share your vision</label>
                        <textarea 
                            rows={3}
                            value={formState.message}
                            onChange={(e) => setFormState({...formState, message: e.target.value})}
                            className="w-full bg-transparent border-b border-brand-accent/30 py-2.5 focus:outline-none focus:border-brand-brown transition-all font-light resize-none text-brand-text text-sm placeholder-brand-accent/40"
                            placeholder="Tell us about your dream day..."
                        />
                    </div>

                    <button 
                        type="submit"
                        className="w-full bg-brand-brown text-white py-4 md:py-5 text-[9px] md:text-[10px] uppercase tracking-[0.4em] md:tracking-[0.6em] font-bold hover:bg-black transition-all flex items-center justify-center space-x-3 shadow-xl active:scale-[0.98] rounded-full mt-4 cursor-pointer"
                    >
                        <span>Send Inquiry</span>
                        <Heart size={14} fill="currentColor" />
                    </button>
                    
                    <p className="text-[9px] md:text-[10px] text-center text-gray-400 font-light opacity-65">
                        By submitting this form, you agree to our contact terms.
                    </p>
                </form>
            </div>
        </div>
      </section>

      {/* Aesthetic Footer Note */}
      <section className="py-24 text-center px-6">
            <h3 className="text-3xl font-serif italic mb-2 text-brand-text">We can't wait to meet you.</h3>
            <p className="text-[10px] uppercase tracking-widest text-brand-accent opacity-60 font-bold">Experience the Bloom Bliss difference</p>
      </section>
    </div>
  );
}
