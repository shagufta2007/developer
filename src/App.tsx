import { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from 'motion/react';
import { 
  ArrowRight, 
  Code, 
  Smartphone, 
  ShoppingBag, 
  Zap, 
  Globe, 
  Shield, 
  Mail, 
  ArrowUpRight,
  ChevronRight,
  TrendingUp,
  Clock,
  Layers,
  Linkedin,
  Facebook,
  AtSign,
  Twitter,
  Instagram,
  MessageSquare,
  X,
  Send,
  Loader2
} from 'lucide-react';
import { cn } from './lib/utils';

// --- Components ---

const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('button, a, .interactive')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseover', onMouseOver);
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseover', onMouseOver);
    };
  }, []);

  return (
    <motion.div
      className="custom-cursor hidden md:block"
      animate={{
        x: position.x - 10,
        y: position.y - 10,
        scale: isHovering ? 2.5 : 1,
        backgroundColor: isHovering ? 'rgba(0, 255, 0, 0.5)' : 'rgba(0, 255, 0, 1)',
      }}
      transition={{ type: 'spring', damping: 20, stiffness: 250, mass: 0.5 }}
    />
  );
};

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={cn(
      "fixed top-0 left-0 w-full z-50 transition-all duration-300 px-6 py-4",
      isScrolled ? "bg-black/60 backdrop-blur-md border-b border-white/10" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <a href="#" className="text-2xl font-display font-bold tracking-tighter text-white hover:text-neon-green transition-colors">
         PSR DEVELOPER<span className="text-neon-green">.</span>
        </a>
        <div className="hidden md:flex gap-8 text-sm font-medium uppercase tracking-widest text-white/70">
          <a href="#services" className="hover:text-neon-green transition-colors">Services</a>
          <a href="#work" className="hover:text-neon-green transition-colors">Work</a>
          <a href="#process" className="hover:text-neon-green transition-colors">Process</a>
          <a href="#contact" className="hover:text-neon-green transition-colors">Contact</a>
        </div>
        <a href="#contact" className="px-5 py-2 glass rounded-full text-xs font-bold uppercase tracking-widest hover:bg-neon-green hover:text-black transition-all">
          Let's talk
        </a>
      </div>
    </nav>
  );
};

const TypewriterHero = () => {
  const phrases = [
    "I Build Online Businesses That Make Money.",
    "I Craft High-Performance Digital Experiences.",
    "I Turn Your Vision Into Profitable Solutions."
  ];
  const [index, setIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => {
      const currentPhrase = phrases[index];
      if (!isDeleting) {
        setDisplayText(currentPhrase.substring(0, displayText.length + 1));
        if (displayText.length === currentPhrase.length) {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        setDisplayText(currentPhrase.substring(0, displayText.length - 1));
        if (displayText.length === 0) {
          setIsDeleting(false);
          setIndex((prev) => (prev + 1) % phrases.length);
        }
      }
    }, isDeleting ? 30 : 70);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, index]);

  return (
    <div className="min-h-[1.2em]">
      <span className="text-neon-green">{displayText}</span>
      <span className="animate-pulse bg-neon-green ml-1 w-2 h-8 inline-block align-middle" />
    </div>
  );
};

