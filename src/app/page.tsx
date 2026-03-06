"use client";

import { useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { 
  Mail, 
  Calendar, 
  Database, 
  Search, 
  Share2, 
  Palette,
  Check,
  MessageCircle,
  Menu,
  X,
  Send,
  Star,
  ArrowRight,
  MapPin,
  Clock
} from "lucide-react";
import Typewriter from "@/components/Typewriter";

// Animation component
function FadeIn({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

// Navbar Component
function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Services", href: "#services" },
    { name: "Portfolio", href: "#portfolio" },
    { name: "Pricing", href: "#pricing" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? "bg-white/95 backdrop-blur-md shadow-lg" 
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2">
            <img 
              src="/bot-logo.svg" 
              alt="Your Little Bot Logo" 
              className="w-10 h-10"
            />
            <span className="font-display text-xl font-semibold text-[#00BFA5]">
              Your Little Bot
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-[#0A2540] hover:text-[#00BFA5] transition-colors font-medium"
              >
                {link.name}
              </a>
            ))}
            <a
              href="https://wa.me/50495924662?text=Hi%20Your%20Little%20Bot%2C%20I%20need%20help%20with%20VA%20tasks!"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#00BFA5] text-white px-5 py-2.5 rounded-lg font-medium hover:bg-[#00d4b8] transition-colors flex items-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              Chat on WhatsApp
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? (
              <X className="w-6 h-6 text-[#0A2540]" />
            ) : (
              <Menu className="w-6 h-6 text-[#0A2540]" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden bg-white shadow-xl rounded-lg mb-4 p-4 animate-slide-down"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-[#0A2540] hover:text-[#00BFA5] transition-colors font-medium py-2"
                >
                  {link.name}
                </a>
              ))}
              <a
                href="https://wa.me/50495924662?text=Hi%20Your%20Little%20Bot%2C%20I%20need%20help%20with%20VA%20tasks!"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#00BFA5] text-white px-5 py-3 rounded-lg font-medium hover:bg-[#00d4b8] transition-colors flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                Chat on WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </div>
    </nav>
  );
}

// Hero Section
function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0A2540] via-[#1a3a5c] to-[#0A2540] overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      {/* Honduras Flag Accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-[#00BFA5]/20 to-transparent rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-blue-500/10 to-transparent rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-[#00BFA5] mb-6 drop-shadow-[0_0_15px_rgba(0,191,165,0.6)]">
            <Typewriter text="Hi, I'm Your Little Bot" speed={100} className="inline text-[#00BFA5]" cursorClassName="inline-block w-[2px] h-[1em] bg-[#00BFA5] ml-1 animate-pulse" />
          </h1>
          <p className="text-xl sm:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto leading-relaxed">
            Fast, reliable virtual assistance for busy entrepreneurs. Email, scheduling, research, and more — handled perfectly from Honduras.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
            <a
              href="https://wa.me/50495924662?text=Hi%20Your%20Little%20Bot%2C%20I%20need%20help%20with%20VA%20tasks!"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#25D366] text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-[#20BD5A] transition-all transform hover:scale-105 flex items-center gap-3 shadow-lg"
            >
              <MessageCircle className="w-6 h-6" />
              Message me instantly on WhatsApp
            </a>
          </div>

          <div className="flex flex-wrap justify-center items-center gap-6 text-gray-300">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-[#00BFA5] rounded-full animate-pulse" />
              Available now
            </div>
            <div className="hidden sm:block w-1 h-1 bg-gray-500 rounded-full" />
            <div>First session at $15/hr</div>
            <div className="hidden sm:block w-1 h-1 bg-gray-500 rounded-full" />
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 text-yellow-400 fill-current" />
              100% satisfaction guarantee
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
          <div className="w-1 h-3 bg-white/50 rounded-full" />
        </div>
      </div>
    </section>
  );
}

