/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from "motion/react";
import { 
  Globe, 
  TrendingUp, 
  Mail, 
  Share2, 
  ArrowRight, 
  Menu,
  X,
  ChevronRight,
  Send,
  ArrowLeft,
  Camera,
  Video,
  Palette,
  Search
} from "lucide-react";
import React, { useState, useEffect } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import emailjs from '@emailjs/browser';
import { SilkBackground } from "./components/ui/silk-background-animation";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const LOGO_URL = "https://i.ibb.co/8ncbYdgk/BARKERDIGITALLOGO2.png";

// EmailJS Configuration
const EMAILJS_SERVICE_ID = "service_d8618zn";
const EMAILJS_TEMPLATE_ID = "template_i91tn34";
const EMAILJS_PUBLIC_KEY = "InEbaMpbzoTsL8cGU"; // Replace with your actual public key from EmailJS

const SERVICES = [
  {
    title: "Website Remake & Full Build",
    description: "We craft high-performance, conversion-optimized websites that don't just look good—they sell.",
    icon: Globe,
    color: "bg-zinc-200 text-white",
  },
  {
    title: "Paid Advertising",
    description: "Data-driven Meta and Google ad campaigns designed to maximize ROI and scale your business.",
    icon: TrendingUp,
    color: "bg-zinc-200 text-white",
  },
  {
    title: "Email Marketing",
    description: "Automate your outreach with high-converting campaigns that turn subscribers into loyal customers.",
    icon: Mail,
    color: "bg-zinc-200 text-white",
  },
  {
    title: "Social Media Creation",
    description: "Scroll-stopping content — from strategy and scripting to design, scheduling and community management.",
    icon: Share2,
    color: "bg-zinc-200 text-white",
  },
  {
    title: "Photography & Videography",
    description: "Professional photo and video production including ground and aerial coverage to showcase your brand at its best.",
    icon: Camera,
    color: "bg-zinc-200 text-white",
  },
  {
    title: "Brand & Creative",
    description: "Visual identity, packaging design, and creative direction that makes your brand impossible to ignore.",
    icon: Palette,
    color: "bg-zinc-200 text-white",
  },
];

const BRANDS = [
  "https://i.ibb.co/wZSB0tbZ/Screenshot-2026-02-20-234129.png",
  "https://i.ibb.co/C512ctR8/Watsonian-Hockey-Club-logo.png",
  "https://i.ibb.co/5VKbPgP/Whats-App-Image-2025-12-09-at-10-14-46.jpg",
  "https://i.ibb.co/Kp34j9dC/download.jpg",
  "https://i.ibb.co/1JfRkxVr/footforwardlogo.webp",
  "https://i.ibb.co/QFmQnBwy/image-removebg-preview-1.png",
];

