import { motion, AnimatePresence } from 'motion/react';
import { X, Check, Heart, ArrowRight } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

const SUB_SERVICES_DATA = {
  Catering: [
    {
      title: "Premium Buffet Experience",
      price: "Starting from ₹1,500 / Plate",
      img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=600",
      description: "A lavish spread of multi-cuisine delicacies, live visual grilling stations, and exquisite artisanal desserts designed to feed and delight grand guest gatherings.",
      details: ["International & Heritage Cuisines", "Professional Live Carving Stations", "Full Buffet Styling and floral tablescapes", "Dedicated premium serving staff"],
    },
    {
      title: "Fine Dining Plated Menu",
      price: "Starting from ₹3,200 / Plate",
      img: "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&q=80&w=600",
      description: "Individually served, multi-course gastronomic menu curated by executive chefs, elevating your reception into a legendary dining experience.",
      details: ["Custom tailored 4 or 5 course menus", "Interactive chef introductions", "Premium table-side beverage pairing", "Elegant porcelain and silver holloware"],
    },
    {
      title: "Elegant Cocktail Hour Canapés",
      price: "Starting from ₹900 / Guest",
      img: "https://images.unsplash.com/photo-1541532713592-79a0317b6b77?auto=format&fit=crop&q=80&w=600",
      description: "Artistic finger foods, passed hors d'oeuvres, and premium charcuterie displays served during guest arrival and sunset mingle.",
      details: ["Gourmet hot & cold bite-sized creations", "Sculpted grazing tables", "Themed culinary action stations", "Passed champagne greeting"],
    },
    {
      title: "Artisanal Dessert & Cake Station",
      price: "Starting from ₹45,000 Total",
      img: "https://images.unsplash.com/photo-1535141192574-5d4897c13636?auto=format&fit=crop&q=80&w=600",
      description: "A breathtaking dessert display centering your custom designer multi-tier wedding cake, surrounded by imported macarons, tarts and chocolate fondues.",
      details: ["Bespoke customized wedding cake design", "French macaron and premium pastry towers", "Interactive chocolate culinary displays", "Take-away personalized favor boxes"],
    },
  ],
  Decor: [
    {
      title: "Floral Sculpting & Arches",
      price: "Starting from ₹85,000 / Stage",
      img: "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&q=80&w=600",
      description: "Enchanting custom floral structures, ceiling floral drops, and monumental backdrop arches using locally sourced fresh and imported flowers.",
      details: ["Grand alter/mandap fresh floral installation", "Custom color matching and palette curation", "Aisle runner and seating floral accents", "Pre-event freshness preservation sweep"],
    },
    {
      title: "Intelligent Ambient Lighting",
      price: "Starting from ₹35,000",
      img: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&q=80&w=600",
      description: "Dynamic color washes, cozy fairy-light canopy skies, spotlighting, and tailored projection mapping to make your venue romantic and glowing.",
      details: ["Custom programming of reception light transitions", "Exquisite overhead warm fairy-light draping", "Uplighting accents for architecture and pillars", "Gobo monogram customized laser projections"],
    },
    {
      title: "Luxury Backdrop & Drapery",
      price: "Starting from ₹50,000",
      img: "https://images.unsplash.com/photo-1478812954026-9c750f0e89fc?auto=format&fit=crop&q=80&w=600",
      description: "Sumptuous silk and chiffon ceiling drapery, grand staging, custom velvet panels, and cozy stylized photobooth backdrops.",
      details: ["Full ceiling chiffon room transformations", "Bespoke stage styling and luxury chaise lounge", "Elegant sweetheart table custom configurations", "Stunning partition screens & entrance drops"],
    },
  ],
  Attire: [
    {
      title: "Bridal Gown & Veil Concierge",
      price: "Price varies by Designer",
      img: "https://images.unsplash.com/photo-1594462250122-b57551cc761a?auto=format&fit=crop&q=80&w=600",
      description: "Exclusive access to top couturiers, customizable gown tailoring, and personal white-glove styling sessions.",
      details: ["Designer boutique appointments", "Custom structural customizations & alterations", "Sourcing of antique veils and luxury headpieces", "On-location dress safety & positioning during shoots"],
    },
    {
      title: "Groom's Tailoring Suite",
      price: "Starting from ₹25,000",
      img: "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?auto=format&fit=crop&q=80&w=600",
      description: "Bespoke tailoring of luxury wool suits, custom tuxedos, classic sherwanis and heritage formal accessories.",
      details: ["Premium fabric selection assistance", "Precise measurement and multi-session fitting runs", "Custom hand embroidery options", "Matching personalized cufflinks and footwear search"],
    },
  ],
  Media: [
    {
      title: "Cinematic High-Definition Film",
      price: "Starting from ₹1,20,000",
      img: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80&w=600",
      description: "Bespoke story-driven 4K videography with drone aerials, multi-cam capture, professional audio, and high-production movie trailer highlights.",
      details: ["Full 4K day-of cinematic video coverage", "Licensed overhead drone cinematography", "Personalized documentary editing and custom soundtracking", "Next-day 1-minute teaser for social media sharing"],
    },
    {
      title: "Fine Art Portraiture",
      price: "Starting from ₹80,000",
      img: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=600",
      description: "Exquisite editorial-style wedding photography capturing emotional candids, magnificent flat-lays of details, and royal portraits.",
      details: ["Multi-location documentary and portrait lenses", "Unlimited digital high-res hand-edited photos", "Deluxe leather heirloom physical print album", "Private high-speed online viewing gallery"],
    },
  ],
  Music: [
    {
      title: "Grand Symphony & Live Bands",
      price: "Starting from ₹1,50,000",
      img: "https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&q=80&w=600",
      description: "Breathtaking acoustic performance. Choose from harpists, violin string quartets, or highly energetic luxury 6-piece live cover bands.",
      details: ["Custom violin arrangements for the aisle march", "High-energy multi-genre cover bands", "Full professional sound system integration", "Wireless instrumentalists interacting in the crowd"],
    },
    {
      title: "Elite Reception DJ & Interactive MC",
      price: "Starting from ₹60,000",
      img: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80&w=600",
      description: "Interactive crowd-reading DJs to keep the dance floor packed all night, complete with custom digital lighting rigs.",
      details: ["Bespoke personalized playlist and do-not-play lists", "Charismatic master of ceremonies handling schedule callouts", "State-of-the-art concert sound setup", "Dance floor lighting enhancement suite"],
    },
  ],
};

