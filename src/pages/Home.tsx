import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Instagram, Facebook, Twitter, Star, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import SeparatedServicesModal from '../components/SeparatedServicesModal';
import TextReveal from '../components/TextReveal';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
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
        : 'bg-transparent py-6 px-6 md:px-12 text-white'
    }`}>
      <div className="max-w-7xl mx-auto flex justify-between items-center w-full">
        <div className="hidden md:flex space-x-12 text-xs uppercase tracking-widest font-semibold">
          <a href="#about" className="hover:opacity-60 transition-opacity">About</a>
          <a href="#services" className="hover:opacity-60 transition-opacity">Services</a>
        </div>
        
        <a href="/" className="text-2xl md:text-3xl font-serif tracking-tighter flex flex-col items-center">
          <span className="leading-none uppercase font-bold">BLOOM</span>
          <span className="text-[0.55em] tracking-[0.4em] mt-[-0.25em] italic font-light ml-4">bliss</span>
        </a>

        <div className="hidden md:flex space-x-12 text-xs uppercase tracking-widest font-semibold">
          <Link to="/gallery" className="hover:opacity-60 transition-opacity">Gallery</Link>
          <Link to="/contact" className="hover:opacity-60 transition-opacity">Contact</Link>
        </div>

        <button className="md:hidden p-1.5 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors" onClick={() => setIsOpen(!isOpen)}>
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
            <a href="#about" className="py-2 hover:bg-brand-accent/10 transition-colors rounded-lg mx-4" onClick={() => setIsOpen(false)}>About</a>
            <a href="#services" className="py-2 hover:bg-brand-accent/10 transition-colors rounded-lg mx-4" onClick={() => setIsOpen(false)}>Services</a>
            <Link to="/gallery" className="py-2 hover:bg-brand-accent/10 transition-colors rounded-lg mx-4" onClick={() => setIsOpen(false)}>Gallery</Link>
            <Link to="/contact" className="py-2 hover:bg-brand-accent/10 transition-colors rounded-lg mx-4" onClick={() => setIsOpen(false)}>Contact</Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative h-[90vh] md:h-screen w-full flex flex-col items-center justify-center text-center px-4 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=2069" 
          alt="Wedding Couple"
          className="w-full h-full object-cover scale-105 select-none pointer-events-none"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/35" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative z-10 text-white max-w-4xl"
      >
        <h1 className="text-3xl sm:text-5xl md:text-7xl lg:text-8xl leading-tight mb-4 px-4 uppercase font-serif tracking-tight">
          TURNING YOUR WEDDING DREAMS INTO ULTIMATE REALITY
        </h1>
        <p className="text-xs sm:text-sm md:text-base uppercase tracking-[0.25em] font-light opacity-90 mb-10 max-w-2xl mx-auto px-4">
          Crafting every detail to shape your perfect wedding day.
        </p>
        <a href="/contact" className="inline-block bg-brand-brown text-white px-8 py-4 md:px-12 md:py-5 text-[10px] md:text-xs uppercase tracking-widest font-bold hover:bg-black hover:text-white transition-all duration-300 shadow-xl rounded-full">
          Get Started
        </a>
      </motion.div>
    </section>
  );
};

const Introduction = () => {
  return (
    <section className="py-16 px-6 md:py-32 bg-brand-cream text-center relative overflow-hidden" id="about">
      <div className="max-w-5xl mx-auto flex flex-col items-center">
        <motion.div
           initial={{ opacity: 0, scale: 0.9 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
           className="mb-8 md:mb-12 dark:invert opacity-80"
        >
          <img src="https://cdnt.pioneers.io/images/floral-divider.png" alt="" className="w-12 md:w-16 h-auto" />
        </motion.div>

        <TextReveal type="fade-up" duration={1.1}>
          <h2 className="text-xl sm:text-2xl md:text-4xl lg:text-5xl leading-relaxed mb-8 md:mb-16 max-w-3xl font-serif text-[#161412] tracking-tight">
            DEDICATED TO <span className="font-bold">CRAFTING</span> EXTRAORDINARY WEDDINGS, WE BRING YEARS OF EXPERTISE AND A <span className="font-bold">PORTFOLIO</span> FILLED WITH <span className="font-bold italic">UNFORGETTABLE</span> MOMENTS.
          </h2>
        </TextReveal>

        <div className="grid md:grid-cols-2 gap-6 md:gap-12 text-left text-brand-brown text-xs sm:text-sm md:text-base font-light leading-relaxed tracking-wide w-full">
          <TextReveal type="fade-up" duration={1.1} delay={0.2} className="w-full">
            <p>
              Here, we understand that your wedding day is a chapter in your love story, and we're here to ensure it's a masterpiece. With years of expertise in orchestrating dream weddings, we've earned a reputation for creating unforgettable love.
            </p>
          </TextReveal>
          <TextReveal type="fade-up" duration={1.1} delay={0.4} className="w-full">
            <p>
              moments. Our journey is woven with a passion for love, design, and meticulous planning. We are not casual event planners; we are professional memory curators dedicated to making your special day a reflection of your love story.
            </p>
          </TextReveal>
        </div>
      </div>
    </section>
  );
};

const ProfileSection = () => {
  return (
    <section className="py-12 md:py-20 px-6 max-w-7xl mx-auto grid md:grid-cols-12 gap-8 md:gap-12 items-center">
      <div className="md:col-span-5 relative max-w-md mx-auto w-full md:max-w-none">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative z-10 p-3 md:p-4 border border-brand-accent/20"
        >
          <img 
            src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=1976" 
            alt="Lead Planner" 
            className="w-full aspect-[3/4] object-cover"
            referrerPolicy="no-referrer"
          />
        </motion.div>
        
        <div className="absolute -bottom-6 md:-bottom-12 -right-2 md:-right-12 w-32 h-32 md:w-48 md:h-48 rounded-full border border-brand-accent/30 flex items-center justify-center p-4 md:p-8 bg-admin-card z-20 shadow-xl transition-colors">
            <div className="text-center text-[8px] md:text-[10px] uppercase tracking-widest font-serif leading-tight">
                <span className="block border-b border-brand-accent pb-1 mb-1 md:pb-2 md:mb-2 italic">Moment That Shine</span>
                <span className="block text-sm md:text-xl font-bold">BB</span>
                <span className="block italic mt-0.5 font-light opacity-60">Love That Blossoms</span>
            </div>
        </div>
      </div>
      
      <div className="md:col-span-7 flex flex-col justify-center space-y-8 md:space-y-12 mt-8 md:mt-0 max-w-lg mx-auto w-full md:max-w-none">
        <div className="relative">
             <img 
                src="https://images.unsplash.com/photo-1554151228-14d9def656e4?auto=format&fit=crop&q=80&w=1972" 
                alt="Studio" 
                className="w-full aspect-video object-cover rounded-xl"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -top-10 md:-top-12 right-2 md:right-0">
                  <div className="text-right italic font-serif text-brand-brown">
                      <p className="text-xs md:text-sm">With love,</p>
                      <p className="text-2xl md:text-4xl mt-1 tracking-tighter">Elizabeth</p>
                  </div>
              </div>
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const { services } = useApp();
  const activeServices = services.filter(s => s.active);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  return (
    <section className="py-16 px-6 md:py-32 bg-brand-cream/50" id="services">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 md:mb-20 flex flex-col items-center justify-center">
          <TextReveal type="words" duration={0.8} className="text-3xl md:text-5xl uppercase tracking-[0.2em] font-serif mb-4 text-[#161412] text-center">
            OUR SERVICES
          </TextReveal>
          <TextReveal type="fade-up" duration={1} delay={0.2} className="w-full">
            <p className="text-[10px] md:text-xs text-brand-brown uppercase tracking-widest font-bold opacity-75 mt-2 max-w-xl mx-auto leading-relaxed text-center">
              🌿 Click any service below to explore our detailed, category-wise separated package offerings 🌿
            </p>
          </TextReveal>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {activeServices.map((service, i) => (
                <motion.div 
                    key={service.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="relative group cursor-pointer w-full max-w-md mx-auto md:max-w-none"
                    onClick={() => setSelectedCategory(service.title)}
                    id={`service-card-${service.title.toLowerCase()}`}
                >
                    <div className="overflow-hidden arch-top aspect-[4/5] relative shadow-lg group-hover:shadow-2xl transition-all duration-500">
                        <img 
                            src={service.img} 
                            alt={service.title} 
                            className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700 font-light"
                            referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-[#3a3530]/40 group-hover:bg-[#161412]/20 transition-colors duration-500" />
                        <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                            <h3 className="text-3xl md:text-4xl text-white font-serif uppercase tracking-[0.4em] drop-shadow-lg mb-4">{service.title}</h3>
                            <button className="bg-white/95 hover:bg-brand-brown text-black hover:text-white text-[9px] md:text-[10px] uppercase tracking-[0.2em] font-bold py-2.5 px-6 rounded-full opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-300 shadow-md">
                              View {service.title} Plan
                            </button>
                        </div>
                    </div>
                </motion.div>
            ))}
            
            {/* CTA Card */}
            <motion.div 
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               className="bg-brand-brown text-white arch-top aspect-[4/5] flex flex-col items-center justify-center p-8 md:p-12 text-center cursor-pointer hover:bg-[#524438] transition-colors shadow-lg hover:shadow-2xl duration-500 w-full max-w-md mx-auto md:max-w-none"
               onClick={() => setSelectedCategory("Media")}
               id="service-card-cta-media"
            >
                <div className="w-10 h-10 md:w-12 md:h-12 border border-white flex items-center justify-center mb-6">
                    <span className="text-white">📷</span>
                </div>
                <h3 className="text-xl md:text-2xl font-serif mb-4 uppercase tracking-[0.2em]">MEDIA & FILM</h3>
                <p className="text-[11px] md:text-xs text-white/70 font-light mb-6 md:mb-8 max-w-[200px] leading-relaxed">
                    View cinematic videography & fine art photography packages separated by budget and preferences.
                </p>
                <button className="bg-white text-black px-6 py-3.5 md:px-8 md:py-4 text-[9px] md:text-[10px] uppercase tracking-widest font-bold hover:bg-black hover:text-white transition-all w-full rounded-full shadow">
                    Browse Fine Media
                </button>
            </motion.div>
        </div>
      </div>

      {selectedCategory && (
        <SeparatedServicesModal 
          isOpen={!!selectedCategory}
          initialCategory={selectedCategory}
          onClose={() => setSelectedCategory(null)}
        />
      )}
    </section>
  );
};

const LatestWeddings = () => {
    const { portfolio } = useApp();
    const [currentPage, setCurrentPage] = useState(0);
    const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

    const itemsPerPage = 3;
    const totalPages = Math.ceil(portfolio.length / itemsPerPage);

    // Dynamic Slicing of Active Items for current page
    const items = portfolio.slice(currentPage * itemsPerPage, (currentPage * itemsPerPage) + itemsPerPage);
    const mainItem = items[0] || { title: 'Untitled Wedding', year: 'N/A', img: 'https://via.placeholder.com/600' };
    const sideItem1 = items[1];
    const sideItem2 = items[2];

    const nextPage = () => {
        if (currentPage < totalPages - 1) {
            setCurrentPage(prev => prev + 1);
        }
    };

    const prevPage = () => {
        if (currentPage > 0) {
            setCurrentPage(prev => prev - 1);
        }
    };

    // Keyboard navigation helper inside Lightbox
    useEffect(() => {
        if (lightboxIndex === null) return;
        
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                setLightboxIndex(null);
            } else if (e.key === 'ArrowLeft') {
                setLightboxIndex(prev => prev !== null ? (prev === 0 ? portfolio.length - 1 : prev - 1) : null);
            } else if (e.key === 'ArrowRight') {
                setLightboxIndex(prev => prev !== null ? (prev === portfolio.length - 1 ? 0 : prev + 1) : null);
            }
        };
        
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [lightboxIndex, portfolio.length]);

    return (
        <section className="py-24 px-6 bg-brand-cream relative overflow-hidden text-[#1a1a1a]" id="portfolio">
            <div className="max-w-7xl mx-auto space-y-12">
                
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end border-b border-brand-accent/10 pb-8 w-full">
                    <div className="space-y-4">
                        <TextReveal type="fade-up" duration={0.6}>
                            <span className="text-xs uppercase tracking-[0.3em] text-brand-accent font-bold block mb-2">Inspirational Gallery</span>
                        </TextReveal>
                        <TextReveal type="words" duration={1} className="text-5xl md:text-7xl font-serif leading-none uppercase text-[#161412] tracking-tight block">
                            LATEST WEDDINGS
                        </TextReveal>
                    </div>
                    <TextReveal type="fade-up" duration={0.9} delay={0.2} className="max-w-sm mt-4 md:mt-0">
                        <p className="text-xs text-brand-brown/70 font-light leading-relaxed">
                            ✨ Click any picture to explore full-screen details and browse with seamless transition speeds.
                        </p>
                    </TextReveal>
                </div>

                {/* Animated Inner Pages */}
                <AnimatePresence mode="wait">
                    <motion.div 
                        key={currentPage}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.4 }}
                        className="flex flex-col md:flex-row gap-12"
                    >
                        {/* Left Main (Large Item) */}
                        <div className="md:w-1/2 space-y-6">
                            <motion.div 
                                onClick={() => setLightboxIndex(currentPage * itemsPerPage + 0)}
                                className="relative group cursor-pointer overflow-hidden border-8 border-white shadow-2xl rounded-2xl transition-all duration-300 hover:border-brand-brown/20"
                            >
                                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent z-10 p-8 pt-24 text-white">
                                    <div className="flex items-center space-x-2 text-[10px] uppercase font-bold tracking-widest text-[#a68e7a] mb-1">
                                        <span>Featured Masterwork</span>
                                        <span className="opacity-45">•</span>
                                        <span>{mainItem.year}</span>
                                    </div>
                                    <p className="text-2xl font-serif tracking-wide">{mainItem.title}</p>
                                </div>

                                <img 
                                    src={mainItem.img} 
                                    alt={mainItem.title} 
                                    className="w-full aspect-square object-cover group-hover:scale-105 transition-transform duration-700"
                                    referrerPolicy="no-referrer"
                                />

                                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors z-0" />
                                
                                {/* Hover interactive magnifier icon */}
                                <div className="absolute top-6 right-6 p-3 bg-white/95 backdrop-blur shadow-md rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 scale-90 group-hover:scale-100 z-15 text-brand-brown">
                                    <Maximize2 size={16} />
                                </div>
                            </motion.div>
                        </div>
                        
                        {/* Right Stack (Sub-images) */}
                        <div className="md:w-1/2 flex flex-col justify-between">
                            <div className="space-y-4 md:space-y-8">
                                 {sideItem1 ? (
                                    <motion.div 
                                        onClick={() => setLightboxIndex(currentPage * itemsPerPage + 1)}
                                        className="relative group cursor-pointer overflow-hidden border-4 border-white shadow-lg rounded-xl transition-all duration-300 hover:border-brand-brown/20 hover:shadow-xl"
                                    >
                                        <img 
                                            src={sideItem1.img} 
                                            alt={sideItem1.title} 
                                            className="w-full aspect-[4/3] object-cover group-hover:scale-105 transition-transform duration-700"
                                            referrerPolicy="no-referrer"
                                        />
                                        
                                        {/* Dynamic Text Strip */}
                                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-6 text-white text-left opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                                            <p className="text-base font-serif">{sideItem1.title}</p>
                                            <p className="text-[10px] tracking-widest uppercase text-[#a68e7a] mt-0.5">{sideItem1.year}</p>
                                        </div>

                                        <div className="absolute top-4 right-4 p-2.5 bg-white/90 backdrop-blur rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 text-brand-brown">
                                            <Maximize2 size={14} />
                                        </div>
                                    </motion.div>
                                 ) : (
                                    <div className="border border-brand-accent/15 aspect-[4/3] rounded-xl flex items-center justify-center border-dashed">
                                        <p className="text-xs italic text-brand-brown/40">Portfolio Spot Available</p>
                                    </div>
                                 )}

                                 {sideItem2 ? (
                                    <motion.div 
                                        onClick={() => setLightboxIndex(currentPage * itemsPerPage + 2)}
                                        className="relative group cursor-pointer overflow-hidden border-4 border-white shadow-lg rounded-xl transition-all duration-300 hover:border-brand-brown/20 hover:shadow-xl"
                                    >
                                        <img 
                                            src={sideItem2.img} 
                                            alt={sideItem2.title} 
                                            className="w-full aspect-[4/3] object-cover group-hover:scale-105 transition-transform duration-700"
                                            referrerPolicy="no-referrer"
                                        />

                                        {/* Dynamic Text Strip */}
                                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-6 text-white text-left opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                                            <p className="text-base font-serif">{sideItem2.title}</p>
                                            <p className="text-[10px] tracking-widest uppercase text-[#a68e7a] mt-0.5">{sideItem2.year}</p>
                                        </div>

                                        <div className="absolute top-4 right-4 p-2.5 bg-white/90 backdrop-blur rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 text-brand-brown">
                                            <Maximize2 size={14} />
                                        </div>
                                    </motion.div>
                                 ) : (
                                    <div className="border border-brand-accent/15 aspect-[4/3] rounded-xl flex items-center justify-center border-dashed">
                                        <p className="text-xs italic text-brand-brown/40">Portfolio Spot Available</p>
                                    </div>
                                 )}
                            </div>
                        </div>
                    </motion.div>
                </AnimatePresence>

                {/* Modern Elegant Control Deck */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-6 border-t border-brand-accent/15 pt-8">
                    
                    {/* Status Note & Gallery Redirect */}
                    <div className="flex flex-col md:flex-row items-center gap-4 lg:gap-8">
                        <div className="text-xs uppercase tracking-[0.2em] font-mono text-[#333]/70 flex items-center space-x-2.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-brand-accent animate-pulse" />
                            <span>Exhibiting {currentPage * itemsPerPage + 1} - {Math.min((currentPage * itemsPerPage) + itemsPerPage, portfolio.length)}</span>
                            <span className="opacity-40">•</span>
                            <span>Total: {portfolio.length} Projects</span>
                        </div>
                        <Link 
                            to="/gallery" 
                            className="bg-brand-brown/10 hover:bg-brand-brown text-brand-brown hover:text-white px-5 py-2.5 rounded-full text-[10px] uppercase tracking-widest font-bold transition-all duration-300 hover:scale-105 active:scale-95 shadow-sm"
                            id="view-separated-gallery-cta"
                        >
                            Explore Separated Gallery (By Category) →
                        </Link>
                    </div>

                    {/* Pagination Core */}
                    <div className="flex items-center space-x-5">
                        {/* Prev Btn */}
                        <button 
                            onClick={prevPage}
                            disabled={currentPage === 0}
                            className={`w-12 h-12 border border-brand-accent flex items-center justify-center rounded-full transition-all duration-300 ${
                                currentPage === 0 
                                    ? 'opacity-30 cursor-not-allowed text-stone-300 border-stone-200' 
                                    : 'hover:bg-brand-brown hover:text-white cursor-pointer hover:scale-105 active:scale-95 text-brand-brown border-brand-brown/40 hover:border-brand-brown shadow-sm bg-white'
                            }`}
                            id="portfolio-prev-page"
                            title="Previous Page"
                        >
                            <ChevronLeft size={18} />
                        </button>

                        {/* Page Dots Counter */}
                        <div className="flex items-center space-x-2.5">
                            {Array.from({ length: totalPages }).map((_, idx) => {
                                const isActive = currentPage === idx;
                                return (
                                    <button
                                        key={idx}
                                        onClick={() => setCurrentPage(idx)}
                                        className={`relative w-8 h-8 rounded-full text-xs uppercase font-mono font-bold transition-all duration-300 flex items-center justify-center ${
                                            isActive 
                                                ? 'bg-brand-brown text-white shadow-md font-extrabold scale-110' 
                                                : 'bg-white text-brand-brown/60 hover:text-brand-brown hover:bg-brand-cream border border-brand-accent/20 hover:border-brand-accent/40 shadow-sm'
                                        }`}
                                        title={`Go to Page ${idx + 1}`}
                                        id={`portfolio-dot-${idx}`}
                                    >
                                        <span>0{idx + 1}</span>
                                    </button>
                                );
                            })}
                        </div>

                        {/* Next Btn */}
                        <button 
                            onClick={nextPage}
                            disabled={currentPage >= totalPages - 1}
                            className={`w-12 h-12 border border-brand-accent flex items-center justify-center rounded-full transition-all duration-300 ${
                                currentPage >= totalPages - 1 
                                    ? 'opacity-30 cursor-not-allowed text-stone-300 border-stone-200' 
                                    : 'hover:bg-brand-brown hover:text-white cursor-pointer hover:scale-105 active:scale-95 text-brand-brown border-brand-brown/40 hover:border-brand-brown shadow-sm bg-white'
                            }`}
                            id="portfolio-next-page"
                            title="Next Page"
                        >
                            <ChevronRight size={18} />
                        </button>
                    </div>

                </div>

            </div>

            {/* Immersive Lightbox Modal */}
            <AnimatePresence>
                {lightboxIndex !== null && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35 }}
                    className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex flex-col justify-between p-4 md:p-8 select-none"
                    id="portfolio-lightbox"
                    onClick={() => setLightboxIndex(null)}
                  >
                    {/* Top Toolbar */}
                    <div className="flex items-center justify-between text-white w-full max-w-7xl mx-auto py-2 z-10 animate-fade-in" onClick={e => e.stopPropagation()}>
                      <div className="flex items-center space-x-3">
                        <span className="text-xs uppercase tracking-[0.3em] text-brand-accent font-bold">BLOOM BLISS VIEWPORT</span>
                        <span className="text-white/20">•</span>
                        <span className="text-xs font-mono text-white/50 bg-white/5 px-2.5 py-1 rounded-full uppercase">
                          {lightboxIndex + 1} of {portfolio.length}
                        </span>
                      </div>
                      <button
                        onClick={() => setLightboxIndex(null)}
                        className="p-3 bg-white/5 hover:bg-white/10 text-white rounded-full transition-all duration-300 hover:rotate-90 hover:scale-110 active:scale-95 border border-white/5 cursor-pointer shadow-lg"
                        id="close-lightbox-btn"
                        title="Close (Esc)"
                      >
                        <X size={18} />
                      </button>
                    </div>

                    {/* Middle Frame (Image, Prev, Next) */}
                    <div className="flex-1 flex items-center justify-between max-w-7xl w-full mx-auto relative px-2 md:px-6">
                      
                      {/* Left Slider Arrow Accent */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setLightboxIndex(prev => prev !== null ? (prev === 0 ? portfolio.length - 1 : prev - 1) : null);
                        }}
                        className="p-4 bg-white/5 hover:bg-white/15 text-white rounded-full transition-all duration-300 hover:scale-110 active:scale-95 border border-white/5 cursor-pointer z-10 shadow-lg"
                        title="Previous Image (←)"
                        id="lightbox-left-arrow"
                      >
                        <ChevronLeft size={24} />
                      </button>

                      {/* Centered Dynamic Animated Image container */}
                      <div className="flex-1 h-[80vh] flex flex-col items-center justify-center relative mx-4" onClick={e => e.stopPropagation()}>
                        <AnimatePresence mode="wait">
                          <motion.div
                            key={lightboxIndex}
                            initial={{ opacity: 0, scale: 0.92, y: 15 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.92, y: -15 }}
                            transition={{ type: "spring", damping: 28, stiffness: 220 }}
                            drag="x"
                            dragConstraints={{ left: 0, right: 0 }}
                            dragElastic={0.6}
                            onDragEnd={(e, info) => {
                              const threshold = 50; // swipe threshold in px
                              if (info.offset.x < -threshold) {
                                setLightboxIndex(prev => prev !== null ? (prev === portfolio.length - 1 ? 0 : prev + 1) : null);
                              } else if (info.offset.x > threshold) {
                                setLightboxIndex(prev => prev !== null ? (prev === 0 ? portfolio.length - 1 : prev - 1) : null);
                              }
                            }}
                            whileTap={{ cursor: "grabbing" }}
                            className="max-w-full max-h-full flex flex-col items-center justify-center relative cursor-grab select-none"
                          >
                            <img
                              src={portfolio[lightboxIndex]?.img}
                              alt={portfolio[lightboxIndex]?.title}
                              className="max-w-full max-h-[75vh] md:max-h-[82vh] object-contain rounded-2xl border border-white/10 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9)]"
                              referrerPolicy="no-referrer"
                              draggable="false"
                            />
                          </motion.div>
                        </AnimatePresence>
                      </div>

                      {/* Right Slider Arrow Accent */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setLightboxIndex(prev => prev !== null ? (prev === portfolio.length - 1 ? 0 : prev + 1) : null);
                        }}
                        className="p-4 bg-white/5 hover:bg-white/15 text-white rounded-full transition-all duration-300 hover:scale-110 active:scale-95 border border-white/5 cursor-pointer z-10 shadow-lg"
                        title="Next Image (→)"
                        id="lightbox-right-arrow"
                      >
                        <ChevronRight size={24} />
                      </button>
                    </div>

                    {/* Bottom Keyboard help overlay */}
                    <div className="w-full text-center text-[10px] text-white/30 uppercase tracking-[0.3em] py-2 z-10 animate-fade-in" onClick={e => e.stopPropagation()}>
                      <span className="hidden md:inline">💡 Keyboards: LEFT / RIGHT Arrow Keys to Browse • ESC to Dismiss</span>
                    </div>
                  </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

const Packages = () => {
    const plans = [
        { 
            name: 'SILVER', 
            label: 'BASIC', 
            price: '$5,000', 
            features: [
                'Venue selection assistance',
                'Wedding day coordination',
                'Free floral arrangements',
                'Free wedding consultation'
            ]
        },
        { 
            name: 'GOLD', 
            label: 'BEST', 
            price: '$8,500', 
            active: true,
            features: [
                'Premium venue selection',
                'Wedding day coordination',
                'Free floral arrangements',
                'Free catering & photography'
            ]
        },
        { 
            name: 'PLATINUM', 
            label: 'PREMIUM', 
            price: '$12,000', 
            features: [
                'Full-service wedding planning',
                'Wedding day coordination',
                'Free floral arrangements',
                'Free wedding consultation'
            ]
        },
    ];

    return (
        <section className="py-16 md:py-32 px-6 bg-brand-cream/80 text-center">
            <div className="max-w-7xl mx-auto flex flex-col items-center">
                <TextReveal type="words" duration={0.8} className="text-3xl md:text-5xl uppercase tracking-[0.2em] font-serif mb-12 md:mb-20 text-center">
                    OUR PACKAGES
                </TextReveal>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 w-full">
                    {plans.map((plan) => (
                        <div 
                            key={plan.name}
                            className={`flex flex-col group ${plan.active ? 'bg-brand-brown text-white' : 'bg-admin-card text-brand-text'} arch-top p-6 sm:p-10 md:p-12 transition-all duration-500 hover:-translate-y-2 shadow-xl w-full max-w-md mx-auto md:max-w-none`}
                        >
                            <span className="text-[10px] tracking-[0.3em] font-bold uppercase mb-4 opacity-70">{plan.label}</span>
                            <h3 className="text-3xl md:text-4xl font-serif mb-8 md:mb-12 border-b border-current pb-4">{plan.name}</h3>
                            
                            <ul className="space-y-4 md:space-y-6 mb-10 md:mb-16 text-xs md:text-sm font-light">
                                {plan.features.map(f => (
                                    <li key={f} className="pb-4 border-b border-current/10">{f}</li>
                                ))}
                            </ul>
                            
                            <div className="mt-auto">
                                <div className="flex justify-between items-baseline mb-6 md:mb-8">
                                    <span className="text-[9px] md:text-[10px] font-bold opacity-60">Start From</span>
                                    <span className="text-2xl md:text-3xl font-serif">{plan.price}</span>
                                </div>
                                <a href="/contact" className={`w-full py-3.5 md:py-4 text-[10px] uppercase tracking-widest font-bold border transition-colors inline-block rounded-full ${plan.active ? 'bg-white text-black hover:bg-black hover:text-white border-white' : 'bg-brand-brown text-white hover:bg-black border-brand-brown'}`}>
                                    Book Now
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const Testimonial = () => {
    return (
        <section className="py-16 px-6 md:py-32 relative overflow-hidden bg-brand-cream">
            <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 md:gap-20 items-center">
                <div className="space-y-6 md:space-y-12 text-center md:text-left">
                    <div className="flex justify-center md:justify-start space-x-2 dark:invert opacity-60">
                        <img src="https://cdnt.pioneers.io/images/floral-divider.png" alt="" className="w-12 md:w-16 h-auto" />
                    </div>
                    
                    <TextReveal type="words" duration={1} className="text-xl sm:text-2xl md:text-4xl font-serif italic text-brand-brown leading-snug block">
                        "Bloom Bliss made our wedding absolutely perfect. Their attention to detail and utter professionalism exceeded our expectations. We could not have asked for a better team to make our dream wedding a reality."
                    </TextReveal>
                    
                    <TextReveal type="fade-up" duration={0.8} delay={0.4}>
                        <div className="text-center md:text-left">
                            <p className="text-base md:text-lg font-serif font-semibold">Ruffus Anderson & Caurina Hazel</p>
                            <p className="text-xs uppercase tracking-widest text-brand-accent mt-1">2020</p>
                        </div>
                    </TextReveal>

                    <div className="flex justify-center md:justify-start space-x-4">
                        <button className="w-10 h-10 border border-brand-accent flex items-center justify-center rounded-full hover:bg-brand-accent hover:text-white transition-colors">←</button>
                        <button className="w-10 h-10 border border-brand-accent flex items-center justify-center rounded-full hover:bg-brand-accent hover:text-white transition-colors">→</button>
                    </div>
                </div>
                
                <div className="relative mt-8 md:mt-0 max-w-md mx-auto w-full md:max-w-none">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="relative z-10 arch-top overflow-hidden shadow-2xl"
                    >
                        <img 
                            src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=1280" 
                            alt="Couple" 
                            className="w-full aspect-[4/5] object-cover"
                            referrerPolicy="no-referrer"
                        />
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

const GoogleReviews = () => {
    const { testimonials } = useApp();

    return (
        <section id="testimonials" className="py-16 md:py-24 px-6 bg-brand-cream/30">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-10 md:mb-16 space-y-4 flex flex-col items-center">
                    <div className="flex justify-center space-x-1 mb-2">
                        {[...Array(5)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 md:w-5 md:h-5 fill-brand-accent text-brand-accent" />
                        ))}
                    </div>
                    <TextReveal type="words" duration={0.8} className="text-3xl md:text-5xl font-serif block uppercase tracking-wide">
                        TRUSTED BY OUR CLIENTS
                    </TextReveal>
                    <TextReveal type="fade-up" duration={0.8} delay={0.2} className="block">
                        <p className="text-[10px] md:text-xs uppercase tracking-[0.3em] text-[#a68e7a] font-bold">Verified Experiences</p>
                    </TextReveal>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                    {testimonials.map((review, i) => (
                        <motion.div
                            key={review.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="p-6 md:p-8 border border-brand-accent/10 bg-admin-card shadow-sm hover:shadow-md transition-all flex flex-col justify-between rounded-2xl w-full max-w-md mx-auto md:max-w-none"
                        >
                            <div className="space-y-4 md:space-y-6">
                                <div className="flex justify-between items-center">
                                    <div className="flex space-x-1">
                                        {[...Array(review.rating || 5)].map((_, i) => (
                                            <Star key={i} className="w-3 h-3 fill-brand-accent text-brand-accent" />
                                        ))}
                                    </div>
                                    <span className="text-[9px] uppercase text-brand-brown/40 font-bold">{review.loc || 'Verified Client'}</span>
                                </div>
                                <p className="text-xs md:text-sm font-light leading-relaxed text-brand-brown italic">"{review.text}"</p>
                            </div>
                            
                            <div className="mt-6 md:mt-8 flex items-center space-x-4">
                                <div className="w-8 h-8 md:w-10 md:h-10 bg-brand-cream rounded-full flex items-center justify-center text-brand-brown font-bold text-xs md:text-sm shadow-sm select-none">
                                    {review.name[0]}
                                </div>
                                <div>
                                    <p className="text-[11px] md:text-xs font-bold uppercase tracking-widest">{review.name}</p>
                                    <p className="text-[9px] md:text-[10px] text-brand-accent font-medium">Verified Client</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-12 md:mt-16 text-center">
                    <a 
                        href="https://share.google/YgFYgUPd1Mm2MndjZ" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-flex items-center space-x-3 bg-brand-brown text-white px-8 py-3.5 md:px-10 md:py-4 text-[9px] md:text-[10px] uppercase tracking-widest font-bold hover:bg-black transition-colors rounded-full shadow-md"
                    >
                        <span>View all reviews on Google</span>
                        <Star className="w-3 h-3 fill-white" />
                    </a>
                </div>
            </div>
        </section>
    );
};

const Footer = () => {
    return (
        <footer className="bg-brand-cream pt-32 pb-12 px-6 border-t border-brand-accent/10">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col items-center text-center mb-32">
                    <span className="text-xs uppercase tracking-[0.5em] mb-12 text-brand-brown">Subscribe to our newsletter</span>
                    <div className="w-full max-w-xl flex border-b border-brand-brown pb-4 mb-8">
                        <input 
                            type="email" 
                            placeholder="Enter your email address..." 
                            className="flex-1 bg-transparent border-none outline-none text-brand-brown italic placeholder:text-brand-brown/40"
                        />
                        <button className="bg-brand-brown text-white px-8 py-3 text-[10px] uppercase font-bold tracking-widest hover:bg-black transition-colors">Subscribe</button>
                    </div>
                    <p className="text-[10px] text-brand-brown/60 uppercase tracking-widest max-w-lg">Stay in the loop with the latest trends, tips, and exclusive offers. Subscribe to our newsletter and be the first to know about upcoming BLOOMBLISS events and promotions.</p>
                </div>
                
                <div className="flex justify-center mb-32 dark:invert opacity-30">
                   <img src="https://cdnt.pioneers.io/images/floral-divider-footer.png" alt="" className="w-48 h-auto" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-32">
                    <div className="md:col-span-2">
                         <h2 className="text-4xl md:text-5xl font-serif text-brand-brown leading-tight">LET US BE THE ONE WHO REALIZES YOUR DREAM WEDDING CEREMONY.</h2>
                         <div className="flex space-x-6 mt-12 text-[10px] uppercase tracking-[0.3em] font-bold text-brand-brown">
                            <a href="#" className="hover:opacity-50">TW</a>
                            <a href="#" className="hover:opacity-50">FB</a>
                            <a href="#" className="hover:opacity-50">IG</a>
                         </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-8 md:col-span-2">
                        <div className="space-y-6">
                            <h4 className="text-[10px] font-bold uppercase tracking-widest text-brand-accent">About</h4>
                            <ul className="space-y-3 text-[10px] uppercase tracking-widest text-brand-brown font-medium">
                                <li className="hover:opacity-50 transition-opacity"><a href="#about">About Us</a></li>
                                <li className="hover:opacity-50 transition-opacity"><Link to="/contact">Contact</Link></li>
                                <li className="hover:opacity-50 transition-opacity"><Link to="/gallery">Gallery</Link></li>
                                <li className="hover:opacity-50 transition-opacity"><a href="#testimonials">Testimonials</a></li>
                            </ul>
                        </div>
                        <div className="space-y-6">
                            <h4 className="text-[10px] font-bold uppercase tracking-widest text-brand-accent">Services</h4>
                            <ul className="space-y-3 text-[10px] uppercase tracking-widest text-brand-brown font-medium">
                                <li className="hover:opacity-50 transition-opacity"><a href="#">Venue</a></li>
                                <li className="hover:opacity-50 transition-opacity"><a href="#">Catering</a></li>
                                <li className="hover:opacity-50 transition-opacity"><a href="#">Decoration</a></li>
                                <li className="hover:opacity-50 transition-opacity"><a href="#">Band Music</a></li>
                                <li className="hover:opacity-50 transition-opacity"><a href="#">Attire & Gowns</a></li>
                                <li className="hover:opacity-50 transition-opacity"><a href="#">Photo & Video</a></li>
                            </ul>
                        </div>
                    </div>
                </div>
                
                <div className="pt-12 border-t border-brand-accent/20 flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-[0.2em] font-bold text-brand-brown/60 space-y-4 md:space-y-0">
                    <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-8">
                        <p>Copyright © 2024. All rights reserved.</p>
                        <a href="/admin" className="opacity-20 hover:opacity-100 transition-opacity">Admin Dashboard</a>
                    </div>
                    <div className="flex space-x-8">
                        <a href="#" className="hover:text-black transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-black transition-colors">Terms & Condition</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Introduction />
      <ProfileSection />
      <Services />
      <LatestWeddings />
      <Packages />
      <Testimonial />
      <GoogleReviews />
      <Footer />
    </div>
  );
}
