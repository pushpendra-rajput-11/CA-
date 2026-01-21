import { useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import {
  Phone,
  Calculator,
  FileText,
  Building2,
  FileCheck,
  Receipt,
  CreditCard,
  Shield,
  CheckCircle,
  TrendingUp,
  Users,
  Award,
  ArrowRight,
  Menu,
  X,
  Sparkles,
  Sun,
  Moon,
  Languages,
  Mail,
  MapPin,
  Briefcase,
  Target,
  Eye,
  Instagram,
  Facebook,
  Linkedin,
  MessageCircle,
  BookOpen,
} from "lucide-react";
import { ImageWithFallback } from "./components/figma/ImageWithFallback";
import { Calculators } from "./components/Calculators";
import { FAQ } from "./components/FAQ";
import { TaxReminder } from "./components/TaxReminder";
import { Resources } from "./components/Resources";
import { Contact } from "./components/Contact";
import { Testimonials } from "./components/Testimonials";
import { Toaster } from "sonner";

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [language, setLanguage] = useState<"en" | "hi">("en");
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

  const navItems = [
    { label: "About", href: "#about" },
    { label: "Calculators", href: "#calculators" },
    { label: "Resources", href: "#resources" },
    { label: "Contact", href: "#contact" },
  ];

  const startBusinessMenu = {
    business: [
      "Company Registration",
      "Private Limited Company Registration",
      "Public Limited Company Registration",
      "Limited Liability Partnership Registration",
      "One Person Company Registration",
      "Nidhi Company Registration",
      "Producer Company Registration",
      "Foreign Company Registration",
      "Partnership Registration",
      "Sole Proprietorship Registration",
    ],
    licenses: [
      "GST Registration",
      "FSSAI Registration",
      "Import Export Code",
      "ISO Certification",
      "RERA Registration",
      "MSME Udyam Registration",
      "Shop Act Registration",
      "Business Registration Number (BRN)",
      "Startup Registration",
    ],
  };

  // stick navbar
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Stats counter hook
  const useCounter = (end: number, duration: number = 2000) => {
    const [count, setCount] = useState(0);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
      if (!isVisible) return;

      let startTime: number;
      let animationFrame: number;

      const animate = (currentTime: number) => {
        if (!startTime) startTime = currentTime;
        const progress = Math.min((currentTime - startTime) / duration, 1);

        setCount(Math.floor(progress * end));

        if (progress < 1) {
          animationFrame = requestAnimationFrame(animate);
        }
      };

      animationFrame = requestAnimationFrame(animate);
      return () => cancelAnimationFrame(animationFrame);
    }, [end, duration, isVisible]);

    return { count, setIsVisible };
  };

  const stats = [
    { label: "Happy Clients", end: 500, suffix: "+" },
    { label: "Returns Filed", end: 2000, suffix: "+" },
    { label: "Years Experience", end: 15, suffix: "+" },
    { label: "Success Rate", end: 99, suffix: "%" },
  ];

  const services = {
    "Tax & Return Services": [
      {
        icon: FileText,
        title: "Income Tax Return Filing",
        desc: "Expert ITR filing for individuals and businesses",
      },
      {
        icon: Building2,
        title: "GST Registration",
        desc: "Quick and hassle-free GST registration",
      },
      {
        icon: FileCheck,
        title: "GST Return Filing",
        desc: "Complete GST compliance services",
      },
      {
        icon: Receipt,
        title: "TDS Return Filing",
        desc: "Accurate TDS filing and compliance",
      },
      {
        icon: FileText,
        title: "Professional Tax Registration",
        desc: "PT registration and filing services",
      },
      {
        icon: CreditCard,
        title: "TAN & PAN Application",
        desc: "Apply for TAN and PAN cards",
      },
    ],
    "Registration Services": [
      {
        icon: Award,
        title: "MSME Registration",
        desc: "Micro, Small & Medium Enterprise registration",
      },
      {
        icon: Building2,
        title: "Udyam Registration",
        desc: "Aadhaar-based Udyog registration",
      },
      {
        icon: Users,
        title: "Society Registration",
        desc: "Register societies and trusts",
      },
      {
        icon: Shield,
        title: "Trademark Registration",
        desc: "Protect your brand identity",
      },
      {
        icon: FileCheck,
        title: "PF Registration",
        desc: "Provident Fund registration",
      },
      {
        icon: Award,
        title: "ISO Registration",
        desc: "ISO certification services",
      },
      {
        icon: FileText,
        title: "Gumasta License",
        desc: "Shop and establishment license",
      },
      {
        icon: Briefcase,
        title: "Labour Contract License",
        desc: "Contract labor licensing",
      },
      {
        icon: Shield,
        title: "Digital Signature (DSC)",
        desc: "Secure digital certificates",
      },
    ],
    "Business & Financial Services": [
      {
        icon: FileText,
        title: "Project Report",
        desc: "Comprehensive project reports",
      },
      {
        icon: TrendingUp,
        title: "CMA Report",
        desc: "Credit Monitoring Arrangement reports",
      },
      {
        icon: CreditCard,
        title: "Business Loan",
        desc: "Business loan assistance",
      },
      {
        icon: TrendingUp,
        title: "Investment Planning",
        desc: "Strategic investment guidance",
      },
      {
        icon: Shield,
        title: "Health Insurance Planning",
        desc: "Health insurance solutions",
      },
      {
        icon: Calculator,
        title: "Tally Accounting",
        desc: "Accounting and bookkeeping services",
      },
    ],
  };

  return (
    <div
      className={`min-h-screen ${
        darkMode ? "bg-gray-900 text-white" : "bg-white text-gray-900"
      } overflow-x-hidden transition-colors duration-300`}
    >
      <Toaster position="top-right" richColors />

      {/* ===== STICKY HEADER START ===== */}
      <div className="fixed top-0 left-0 w-full z-50">
        <motion.div
          initial={{ y: -100 }}
          animate={{ y: 0 }}
          className={`${
            darkMode
              ? "bg-gradient-to-r from-blue-700 to-indigo-800"
              : "bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800"
          } text-white py-2 relative overflow-hidden`}
        >
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
            animate={{ x: ["-100%", "100%"] }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          />
          <div className="container mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-2 relative z-10">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="flex items-center gap-2 text-sm"
            >
              <Sparkles className="w-4 h-4" />
              <span>Professional CA Services Since 2009</span>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-wrap items-center gap-4 text-sm"
            >
              {/* Clickable Phone */}
              <motion.a
                href="tel:8305058540"
                whileHover={{ scale: 1.1 }}
                className="flex items-center gap-2 hover:text-yellow-300 transition"
              >
                <Phone className="w-4 h-4 animate-pulse" />
                <span>8305058540</span>
              </motion.a>

              {/* Social Icons */}
              <div className="flex items-center gap-3">
                {[
                  {
                    icon: Instagram,
                    link: "https://www.instagram.com/",
                    color: "hover:text-pink-400",
                  },
                  {
                    icon: Facebook,
                    link: "https://www.facebook.com/",
                    color: "hover:text-blue-400",
                  },
                  {
                    icon: Linkedin,
                    link: "https://www.linkedin.com/",
                    color: "hover:text-sky-400",
                  },
                  {
                    icon: MessageCircle,
                    link: "https://wa.me/918305058540",
                    color: "hover:text-green-400",
                  },
                ].map((item, index) => (
                  <motion.a
                    key={index}
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.3, rotate: 10 }}
                    whileTap={{ scale: 0.9 }}
                    className={`transition ${item.color}`}
                  >
                    <item.icon className="w-4 h-4" />
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Navigation Bar */}
        {/* Navigation Bar */}
        <motion.nav
          initial={{ y: -40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className={`sticky top-0 z-50 backdrop-blur-2xl border-b transition-all duration-300
    ${
      darkMode
        ? "bg-gray-900/55 border-white/15 shadow-[0_12px_40px_rgba(0,0,0,0.6)]"
        : "bg-white/45 border-black/15 shadow-[0_12px_40px_rgba(0,0,0,0.2)]"
    }
  `}
        >
          <div className="container mx-auto px-4 py-4">
            <div className="flex justify-between items-center">
              <motion.a
                href="#home"
                className="flex items-center gap-3 cursor-pointer group"
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.2 }}
              >
                {/* Logo Icon (Stable) */}
                {/* Logo Image */}
                <div className="w-10 h-10 rounded-lg overflow-hidden shadow-md group-hover:shadow-lg transition-shadow bg-white">
                  <img
                    src="/assets/logo/psr-logo.png"
                    alt="PSR & Company Logo"
                    className="w-full h-full object-contain"
                  />
                </div>

                {/* Brand Name */}
                <span
                  className={`hidden sm:inline font-semibold tracking-wide transition-colors ${
                    darkMode ? "text-blue-400" : "text-blue-700"
                  } group-hover:text-indigo-500`}
                >
                  PSR & Company
                </span>
              </motion.a>

              {/* Desktop Menu */}
              {/* Desktop Menu */}
              <div className="hidden lg:flex items-center gap-2">
                {/* ===== START BUSINESS DROPDOWN ===== */}
                <div className="relative group">
                  <a
                    className={`relative px-4 py-2 rounded-xl text-sm font-semibold cursor-pointer transition-all duration-300 group
    ${darkMode ? "text-gray-200" : "text-gray-800"}
  `}
                  >
                    {/* Glass Hover Layer */}
                    <span
                      className={`absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-300
      ${
        darkMode
          ? "bg-white/10 backdrop-blur-xl shadow-[0_0_25px_rgba(255,255,255,0.15)]"
          : "bg-white/60 backdrop-blur-xl shadow-[0_0_25px_rgba(0,0,0,0.12)]"
      }
    `}
                    />

                    {/* Gradient Shine */}
                    <span className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 bg-gradient-to-br from-blue-500/20 via-transparent to-purple-500/20 transition-opacity duration-300" />

                    {/* Text */}
                    <span className="relative z-10">Start Business</span>
                  </a>

                  {/* Dropdown */}
                  <div
                    className={`absolute left-0 top-full mt-4 w-[900px] rounded-2xl shadow-2xl border
      opacity-0 invisible group-hover:opacity-100 group-hover:visible
      transition-all duration-300 z-50
      ${
        darkMode
          ? "bg-gray-900/90 border-white/10 backdrop-blur-xl"
          : "bg-white/90 border-black/10 backdrop-blur-xl"
      }
    `}
                  >
                    <div className="grid grid-cols-2 gap-10 p-8">
                      {/* BUSINESS REGISTRATION */}
                      <div>
                        <h4 className="text-sm font-semibold text-gray-500 mb-4">
                          BUSINESS REGISTRATION
                        </h4>
                        <ul className="space-y-2">
                          {startBusinessMenu.business.map((item) => (
                            <li
                              key={item}
                              className="cursor-pointer hover:text-blue-600 transition"
                            >
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* LICENSES */}
                      <div>
                        <h4 className="text-sm font-semibold text-gray-500 mb-4">
                          LICENSES
                        </h4>
                        <ul className="space-y-2">
                          {startBusinessMenu.licenses.map((item) => (
                            <li
                              key={item}
                              className="cursor-pointer hover:text-blue-600 transition"
                            >
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
                {/* ===== END START BUSINESS DROPDOWN ===== */}

                <div className="relative group">
                  {/* Button */}
                  <a
                    className={`relative h-[44px] flex items-center px-4 rounded-xl text-sm font-semibold cursor-pointer transition-all duration-300 group
    ${darkMode ? "text-gray-200" : "text-gray-800"}
  `}
                  >
                    {/* Glass Hover Layer */}
                    <span
                      className={`absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-300
      ${
        darkMode
          ? "bg-white/10 backdrop-blur-xl shadow-[0_0_25px_rgba(255,255,255,0.15)]"
          : "bg-white/60 backdrop-blur-xl shadow-[0_0_25px_rgba(0,0,0,0.12)]"
      }
    `}
                    />

                    {/* Gradient Shine */}
                    <span className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 bg-gradient-to-br from-blue-500/20 via-transparent to-purple-500/20 transition-opacity duration-300" />

                    {/* Text */}
                    <span className="relative z-10">Services</span>
                  </a>

                  {/* MEGA MENU */}
                  <div
                    className={`absolute left-1/2 top-full -translate-x-1/2 mt-4 w-[900px]
  rounded-2xl shadow-2xl p-8 grid grid-cols-3 gap-8 z-50
  opacity-0 invisible group-hover:opacity-100 group-hover:visible
  transition-all duration-300
  ${
    darkMode
      ? "bg-gray-900/90 border border-white/10 backdrop-blur-xl"
      : "bg-white/90 border border-black/10 backdrop-blur-xl"
  }
`}
                  >
                    {Object.entries(services).map(([category, items]) => (
                      <div key={category}>
                        <h4 className="text-sm font-semibold text-gray-500 mb-4">
                          {category.toUpperCase()}
                        </h4>
                        <ul className="space-y-2">
                          {items.map((item) => (
                            <li
                              key={item.title}
                              className="cursor-pointer hover:text-blue-600 transition text-sm"
                            >
                              {item.title}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                {navItems.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className={`relative px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-300 group
        ${darkMode ? "text-gray-200" : "text-gray-800"}
      `}
                  >
                    {/* Glass Hover Layer */}
                    <span
                      className={`absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-300
          ${
            darkMode
              ? "bg-white/10 backdrop-blur-xl shadow-[0_0_25px_rgba(255,255,255,0.15)]"
              : "bg-white/60 backdrop-blur-xl shadow-[0_0_25px_rgba(0,0,0,0.12)]"
          }
        `}
                    />

                    {/* Gradient Shine */}
                    <span className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 bg-gradient-to-br from-blue-500/20 via-transparent to-purple-500/20 transition-opacity duration-300" />

                    {/* Text */}
                    <span className="relative z-10">{item.label}</span>
                  </a>
                ))}
              </div>

              {/* Dark Mode & Language Toggle */}
              <div className="flex items-center gap-3">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setDarkMode(!darkMode)}
                  className={`p-2 rounded-lg ${
                    darkMode
                      ? "bg-gray-700 text-yellow-400"
                      : "bg-gray-100 text-gray-700"
                  }`}
                >
                  {darkMode ? (
                    <Sun className="w-5 h-5" />
                  ) : (
                    <Moon className="w-5 h-5" />
                  )}
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setLanguage(language === "en" ? "hi" : "en")}
                  className={`hidden sm:flex items-center gap-1 px-3 py-2 rounded-lg ${
                    darkMode
                      ? "bg-gray-700 text-blue-400"
                      : "bg-gray-100 text-gray-700"
                  }`}
                >
                  <Languages className="w-4 h-4" />
                  <span className="text-sm">
                    {language === "en" ? "EN" : "हिं"}
                  </span>
                </motion.button>

                <button
                  className="lg:hidden"
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                  {mobileMenuOpen ? (
                    <X className="w-6 h-6" />
                  ) : (
                    <Menu className="w-6 h-6" />
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className={`lg:hidden ${
                darkMode ? "bg-gray-800" : "bg-white"
              } border-t`}
            >
              <div className="container mx-auto px-4 py-4 flex flex-col gap-4">
                {navItems.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className={`${
                      darkMode
                        ? "text-gray-300 hover:text-blue-400"
                        : "text-gray-700 hover:text-blue-600"
                    } transition-colors`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </motion.nav>
      </div>
      {/* ===== STICKY HEADER END ===== */}

      {/* Hero Section */}
      <section
        id="home"
        className={`relative min-h-screen flex items-center ${
          darkMode
            ? "bg-gradient-to-br from-gray-900 via-gray-800 to-blue-900"
            : "bg-gradient-to-br from-blue-50 via-white to-indigo-50"
        } overflow-hidden`}
      >
        {/* Animated Background Elements */}
        <motion.div
          className={`absolute top-20 right-20 w-72 h-72 ${
            darkMode ? "bg-blue-500/20" : "bg-blue-200/30"
          } rounded-full blur-3xl`}
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
          }}
          transition={{ duration: 20, repeat: Infinity }}
        />
        <motion.div
          className={`absolute bottom-20 left-20 w-96 h-96 ${
            darkMode ? "bg-indigo-500/20" : "bg-indigo-200/20"
          } rounded-full blur-3xl`}
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [90, 0, 90],
          }}
          transition={{ duration: 15, repeat: Infinity }}
        />

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div style={{ opacity, scale }} className="space-y-8">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="inline-block"
              >
                <div
                  className={`${
                    darkMode
                      ? "bg-blue-900/50 text-blue-300"
                      : "bg-blue-100 text-blue-700"
                  } px-4 py-2 rounded-full inline-flex items-center gap-2`}
                >
                  <Award className="w-4 h-4" />
                  <span>Trusted by 500+ Businesses</span>
                </div>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className={`leading-tight ${
                  darkMode ? "text-white" : "text-gray-900"
                }`}
              >
                Your Complete Tax and{" "}
                <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  Business Solutions
                </span>{" "}
                — All in One Place
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className={`text-xl ${
                  darkMode ? "text-gray-300" : "text-gray-600"
                }`}
              >
                From compliance to growth strategies, we provide comprehensive
                financial solutions with expertise you can trust. Professional
                CA services tailored for your success.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 }}
                className="flex flex-wrap gap-4"
              >
                <motion.a
                  href="#contact"
                  whileHover={{
                    scale: 1.05,
                    boxShadow: "0 20px 40px rgba(37, 99, 235, 0.3)",
                  }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-4 rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg flex items-center gap-2 group"
                >
                  Get Started
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </motion.a>
                <motion.a
                  href="tel:8305058540"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`${
                    darkMode
                      ? "bg-gray-800 text-blue-400 border-blue-400"
                      : "bg-white text-blue-600 border-blue-600"
                  } px-8 py-4 rounded-xl hover:bg-gray-50 transition-all border-2 shadow-md flex items-center gap-2`}
                >
                  <Phone className="w-5 h-5" />
                  Call Now
                </motion.a>
              </motion.div>

              {/* Features List */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
                className="grid grid-cols-2 gap-4 pt-8"
              >
                {[
                  "Expert CA Team",
                  "Quick Processing",
                  "Affordable Rates",
                  "24/7 Support",
                ].map((feature, index) => (
                  <motion.div
                    key={feature}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.1 + index * 0.1 }}
                    className="flex items-center gap-2"
                  >
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    <span
                      className={darkMode ? "text-gray-300" : "text-gray-700"}
                    >
                      {feature}
                    </span>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            {/* Right Content - Hero Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="relative"
            >
              <motion.div
                animate={{
                  y: [0, -20, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative"
              >
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1692133226337-55e513450a32?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhY2NvdW50YW50JTIwcHJvZmVzc2lvbmFsJTIwb2ZmaWNlfGVufDF8fHx8MTc2NTYyOTAyNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Professional consultant"
                  className="rounded-2xl shadow-2xl w-full"
                />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section
        className={`py-20 ${
          darkMode
            ? "bg-gradient-to-br from-blue-900 to-indigo-900"
            : "bg-gradient-to-br from-blue-600 to-indigo-700"
        } text-white relative overflow-hidden`}
      >
        <motion.div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle, white 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }}
          animate={{
            backgroundPosition: ["0px 0px", "50px 50px"],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const { count, setIsVisible } = useCounter(stat.end);

              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  onViewportEnter={() => setIsVisible(true)}
                  className="text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 + 0.2, type: "spring" }}
                  >
                    {count}
                    {stat.suffix}
                  </motion.div>
                  <p className="text-blue-100 mt-2">{stat.label}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* About Section */}
      {/* About Section */}
      <section
        id="about"
        className={`py-20 scroll-mt-[90px] ${
          darkMode ? "bg-gray-800" : "bg-white"
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1709715357520-5e1047a2b691?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHRlYW0lMjBtZWV0aW5nfGVufDF8fHx8MTc2NTU2MzAxM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="About us"
                className="rounded-2xl shadow-2xl"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div
                className={`inline-block ${
                  darkMode
                    ? "bg-blue-900/50 text-blue-300"
                    : "bg-blue-100 text-blue-700"
                } px-4 py-2 rounded-full`}
              >
                About Us
              </div>
              <h2 className={darkMode ? "text-white" : "text-gray-900"}>
                Your Trusted Financial Partner Since 2009
              </h2>
              <p className={darkMode ? "text-gray-300" : "text-gray-600"}>
                PSR & Company is a leading firm of Chartered Accountants
                dedicated to providing comprehensive financial and business
                solutions. With over 15 years of experience, we've helped
                hundreds of businesses navigate complex financial regulations
                and achieve their goals.
              </p>

              <div className="space-y-4">
                <div
                  className={`flex gap-4 items-start p-4 ${
                    darkMode ? "bg-gray-700" : "bg-blue-50"
                  } rounded-xl`}
                >
                  <Eye className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4
                      className={
                        darkMode ? "text-white mb-2" : "text-gray-900 mb-2"
                      }
                    >
                      Our Vision
                    </h4>
                    <p className={darkMode ? "text-gray-300" : "text-gray-600"}>
                      To be the most trusted and preferred financial advisory
                      firm, empowering businesses to achieve sustainable growth
                      through ethical practices and innovative solutions.
                    </p>
                  </div>
                </div>

                <div
                  className={`flex gap-4 items-start p-4 ${
                    darkMode ? "bg-gray-700" : "bg-indigo-50"
                  } rounded-xl`}
                >
                  <Target className="w-6 h-6 text-indigo-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4
                      className={
                        darkMode ? "text-white mb-2" : "text-gray-900 mb-2"
                      }
                    >
                      Our Mission
                    </h4>
                    <p className={darkMode ? "text-gray-300" : "text-gray-600"}>
                      To deliver exceptional financial services with integrity,
                      transparency, and professionalism, helping our clients
                      navigate complex regulations while maximizing their
                      financial potential.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section
        id="services"
        className={`py-20 scroll-mt-[70px] ${
          darkMode
            ? "bg-gradient-to-br from-gray-900 to-gray-800"
            : "bg-gradient-to-br from-gray-50 to-white"
        }`}
      >
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              className={`inline-block ${
                darkMode
                  ? "bg-blue-900/50 text-blue-300"
                  : "bg-blue-100 text-blue-700"
              } px-4 py-2 rounded-full mb-4`}
            >
              Our Services
            </motion.div>
            <h2 className={`${darkMode ? "text-white" : "text-gray-900"} mb-4`}>
              Comprehensive Solutions for Your Business
            </h2>
            <p
              className={`${
                darkMode ? "text-gray-300" : "text-gray-600"
              } max-w-2xl mx-auto`}
            >
              From tax planning to compliance, we offer end-to-end financial
              services
            </p>
          </motion.div>

          {Object.entries(services).map(([category, items], categoryIndex) => (
            <div key={category} className="mb-16">
              <motion.h3
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className={`${
                  darkMode ? "text-blue-400" : "text-blue-600"
                } mb-8 flex items-center gap-2`}
              >
                <BookOpen className="w-6 h-6" />
                {category}
              </motion.h3>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {items.map((service, index) => (
                  <motion.div
                    key={service.title}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    whileHover={{ y: -10, scale: 1.02 }}
                    className={`${
                      darkMode
                        ? "bg-gray-800 border-gray-700"
                        : "bg-white border-gray-100"
                    } rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all border group cursor-pointer`}
                  >
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                      className={`bg-gradient-to-br from-blue-500 to-blue-600 w-14 h-14 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                    >
                      <service.icon className="w-7 h-7 text-white" />
                    </motion.div>
                    <h4
                      className={`${
                        darkMode ? "text-white" : "text-gray-900"
                      } mb-3`}
                    >
                      {service.title}
                    </h4>
                    <p
                      className={`${
                        darkMode ? "text-gray-400" : "text-gray-600"
                      } mb-4`}
                    >
                      {service.desc}
                    </p>
                    <motion.div
                      initial={{ x: -10, opacity: 0 }}
                      whileHover={{ x: 0, opacity: 1 }}
                      className="flex items-center gap-2 text-blue-600 group-hover:gap-3 transition-all"
                    >
                      <span>Learn More</span>
                      <ArrowRight className="w-4 h-4" />
                    </motion.div>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Calculators */}
      <section id="calculators" className="scroll-mt-[70px]">
        <Calculators darkMode={darkMode} />
      </section>

      {/* Tax Reminder */}
      <TaxReminder darkMode={darkMode} />

      {/* Resources */}
      <section id="resources" className="scroll-mt-[70px]">
        <Resources darkMode={darkMode} />
      </section>

      {/* Testimonials */}
      <Testimonials darkMode={darkMode} />
      {/* FAQ */}
      <FAQ darkMode={darkMode} />

      {/* Contact */}
      <section id="contact" className="scroll-mt-[60px]">
        <Contact darkMode={darkMode} />
      </section>

      {/* Footer */}
      <footer
        className={`${
          darkMode ? "bg-gray-900 border-t border-gray-800" : "bg-gray-900"
        } text-white py-12`}
      >
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg overflow-hidden bg-white">
                    <img
                      src="/assets/logo/psr-logo.png"
                      alt="PSR & Company Logo"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <h3>P. S. R. & Company</h3>
                </div>
              </div>
              <p className="text-gray-400">
                Your trusted partner for comprehensive tax and business
                solutions since 2009
              </p>
            </motion.div>

            {[
              {
                title: "Quick Links",
                links: navItems.map((item) => ({
                  label: item.label,
                  href: item.href,
                })),
              },
              {
                title: "Services",
                links: [
                  { label: "Income Tax Filing", href: "#services" },
                  { label: "GST Services", href: "#services" },
                  { label: "Business Loans", href: "#services" },
                  { label: "TDS Filing", href: "#services" },
                ],
              },
              {
                title: "Contact",
                links: [
                  { label: "📞 8305058540", href: "tel:8305058540" },
                  {
                    label: "📧 gst.mahendrarajput@gmail.com",
                    href: "mailto:gst.mahendrarajput@gmail.com",
                  },
                  {
                    label:
                      "📍 S/83, Second floor, Yaswant Plaza near by railway station, Indore, India",
                    href: "#contact",
                  },
                ],
              },
            ].map((section, index) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <h4 className="mb-4">{section.title}</h4>
                <div className="space-y-2">
                  {section.links.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      className="text-gray-400 hover:text-white transition-colors cursor-pointer block"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="border-t border-gray-800 pt-8 text-center text-gray-400"
          >
            <p>© 2024 P. S. R. & Company. All rights reserved.</p>
          </motion.div>
        </div>
      </footer>
      {isScrolled && (
        <motion.a
          href="#contact"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="fixed bottom-6 right-6 z-50 bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-4 rounded-full shadow-2xl flex items-center justify-center"
        >
          <Phone className="w-6 h-6" />
        </motion.a>
      )}
    </div>
  );
}