type Page = 'home' | 'services' | 'process' | 'contact' | 'onboarding';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Initialize EmailJS
  useEffect(() => {
    emailjs.init(EMAILJS_PUBLIC_KEY);
  }, []);

  const navigate = (page: Page) => {
    setCurrentPage(page);
    setIsMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen selection:bg-black/40 backdrop-blur-md selection:text-white bg-transparent text-white">
      <SilkBackground />
      {/* Navigation */}
      <nav className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
        scrolled || currentPage !== 'home' ? "bg-black/60 backdrop-blur-xl backdrop-blur-lg border-b border-white/10 py-3" : "bg-transparent"
      )}>
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <button onClick={() => navigate('home')} className="flex items-center gap-2 group">
            <img src={LOGO_URL} alt="Barker Digital" className="h-14 w-auto transition-transform group-hover:scale-105 invert brightness-0" />
          </button>

          <div className="hidden md:flex items-center gap-10">
            {[
              { label: "Home", page: 'home' as Page },
              { label: "Services", page: 'services' as Page },
              { label: "Process", page: 'process' as Page },
              { label: "Contact", page: 'contact' as Page }
            ].map((item) => (
              <button 
                key={item.label} 
                onClick={() => navigate(item.page)}
                className={cn(
                  "text-sm font-semibold transition-colors",
                  currentPage === item.page ? "text-white" : "text-white/60 hover:text-white"
                )}
              >
                {item.label}
              </button>
            ))}
            <button 
              onClick={() => navigate('onboarding')}
              className="px-6 py-3 rounded-full text-sm font-bold transition-all active:scale-95 text-white"
              style={{ background: '#C41E3A' }}
            >
              Get in touch
            </button>
          </div>

          <button 
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 z-40 bg-black/40 backdrop-blur-md pt-24 px-8 md:hidden"
          >
            <div className="flex flex-col gap-8">
              {[
                { label: "Home", page: 'home' as Page },
                { label: "Services", page: 'services' as Page },
                { label: "Process", page: 'process' as Page },
                { label: "Contact", page: 'contact' as Page }
              ].map((item) => (
                <button 
                  key={item.label} 
                  onClick={() => navigate(item.page)}
                  className="text-3xl font-display font-bold text-left"
                >
                  {item.label}
                </button>
              ))}
              <button 
                onClick={() => navigate('onboarding')}
                className="w-full py-5 rounded-2xl text-xl font-bold mt-4 text-white"
                style={{ background: '#C41E3A' }}
              >
                Get in touch
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="pt-20">
        <AnimatePresence mode="wait">
          {currentPage === 'home' && <HomeView navigate={navigate} />}
          {currentPage === 'services' && <ServicesView />}
          {currentPage === 'process' && <ProcessView />}
          {currentPage === 'contact' && <ContactView />}
          {currentPage === 'onboarding' && <OnboardingView navigate={navigate} />}
        </AnimatePresence>
      </main>

      {/* Brands Marquee (Always visible except onboarding) */}
      {currentPage !== 'onboarding' && (
        <section className="py-16 border-t border-white/10 overflow-hidden bg-black/40 backdrop-blur-md">
          <div className="max-w-7xl mx-auto px-6 mb-10 text-center">
            <p className="text-[10px] font-bold tracking-[0.3em] text-white/40 uppercase">Brands we've partnered with</p>
          </div>
          <div className="relative flex overflow-x-hidden">
            <div className="animate-marquee whitespace-nowrap flex items-center gap-24 py-4">
              {[...BRANDS, ...BRANDS].map((brand, idx) => (
                <div key={idx} className="flex-shrink-0 h-12 w-48 grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all duration-700 flex items-center justify-center">
                  <img 
                    src={brand} 
                    alt="Partner logo" 
                    className="h-full w-auto object-contain"
                    referrerPolicy="no-referrer"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="py-16 bg-black/40 backdrop-blur-md border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-10">
            <button onClick={() => navigate('home')} className="flex items-center gap-2">
              <img src={LOGO_URL} alt="Barker Digital" className="h-10 w-auto invert brightness-0" />
            </button>
            
            <div className="flex gap-10 text-xs font-bold uppercase tracking-widest text-white/50">
              <button onClick={() => navigate('services')} className="hover:text-white transition-colors">Services</button>
              <button onClick={() => navigate('process')} className="hover:text-white transition-colors">Process</button>
              <button onClick={() => navigate('contact')} className="hover:text-white transition-colors">Contact</button>
            </div>
            
            <p className="text-xs font-medium text-white/40">
              © {new Date().getFullYear()} Barker Digital.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function HomeView({ navigate }: { navigate: (p: Page) => void }) {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pb-20"
    >
      <section className="relative pt-20 pb-20 md:pt-32 md:pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center">
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-6xl md:text-9xl font-display font-extrabold tracking-tight leading-[0.9] mb-10"
            >
              Growth is <br />
              <span className="italic" style={{ color: 'rgba(196, 30, 58, 0.4)' }}>Engineered</span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="max-w-2xl mx-auto text-lg md:text-xl text-white/60 mb-14 font-medium"
            >
              Barker Digital is a full-service digital marketing powerhouse. We combine high-end design with growth strategies to scale your brand.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-5"
            >
              <button 
                onClick={() => navigate('onboarding')}
                className="w-full sm:w-auto px-10 py-5 rounded-full text-lg font-bold transition-all flex items-center justify-center gap-3 group text-white"
                style={{ background: '#C41E3A' }}
              >
                Get in touch
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button 
                onClick={() => navigate('services')}
                className="w-full sm:w-auto border border-white/20 px-10 py-5 rounded-full text-lg font-bold hover:bg-black/5 transition-all"
              >
                Our Services
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Quick Services Preview */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service, idx) => (
              <div key={service.title} className="group p-10 rounded-[2rem] bg-black/40 backdrop-blur-md border border-white/10 hover:border-white/20 hover:shadow-xl transition-all duration-500" style={{ borderColor: idx === 0 ? 'rgba(196, 30, 58, 0.15)' : undefined }}>
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-8" style={{ background: idx % 3 === 0 ? 'rgba(196, 30, 58, 0.1)' : 'rgba(255,255,255,0.05)' }}>
                  <service.icon className="w-6 h-6" style={{ color: idx % 3 === 0 ? '#C41E3A' : 'white' }} />
                </div>
                <h4 className="text-xl font-bold mb-4">{service.title}</h4>
                <p className="text-white/50 text-sm leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  );
}

function ServicesView() {
  const serviceDetails = [
    {
      title: "Website Remake & Full Build",
      description: "We craft high-performance, conversion-optimized websites that don't just look good—they sell.",
      icon: Globe,
      price: "From £500",
      bullets: ["Mobile and Desktop based design", "CTA-led booking flow", "Testimonials & social proof", "Email sign-up integration"]
    },
    {
      title: "Paid Advertising",
      description: "Data-driven Meta and Google ad campaigns designed to maximize ROI and scale your business.",
      icon: TrendingUp,
      bullets: ["Full ad creative design", "3-month testing phase", "Fortnightly analytics reports", "Budget optimisation & scaling"]
    },
    {
      title: "Email Marketing",
      description: "Automate your outreach with high-converting campaigns that turn subscribers into loyal customers.",
      icon: Mail,
      bullets: ["Mailchimp setup & management", "3+ unique campaigns per month", "Database building & segmentation", "Campaign review before send"]
    },
    {
      title: "Social Media Creation",
      description: "Scroll-stopping content — from strategy and scripting to design, scheduling and community management.",
      icon: Share2,
      bullets: ["Algorithm-relevant creatives", "Platform-specific strategy", "Content calendars & scheduling", "Community management & engagement"]
    },
    {
      title: "Photography & Videography",
      description: "Professional photo and video production including ground and aerial coverage to showcase your brand at its best.",
      icon: Camera,
      bullets: ["Product & lifestyle photography", "Promo & social video content", "Ground and aerial footage", "Post-production & editing"]
    },
    {
      title: "Brand & Creative",
      description: "Visual identity, packaging design, and creative direction that makes your brand impossible to ignore.",
      icon: Palette,
      bullets: ["Logo & visual identity", "Packaging & print design", "Brand guidelines & tone of voice", "Creative direction & consulting"]
    },
    {
      title: "SEO & Analytics",
      description: "Get found, get tracked, get results. Technical SEO, search strategy, and analytics setup so you know exactly what's working.",
      icon: Search,
      bullets: ["Technical SEO audits & fixes", "Google Analytics & Tag Manager setup", "Keyword research & on-page optimisation", "Monthly performance reporting"]
    },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="py-20 max-w-7xl mx-auto px-6"
    >
      <div className="mb-20">
        <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tight mb-6">Services</h1>
        <p className="text-xl text-white/60 max-w-2xl">Tailored solutions for modern brands looking to dominate the digital landscape.</p>
      </div>

      <div className="grid grid-cols-1 gap-12">
        {serviceDetails.map((service, idx) => (
          <div key={service.title} className="group flex flex-col md:flex-row gap-12 p-12 rounded-[3rem] bg-black/40 backdrop-blur-md border border-white/10 hover:border-white/30 transition-all">
            <div className="md:w-1/3">
              <div className="w-20 h-20 rounded-3xl flex items-center justify-center mb-8" style={{ background: idx % 2 === 0 ? 'rgba(196, 30, 58, 0.1)' : 'rgba(255,255,255,0.05)' }}>
                <service.icon className="w-10 h-10" style={{ color: idx % 2 === 0 ? '#C41E3A' : 'white' }} />
              </div>
              <h2 className="text-3xl font-bold mb-4">{service.title}</h2>
              {'price' in service && service.price && (
                <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold tracking-wide" style={{ background: 'rgba(196, 30, 58, 0.15)', color: '#C41E3A' }}>{service.price}</span>
              )}
            </div>
            <div className="md:w-2/3 flex flex-col justify-center">
              <p className="text-xl text-white/60 leading-relaxed mb-8">{service.description}</p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {service.bullets.map(item => (
                  <li key={item} className="flex items-center gap-3 text-sm font-bold text-white/50">
                    <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#C41E3A' }} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

function ProcessView() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="py-20 max-w-7xl mx-auto px-6"
    >
      <div className="mb-20">
        <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tight mb-6">Our Process</h1>
        <p className="text-xl text-white/60 max-w-2xl">A systematic approach to growth that removes the guesswork from marketing.</p>
      </div>

      <div className="space-y-24">
        {[
          { 
            step: "01", 
            title: "Audit & Strategy", 
            desc: "We start by reviewing your current digital presence — your website, audience, and competitors — to map out a custom growth plan tailored to your goals and budget.",
            details: ["Competitor Research", "Website Review", "Audience Analysis", "Custom Growth Plan"]
          },
          { 
            step: "02", 
            title: "Build & Launch", 
            desc: "From refreshing your website with a mobile-first booking flow, to setting up Mailchimp and designing your first ad creatives — we handle the full build before anything goes live.",
            details: ["Website Build", "Mailchimp Setup", "Ad Creative Design", "Client Sign-Off"]
          },
          { 
            step: "03", 
            title: "Run & Optimise", 
            desc: "Once live, we run your campaigns, send your emails, and report back every fortnight on what's working. After 3 months we review everything together and double down on what performs.",
            details: ["Campaign Management", "Fortnightly Reports", "3-Month Review", "Budget Reallocation"]
          }
        ].map((item) => (
          <div key={item.step} className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
            <div className="text-[12rem] font-display font-black text-white/5 leading-none select-none">
              {item.step}
            </div>
            <div className="pt-10">
              <h2 className="text-4xl font-bold mb-6">{item.title}</h2>
              <p className="text-xl text-white/60 leading-relaxed mb-10">{item.desc}</p>
              <div className="flex flex-wrap gap-3">
                {item.details.map(detail => (
                  <span key={detail} className="px-5 py-2 rounded-full bg-white/5 text-sm font-bold text-white/80">
                    {detail}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

function ContactView() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: `${formData.firstName} ${formData.lastName}`,
          first_name: formData.firstName,
          last_name: formData.lastName,
          from_email: formData.email,
          message: formData.message,
          form_type: 'contact'
        }
      );

      setSubmitStatus('success');
      setFormData({ firstName: '', lastName: '', email: '', message: '' });
      
      setTimeout(() => {
        setSubmitStatus('idle');
      }, 5000);
    } catch (error) {
      console.error('Email send error:', error);
      setSubmitStatus('error');
      
      setTimeout(() => {
        setSubmitStatus('idle');
      }, 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="py-20 max-w-7xl mx-auto px-6"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
        <div>
          <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tight mb-8">Get in touch</h1>
          <p className="text-xl text-white/60 mb-12">Have a specific question or just want to say hello? We're here to help.</p>
          
          <div className="space-y-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-white/40 mb-2">Email</p>
              <p className="text-2xl font-bold">zach@barkerdigital.co.uk
              </p>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-white/40 mb-2">Social</p>
              <div className="flex gap-6">
                <a href="#" className="text-lg font-bold hover:underline">Instagram</a>
                <a href="#" className="text-lg font-bold hover:underline">LinkedIn</a>
                <a href="#" className="text-lg font-bold hover:underline">Twitter</a>
              </div>
            </div>
          </div>
        </div>
        
        <div className="bg-black/40 backdrop-blur-md p-12 rounded-[3rem] border border-white/10">
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-white/50">First Name</label>
                <input 
                  type="text" 
                  required
                  value={formData.firstName}
                  onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                  className="w-full bg-white/5 border-none rounded-2xl p-4 focus:ring-2 focus:ring-white transition-all" 
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-white/50">Last Name</label>
                <input 
                  type="text" 
                  required
                  value={formData.lastName}
                  onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                  className="w-full bg-white/5 border-none rounded-2xl p-4 focus:ring-2 focus:ring-white transition-all" 
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-white/50">Email Address</label>
              <input 
                type="email" 
                required
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full bg-white/5 border-none rounded-2xl p-4 focus:ring-2 focus:ring-white transition-all" 
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-white/50">Message</label>
              <textarea 
                rows={4} 
                required
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                className="w-full bg-white/5 border-none rounded-2xl p-4 focus:ring-2 focus:ring-white transition-all resize-none" 
              />
            </div>
            
            {submitStatus === 'success' && (
              <div className="p-4 bg-green-50 border border-green-200 rounded-2xl text-green-800 text-sm font-medium">
                ✓ Message sent successfully! We'll get back to you soon.
              </div>
            )}
            
            {submitStatus === 'error' && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-2xl text-red-800 text-sm font-medium">
                ✗ Failed to send message. Please try again or email us directly.
              </div>
            )}
            
            <button 
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-white text-black font-extrabold hover:bg-white/90 py-5 rounded-2xl font-bold hover:bg-zinc-200 transition-all flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Sending...' : 'Send Message'}
              {!isSubmitting && <Send className="w-5 h-5" />}
            </button>
          </form>
        </div>
      </div>
    </motion.div>
  );
}

function OnboardingView({ navigate }: { navigate: (p: Page) => void }) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    website: '',
    budget: '',
    goals: [] as string[]
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'error'>('idle');

  const handleGoalToggle = (goal: string) => {
    setFormData(prev => ({
      ...prev,
      goals: prev.goals.includes(goal) 
        ? prev.goals.filter(g => g !== goal)
        : [...prev.goals, goal]
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: formData.name,
          from_email: formData.email,
          website: formData.website,
          budget: formData.budget,
          goals: formData.goals.join(', '),
          form_type: 'onboarding'
        }
      );

      setIsSubmitted(true);
    } catch (error) {
      console.error('Email send error:', error);
      setSubmitStatus('error');
      
      setTimeout(() => {
        setSubmitStatus('idle');
      }, 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="min-h-[70vh] flex flex-col items-center justify-center text-center px-6"
      >
        <div className="w-24 h-24 rounded-full bg-white/5 flex items-center justify-center mb-8">
          <Send className="w-10 h-10 text-white" />
        </div>
        <h2 className="text-4xl font-display font-bold mb-4">Application Received</h2>
        <p className="text-xl text-white/60 max-w-md mb-10">We've received your details. Our team will review your application and get back to you within 24 hours.</p>
        <button 
          onClick={() => navigate('home')}
          className="bg-white text-black font-extrabold hover:bg-white/90 px-10 py-5 rounded-full font-bold hover:bg-zinc-200 transition-all"
        >
          Back to Home
        </button>
      </motion.div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="max-w-3xl mx-auto px-6 py-10"
    >
      <button 
        onClick={() => navigate('home')}
        className="flex items-center gap-2 text-white/50 hover:text-white transition-colors mb-12 font-bold text-sm uppercase tracking-widest"
      >
        <ArrowLeft className="w-4 h-4" />
        Cancel
      </button>

      <div className="mb-12">
        <div className="flex gap-2 mb-6">
          {[1, 2, 3].map(s => (
            <div key={s} className={cn("h-1.5 flex-1 rounded-full transition-all duration-500", s <= step ? "bg-white" : "bg-white/10")} style={s <= step ? { background: '#C41E3A' } : undefined} />
          ))}
        </div>
        <h1 className="text-4xl font-display font-bold mb-2">Let's get started</h1>
        <p className="text-white/50 font-medium">Tell us a bit about your brand and goals.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-10">
        {step === 1 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-white/50">Full Name</label>
              <input 
                required
                type="text" 
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
                className="w-full bg-black/40 backdrop-blur-md border border-white/10 rounded-2xl p-5 text-lg focus:ring-2 focus:ring-white transition-all outline-none" 
                placeholder="John Doe"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-white/50">Work Email</label>
              <input 
                required
                type="email" 
                value={formData.email}
                onChange={e => setFormData({...formData, email: e.target.value})}
                className="w-full bg-black/40 backdrop-blur-md border border-white/10 rounded-2xl p-5 text-lg focus:ring-2 focus:ring-white transition-all outline-none" 
                placeholder="john@company.com"
              />
            </div>
            <button 
              type="button"
              onClick={() => step < 3 && setStep(2)}
              className="w-full bg-white text-black font-extrabold hover:bg-white/90 py-5 rounded-2xl font-bold hover:bg-zinc-200 transition-all flex items-center justify-center gap-3"
            >
              Continue
              <ArrowRight className="w-5 h-5" />
            </button>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
            <div className="space-y-4">
              <label className="text-xs font-bold uppercase tracking-widest text-white/50">What are your main goals?</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {["Website Remake", "Paid Ads", "Email Marketing", "Social Media Creation", "Photography & Video", "Brand & Creative", "SEO & Analytics", "Full Scale Growth"].map(goal => (
                  <button
                    key={goal}
                    type="button"
                    onClick={() => handleGoalToggle(goal)}
                    className={cn(
                      "p-5 rounded-2xl border text-left font-bold transition-all",
                      formData.goals.includes(goal) ? "text-white border-white/40" : "bg-black/40 backdrop-blur-md border-white/10 hover:border-white/30"
                    )}
                    style={formData.goals.includes(goal) ? { background: '#C41E3A', borderColor: '#C41E3A' } : undefined}
                  >
                    {goal}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex gap-4">
              <button 
                type="button"
                onClick={() => setStep(1)}
                className="flex-1 border border-white/20 py-5 rounded-2xl font-bold hover:bg-black/5 transition-all"
              >
                Back
              </button>
              <button 
                type="button"
                onClick={() => setStep(3)}
                className="flex-[2] bg-white text-black font-extrabold hover:bg-white/90 py-5 rounded-2xl font-bold hover:bg-zinc-200 transition-all"
              >
                Continue
              </button>
            </div>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-white/50">Website URL</label>
              <input 
                type="url" 
                value={formData.website}
                onChange={e => setFormData({...formData, website: e.target.value})}
                className="w-full bg-black/40 backdrop-blur-md border border-white/10 rounded-2xl p-5 text-lg focus:ring-2 focus:ring-white transition-all outline-none" 
                placeholder="https://yourbrand.com"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-white/50">Monthly Marketing Budget</label>
              <select 
                value={formData.budget}
                onChange={e => setFormData({...formData, budget: e.target.value})}
                className="w-full bg-black/40 backdrop-blur-md border border-white/10 rounded-2xl p-5 text-lg focus:ring-2 focus:ring-white transition-all outline-none appearance-none"
              >
                <option value="">Select a range</option>
                <option value="£100 - £500">£100 - £500</option>
                <option value="£500 - £1,000">£500 - £1,000</option>
                <option value="£1,000 - £3,000">£1,000 - £3,000</option>
                <option value="£3,000 - £5,000">£3,000 - £5,000</option>
                <option value="£5,000+">£5,000+</option>
              </select>
            </div>
            
            {submitStatus === 'error' && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-2xl text-red-800 text-sm font-medium">
                ✗ Failed to submit application. Please try again or contact us directly.
              </div>
            )}
            
            <div className="flex gap-4">
              <button 
                type="button"
                onClick={() => setStep(2)}
                disabled={isSubmitting}
                className="flex-1 border border-white/20 py-5 rounded-2xl font-bold hover:bg-black/5 transition-all disabled:opacity-50"
              >
                Back
              </button>
              <button 
                type="submit"
                disabled={isSubmitting}
                className="flex-[2] bg-white text-black font-extrabold hover:bg-white/90 py-5 rounded-2xl font-bold hover:bg-zinc-200 transition-all flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Submitting...' : 'Submit Application'}
                {!isSubmitting && <Send className="w-5 h-5" />}
              </button>
            </div>
          </motion.div>
        )}
      </form>
    </motion.div>
  );
}
