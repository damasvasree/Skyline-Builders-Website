/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { 
  Menu, 
  X, 
  ChevronRight, 
  MapPin, 
  Phone, 
  Mail, 
  Instagram, 
  Facebook, 
  Twitter, 
  Linkedin,
  Waves,
  Dumbbell,
  ShieldCheck,
  Car,
  Hammer,
  Key,
  Palette,
  Briefcase,
  Star,
  Share2,
  Send,
  Box
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// --- Types ---

interface Project {
  id: number;
  name: string;
  location: string;
  price: string;
  image: string;
  category: "Apartment" | "Villa" | "Commercial";
  tourUrl?: string;
}

// --- Mock Data ---

const PROJECTS: Project[] = [
  {
    id: 1,
    name: "Green Valley Apartments",
    location: "Chennai, India",
    price: "Starting ₹45 Lakhs",
    image: "https://picsum.photos/seed/apartment1/800/600",
    category: "Apartment",
    tourUrl: "https://my.matterport.com/show/?m=sx6bi7rv97p" // Sample Matterport tour
  },
  {
    id: 2,
    name: "Skyline Heights",
    location: "Chennai, India",
    price: "Starting ₹1.2 Cr",
    image: "https://picsum.photos/seed/apartment2/800/600",
    category: "Apartment"
  },
  {
    id: 3,
    name: "The Grand Villa",
    location: "Chennai, India",
    price: "Starting ₹3.5 Cr",
    image: "https://picsum.photos/seed/villa1/800/600",
    category: "Villa",
    tourUrl: "https://my.matterport.com/show/?m=sx6bi7rv97p"
  },
  {
    id: 4,
    name: "Azure Business Park",
    location: "Chennai, India",
    price: "On Request",
    image: "https://picsum.photos/seed/commercial1/800/600",
    category: "Commercial"
  },
  {
    id: 5,
    name: "Palm Grove Estates",
    location: "Chennai, India",
    price: "Starting ₹2.8 Cr",
    image: "https://picsum.photos/seed/villa2/800/600",
    category: "Villa"
  },
  {
    id: 6,
    name: "Metro Plaza",
    location: "Chennai, India",
    price: "Starting ₹85 Lakhs",
    image: "https://picsum.photos/seed/commercial2/800/600",
    category: "Commercial"
  }
];

const AMENITIES = [
  { icon: <Waves className="w-6 h-6" />, label: "Swimming Pool" },
  { icon: <Dumbbell className="w-6 h-6" />, label: "Gym" },
  { icon: <ShieldCheck className="w-6 h-6" />, label: "24/7 Security" },
  { icon: <Car className="w-6 h-6" />, label: "Parking" },
];

const SERVICES = [
  { icon: <Hammer className="w-6 h-6" />, title: "Construction", desc: "High-quality structural construction with precision and durability." },
  { icon: <Key className="w-6 h-6" />, title: "Turnkey Projects", desc: "Complete end-to-end solutions from planning to final handover." },
  { icon: <Palette className="w-6 h-6" />, title: "Interior Design", desc: "Elegant and functional interior spaces tailored to your lifestyle." },
  { icon: <Briefcase className="w-6 h-6" />, title: "Project Management", desc: "Professional oversight to ensure timely and budget-friendly delivery." },
];

const TESTIMONIALS = [
  {
    name: "Ananya Sharma",
    role: "Homeowner",
    text: "Skyline Builders delivered my dream home exactly as promised. The quality of construction and attention to detail is unmatched.",
    stars: 5
  },
  {
    name: "Vikram Malhotra",
    role: "Business Owner",
    text: "Our commercial space at Azure Business Park has been a game-changer for our company. Professional team and excellent service.",
    stars: 5
  }
];

// --- Components ---

const SectionTitle = ({ title, subtitle, centered = true }: { title: string; subtitle?: string; centered?: boolean }) => (
  <div className={`${centered ? "text-center" : "text-left"} mb-16`}>
    <motion.h2 
      initial={{ opacity: 0, y: 30, x: -10 }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 1, ease: "easeOut" }}
      className="text-4xl md:text-6xl font-bold mb-6 tracking-tight text-charcoal"
    >
      {title}
    </motion.h2>
    {subtitle && (
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2, duration: 1 }}
        className="text-luxury-gray max-w-2xl mx-auto text-lg font-light leading-relaxed"
      >
        {subtitle}
      </motion.p>
    )}
    <motion.div 
      initial={{ width: 0 }}
      whileInView={{ width: 100 }}
      viewport={{ once: true }}
      transition={{ delay: 0.5, duration: 1 }}
      className={`h-[2px] bg-gold mt-8 rounded-full ${centered ? "mx-auto" : "ml-0"}`}
    ></motion.div>
  </div>
);

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<"All" | "Apartment" | "Villa" | "Commercial">("All");
  const [formStatus, setFormStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [activeTour, setActiveTour] = useState<string | null>(null);

  const handleSendInquiry = async (formData?: any) => {
    setFormStatus("sending");
    try {
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData || { message: "General inquiry from CTA" }),
      });
      if (response.ok) {
        setFormStatus("success");
        setTimeout(() => setFormStatus("idle"), 5000);
      } else {
        setFormStatus("error");
        setTimeout(() => setFormStatus("idle"), 3000);
      }
    } catch (error) {
      setFormStatus("error");
      setTimeout(() => setFormStatus("idle"), 3000);
    }
  };

  const filteredProjects = activeCategory === "All" 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === activeCategory);

  const handleShare = async (project: Project) => {
    const shareData = {
      title: project.name,
      text: `Check out ${project.name} in ${project.location} by Skyline Builders!`,
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(window.location.href);
        // Subtle feedback could go here if a toast was available
      }
    } catch (err) {
      if ((err as Error).name !== 'AbortError') {
        console.error("Error sharing:", err);
      }
    }
  };

  return (
    <div className="min-h-screen bg-off-white text-charcoal selection:bg-gold/30">
      
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-off-white/90 backdrop-blur-md border-b border-gold/10 luxury-shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center">
              <span className="text-2xl font-bold tracking-tighter text-gold">SKYLINE</span>
              <span className="text-2xl font-light tracking-widest ml-1 text-charcoal">BUILDERS</span>
            </div>
            
            <div className="hidden md:flex items-center space-x-10">
              {["Home", "About", "Projects", "Services", "Contact"].map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase()}`} 
                  className="text-[10px] font-bold hover:text-gold transition-colors tracking-[0.3em] uppercase"
                >
                  {item}
                </a>
              ))}
              <button 
                onClick={() => handleSendInquiry()}
                className="px-8 py-3 bg-charcoal text-white text-[10px] font-bold tracking-[0.3em] uppercase hover:bg-gold transition-all luxury-shadow border border-charcoal hover:border-gold"
              >
                Inquire Now
              </button>
            </div>

            <div className="md:hidden flex items-center">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-charcoal">
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="md:hidden bg-white border-b border-gold/10 overflow-hidden"
              >
                <div className="px-4 pt-2 pb-6 space-y-1">
                  {["Home", "About", "Projects", "Services", "Contact"].map((item) => (
                    <a 
                      key={item} 
                      href={`#${item.toLowerCase()}`} 
                      onClick={() => setIsMenuOpen(false)}
                      className="block px-3 py-2 text-base font-medium hover:bg-off-white text-charcoal rounded-md transition-colors"
                    >
                      {item}
                    </a>
                  ))}
                </div>
              </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div 
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 10, ease: "linear" }}
          className="absolute inset-0 z-0"
        >
          <img 
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=2070" 
            alt="Modern Architecture" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/60"></div>
        </motion.div>
        
        <div className="relative z-10 text-center px-4 max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          >
            <h1 className="text-6xl md:text-9xl font-bold text-white mb-8 tracking-tighter leading-none">
              Building Your <br />
              <span className="text-gold italic font-light">Dream Spaces</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/70 mb-16 font-light tracking-[0.2em] uppercase max-w-3xl mx-auto">
              Premium real estate solutions with quality, trust, and innovation
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
              <a 
                href="#projects" 
                className="px-12 py-6 bg-gold hover:bg-accent-gold text-charcoal font-bold text-[10px] uppercase tracking-[0.4em] transition-all hover:scale-105 luxury-shadow"
              >
                View Portfolio
              </a>
              <button 
                onClick={() => handleSendInquiry()}
                className="px-12 py-6 bg-transparent hover:bg-white/10 text-white font-bold text-[10px] uppercase tracking-[0.4em] border border-white/30 transition-all hover:scale-105"
              >
                Get in Touch
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 px-4 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <h2 className="text-5xl font-bold mb-8 tracking-tighter text-charcoal leading-tight">Trusted Developers for Over <span className="text-gold">10 Years</span></h2>
            <p className="text-xl text-luxury-gray mb-10 leading-relaxed font-light">
              Skyline Builders has been at the forefront of luxury real estate and construction in Chennai. We believe in creating spaces that are not just structures, but experiences. Our commitment to quality, transparency, and innovation has made us a preferred choice for hundreds of families and businesses.
            </p>
            <div className="grid grid-cols-3 gap-10 mb-10">
              {[
                { label: "Projects Completed", value: "50+" },
                { label: "Happy Clients", value: "100+" },
                { label: "Years Experience", value: "10+" },
              ].map((stat, i) => (
                <div key={i} className="text-left">
                  <div className="text-4xl font-bold text-gold mb-2">{stat.value}</div>
                  <div className="text-[10px] uppercase tracking-[0.2em] text-luxury-gray font-bold">{stat.label}</div>
                </div>
              ))}
            </div>
            <button 
              onClick={() => handleSendInquiry()}
              className="px-8 py-4 bg-charcoal text-white text-xs font-bold tracking-widest uppercase hover:bg-gold transition-all luxury-shadow"
            >
              Learn More
            </button>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="absolute -inset-4 border border-gold/20 rounded-2xl -z-10"></div>
            <img 
              src="https://images.unsplash.com/photo-1503387762-592dee58c460?auto=format&fit=crop&q=80&w=1000" 
              alt="Construction Site" 
              className="rounded-2xl shadow-2xl luxury-border"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-10 -left-10 bg-charcoal text-white p-10 luxury-shadow hidden md:block border border-gold/20">
              <p className="text-3xl font-bold text-gold mb-1">Award Winning</p>
              <p className="text-[10px] uppercase tracking-[0.3em] opacity-60">Construction Quality 2024</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section id="projects" className="py-32 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <SectionTitle 
            title="Featured Projects" 
            subtitle="Explore our premium portfolio of residential and commercial spaces designed for modern living."
          />
          
          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-6 mb-16">
            {["All", "Apartment", "Villa", "Commercial"].map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat as any)}
                className={`px-8 py-3 rounded-none text-xs font-bold tracking-widest uppercase transition-all ${
                  activeCategory === cat 
                    ? "bg-gold text-white shadow-lg" 
                    : "bg-off-white text-luxury-gray hover:bg-gold/10"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.6 }}
                  className="group bg-white rounded-none overflow-hidden luxury-shadow transition-all luxury-border hover-lift"
                >
                  <div className="relative h-96 overflow-hidden">
                    <img 
                      src={project.image} 
                      alt={project.name} 
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-8 right-8 bg-charcoal/80 backdrop-blur-md text-white text-[10px] font-bold px-5 py-2 uppercase tracking-[0.3em]">
                      {project.category}
                    </div>
                  </div>
                  <div className="p-10">
                    <h3 className="text-2xl font-bold mb-4 text-charcoal tracking-tight">{project.name}</h3>
                    <div className="flex items-center text-luxury-gray mb-8 text-sm font-light tracking-wide">
                      <MapPin className="w-4 h-4 mr-3 text-gold" />
                      {project.location}
                    </div>
                    <div className="flex justify-between items-center pt-8 border-t border-gold/10">
                      <span className="text-gold font-bold text-xl tracking-tighter">{project.price}</span>
                      <div className="flex items-center space-x-4">
                        {project.tourUrl && (
                          <button 
                            onClick={() => setActiveTour(project.tourUrl!)}
                            className="flex items-center space-x-2 px-4 py-2 bg-gold/10 text-gold text-[10px] font-bold uppercase tracking-widest hover:bg-gold hover:text-white transition-all luxury-shadow border border-gold/20"
                          >
                            <Box className="w-3 h-3" />
                            <span>3D Tour</span>
                          </button>
                        )}
                        <button 
                          onClick={() => handleShare(project)}
                          className="p-2 rounded-full hover:bg-gold/10 transition-colors text-luxury-gray hover:text-gold"
                          title="Share Project"
                        >
                          <Share2 className="w-5 h-5" />
                        </button>
                        <button 
                          onClick={() => handleSendInquiry({ project: project.name })}
                          className="text-[10px] font-bold uppercase tracking-[0.3em] flex items-center hover:text-gold transition-colors"
                        >
                          Inquire <ChevronRight className="w-4 h-4 ml-2" />
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Amenities Section */}
      <section className="py-32 px-4 max-w-7xl mx-auto">
        <SectionTitle 
          title="World-Class Amenities" 
          subtitle="We provide high-end facilities to ensure a comfortable and luxurious lifestyle for our residents."
        />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          {AMENITIES.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 1 }}
              className="flex flex-col items-center p-12 bg-white luxury-border luxury-shadow hover-lift group"
            >
              <div className="w-24 h-24 rounded-full bg-off-white text-gold flex items-center justify-center mb-8 group-hover:bg-gold group-hover:text-white transition-all duration-700">
                {item.icon}
              </div>
              <span className="font-bold text-[10px] uppercase tracking-[0.3em] text-charcoal">{item.label}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-32 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <SectionTitle 
            title="Our Services" 
            subtitle="From initial concept to final construction, we offer a comprehensive range of real estate and building services."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SERVICES.map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 1 }}
                className="p-12 bg-off-white luxury-border luxury-shadow hover-lift group"
              >
                <div className="text-gold mb-10 group-hover:scale-110 transition-transform duration-700">{service.icon}</div>
                <h3 className="text-2xl font-bold mb-6 text-charcoal tracking-tight">{service.title}</h3>
                <p className="text-luxury-gray text-sm leading-relaxed font-light mb-10">
                  {service.desc}
                </p>
                <button 
                  onClick={() => handleSendInquiry({ service: service.title })}
                  className="text-[10px] font-bold uppercase tracking-[0.3em] text-gold hover:text-charcoal transition-colors flex items-center"
                >
                  Inquire Now <ChevronRight className="w-4 h-4 ml-2" />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-32 px-4 bg-off-white">
        <div className="max-w-7xl mx-auto">
          <SectionTitle 
            title="Client Testimonials" 
            subtitle="Hear from our satisfied clients who have found their perfect spaces with Skyline Builders."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {TESTIMONIALS.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2, duration: 1 }}
                className="p-16 bg-white luxury-border luxury-shadow relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-8 opacity-[0.03] pointer-events-none">
                  <Star className="w-40 h-40 text-gold fill-gold" />
                </div>
                <div className="flex mb-10">
                  {[...Array(t.stars)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-gold fill-gold mr-1" />
                  ))}
                </div>
                <p className="text-2xl font-light italic mb-12 text-charcoal leading-relaxed relative z-10">
                  "{t.text}"
                </p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-bold text-xl tracking-tight uppercase">{t.name}</p>
                    <p className="text-[10px] text-gold font-bold tracking-[0.3em] uppercase mt-2">{t.role}</p>
                  </div>
                  <div className="w-16 h-[1px] bg-gold/30"></div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 px-4 bg-off-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
            >
              <h2 className="text-5xl font-bold mb-10 tracking-tighter text-charcoal">Get in <span className="text-gold">Touch</span></h2>
              <p className="text-xl text-luxury-gray mb-16 leading-relaxed font-light">
                Have a project in mind or looking for your dream home? Our team is here to help you every step of the way.
              </p>
              
              <div className="space-y-12">
                <div className="flex items-start group">
                  <div className="w-14 h-14 rounded-full bg-white text-gold flex items-center justify-center mr-6 shrink-0 luxury-shadow group-hover:bg-gold group-hover:text-white transition-all duration-500">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-bold mb-2 uppercase tracking-widest text-xs text-gold">Office Address</p>
                    <p className="text-charcoal text-lg font-light">123 Skyline Tower, OMR Road, Chennai, India</p>
                  </div>
                </div>
                <div className="flex items-start group">
                  <div className="w-14 h-14 rounded-full bg-white text-gold flex items-center justify-center mr-6 shrink-0 luxury-shadow group-hover:bg-gold group-hover:text-white transition-all duration-500">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-bold mb-2 uppercase tracking-widest text-xs text-gold">Phone Number</p>
                    <p className="text-charcoal text-lg font-light">+91 98765 43210</p>
                  </div>
                </div>
                <div className="flex items-start group">
                  <div className="w-14 h-14 rounded-full bg-white text-gold flex items-center justify-center mr-6 shrink-0 luxury-shadow group-hover:bg-gold group-hover:text-white transition-all duration-500">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-bold mb-2 uppercase tracking-widest text-xs text-gold">Email Address</p>
                    <p className="text-charcoal text-lg font-light">info@skylinebuilders.com</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="bg-white p-16 rounded-none luxury-shadow luxury-border"
            >
              <form className="space-y-10" onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.currentTarget);
                handleSendInquiry(Object.fromEntries(formData));
              }}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-[0.3em] mb-4 text-luxury-gray">Full Name</label>
                    <input 
                      name="name"
                      type="text" 
                      required
                      className="w-full px-0 py-4 bg-transparent border-b border-gold/20 focus:border-gold outline-none transition-all font-light text-charcoal text-lg"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-[0.3em] mb-4 text-luxury-gray">Phone Number</label>
                    <input 
                      name="phone"
                      type="tel" 
                      required
                      className="w-full px-0 py-4 bg-transparent border-b border-gold/20 focus:border-gold outline-none transition-all font-light text-charcoal text-lg"
                      placeholder="+91 00000 00000"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-[0.3em] mb-4 text-luxury-gray">Budget Range</label>
                    <select name="budget" className="w-full px-0 py-4 bg-transparent border-b border-gold/20 focus:border-gold outline-none transition-all font-light text-charcoal appearance-none text-lg">
                      <option>₹40L - ₹80L</option>
                      <option>₹80L - ₹1.5Cr</option>
                      <option>₹1.5Cr - ₹3Cr</option>
                      <option>Above ₹3Cr</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-[0.3em] mb-4 text-luxury-gray">Requirement</label>
                    <select name="requirement" className="w-full px-0 py-4 bg-transparent border-b border-gold/20 focus:border-gold outline-none transition-all font-light text-charcoal appearance-none text-lg">
                      <option>Apartment</option>
                      <option>Villa</option>
                      <option>Commercial Space</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-[0.3em] mb-4 text-luxury-gray">Message (Optional)</label>
                  <textarea 
                    name="message"
                    rows={4}
                    className="w-full px-0 py-4 bg-transparent border-b border-gold/20 focus:border-gold outline-none transition-all font-light text-charcoal resize-none text-lg"
                    placeholder="Tell us more about your requirements..."
                  ></textarea>
                </div>
                <button 
                  disabled={formStatus === "sending"}
                  className="w-full py-6 bg-charcoal text-white font-bold text-[10px] uppercase tracking-[0.4em] transition-all hover:bg-gold disabled:opacity-50 flex items-center justify-center space-x-4 luxury-shadow"
                >
                  {formStatus === "sending" ? "Processing..." : formStatus === "success" ? "Inquiry Sent" : "Request a Quote"}
                  {formStatus === "idle" && <Send className="w-4 h-4" />}
                </button>
                {formStatus === "success" && (
                  <motion.p 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center text-gold text-xs font-bold uppercase tracking-widest mt-6"
                  >
                    Thank you! We'll contact you shortly.
                  </motion.p>
                )}
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-24 px-4 bg-charcoal text-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
            <div className="col-span-1 lg:col-span-1">
              <div className="flex items-center mb-10">
                <span className="text-3xl font-bold tracking-tighter text-gold">SKYLINE</span>
                <span className="text-3xl font-light tracking-widest ml-1 text-white">BUILDERS</span>
              </div>
              <p className="text-white/60 text-sm leading-relaxed mb-10 font-light">
                Redefining the landscape of luxury living and commercial excellence in Chennai. Quality, trust, and innovation in every brick.
              </p>
              <div className="flex space-x-6">
                {[Instagram, Facebook, Twitter, Linkedin].map((Icon, i) => (
                  <a key={i} href="#" className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center hover:bg-gold transition-all duration-300">
                    <Icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="font-bold mb-10 uppercase tracking-[0.3em] text-[10px] text-gold">Quick Links</h4>
              <ul className="space-y-6 text-white/60 text-xs font-bold uppercase tracking-widest">
                {["Home", "About Us", "Our Projects", "Services", "Contact"].map((link) => (
                  <li key={link}><a href="#" className="hover:text-gold transition-colors">{link}</a></li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-10 uppercase tracking-[0.3em] text-[10px] text-gold">Properties</h4>
              <ul className="space-y-6 text-white/60 text-xs font-bold uppercase tracking-widest">
                {["Apartments", "Luxury Villas", "Commercial Hubs", "Ongoing Projects", "Completed Projects"].map((link) => (
                  <li key={link}><a href="#" className="hover:text-gold transition-colors">{link}</a></li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-10 uppercase tracking-[0.3em] text-[10px] text-gold">Newsletter</h4>
              <p className="text-white/60 text-sm mb-8 font-light">Subscribe to get latest updates on new projects and offers.</p>
              <div className="flex border-b border-white/20 pb-2">
                <input 
                  type="email" 
                  placeholder="Email Address" 
                  className="bg-transparent border-none px-0 py-2 outline-none w-full text-sm font-light"
                />
                <button className="text-gold font-bold uppercase tracking-widest text-[10px] hover:text-white transition-colors">
                  Join
                </button>
              </div>
            </div>
          </div>
          
          <div className="pt-12 border-t border-white/10 text-center text-white/30 text-[10px] uppercase tracking-[0.4em]">
            <p>© 2026 Skyline Builders. All Rights Reserved. Designed for Luxury.</p>
          </div>
        </div>
      </footer>

      {/* Virtual Tour Modal */}
      <AnimatePresence>
        {activeTour && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10 bg-black/90 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-6xl aspect-video bg-charcoal luxury-shadow luxury-border overflow-hidden"
            >
              <button 
                onClick={() => setActiveTour(null)}
                className="absolute top-4 right-4 z-10 p-2 bg-black/50 text-white hover:bg-gold transition-colors rounded-full"
              >
                <X className="w-6 h-6" />
              </button>
              <iframe 
                src={activeTour}
                className="w-full h-full border-none"
                allowFullScreen
                allow="xr-spatial-tracking"
              ></iframe>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