const AnimatedBackground = () => (
  <div className="absolute inset-0 overflow-hidden -z-10 bg-dark-bg">
    <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-green/10 rounded-full blur-[120px] animate-pulse" />
    <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-purple/10 rounded-full blur-[120px] animate-pulse delay-1000" />
    <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-50 contrast-150" />
  </div>
);

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'ai', text: string }[]>([
    { role: 'ai', text: "Hello! I'm your AI assistant. How can I help you build your next profitable website today?" }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const aiRef = useRef<any>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;
    
    const userMsg = input;
    setInput("");
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsTyping(true);

    try {
      if (!aiRef.current) {
        const { GoogleGenAI } = await import("@google/genai");
        const apiKey = process.env.GEMINI_API_KEY;
        
        if (!apiKey || apiKey === "undefined" || apiKey === "null") {
          throw new Error("API Key is missing or invalid");
        }
        
        aiRef.current = new GoogleGenAI({ apiKey });
      }
      const ai = aiRef.current;

      const chatHistory = messages.map(m => `${m.role === 'user' ? 'User' : 'Assistant'}: ${m.text}`).join('\n');
      const prompt = `
        You are the personal AI Concierge for a high-end web developer named "Developer". 
        Your context:
        - Services: E-Commerce, Business Websites, UI/UX, Optimization.
        - Style: High-end, conversion-focused, storytelling.
        - Contact Number: +923337044053
        
        Guidelines:
        - Be professional, sharp, and encouraging.
        - Answer technical questions briefly.
        - Your main goal is to convert visitors into clients.
        - If the user shares a project idea, summarize it and suggest moving to WhatsApp for a strategy call.
        - Do not mention you are an AI unless asked.
        
        Recent History:
        ${chatHistory}
        
        User: ${userMsg}
        Assistant:`;

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
      });

      const aiText = response.text || "I'm having a bit of a connection issue. Feel free to message me on WhatsApp directly!";
      setMessages(prev => [...prev, { role: 'ai', text: aiText }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'ai', text: "I'm currently busy processing requests. You can click the 'Direct WhatsApp' button below to talk to me instantly!" }]);
    } finally {
      setIsTyping(false);
    }
  };

  const handoffToWhatsApp = () => {
    const summary = messages.map(m => `${m.role.toUpperCase()}: ${m.text}`).join('\n');
    const encoded = encodeURIComponent(`Hi! Here's our AI chat summary:\n\n${summary}`);
    window.open(`https://wa.me/923337044053?text=${encoded}`, '_blank');
  };

  return (
    <>
      <div className="fixed bottom-10 right-10 z-[80]">
        {!isOpen && (
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsOpen(true)}
            className="w-16 h-16 bg-neon-green rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(0,255,0,0.3)] group"
          >
            <MessageSquare className="w-8 h-8 text-black group-hover:rotate-12 transition-transform" />
          </motion.button>
        )}
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 50 }}
            className="fixed bottom-10 right-10 z-[80] w-[350px] md:w-[400px] h-[500px] glass rounded-3xl overflow-hidden shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="p-5 border-b border-white/10 flex justify-between items-center bg-white/5">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-neon-green rounded-full animate-pulse" />
                <span className="font-display font-bold text-sm tracking-widest uppercase">AI Assistant</span>
              </div>
              <button onClick={() => setIsOpen(false)} className="hover:text-neon-green">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-4 scroll-smooth">
              {messages.map((m, i) => (
                <div key={i} className={cn("flex", m.role === 'user' ? "justify-end" : "justify-start")}>
                  <div className={cn(
                    "max-w-[80%] p-3 rounded-2xl text-sm leading-relaxed",
                    m.role === 'user' ? "bg-neon-green text-black font-medium" : "bg-white/10 text-white"
                  )}>
                    {m.text}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white/10 text-white p-3 rounded-2xl">
                    <Loader2 className="w-4 h-4 animate-spin" />
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <div className="p-4 border-t border-white/10 bg-black/40">
              <div className="flex gap-2">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask me anything..."
                  className="flex-1 bg-white/5 border border-white/10 rounded-full px-4 py-2 text-sm outline-none focus:border-neon-green transition-colors"
                />
                <button 
                  onClick={handleSend}
                  disabled={isTyping}
                  className="w-10 h-10 bg-neon-green rounded-full flex items-center justify-center text-black disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
              <button 
                onClick={handoffToWhatsApp}
                className="w-full mt-3 text-[10px] uppercase tracking-widest text-neon-green font-bold opacity-60 hover:opacity-100 transition-opacity"
              >
                Handoff to Developer WhatsApp
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

// --- Sections ---

const Preloader = () => {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      className="fixed inset-0 z-[100] bg-dark-bg flex flex-col items-center justify-center p-6 text-center"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="text-4xl md:text-6xl font-display font-bold tracking-tighter mb-8"
      >
        DEVELOPER<span className="text-neon-green">.</span>
      </motion.div>
      <div className="w-48 h-[2px] bg-white/10 relative overflow-hidden">
        <motion.div
          initial={{ x: "-100%" }}
          animate={{ x: "100%" }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 bg-neon-green"
        />
      </div>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-6 text-xs uppercase tracking-[0.5em] text-white/30"
      >
        Crafting Digital Excellence
      </motion.p>
    </motion.div>
  );
};

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    // Simulate loading time for preloader
    const timer = setTimeout(() => setIsLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative selection:bg-neon-green selection:text-black">
      <AnimatePresence>
        {isLoading && <Preloader key="preloader" />}
      </AnimatePresence>
      <CustomCursor />
      <Chatbot />
      <Navbar />
      
      {/* Progress Bar */}
      <motion.div className="fixed top-0 left-0 right-0 h-1 bg-neon-green z-[60] origin-left" style={{ scaleX }} />

      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 py-20 overflow-hidden">
        <AnimatedBackground />
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-5xl"
        >
          <h2 className="text-[10px] sm:text-sm font-bold uppercase tracking-[0.4em] text-white/50 mb-6 font-display">
            Premium Web Development
          </h2>
          <h1 className="text-4xl sm:text-6xl md:text-8xl font-display font-bold leading-[1.1] md:leading-[0.9] tracking-tighter mb-8">
            I DON'T JUST BUILD WEBSITES...
          </h1>
          <div className="text-lg sm:text-xl md:text-3xl font-medium text-white/80 font-display">
            <TypewriterHero />
          </div>
          
          <div className="mt-12 flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center font-display w-full max-w-lg sm:max-w-none mx-auto sm:mx-0 px-4 sm:px-0">
            <a href="#work" className="group relative px-8 py-4 sm:px-10 sm:py-5 bg-neon-green text-black font-bold uppercase text-xs sm:text-sm tracking-widest overflow-hidden block w-full sm:w-auto text-center transition-all duration-300">
              <span className="relative z-10">View My Work</span>
              <div className="absolute inset-0 bg-white transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300" />
            </a>
            <a href="#contact" className="group px-8 py-4 sm:px-10 sm:py-5 border border-white/20 hover:border-neon-green font-bold uppercase text-xs sm:text-sm tracking-widest transition-colors flex items-center justify-center gap-2 w-full sm:w-auto">
              Start Your Project
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-2 transition-transform" />
            </a>
          </div>
        </motion.div>

        <motion.div 
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <span className="text-[10px] uppercase tracking-widest">Scroll Down</span>
          <div className="w-[1px] h-12 bg-white" />
        </motion.div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-neon-green font-display text-sm font-bold uppercase tracking-widest mb-4">Strategic Solutions</h2>
              <h3 className="text-4xl md:text-6xl font-display font-bold leading-none tracking-tight">Differentiation Through <br /> Innovation.</h3>
            </div>
            <p className="text-white/50 max-w-sm text-lg italic">
              Simple cards are boring. I build experiences that capture attention and drive results.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: ShoppingBag, title: "E-Commerce", desc: "Custom stores optimized for maximum conversion and lightning speed." },
              { icon: Globe, title: "Business Sites", desc: "Digital headquarters that project authority and attract leads." },
              { icon: Smartphone, title: "UI/UX Design", desc: "Interfaces so intuitive users don't have to think twice." },
              { icon: Zap, title: "Speed Optimization", desc: "Because a 0.5s delay can cost you thousands in lost sales." },
            ].map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -10 }}
                className="glass p-8 group cursor-pointer relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-neon-green/5 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
                <service.icon className="w-12 h-12 text-neon-green mb-8 group-hover:scale-110 transition-transform" />
                <h4 className="text-xl font-display font-bold mb-4">{service.title}</h4>
                <p className="text-white/60 mb-8 leading-relaxed">{service.desc}</p>
                <div className="flex items-center text-neon-green text-sm font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 group-hover:translate-x-2 transition-all">
                  Learn More <ChevronRight className="w-4 h-4" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Problem Solution Section */}
      <section className="py-32 bg-white text-black overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="text-sm font-bold uppercase tracking-widest mb-8 opacity-40">The Conflict</h2>
            <div className="space-y-12">
              {[
                { q: "Why is site traffic not converting?", a: "Most developers focus on code. I focus on psychology and user flow." },
                { q: "Is your site losing visitors due to speed?", a: "Every millisecond counts. I use edge technologies for instant loading." },
                { q: "Frustrated with generic templates?", a: "Templates are for hobbies. Custom architectures are for market leaders." },
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2 }}
                  className="group cursor-default"
                >
                  <p className="text-2xl md:text-3xl font-display font-light mb-4 text-black/90 italic">"{item.q}"</p>
                  <p className="text-lg md:text-xl font-medium pl-6 border-l-4 border-neon-green">
                    {item.a}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="aspect-square bg-black rounded-lg p-12 flex flex-col justify-center items-center text-white text-center">
              <TrendingUp className="w-24 h-24 text-neon-green mb-8 animate-bounce" />
              <h4 className="text-4xl font-display font-bold mb-4">+40% Conversion</h4>
              <p className="text-white/60 mb-8 italic">Average increase for clients who switch from generic themes to my custom architectures.</p>
              <button className="px-8 py-4 border border-neon-green text-neon-green font-bold uppercase tracking-widest hover:bg-neon-green hover:text-black transition-all">
                The Proof
              </button>
            </div>
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-neon-green/20 rounded-full blur-3xl -z-10" />
          </div>
        </div>
      </section>

      {/* Portfolio Showcase */}
      <section id="work" className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start mb-20">
            <h2 className="text-5xl md:text-7xl font-display font-bold tracking-tighter">FEATURED <br /> EXPERIENCES.</h2>
            <p className="max-w-xs text-white/50 mt-8 md:mt-0 text-right uppercase tracking-[0.2em] text-xs">
              Meticulously crafted digital products that solve real business problems.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {[
              { 
                title: "Digital Zone", 
                type: "Agency Solution", 
                result: "High Performance", 
                link: "https://digital-zone-six.vercel.app/",
                img: "/digitalzone.png",
                color: "#ffc400"
              },
              { 
                title: "Al Manzoor Education", 
                type: "Education System", 
                result: "Seamless UX", 
                link: "https://al-manzoor-education-system-gogera.vercel.app/",
                img: "/educatinalwebsite.png",
                color: "#55ff00"
              },
            ].map((project, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="group relative overflow-hidden"
              >
                <div className="relative aspect-[16/10] overflow-hidden rounded-lg">
                  <motion.img 
                    src={project.img} 
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/10 transition-colors duration-500" />
                  
                  {/* Result Badge */}
                  <div 
                    className="absolute top-6 right-6 px-4 py-2 text-xs font-bold text-black rounded-full"
                    style={{ backgroundColor: project.color }}
                  >
                    {project.result}
                  </div>

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <a 
                      href={project.link} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="px-8 py-3 bg-white text-black font-bold flex items-center gap-2 group/btn"
                    >
                      View Full Project <ArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                    </a>
                  </div>
                </div>
                
                <div className="mt-8 flex justify-between items-end">
                  <div>
                    <span className="text-xs uppercase tracking-[0.3em] text-white/40 mb-2 block">{project.type}</span>
                    <h4 className="text-3xl font-display font-bold">{project.title}</h4>
                  </div>
                  <div className="h-[1px] flex-1 mx-8 bg-white/10 hidden md:block" />
                  <a 
                    href={project.link} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-sm border border-white/20 rounded-full px-4 py-1 hover:border-neon-green hover:text-neon-green transition-all cursor-pointer"
                  >
                    Live Preview
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section id="process" className="py-20 md:py-32 bg-[#0A0A0A] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 md:mb-24">
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-display font-bold mb-6">How I Create Magic.</h2>
            <p className="text-white/40 max-w-xl mx-auto uppercase tracking-widest text-[10px] sm:text-xs">Transparency is the foundation of trust.</p>
          </div>

          <div className="relative">
            {/* Timeline Line (Desktop) */}
            <div className="absolute top-1/2 left-0 w-full h-[1px] bg-white/5 hidden lg:block" />
            
            {/* Vertical Line (Mobile) */}
            <div className="absolute left-8 top-0 bottom-0 w-[1px] bg-white/5 lg:hidden block" />
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 relative z-10">
              {[
                { step: "01", title: "Strategy", icon: Globe, detail: "Discovery session to align on business goals." },
                { step: "02", title: "Design", icon: Layers, detail: "Experience architecture and visual identity." },
                { step: "03", title: "Dev", icon: Code, detail: "High-end coding with modern tech stacks." },
                { step: "04", title: "Testing", icon: Shield, detail: "Rigorous performance and security audits." },
                { step: "05", title: "Launch", icon: Zap, detail: "Seamless deployment and initial scaling." },
              ].map((p, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className="text-left pl-20 lg:pl-0 lg:text-left"
                >
                  <div className="w-16 h-16 rounded-full glass flex items-center justify-center mb-8 group hover:border-neon-green transition-colors relative z-20 bg-dark-bg/80">
                    <p.icon className="w-6 h-6 text-white/50 group-hover:text-neon-green transition-colors" />
                    {/* Active dot for mobile timeline */}
                    <div className="absolute -left-12 top-1/2 -translate-y-1/2 w-3 h-3 bg-neon-green rounded-full lg:hidden block shadow-[0_0_10px_rgba(0,255,0,0.5)]" />
                  </div>
                  <span className="text-neon-green font-display text-3xl sm:text-4xl font-black mb-4 block">{p.step}</span>
                  <h4 className="text-lg sm:text-xl font-bold mb-4 uppercase tracking-tighter">{p.title}</h4>
                  <p className="text-white/40 text-sm leading-relaxed italic">{p.detail}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Special Features Section */}
      <section className="py-20 md:py-32 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-display font-bold mb-12">Engineered for <br className="hidden md:block" /> Explosive Growth.</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                { title: "Mobile Perfect", desc: "100% responsiveness on every screen size from iPhone SE to 5K displays.", icon: Smartphone },
                { title: "Unbreakable Security", desc: "Hardened systems built to protect your data and customer trust.", icon: Shield },
                { title: "Edge Performance", desc: "Global CDN delivery ensure your site loads instantly anywhere on Earth.", icon: Clock },
                { title: "SEO Primed", desc: "Semantic markup that search engines love and rank effortlessly.", icon: TrendingUp },
              ].map((feature, i) => (
                <div key={i} className="flex gap-6">
                  <div className="flex-shrink-0 w-12 h-12 glass rounded-lg flex items-center justify-center">
                    <feature.icon className="w-5 h-5 text-neon-green" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold mb-2">{feature.title}</h4>
                    <p className="text-white/50 text-sm leading-relaxed">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="glass p-12 rounded-3xl flex flex-col justify-between relative overflow-hidden group">
            <div className="absolute inset-0 bg-radial-gradient opacity-0 group-hover:opacity-10 transition-opacity" />
            <div>
              <h3 className="text-3xl font-display font-bold mb-6 italic">Ready to scale?</h3>
              <p className="text-white/60 leading-relaxed mb-8">
                I only take on 2 projects per month to ensure dedicated attention to detail. Secure your slot now.
              </p>
            </div>
            <div className="space-y-4">
              <div className="flex justify-between items-center text-xs uppercase tracking-widest font-bold">
                <span>Availability</span>
                <span className="text-neon-green">1 Slot Open</span>
              </div>
              <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-neon-green" 
                  initial={{ width: 0 }}
                  whileInView={{ width: "80%" }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 md:py-32 bg-white text-black">
        <div className="max-w-7xl mx-auto px-6 overflow-hidden text-center md:text-left">
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-display font-bold mb-16 md:mb-20 italic mx-auto">"He Doesn't Just Code, <br className="hidden md:block" /> He Solves."</h2>
          
          <div className="flex gap-8 overflow-x-auto pb-12 snap-x hide-scrollbar">
            {[
              { name: "Sarah Miller", role: "CEO, Vanguard", quote: "Working with Lumina transformed our boutique into a global powerhouse. The performance increase was immediate.", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah" },
              { name: "David Chen", role: "Founder, FintechX", quote: "The attention to security and UX detail is unmatched. Our users love the new platform more than we expected.", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=David" },
              { name: "Elena Ross", role: "Creative Dir, Studio 9", quote: "A rare developer who actually understands design. The portfolio showcase feature he built is pure art.", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Elena" },
            ].map((t, i) => (
              <div key={i} className="min-w-[320px] md:min-w-[450px] snap-center p-10 border border-black/10 rounded-2xl flex flex-col justify-between">
                <p className="text-xl md:text-2xl font-serif italic mb-10">"{t.quote}"</p>
                <div className="flex items-center gap-4">
                  <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full bg-black/5" referrerPolicy="no-referrer" />
                  <div>
                    <h5 className="font-bold">{t.name}</h5>
                    <p className="text-sm opacity-50 uppercase tracking-widest">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-20 md:py-40 px-6 relative overflow-hidden bg-black flex flex-col items-center text-center">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[600px] bg-neon-green/10 rounded-full blur-[200px] -z-10" />
        
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="max-w-4xl w-full"
        >
          <h2 className="text-4xl sm:text-5xl md:text-8xl font-display font-bold leading-none tracking-tighter mb-8 md:mb-12">
            READY TO BUILD <br className="hidden md:block" /> THE UNFORGETTABLE?
          </h2>
          <p className="text-xl md:text-2xl text-white/60 mb-12 italic">
            Let's turn your static idea into a dynamic market leader.
          </p>
          
          <form 
            onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.currentTarget);
              const name = formData.get('name');
              const message = formData.get('message');
              const service = formData.get('service');
              const whatsappMsg = `Hello! I'm ${name}. I'm interested in ${service}. Message: ${message}`;
              const encodedMsg = encodeURIComponent(whatsappMsg);
              window.open(`https://wa.me/923337044053?text=${encodedMsg}`, '_blank');
            }}
            className="glass p-8 md:p-12 rounded-3xl text-left space-y-6 max-w-2xl mx-auto"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-white/40 font-bold ml-1">Your Name</label>
                <input 
                  required
                  name="name"
                  type="text" 
                  placeholder="John Doe"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 focus:ring-1 focus:ring-neon-green focus:border-neon-green outline-none transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-white/40 font-bold ml-1">Service Type</label>
                <select 
                  name="service"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 focus:ring-1 focus:ring-neon-green focus:border-neon-green outline-none transition-all appearance-none cursor-pointer"
                >
                  <option className="bg-dark-bg text-white">E-Commerce</option>
                  <option className="bg-dark-bg text-white">Business Website</option>
                  <option className="bg-dark-bg text-white">UI/UX Design</option>
                  <option className="bg-dark-bg text-white">Optimization</option>
                </select>
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest text-white/40 font-bold ml-1">Tell me about your project</label>
              <textarea 
                required
                name="message"
                placeholder="Briefly describe your goals..."
                className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 h-32 focus:ring-1 focus:ring-neon-green focus:border-neon-green outline-none transition-all resize-none"
              ></textarea>
            </div>
            <button 
              type="submit"
              className="group w-full py-5 sm:py-6 bg-neon-green text-black font-bold uppercase text-[10px] sm:text-sm tracking-widest sm:tracking-[0.2em] transform transition-all flex items-center justify-center active:scale-95 overflow-hidden relative shadow-[0_0_0_rgba(0,255,0,0)] hover:shadow-[0_0_30px_rgba(0,255,0,0.3)]"
            >
              <span className="relative z-10 flex items-center gap-2 sm:gap-4">
                <Send className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                Launch Project via WhatsApp
              </span>
              <div className="absolute inset-0 bg-white/20 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
            </button>
          </form>

          <p className="mt-12 text-white/30 text-xs uppercase tracking-widest font-medium">Or Book a Strategy Call directly</p>
        </motion.div>
      </section>

      {/* Social Media Section */}
      <section className="py-20 md:py-32 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-12">
          <div className="max-w-md text-center lg:text-left">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold mb-6">Let's Connect <br className="hidden lg:block" /> Globally.</h2>
            <p className="text-white/50 leading-relaxed italic text-sm sm:text-base px-4 lg:px-0">
              Follow my journey, see behind-the-scenes content, or reach out on your favorite platform.
            </p>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:flex gap-4 sm:gap-6 w-full lg:w-auto">
            {[
              { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/psr-developer-aa3b6a388/", color: "hover:text-[#0077B5]" },
              { icon: Facebook, label: "Facebook", href: "https://www.facebook.com/PSRDeveloper", color: "hover:text-[#1877F2]" },
              { icon: AtSign, label: "Threads", href: "https://www.threads.com/@psrdeveloper?hl=en", color: "hover:text-white" },
              { icon: Twitter, label: "Twitter", href: "https://x.com/psrdeveloper", color: "hover:text-[#1DA1F2]" },
              { icon: Instagram, label: "Instagram", href: "https://www.instagram.com/psrdeveloper/", color: "hover:text-[#E4405F]" },
            ].map((social, i) => (
              <motion.a
                key={i}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -5, scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={cn(
                  "glass p-6 sm:p-8 rounded-2xl flex flex-col items-center gap-4 group transition-all duration-300 flex-1 min-w-0 lg:min-w-[140px]",
                  social.color
                )}
              >
                <social.icon className="w-6 h-6 sm:w-8 sm:h-8 transition-transform group-hover:rotate-12" />
                <span className="text-[10px] sm:text-xs uppercase tracking-widest font-bold opacity-40 group-hover:opacity-100">{social.label}</span>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-xl font-display font-bold tracking-tighter">
            DEVELOPER<span className="text-neon-green">.</span>
          </div>
          <p className="text-white/30 text-xs uppercase tracking-widest">
            &copy; 2026 Crafted by Developer. All Rights Reserved.
          </p>
          <div className="flex gap-6 text-white/50">
            <a href="https://www.linkedin.com/in/psr-developer-aa3b6a388/" target="_blank" rel="noopener noreferrer" className="hover:text-neon-green transition-colors"><Linkedin className="w-5 h-5" /></a>
            <a href="https://www.facebook.com/PSRDeveloper" target="_blank" rel="noopener noreferrer" className="hover:text-neon-green transition-colors"><Facebook className="w-5 h-5" /></a>
            <a href="https://www.threads.com/@psrdeveloper?hl=en" target="_blank" rel="noopener noreferrer" className="hover:text-neon-green transition-colors"><AtSign className="w-5 h-5" /></a>
            <a href="https://x.com/psrdeveloper" target="_blank" rel="noopener noreferrer" className="hover:text-neon-green transition-colors"><Twitter className="w-5 h-5" /></a>
            <a href="https://www.instagram.com/psrdeveloper/" target="_blank" rel="noopener noreferrer" className="hover:text-neon-green transition-colors"><Instagram className="w-5 h-5" /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}