interface SeparatedServicesModalProps {
  isOpen: boolean;
  initialCategory: string;
  onClose: () => void;
}

export default function SeparatedServicesModal({ isOpen, initialCategory, onClose }: SeparatedServicesModalProps) {
  const [activeTab, setActiveTab] = useState<string>(() => {
    // Standardize key check
    const matchedKey = Object.keys(SUB_SERVICES_DATA).find(
      key => key.toLowerCase() === initialCategory.toLowerCase()
    );
    return matchedKey || "Catering";
  });

  const categories = Object.keys(SUB_SERVICES_DATA);
  const currentSubServices = SUB_SERVICES_DATA[activeTab as keyof typeof SUB_SERVICES_DATA] || [];

  const modalTabsRef = useRef<HTMLDivElement>(null);

  // Set up intuitive drag behavior and mouse-wheel translation on modal open
  useEffect(() => {
    if (!isOpen) return;

    // Use a slight timeout to ensure container is fully mounted and rendered
    const timer = setTimeout(() => {
      const el = modalTabsRef.current;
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
        const walk = (x - startX) * 1.5;
        el.scrollLeft = scrollLeft - walk;
      };

      const handleWheel = (e: WheelEvent) => {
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
    }, 100);

    return () => clearTimeout(timer);
  }, [isOpen]);

  const handleInquiryAction = (subServiceTitle: string) => {
    // Store subservice intent in session storage so the Contact form can pick it up!
    sessionStorage.setItem('preselected_service', activeTab);
    sessionStorage.setItem('preselected_subservice', subServiceTitle);
    
    // Smooth scroll or redirect to contact
    window.location.href = '/contact';
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-50 bg-[#faf8f5] overflow-y-auto flex flex-col text-[#1a1a1a]"
          id="immersive-services-catalog"
        >
          {/* Header Bar */}
          <div className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-brand-accent/10 px-6 py-5 md:px-12 flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <span className="text-xl md:text-2xl font-serif tracking-widest uppercase text-brand-brown">BLOOM</span>
              <div className="w-1.5 h-1.5 rounded-full bg-brand-accent" />
              <span className="text-[10px] md:text-xs uppercase tracking-[0.3em] font-medium text-brand-accent">Exclusive Services Directory</span>
            </div>
            
            <button 
              onClick={onClose}
              className="group flex items-center space-x-2 bg-brand-brown text-white text-[10px] uppercase tracking-widest font-bold px-5 py-2.5 rounded-full hover:bg-black transition-all duration-300 shadow-lg active:scale-95"
              id="close-immersive-btn"
            >
              <span>Close Catalog</span>
              <X size={14} className="group-hover:rotate-90 transition-transform duration-300" />
            </button>
          </div>

          {/* Immersive Hero Section inside Catalog */}
          <div className="bg-gradient-to-b from-white to-[#faf8f5] pt-12 pb-10 px-6 md:px-12 text-center max-w-4xl mx-auto space-y-4">
            <span className="text-[10px] uppercase tracking-[0.4em] text-brand-accent font-bold">Curated Sophistication</span>
            <h1 className="text-4xl md:text-6xl font-serif text-[#161412] leading-tight capitalize">
              Explore Our <br className="md:hidden" /> <span className="italic font-light text-brand-brown font-serif">{activeTab} Details</span>
            </h1>
            <p className="text-sm text-brand-brown/70 max-w-xl mx-auto font-light leading-relaxed">
              Every detail is tailored to your taste. Browse curated offerings designed for a smooth, high-end guest experience on your special day.
            </p>
          </div>

          {/* Majestic Categories Tabs Section */}
          <div className="sticky top-[68px] z-20 bg-[#faf8f5]/90 backdrop-blur-sm border-b border-brand-accent/15 py-4 px-6">
            <div ref={modalTabsRef} className="max-w-5xl mx-auto flex overflow-x-auto scrollbar-none justify-start md:justify-center items-center space-x-2 md:space-x-4 pb-2 md:pb-0 select-none cursor-grab active:cursor-grabbing">
              {categories.map((cat) => {
                const isActive = cat === activeTab;
                return (
                  <button
                    key={cat}
                    onClick={() => setActiveTab(cat)}
                    className={`relative px-6 py-3.5 text-[10px] md:text-xs uppercase tracking-[0.25em] font-bold transition-all duration-300 rounded-full shrink-0 ${
                      isActive 
                        ? 'bg-brand-brown text-white shadow-xl scale-105' 
                        : 'bg-white text-[#1a1a1a] hover:text-brand-brown border border-brand-accent/10 hover:border-brand-brown/30 shadow-sm'
                    }`}
                    id={`immersive-tab-${cat.toLowerCase()}`}
                  >
                    <span>{cat}</span>
                    {isActive && (
                      <motion.span 
                        layoutId="activeSubIndicator"
                        className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-white rounded-full" 
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Main Catalog View Grid */}
          <div className="flex-1 max-w-6xl w-full mx-auto p-6 md:p-12">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12"
              >
                {currentSubServices.map((sub, idx) => (
                  <div
                    key={sub.title}
                    className="bg-white rounded-2xl border border-brand-accent/10 overflow-hidden shadow-md hover:shadow-2xl hover:border-brand-brown/30 transition-all duration-500 flex flex-col group"
                    id={`immersive-card-${idx}`}
                  >
                    {/* Img frame */}
                    <div className="h-64 md:h-72 relative overflow-hidden bg-gray-50">
                      <img
                        src={sub.img}
                        alt={sub.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60" />
                      
                      {/* Price Badge inside card image */}
                      <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur shadow-lg border border-brand-accent/15 text-[#161412] text-[10px] md:text-xs uppercase tracking-widest font-bold px-4 py-2 rounded-full">
                        {sub.price}
                      </div>
                    </div>

                    {/* Content segment */}
                    <div className="p-8 flex-1 flex flex-col justify-between space-y-6">
                      <div className="space-y-4">
                        <div className="flex items-center space-x-2">
                          <span className="w-2 h-2 rounded-full bg-brand-accent opacity-60" />
                          <span className="text-[10px] uppercase font-bold tracking-widest text-brand-accent">{activeTab} Premium Plan</span>
                        </div>
                        <h3 className="text-2xl font-serif text-[#161412] tracking-tight group-hover:text-brand-brown transition-colors">
                          {sub.title}
                        </h3>
                        <p className="text-sm text-brand-brown/70 leading-relaxed font-light">
                          {sub.description}
                        </p>

                        <div className="w-12 h-[1px] bg-brand-accent/30 my-4" />

                        {/* High-end Check points */}
                        <div className="space-y-3">
                          {sub.details.map((detail, dIdx) => (
                            <div key={dIdx} className="flex items-start space-x-3 text-xs text-[#2a2a2a] leading-tight">
                              <span className="pt-0.5 text-brand-brown">
                                <Check size={14} className="stroke-[3]" />
                              </span>
                              <span className="font-light">{detail}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Request Form Submission Call */}
                      <button
                        onClick={() => handleInquiryAction(sub.title)}
                        className="w-full bg-[#161412] hover:bg-brand-brown text-white text-[10px] uppercase tracking-[0.25em] font-bold py-4 px-6 rounded-xl flex items-center justify-center space-x-2 transition-all duration-300 shadow hover:shadow-xl active:scale-[0.99]"
                        id={`immersive-card-inquire-btn-${idx}`}
                      >
                        <span>Request Customization & Pricing</span>
                        <ArrowRight size={14} className="group-hover:translate-x-1.5 transition-transform" />
                      </button>
                    </div>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Curated Luxury Footer */}
          <div className="bg-white border-t border-brand-accent/10 py-10 px-6 md:px-12 mt-20">
            <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center space-x-2 text-[10px] text-brand-brown/60 uppercase tracking-widest">
                <Heart size={14} className="text-brand-brown" fill="currentColor" />
                <span>Crafted Luxury for Modern Couples Since 2012</span>
              </div>
              <div className="flex space-x-6 text-[10px] uppercase tracking-widest font-bold text-brand-accent py-2">
                <a href="/contact" className="hover:text-brand-brown transition-colors">Book Consultation</a>
                <span>•</span>
                <span className="text-[#888]">100% Satisfaction Guaranteed</span>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