// Services Section
function Services() {
  const services = [
    {
      icon: Mail,
      title: "Email Management & Inbox Zero",
      description: "Clear your inbox, set up filters, auto-replies, and organize your emails so you can focus on what matters.",
    },
    {
      icon: Calendar,
      title: "Calendar & Appointment Scheduling",
      description: "Manage your calendar, handle bookings, send reminders, and coordinate meetings seamlessly.",
    },
    {
      icon: Database,
      title: "Data Entry & Google Sheets Organization",
      description: "Organize your data, create spreadsheets, build dashboards, and keep your information structured.",
    },
    {
      icon: Search,
      title: "Market Research & Lead Generation",
      description: "Find qualified leads, gather contact info, research competitors, and prepare actionable insights.",
    },
    {
      icon: Share2,
      title: "Basic Social Media Posting & Scheduling",
      description: "Schedule posts, plan content calendars, and manage your social media presence efficiently.",
    },
    {
      icon: Palette,
      title: "Google Workspace + Canva Support",
      description: "Create presentations, design graphics, set up docs, and optimize your workflow with these tools.",
    },
  ];

  return (
    <section id="services" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0A2540] mb-4">
              Services
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Professional virtual assistance to handle your admin tasks so you can focus on growing your business.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <FadeIn key={service.title} delay={index * 0.1}>
              <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 card-hover border border-gray-100 h-full">
                <div className="w-14 h-14 bg-[#00BFA5]/10 rounded-xl flex items-center justify-center mb-6">
                  <service.icon className="w-7 h-7 text-[#00BFA5]" />
                </div>
                <h3 className="font-display text-xl font-semibold text-[#0A2540] mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

// Portfolio Section
function Portfolio() {
  const projects = [
    {
      id: 1,
      title: "Email Overhaul for US E-commerce Coach",
      description: "Cleared 1,200-email backlog in 5 hours, set up filters & auto-replies. Client now spends 75% less time in inbox.",
      image: "https://picsum.photos/id/1/600/400",
      testimonial: "Your Little Bot transformed my inbox. I went from drowning in emails to having zero inbox anxiety. Game changer!",
      client: "Sarah M.",
      result: "75% less time in inbox",
    },
    {
      id: 2,
      title: "Calendar Management for Life Coach",
      description: "Handled 60+ monthly bookings with zero double-bookings. Added automated reminders and Zoom links.",
      image: "https://picsum.photos/id/20/600/400",
      testimonial: "Zero missed appointments since working with Your Little Bot. Everything just works perfectly.",
      client: "Dr. James K.",
      result: "60+ bookings handled flawlessly",
    },
    {
      id: 3,
      title: "Lead Research Project",
      description: "Delivered 150 qualified leads in a Google Sheet for a marketing agency (names, emails, notes, LinkedIn links).",
      image: "https://picsum.photos/id/60/600/400",
      testimonial: "The quality of leads was impressive. Saved us weeks of research time.",
      client: "Marketing Agency Owner",
      result: "150 qualified leads delivered",
    },
    {
      id: 4,
      title: "Social Media Scheduling for Small Business",
      description: "Planned & posted 30 days of Instagram content, boosting engagement 28% using only free tools.",
      image: "https://picsum.photos/id/160/600/400",
      testimonial: "Our engagement has never been higher. Worth every penny!",
      client: "Boutique Owner",
      result: "28% engagement boost",
    },
  ];

  return (
    <section id="portfolio" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0A2540] mb-4">
              Portfolio
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Real results from real projects. Here&apos;s what I&apos;ve done for clients.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <FadeIn key={project.id} delay={index * 0.1}>
              <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 card-hover border border-gray-100">
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                  <div className="absolute top-4 right-4 bg-[#00BFA5] text-white px-3 py-1 rounded-full text-sm font-medium">
                    {project.result}
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="font-display text-xl font-semibold text-[#0A2540] mb-3">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 mb-4">
                    {project.description}
                  </p>
                  <div className="bg-gray-50 rounded-lg p-4 border-l-4 border-[#00BFA5]">
                    <p className="text-gray-700 italic">&quot;{project.testimonial}&quot;</p>
                    <p className="text-[#0A2540] font-medium mt-2">— {project.client}</p>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

// Pricing Section
function Pricing() {
  const plans = [
    {
      name: "Hourly Rate",
      price: "$15",
      period: "/hour",
      description: "Pay as you go — perfect for trying out my services.",
      features: [
        "Minimum 1 hour",
        "30-min increments after",
        "Quick turnaround",
        "Flexible scheduling",
      ],
      popular: false,
      cta: "Book Now",
    },
    {
      name: "Starter Package",
      price: "$70",
      period: "",
      description: "5 hours — perfect for one-off tasks and projects.",
      features: [
        "5 hours of work",
        "Valid for 30 days",
        "Priority turnaround",
        "Perfect for one-off tasks",
      ],
      popular: false,
      cta: "Get Started",
    },
    {
      name: "Monthly Retainer",
      price: "$280",
      period: "/month",
      description: "20 hours — most popular choice with priority support.",
      features: [
        "20 hours per month",
        "Priority support",
        "Save 7%",
        "Consistent availability",
        "Best value",
      ],
      popular: true,
      cta: "Most Popular",
    },
  ];

  return (
    <section id="pricing" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0A2540] mb-4">
              Pricing
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Simple, transparent pricing. All prices in USD. Online payments accepted.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <FadeIn key={plan.name} delay={index * 0.1}>
              <div
                className={`relative bg-white rounded-2xl p-8 ${
                  plan.popular
                    ? "ring-2 ring-[#00BFA5] shadow-xl scale-105"
                    : "shadow-sm hover:shadow-xl"
                } transition-all duration-300 border border-gray-100`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-[#00BFA5] text-white px-4 py-1 rounded-full text-sm font-medium">
                    Most Popular
                  </div>
                )}
                <h3 className="font-display text-xl font-semibold text-[#0A2540] mb-2">
                  {plan.name}
                </h3>
                <div className="flex items-baseline mb-4">
                  <span className="text-4xl font-bold text-[#0A2540]">{plan.price}</span>
                  <span className="text-gray-500 ml-1">{plan.period}</span>
                </div>
                <p className="text-gray-600 mb-6">{plan.description}</p>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-gray-600">
                      <Check className="w-5 h-5 text-[#00BFA5]" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <a
                  href={`https://wa.me/50495924662?text=Hi%20Your%20Little%20Bot%2C%20I%20want%20to%20book%20the%20${encodeURIComponent(plan.name)}%20package!`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`block w-full py-3 rounded-lg font-medium text-center transition-all ${
                    plan.popular
                      ? "bg-[#00BFA5] text-white hover:bg-[#00d4b8]"
                      : "bg-[#0A2540] text-white hover:bg-[#1a3a5c]"
                  }`}
                >
                  {plan.cta}
                </a>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.3}>
          <div className="text-center mt-12">
            <p className="text-gray-600">
              One-time projects available at custom quote.{" "}
              <a
                href="https://wa.me/50495924662?text=Hi%20Your%20Little%20Bot%2C%20I%20need%20a%20custom%20quote%20for%20my%20project!"
                className="text-[#00BFA5] font-medium hover:underline"
              >
                Message me for a custom quote -&gt;
              </a>
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

// About Section
function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <FadeIn>
            <div className="relative">
              <div className="w-full h-[400px] rounded-2xl overflow-hidden shadow-xl">
                <img
                  src="https://picsum.photos/id/180/800/600"
                  alt="Professional workspace"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-[#00BFA5] text-white p-6 rounded-xl shadow-lg">
                <div className="flex items-center gap-2 mb-1">
                  <MapPin className="w-5 h-5" />
                  <span className="font-semibold">Honduras</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  <span className="font-semibold">CST Timezone</span>
                </div>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0A2540] mb-6">
                About Me
              </h2>
              <p className="text-xl text-gray-600 mb-6 leading-relaxed">
                I&apos;m Your Little Bot — a quick-learning, bilingual (English/Spanish) virtual assistant based in Honduras.
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                I specialize in making your admin disappear so you can focus on growing your business. 
                My CST timezone offers perfect overlap with US clients, meaning I&apos;m available when you need me.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2 bg-gray-50 px-4 py-2 rounded-lg">
                  <Check className="w-5 h-5 text-[#00BFA5]" />
                  <span className="text-[#0A2540] font-medium">Fast turnaround</span>
                </div>
                <div className="flex items-center gap-2 bg-gray-50 px-4 py-2 rounded-lg">
                  <Check className="w-5 h-5 text-[#00BFA5]" />
                  <span className="text-[#0A2540] font-medium">Zero drama</span>
                </div>
                <div className="flex items-center gap-2 bg-gray-50 px-4 py-2 rounded-lg">
                  <Check className="w-5 h-5 text-[#00BFA5]" />
                  <span className="text-[#0A2540] font-medium">Real results</span>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

// Contact Section
function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Form would be submitted to Formspree or EmailJS
    // For now, we'll just show success and open WhatsApp
    setSubmitted(true);
    setTimeout(() => {
      window.open(
        "https://wa.me/50495924662?text=Hi%20Your%20Little%20Bot%2C%20my%20name%20is%20" + 
        encodeURIComponent(formData.name) + 
        "%20and%20my%20email%20is%20" + 
        encodeURIComponent(formData.email) + 
        ".%20Message%3A%20" + 
        encodeURIComponent(formData.message),
        "_blank"
      );
    }, 1000);
  };

  return (
    <section id="contact" className="py-24 bg-[#0A2540]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
              Let&apos;s Work Together
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Ready to get started? Book your first hour today.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <FadeIn>
            <div>
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 mb-8">
                <a
                  href="https://wa.me/50495924662?text=Hi%20Your%20Little%20Bot%2C%20I%20need%20help%20with%20VA%20tasks!"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-4 bg-[#25D366] text-white px-8 py-6 rounded-xl font-semibold text-xl hover:bg-[#20BD5A] transition-all transform hover:scale-105 shadow-lg"
                >
                  <MessageCircle className="w-8 h-8" />
                  +504 9592-4662 — Message Your Little Bot
                </a>
              </div>

              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8">
                <h3 className="font-display text-2xl font-semibold text-white mb-6">
                  Send a Message
                </h3>
                {submitted ? (
                  <div className="text-center py-8">
                    <div className="w-16 h-16 bg-[#00BFA5] rounded-full flex items-center justify-center mx-auto mb-4">
                      <Check className="w-8 h-8 text-white" />
                    </div>
                    <p className="text-white text-lg">Thanks! Redirecting to WhatsApp...</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label htmlFor="name" className="block text-white font-medium mb-2">
                        Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#00BFA5] focus:border-transparent"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-white font-medium mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        id="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#00BFA5] focus:border-transparent"
                        placeholder="your@email.com"
                      />
                    </div>
                    <div>
                      <label htmlFor="message" className="block text-white font-medium mb-2">
                        Message
                      </label>
                      <textarea
                        id="message"
                        required
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#00BFA5] focus:border-transparent resize-none"
                        placeholder="Tell me about what you need help with..."
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full bg-[#00BFA5] text-white py-4 rounded-lg font-semibold text-lg hover:bg-[#00d4b8] transition-colors flex items-center justify-center gap-2"
                    >
                      <Send className="w-5 h-5" />
                      Send Message
                    </button>
                  </form>
                )}
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="flex flex-col justify-center">
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8">
                <h3 className="font-display text-2xl font-semibold text-white mb-6">
                  Why Work With Me?
                </h3>
                <ul className="space-y-4">
                  {[
                    "Bilingual support (English/Spanish)",
                    "CST timezone — perfect for US clients",
                    "Fast turnaround times",
                    "100% satisfaction guarantee",
                    "Flexible scheduling",
                    "Pay via PayPal or Payoneer",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3 text-gray-300">
                      <ArrowRight className="w-5 h-5 text-[#00BFA5]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 bg-gradient-to-r from-[#00BFA5] to-[#00d4b8] rounded-2xl p-8 text-center">
                <h3 className="font-display text-2xl font-semibold text-white mb-4">
                  Ready to get started?
                </h3>
                <p className="text-white/90 mb-6">
                  Book your first hour today and experience the difference a professional VA can make.
                </p>
                <a
                  href="https://wa.me/50495924662?text=Hi%20Your%20Little%20Bot%2C%20I%20want%20to%20book%20my%20first%20hour!"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-white text-[#0A2540] px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
                >
                  Book Now
                  <ArrowRight className="w-5 h-5" />
                </a>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

// Footer
function Footer() {
  return (
    <footer className="bg-[#0A2540] border-t border-white/10 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <img 
              src="/bot-logo.svg" 
              alt="Your Little Bot Logo" 
              className="w-8 h-8"
            />
            <span className="text-white font-semibold">Your Little Bot</span>
          </div>
          
          <p className="text-gray-400 text-center">
            © 2026 Your Little Bot • Honduras
          </p>

          <div className="flex items-center gap-4">
            <a
              href="https://wa.me/50495924662?text=Hi%20Your%20Little%20Bot%21"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-[#25D366] transition-colors"
              aria-label="WhatsApp"
            >
              <MessageCircle className="w-6 h-6" />
            </a>
            <span className="text-gray-500 text-sm">
              Built with love using Kilo.ai
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

// Floating Mobile CTA
function FloatingMobileCTA() {
  return (
    <div className="md:hidden fixed bottom-4 left-4 right-4 z-40">
      <a
        href="https://wa.me/50495924662?text=Hi%20Your%20Little%20Bot%2C%20I%20need%20help%20with%20VA%20tasks!"
        target="_blank"
        rel="noopener noreferrer"
        className="block w-full bg-[#25D366] text-white px-6 py-4 rounded-xl font-semibold text-center shadow-xl hover:bg-[#20BD5A] transition-all flex items-center justify-center gap-2"
      >
        <MessageCircle className="w-5 h-5" />
        Book Now — Chat on WhatsApp
      </a>
    </div>
  );
}

// Main Page Component
export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Services />
      <Portfolio />
      <Pricing />
      <About />
      <Contact />
      <Footer />
      <FloatingMobileCTA />
    </main>
  );
}
