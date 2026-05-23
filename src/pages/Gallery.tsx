import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeft, X, ChevronLeft, ChevronRight, Play, Maximize2, 
  Camera, Film, Sparkles, Heart, Info, Send 
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { GALLERY_ITEMS, GalleryItem } from '../data/galleryData';
import TextReveal from '../components/TextReveal';

export default function Gallery() {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedMediaType, setSelectedMediaType] = useState<'all' | 'image' | 'video'>('all');
  
  // Lightbox State
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Categories list derived directly from our data + 'All'
  const categories = ['All', 'Wedding', 'Birthday Party', 'Kitty Party', 'Engagement', 'Anniversary', 'Other'];

  // Scroll Container Ref
  const tabsRef = useRef<HTMLDivElement>(null);

  // Filter items dynamically based on category and media type selection
  const filteredItems = GALLERY_ITEMS.filter(item => {
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesMediaType = selectedMediaType === 'all' || item.type === selectedMediaType;
    return matchesCategory && matchesMediaType;
  });

  // Track page scroll to style header elements dynamically
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Set up intuitive horizontal dragging and scroll-wheel redirect
  useEffect(() => {
    const el = tabsRef.current;
    if (!el) return;

    let isDown = false;
    let startX: number;
    let scrollLeft: number;

    const handleMouseDown = (e: MouseEvent) => {
      isDown = true;
      startX = e.pageX - el.offsetLeft;
      scrollLeft = el.scrollLeft;
      el.style.cursor = 'grabbing';
      el.style.userSelect = 'none';
    };

    const handleMouseLeave = () => {
      isDown = false;
      el.style.cursor = 'grab';
    };

    const handleMouseUp = () => {
      isDown = false;
      el.style.cursor = 'grab';
      el.style.removeProperty('user-select');
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - el.offsetLeft;
      const walk = (x - startX) * 1.5; // Drag speed coefficient
      el.scrollLeft = scrollLeft - walk;
    };

    const handleWheel = (e: WheelEvent) => {
      // Direct mouse wheel vertically to scroll horizontally
      if (e.deltaY !== 0) {
        e.preventDefault();
        el.scrollLeft += e.deltaY;
      }
    };

    el.style.cursor = 'grab';
    el.addEventListener('mousedown', handleMouseDown);
    el.addEventListener('mouseleave', handleMouseLeave);
    el.addEventListener('mouseup', handleMouseUp);
    el.addEventListener('mousemove', handleMouseMove);
    el.addEventListener('wheel', handleWheel, { passive: false });

    return () => {
      el.removeEventListener('mousedown', handleMouseDown);
      el.removeEventListener('mouseleave', handleMouseLeave);
      el.removeEventListener('mouseup', handleMouseUp);
      el.removeEventListener('mousemove', handleMouseMove);
      el.removeEventListener('wheel', handleWheel);
      el.style.removeProperty('cursor');
      el.style.removeProperty('user-select');
    };
  }, []);

  // Keyboard navigation helpers inside Lightbox
  useEffect(() => {
    if (lightboxIndex === null) return;
    
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setLightboxIndex(prev => {
          if (prev === null) return null;
          return prev === 0 ? filteredItems.length - 1 : prev - 1;
        });
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setLightboxIndex(prev => {
          if (prev === null) return null;
          return prev === filteredItems.length - 1 ? 0 : prev + 1;
        });
      }
    };
    
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, filteredItems]);

  // Lock body scroll when Lightbox is active
  useEffect(() => {
    if (lightboxIndex !== null) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [lightboxIndex]);

  const handleInquiryRedirect = (title: string, category: string) => {
    sessionStorage.setItem('preselected_service', category);
    sessionStorage.setItem('preselected_subservice', `Gallery feature: ${title}`);
    navigate('/contact');
  };

  return (
    <div className="min-h-screen bg-[#fcfbf9] text-[#1a1a1a] flex flex-col font-sans transition-colors duration-300">
      
      {/* Premium Sticky Navigation Ribon */}
      <header className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled 
          ? 'bg-white/90 backdrop-blur-md shadow-md border-b border-brand-accent/10 py-3.5' 
          : 'bg-transparent py-5'
      }`}>
        <div className="max-w-7xl mx-auto px-4 md:px-12 flex items-center justify-between">
          <Link 
            to="/" 
            className="group flex items-center space-x-1.5 bg-white/80 hover:bg-brand-brown text-brand-brown hover:text-white px-3.5 py-1.5 rounded-full border border-brand-accent/15 hover:border-brand-brown transition-all duration-300 shadow-sm"
            id="gallery-back-home"
          >
            <ArrowLeft size={12} className="group-hover:-translate-x-1 transition-transform" />
            <span className="text-[9px] uppercase tracking-[0.2em] font-bold">Back</span>
          </Link>

          <Link to="/" className="text-lg md:text-3xl font-serif text-[#161412] tracking-[0.25em] text-center uppercase font-bold">
            BLOOM<span className="italic text-brand-accent font-light lowercase">bliss</span>
          </Link>

          <Link 
            to="/contact" 
            className="bg-brand-brown hover:bg-black text-white text-[9px] md:text-[10px] uppercase tracking-widest font-bold px-4 py-2.5 md:px-6 md:py-3 rounded-full shadow-md transition-all duration-300 hover:scale-105 active:scale-95"
            id="gallery-direct-book"
          >
            Book Now
          </Link>
        </div>
      </header>

      {/* Hero Exhibition Header */}
      <section className="pt-12 pb-8 px-6 text-center max-w-4xl mx-auto space-y-4 flex flex-col items-center justify-center">
        <TextReveal type="fade-up" duration={0.6}>
          <div className="flex items-center justify-center space-x-2 text-brand-accent mb-2">
            <Sparkles size={14} className="animate-pulse" />
            <span className="text-[11px] uppercase tracking-[0.4em] font-bold">Luxury Event Catalog</span>
            <Sparkles size={14} className="animate-pulse" />
          </div>
        </TextReveal>
        
        <TextReveal type="words" duration={1} className="text-4xl md:text-6xl lg:text-7xl font-serif text-[#161412] tracking-tight leading-none uppercase text-center block max-w-2xl">
          Exquisite separated Gallery
        </TextReveal>
        
        <div className="w-16 h-[2px] bg-brand-brown/30 mx-auto mt-6" />
        
        <TextReveal type="fade-up" duration={0.9} delay={0.2} className="w-full">
          <p className="text-xs md:text-sm text-brand-brown/70 max-w-2xl mx-auto font-light leading-relaxed text-center">
            Sift through our highly polished portfolio index. Immerse yourself in authentic captures of wedding ceremonies, intimate birthday parties, spirited kitty events, couples engagements, and majestic anniversaries.
          </p>
        </TextReveal>
      </section>

      {/* Controls Deck (Immersive Filters Bar) */}
      <section className="sticky top-[72px] z-30 bg-[#fcfbf9]/95 backdrop-blur-md border-y border-brand-accent/10 py-5 px-6 md:px-12 mb-12 shadow-sm">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          
          {/* Category Tabs list */}
          <div ref={tabsRef} className="flex overflow-x-auto scrollbar-none items-center space-x-2.5 pb-2 lg:pb-0 select-none cursor-grab active:cursor-grabbing">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => {
                    setSelectedCategory(cat);
                    setLightboxIndex(null); // Reset index for newly filtered set
                  }}
                  className={`text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] px-4 md:px-5 py-3 rounded-full transition-all duration-300 whitespace-nowrap ${
                    isActive 
                      ? 'bg-brand-brown text-white shadow-md' 
                      : 'bg-white text-stone-600 hover:text-brand-brown border border-brand-accent/10 hover:border-brand-brown/40'
                  }`}
                  id={`cat-filter-${cat.replace(/\s+/g, '-').toLowerCase()}`}
                >
                  {cat === 'Other' ? 'Others' : cat}
                </button>
              );
            })}
          </div>

          {/* Quick Media Type Selectors and Counter */}
          <div className="flex items-center justify-between sm:justify-start gap-4">
            
            {/* Type selector pill */}
            <div className="bg-white/80 p-1.5 rounded-full border border-brand-accent/10 flex items-center shadow-sm">
              <button 
                onClick={() => setSelectedMediaType('all')}
                className={`flex items-center space-x-1 px-3.5 py-1.5 rounded-full text-[10px] uppercase font-bold tracking-widest transition-all ${
                  selectedMediaType === 'all' 
                    ? 'bg-brand-brown/10 text-brand-brown' 
                    : 'text-stone-400 hover:text-brand-brown'
                }`}
                id="media-type-all"
              >
                <span>All</span>
              </button>
              <button 
                onClick={() => setSelectedMediaType('image')}
                className={`flex items-center space-x-1 px-3.5 py-1.5 rounded-full text-[10px] uppercase font-bold tracking-widest transition-all ${
                  selectedMediaType === 'image' 
                    ? 'bg-brand-brown/10 text-brand-brown font-extrabold' 
                    : 'text-stone-400 hover:text-brand-brown'
                }`}
                id="media-type-photos"
                title="Filter Photos"
              >
                <Camera size={10} />
                <span>Photos</span>
              </button>
              <button 
                onClick={() => setSelectedMediaType('video')}
                className={`flex items-center space-x-1 px-3.5 py-1.5 rounded-full text-[10px] uppercase font-bold tracking-widest transition-all ${
                  selectedMediaType === 'video' 
                    ? 'bg-brand-brown/10 text-brand-brown font-extrabold' 
                    : 'text-stone-400 hover:text-brand-brown'
                }`}
                id="media-type-videos"
                title="Filter Videos"
              >
                <Film size={10} />
                <span>Videos</span>
              </button>
            </div>

            {/* Results counter indicator */}
            <span className="text-[10px] uppercase font-mono tracking-widest text-[#333]/50 font-bold">
              {filteredItems.length} Exhibits Found
            </span>

          </div>

        </div>
      </section>

      {/* Main Gallery Exhibition Grid */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-6 md:px-12 pb-24">
        <AnimatePresence mode="popLayout">
          {filteredItems.length === 0 ? (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="py-24 text-center rounded-3xl border-2 border-dashed border-brand-accent/20 bg-white p-12 max-w-md mx-auto"
              id="gallery-empty-state"
            >
              <Sparkles className="w-10 h-10 text-brand-accent/40 mx-auto mb-4" />
              <p className="text-lg font-serif text-brand-brown italic">No premium exhibits match selection</p>
              <p className="text-xs text-stone-500 font-light mt-2">
                We are constantly adding new professional event recordings. Try selecting another tab option to seek inspiration!
              </p>
              <button
                onClick={() => { setSelectedCategory('All'); setSelectedMediaType('all'); }}
                className="mt-6 bg-[#161412] text-white text-[10px] uppercase tracking-widest font-bold py-3 px-6 rounded-full"
              >
                Reset Filters
              </button>
            </motion.div>
          ) : (
            <motion.div 
              layout
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10"
              id="gallery-grid"
            >
              {filteredItems.map((item, idx) => {
                return (
                  <motion.div
                    layout
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    key={item.id}
                    className="group relative aspect-[4/3] bg-stone-900 rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 cursor-pointer border border-[#faf8f5]/10"
                    onClick={() => setLightboxIndex(idx)}
                    id={`gallery-item-card-${item.id}`}
                  >
                    {/* Media Item */}
                    <img 
                      src={item.thumbnailUrl || item.url} 
                      alt={item.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 font-light"
                      referrerPolicy="no-referrer"
                    />

                    {/* Simple category or media type badge visible consistently in top-left corners */}
                    <div className="absolute top-4 left-4 z-10 flex gap-2">
                      <span className="bg-[#161412]/80 backdrop-blur-md text-white text-[9px] uppercase tracking-[0.2em] font-medium px-3.5 py-1.5 rounded-full border border-white/10 shadow-sm transition-opacity group-hover:opacity-0 duration-300">
                        {item.category === 'Other' ? 'Other Event' : item.category}
                      </span>
                      {item.type === 'video' && (
                        <span className="bg-brand-accent/95 backdrop-blur-md text-white text-[9px] uppercase tracking-[0.2em] font-medium px-3 py-1.5 rounded-full shadow-sm flex items-center space-x-1 group-hover:opacity-0 transition-opacity duration-300">
                          <Film size={8} />
                          <span>Video</span>
                        </span>
                      )}
                    </div>

                    {/* Immersive Dark Hover Overlay Cover */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20 flex flex-col justify-between p-6">
                      
                      {/* Top Action Controls in Overlay */}
                      <div className="flex items-center justify-between w-full translate-y-[-10px] group-hover:translate-y-0 transition-transform duration-300">
                        <span className="text-[9px] font-mono tracking-[0.2em] uppercase text-[#a68e7a] font-bold">
                          {item.category === 'Other' ? 'Other Ceremony' : item.category}
                        </span>
                        
                        <span className="p-2.5 bg-white/10 hover:bg-white/20 text-white rounded-full transition-transform duration-300 scale-90 group-hover:scale-100 border border-white/5">
                          {item.type === 'video' ? <Play size={14} className="fill-white translate-x-0.5" /> : <Maximize2 size={14} />}
                        </span>
                      </div>

                      {/* Bottom Info details in Overlay */}
                      <div className="space-y-3 translate-y-[15px] group-hover:translate-y-0 transition-transform duration-300">
                        <div className="space-y-1">
                          <h3 className="text-xl md:text-2xl font-serif text-white tracking-wide">
                            {item.title}
                          </h3>
                          <p className="text-[11px] text-white/70 line-clamp-2 leading-relaxed font-light">
                            {item.description}
                          </p>
                        </div>

                        {/* Interactive triggers */}
                        <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[9px] uppercase tracking-[0.15em]">
                          <span className="text-white/45 flex items-center space-x-1.5">
                            {item.type === 'video' ? <Film size={10} /> : <Camera size={10} />}
                            <span>Premium {item.type}</span>
                          </span>
                          
                          <button 
                            onClick={(e) => {
                              e.stopPropagation(); // Avoid triggering lightbox index
                              handleInquiryRedirect(item.title, item.category);
                            }}
                            className="text-brand-accent hover:text-white font-extrabold flex items-center space-x-1 transition-colors"
                            id={`inquiry-btn-${item.id}`}
                          >
                            <span>Book Event</span>
                            <span>→</span>
                          </button>
                        </div>
                      </div>

                    </div>

                    {/* Pre-hover small play badge overlay for video */}
                    {item.type === 'video' && (
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none group-hover:opacity-0 transition-opacity duration-300 z-10">
                        <span className="w-12 h-12 rounded-full bg-[#161412]/80 backdrop-blur-md text-white flex items-center justify-center shadow-lg border border-white/10">
                          <Play size={16} className="fill-white translate-x-0.5" />
                        </span>
                      </div>
                    )}

                  </motion.div>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Aesthetic Call to Action Banner before footer */}
      <section className="bg-brand-cream border-y border-brand-accent/20 py-20 px-6 text-center">
        <div className="max-w-4xl mx-auto space-y-6">
          <Heart size={28} className="text-brand-accent mx-auto" fill="currentColor" />
          <h2 className="text-3xl md:text-5xl font-serif text-[#161412] tracking-tight text-center capitalize">
            Let's Craft Your Distinct <br />
            <span className="italic font-light text-brand-brown font-serif lowercase">tomorrow</span> Highlight
          </h2>
          <p className="text-xs md:text-sm text-brand-brown/80 max-w-xl mx-auto font-light leading-relaxed">
            Ready to capture moments in a legendary cinematic film or a fine-art gallery bundle? Get connected with our dynamic on-site production teams today!
          </p>
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link 
              to="/contact" 
              className="bg-[#161412] hover:bg-brand-brown text-white text-[10px] uppercase tracking-[0.25em] font-bold px-8 py-4 rounded-xl shadow-lg transition-colors w-full sm:w-auto"
              id="gallery-banner-contact-btn"
            >
              Request Pricing & Info
            </Link>
            <a 
              href="mailto:Rchoreleya90@gmail.com" 
              className="bg-white hover:bg-stone-50 border border-brand-accent/20 text-[#1a1a1a] text-[10px] uppercase tracking-[0.25em] font-bold px-8 py-4 rounded-xl shadow-sm transition-all w-full sm:w-auto flex items-center justify-center space-x-2"
            >
              <Send size={12} />
              <span>Direct Consultation</span>
            </a>
          </div>
        </div>
      </section>

      {/* Styled Footer */}
      <footer className="bg-white border-t border-brand-accent/15 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-2 text-[10px] text-brand-brown/60 uppercase tracking-widest">
            <span>© 2026 BLOOM BLISS WEDDING PLANNER</span>
            <span className="opacity-40">•</span>
            <span>All rights reserved</span>
          </div>
          <div className="flex space-x-6 text-[10px] uppercase tracking-[0.2em] font-bold text-brand-accent">
            <Link to="/" className="hover:text-brand-brown transition-colors">Home Page</Link>
            <span>•</span>
            <Link to="/contact" className="hover:text-brand-brown transition-colors">Contact Form</Link>
          </div>
        </div>
      </footer>

      {/* Immersive Lightbox Modal Container */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-50 bg-black/98 backdrop-blur-2xl flex flex-col justify-between p-4 md:p-8 select-none overflow-hidden"
            id="gallery-lightbox"
            onClick={() => setLightboxIndex(null)}
          >
            {/* Top Navigation Bar */}
            <div className="flex items-center justify-between text-white w-full max-w-7xl mx-auto py-2 z-10" onClick={e => e.stopPropagation()}>
              <div className="flex items-center space-x-3">
                <span className="text-[10px] md:text-xs uppercase tracking-[0.34em] text-[#a68e7a] font-bold">BLOOM BLISS MUSEUM</span>
                <span className="text-white/20">•</span>
                <span className="text-[10px] font-mono text-white/50 bg-white/5 px-2.5 py-1 rounded-full uppercase">
                  {lightboxIndex + 1} of {filteredItems.length} ({filteredItems[lightboxIndex]?.category})
                </span>
              </div>
              <button
                onClick={() => setLightboxIndex(null)}
                className="p-3 bg-white/5 hover:bg-white/10 text-white rounded-full transition-all duration-300 hover:rotate-90 hover:scale-110 active:scale-95 border border-white/5 cursor-pointer shadow-lg"
                id="gallery-close-lightbox-btn"
                title="Close (Esc)"
              >
                <X size={18} />
              </button>
            </div>

            {/* Main Center Stage Media */}
            <div className="flex-1 flex items-center justify-between max-w-7xl w-full mx-auto relative px-2 md:px-6">
              
              {/* Prev Trigger */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex(prev => {
                    if (prev === null) return null;
                    return prev === 0 ? filteredItems.length - 1 : prev - 1;
                  });
                }}
                className="hidden md:flex p-4 bg-white/5 hover:bg-white/15 text-white rounded-full transition-all duration-300 hover:scale-110 active:scale-95 border border-white/5 cursor-pointer z-10 shadow-lg shrink-0"
                title="Previous Exhibit (←)"
                id="gallery-lightbox-prev"
              >
                <ChevronLeft size={24} />
              </button>

              {/* Media Exhibit Window */}
              <div className="flex-1 h-[80vh] flex flex-col items-center justify-center relative mx-2 md:mx-10" onClick={e => e.stopPropagation()}>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={lightboxIndex}
                    initial={{ opacity: 0, scale: 0.94, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.94, y: -20 }}
                    transition={{ type: "spring", damping: 28, stiffness: 220 }}
                    drag="x"
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.6}
                    onDragEnd={(e, info) => {
                      const threshold = 50; // swipe threshold in px
                      if (info.offset.x < -threshold) {
                        setLightboxIndex(prev => {
                          if (prev === null) return null;
                          return prev === filteredItems.length - 1 ? 0 : prev + 1;
                        });
                      } else if (info.offset.x > threshold) {
                        setLightboxIndex(prev => {
                          if (prev === null) return null;
                          return prev === 0 ? filteredItems.length - 1 : prev - 1;
                        });
                      }
                    }}
                    whileTap={{ cursor: "grabbing" }}
                    className="max-w-full max-h-full flex flex-col items-center justify-center relative cursor-grab select-none"
                  >
                    {filteredItems[lightboxIndex]?.type === 'video' ? (
                      <div className="relative aspect-video max-w-full max-h-[75vh] md:max-h-[82vh] rounded-2xl overflow-hidden border border-white/10 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9)] bg-black" draggable="false">
                        <video
                           src={filteredItems[lightboxIndex]?.url}
                           controls
                           autoPlay
                           loop
                           playsInline
                           className="w-full h-full object-contain pointer-events-auto"
                           draggable="false"
                        />
                      </div>
                    ) : (
                      <img
                        src={filteredItems[lightboxIndex]?.url}
                        alt={filteredItems[lightboxIndex]?.title}
                        className="max-w-full max-h-[75vh] md:max-h-[82vh] object-contain rounded-2xl border border-white/10 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9)]"
                        referrerPolicy="no-referrer"
                        draggable="false"
                      />
                    )}

                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Next Trigger */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex(prev => {
                    if (prev === null) return null;
                    return prev === filteredItems.length - 1 ? 0 : prev + 1;
                  });
                }}
                className="hidden md:flex p-4 bg-white/5 hover:bg-white/15 text-white rounded-full transition-all duration-300 hover:scale-110 active:scale-95 border border-white/5 cursor-pointer z-10 shadow-lg shrink-0"
                title="Next Exhibit (→)"
                id="gallery-lightbox-next"
              >
                <ChevronRight size={24} />
              </button>

            </div>

            {/* Bottom Help Note */}
            <div className="w-full text-center text-[9px] text-white/35 uppercase tracking-[0.35em] py-2 z-10" onClick={e => e.stopPropagation()}>
              <span>Use ⬅ ➡ Arrow keys on your keyboard to browse • Press ESC to close</span>
            </div>

          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
