import { useState, useEffect, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { motion, AnimatePresence, useReducedMotion, useInView, useScroll } from 'framer-motion';
import { 
  FaPaperPlane, 
  FaEnvelope, 
  FaCheckCircle, 
  FaExclamationTriangle,
  FaGithub, 
  FaLinkedin, 
  FaInstagram,
  FaMapMarkerAlt, 
  FaPhone,
  FaExternalLinkAlt,
  FaSun,
  FaMoon,
  FaSpinner
} from 'react-icons/fa';
import emailjs from '@emailjs/browser';
import { personalInfo } from './data/personalInfo';
import { skills } from './data/skills';
import { projects } from './data/projects';
import { careerPath } from './data/careerPath';
import { useDarkMode } from './hooks/useDarkMode';

// Zod Schema for contact form validation
const contactSchema = z.object({
  name: z.string().min(1, 'Name is required').min(2, 'Name must be at least 2 characters'),
  email: z.string().min(1, 'Email is required').email('Please enter a valid email address'),
  message: z.string().min(1, 'Message is required').min(10, 'Message must be at least 10 characters'),
});

type ContactInput = z.infer<typeof contactSchema>;

// CountUp Component for statistics
interface CountUpProps {
  end: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  shouldReduceMotion?: boolean;
}

function CountUp({ end, duration = 1.5, prefix = '', suffix = '', shouldReduceMotion = false }: CountUpProps) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  useEffect(() => {
    if (shouldReduceMotion) {
      setCount(end);
      return;
    }
    if (!isInView) return;

    let start = 0;
    const startTime = performance.now();

    const animateCount = (timestamp: number) => {
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      setCount(Math.floor(progress * (end - start) + start));

      if (progress < 1) {
        requestAnimationFrame(animateCount);
      }
    };

    requestAnimationFrame(animateCount);
  }, [isInView, end, duration, shouldReduceMotion]);

  return <span ref={ref}>{prefix}{shouldReduceMotion ? end : count}{suffix}</span>;
}

function App() {
  const [theme, toggleTheme] = useDarkMode();
  const shouldReduceMotion = useReducedMotion() ?? false;
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();

  // Custom simple router state
  const [currentPath, setCurrentPath] = useState(window.location.pathname);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateTo = (path: string) => {
    window.history.pushState({}, '', path);
    setCurrentPath(path);
    window.scrollTo(0, 0);
  };

  // Contact Form states
  const [isSending, setIsSending] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactInput) => {
    setIsSending(true);
    setSubmitStatus('idle');
    try {
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'placeholder_service_id';
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'placeholder_template_id';
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'placeholder_public_key';

      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: data.name,
          reply_to: data.email,
          message: data.message,
        },
        publicKey
      );

      setSubmitStatus('success');
      reset();

      // Auto-hide success message after 5 seconds
      setTimeout(() => {
        setSubmitStatus('idle');
      }, 5000);
    } catch (err) {
      setSubmitStatus('error');
    } finally {
      setIsSending(false);
    }
  };

  // Animation variants
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.12,
      }
    }
  };

  const itemVariants = {
    hidden: { 
      opacity: 0, 
      y: shouldReduceMotion ? 0 : 20 
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut" as const
      }
    }
  };

  const projectsContainerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.15,
      }
    }
  };

  const projectCardVariants = {
    hidden: { 
      opacity: 0, 
      scale: shouldReduceMotion ? 1 : 0.95 
    },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut" as const
      }
    }
  };

  if (currentPath === '/resume' || currentPath === '/cv') {
    return (
      <div className="min-h-screen bg-linen text-mocha dark:bg-mochaDark dark:text-linen flex flex-col justify-between transition-colors duration-300 selection:bg-rosewood selection:text-linen">
        <header className="border-b border-clay/20 dark:border-linen/10 py-6 px-8 flex justify-between items-center max-w-6xl mx-auto w-full sticky top-0 z-50 bg-linen/90 dark:bg-mochaDark/90 backdrop-blur-md">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-mocha dark:bg-rosewood rounded-xl flex items-center justify-center shadow-lg">
              <span className="font-display font-bold text-linen dark:text-mochaDark text-xl">
                {personalInfo.name[0]}
              </span>
            </div>
            <span className="font-display font-bold text-xl tracking-tight text-mocha dark:text-linen">
              {personalInfo.name}.
            </span>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={toggleTheme}
              className="p-2 rounded-xl bg-mocha/5 hover:bg-mocha/10 text-mocha dark:bg-linen/5 dark:hover:bg-linen/10 dark:text-linen transition-all duration-200 flex items-center justify-center"
              aria-label="Toggle Dark/Light Mode"
            >
              {theme === 'dark' ? <FaSun className="text-lg text-rosewood" /> : <FaMoon className="text-lg" />}
            </button>
            <button 
              onClick={() => navigateTo('/')}
              className="text-sm font-medium hover:text-rosewood dark:hover:text-rosewood transition-colors duration-200 flex items-center gap-1 bg-mocha/10 dark:bg-linen/10 px-4 py-2 rounded-xl"
            >
              &larr; Back to Portfolio
            </button>
          </div>
        </header>

        <main className="max-w-5xl mx-auto px-8 py-10 w-full flex-grow flex flex-col gap-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-clay/10 dark:border-linen/10 pb-6">
            <div>
              <h1 className="font-display font-bold text-3xl md:text-4xl text-mocha dark:text-linen">Resume</h1>
              <p className="font-body text-sm text-clay dark:text-linen/70 mt-1">
                Embedded document view for {personalInfo.name}'s CV
              </p>
            </div>
            <a 
              href={personalInfo.resumeUrl}
              download="Malak_Gamal_CV.pdf"
              className="bg-mocha text-linen hover:bg-clay dark:bg-rosewood dark:text-mochaDark dark:hover:bg-rosewood/80 font-medium px-6 py-3 rounded-xl shadow-md transition-all duration-300 text-sm flex items-center gap-2"
            >
              Download PDF
            </a>
          </div>

          <div className="w-full h-[700px] md:h-[900px] border border-clay/20 dark:border-linen/10 rounded-3xl overflow-hidden shadow-2xl bg-white/40 backdrop-blur-md">
            <iframe 
              src={personalInfo.resumeUrl} 
              className="w-full h-full border-none"
              title="Malak Gamal Resume PDF"
            />
          </div>
        </main>

        <footer className="border-t border-clay/10 dark:border-linen/10 py-8 px-8 flex justify-center items-center max-w-6xl mx-auto w-full text-xs text-clay dark:text-linen/60">
          <p>&copy; {new Date().getFullYear()} {personalInfo.name}. All rights reserved.</p>
        </footer>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-linen text-mocha dark:bg-mochaDark dark:text-linen flex flex-col justify-between selection:bg-rosewood selection:text-linen transition-colors duration-300">
      {/* Scroll/Reading Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[3px] bg-rosewood z-[100] origin-left pointer-events-none"
        style={{ scaleX: scrollYProgress }}
      />

      {/* Navigation Header */}
      <header className="border-b border-clay/20 dark:border-linen/10 py-6 px-8 flex justify-between items-center max-w-6xl mx-auto w-full transition-all duration-300 sticky top-0 z-50 bg-linen/90 dark:bg-mochaDark/90 backdrop-blur-md">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-mocha dark:bg-rosewood rounded-xl flex items-center justify-center shadow-lg transition-colors duration-300">
            <span className="font-display font-bold text-linen dark:text-mochaDark text-xl">
              {personalInfo.name[0]}
            </span>
          </div>
          <span className="font-display font-bold text-xl tracking-tight text-mocha dark:text-linen">
            {personalInfo.name}.
          </span>
        </div>

        {/* Desktop Navbar */}
        <nav className="hidden md:flex gap-6 items-center text-sm font-medium">
          <a href="#about" className="hover:text-rosewood dark:hover:text-rosewood transition-colors duration-200">About</a>
          <a href="#skills" className="hover:text-rosewood dark:hover:text-rosewood transition-colors duration-200">Skills</a>
          <a href="#projects" className="hover:text-rosewood dark:hover:text-rosewood transition-colors duration-200">Projects</a>
          <a href="#resume" className="hover:text-rosewood dark:hover:text-rosewood transition-colors duration-200">Resume</a>
          <a href="#contact" className="hover:text-rosewood dark:hover:text-rosewood transition-colors duration-200">Contact</a>
          
          <button 
            onClick={toggleTheme}
            className="ml-2 p-2 rounded-xl bg-mocha/5 hover:bg-mocha/10 text-mocha dark:bg-linen/5 dark:hover:bg-linen/10 dark:text-linen transition-all duration-200 flex items-center justify-center"
            aria-label="Toggle Dark/Light Mode"
          >
            {theme === 'dark' ? <FaSun className="text-lg text-rosewood" /> : <FaMoon className="text-lg" />}
          </button>
        </nav>

        {/* Mobile Header Buttons */}
        <div className="flex md:hidden items-center gap-3">
          <button 
            onClick={toggleTheme}
            className="p-2 rounded-xl bg-mocha/5 hover:bg-mocha/10 text-mocha dark:bg-linen/5 dark:hover:bg-linen/10 dark:text-linen transition-all duration-200 flex items-center justify-center"
            aria-label="Toggle Dark/Light Mode"
          >
            {theme === 'dark' ? <FaSun className="text-lg text-rosewood" /> : <FaMoon className="text-lg" />}
          </button>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 rounded-xl bg-mocha/5 hover:bg-mocha/10 text-mocha dark:bg-linen/5 dark:hover:bg-linen/10 dark:text-linen transition-all duration-200 flex items-center justify-center"
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          >
            <svg className="w-6 h-6 stroke-current" fill="none" viewBox="0 0 24 24">
              {isMobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="absolute top-full left-0 right-0 bg-linen/95 dark:bg-mochaDark/95 backdrop-blur-md border-b border-clay/20 dark:border-linen/10 shadow-lg flex flex-col px-8 py-6 gap-4 md:hidden overflow-hidden z-40"
            >
              <a 
                href="#about" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="hover:text-rosewood dark:hover:text-rosewood transition-colors duration-200 font-medium py-1.5 text-base border-b border-clay/10 dark:border-linen/5"
              >
                About
              </a>
              <a 
                href="#skills" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="hover:text-rosewood dark:hover:text-rosewood transition-colors duration-200 font-medium py-1.5 text-base border-b border-clay/10 dark:border-linen/5"
              >
                Skills
              </a>
              <a 
                href="#projects" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="hover:text-rosewood dark:hover:text-rosewood transition-colors duration-200 font-medium py-1.5 text-base border-b border-clay/10 dark:border-linen/5"
              >
                Projects
              </a>
              <a 
                href="#resume" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="hover:text-rosewood dark:hover:text-rosewood transition-colors duration-200 font-medium py-1.5 text-base border-b border-clay/10 dark:border-linen/5"
              >
                Resume
              </a>
              <a 
                href="#contact" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="hover:text-rosewood dark:hover:text-rosewood transition-colors duration-200 font-medium py-1.5 text-base"
              >
                Contact
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-8 py-12 md:py-16 flex flex-col gap-20 w-full flex-grow relative">
        
        {/* Animated Soft Blobs for Creative Hero Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
          <motion.div
            animate={shouldReduceMotion ? {} : {
              x: [0, 50, -30, 0],
              y: [0, -50, 40, 0],
            }}
            transition={{
              duration: 15,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute top-10 left-10 w-72 h-72 rounded-full bg-rosewood/15 blur-3xl dark:bg-rosewood/5"
          />
          <motion.div
            animate={shouldReduceMotion ? {} : {
              x: [0, -40, 40, 0],
              y: [0, 50, -40, 0],
            }}
            transition={{
              duration: 18,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute top-1/4 right-10 w-80 h-80 rounded-full bg-clay/10 blur-3xl dark:bg-clay/5"
          />
        </div>

        {/* Hero Section */}
        <motion.section 
          id="about" 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="relative flex flex-col md:flex-row gap-12 items-center min-h-[60vh] justify-center py-8 z-10"
        >
          <motion.div 
            variants={itemVariants}
            className="flex-1 flex flex-col gap-6"
          >
            <span className="text-rosewood font-semibold tracking-wider uppercase text-xs">
              Welcome to my portfolio
            </span>
            <h1 className="font-display font-bold text-5xl md:text-7xl leading-tight tracking-tight text-mocha dark:text-linen">
              {personalInfo.name}
            </h1>
            <h2 className="font-body text-xl md:text-2xl font-medium text-clay dark:text-linen/85">
              {personalInfo.title}
            </h2>
            <p className="font-body text-sm md:text-base text-clay/80 dark:text-linen/60">
              at {personalInfo.institution}
            </p>

            <div className="flex flex-wrap gap-4 items-center mt-2">
              <motion.a
                whileHover={shouldReduceMotion ? {} : { scale: 1.05 }}
                whileTap={shouldReduceMotion ? {} : { scale: 0.95 }}
                href="#projects"
                className="bg-mocha text-linen hover:bg-clay dark:bg-rosewood dark:text-mochaDark dark:hover:bg-rosewood/80 font-medium px-8 py-4 rounded-xl shadow-md transition-all duration-300 inline-flex items-center gap-2 text-sm"
              >
                View Projects
              </motion.a>
              <motion.a
                whileHover={shouldReduceMotion ? {} : { scale: 1.05 }}
                whileTap={shouldReduceMotion ? {} : { scale: 0.95 }}
                href={personalInfo.resumeUrl}
                download="Malak_Gamal_CV.pdf"
                className="bg-rosewood/10 text-rosewood hover:bg-rosewood/20 dark:bg-clay/20 dark:text-linen dark:hover:bg-clay/30 font-medium px-8 py-4 rounded-xl transition-all duration-300 inline-flex items-center gap-2 text-sm"
              >
                Download CV
              </motion.a>
            </div>
          </motion.div>

          <motion.div 
            variants={itemVariants}
            className="flex-1 w-full flex justify-center"
          >
            <div className="relative w-80 h-80 md:w-96 md:h-96 rounded-3xl overflow-hidden shadow-2xl bg-white/30 backdrop-blur-md dark:bg-mocha/20 flex items-center justify-center border border-clay/20 dark:border-linen/10 transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-tr from-mocha/10 via-rosewood/20 to-transparent pointer-events-none" />
              <span className="font-display font-semibold italic text-[12rem] text-clay/35 dark:text-linen/20">
                {personalInfo.name[0]}
              </span>
            </div>
          </motion.div>
        </motion.section>

        {/* About Me Section */}
        <motion.section 
          id="about-me" 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="border-t border-clay/20 dark:border-linen/10 pt-16 flex flex-col gap-12 z-10"
        >
          <motion.div variants={itemVariants} className="flex flex-col gap-2">
            <span className="text-rosewood font-semibold tracking-wider uppercase text-xs">
              Who I Am
            </span>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-mocha dark:text-linen">About Me</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Bio Column */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col gap-6"
            >
              <p className="font-body text-lg leading-relaxed text-clay dark:text-linen/80">
                I'm a Business Technology student at CIC - Zayed Campus, passionate about bridging the gap between technology and business. Currently in my third year, I'm building a strong foundation in problem-solving, teamwork, and modern business tools while exploring how technology can drive smarter decisions.
              </p>
              
              <div className="flex flex-col gap-4 border-t border-clay/10 dark:border-linen/10 pt-6">
                <h3 className="font-display font-bold text-lg text-mocha dark:text-linen">Languages</h3>
                <div className="flex flex-wrap gap-3">
                  <span className="bg-white/40 dark:bg-mocha/20 border border-clay/10 dark:border-linen/10 rounded-xl px-4 py-2 text-sm text-clay dark:text-linen">
                    <strong>Arabic</strong> (Native)
                  </span>
                  <span className="bg-white/40 dark:bg-mocha/20 border border-clay/10 dark:border-linen/10 rounded-xl px-4 py-2 text-sm text-clay dark:text-linen">
                    <strong>English</strong>: {personalInfo.englishLevel} (currently improving through British Council course)
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Experience & Courses Column */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col gap-6"
            >
              <div className="bg-white/45 backdrop-blur-sm border border-clay/10 dark:bg-mocha/15 dark:border-linen/10 rounded-2xl p-6 flex flex-col gap-4 shadow-sm">
                <h3 className="font-display font-bold text-lg text-mocha dark:text-linen border-b border-clay/10 dark:border-linen/10 pb-3">
                  Activities & Training
                </h3>
                
                <div className="flex flex-col gap-4">
                  <div className="flex gap-4 items-start">
                    <div className="w-8 h-8 rounded-lg bg-rosewood/10 text-rosewood dark:bg-rosewood/20 dark:text-rosewood flex items-center justify-center flex-shrink-0 text-sm font-semibold">
                      XP
                    </div>
                    <div>
                      <h4 className="font-display font-semibold text-mocha dark:text-linen">
                        Delegate at X-Project
                      </h4>
                      <span className="text-xs text-rosewood">2025 - Present</span>
                      <p className="text-sm text-clay dark:text-linen/70 mt-1">
                        Developing leadership and communication skills in high-pace collaborative business cases.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4 items-start border-t border-clay/10 dark:border-linen/10 pt-4">
                    <div className="w-8 h-8 rounded-lg bg-rosewood/10 text-rosewood dark:bg-rosewood/20 dark:text-rosewood flex items-center justify-center flex-shrink-0 text-sm font-semibold">
                      EN
                    </div>
                    <div>
                      <h4 className="font-display font-semibold text-mocha dark:text-linen">
                        Member at Enactus CIC
                      </h4>
                      <span className="text-xs text-rosewood">IT Team</span>
                      <p className="text-sm text-clay dark:text-linen/70 mt-1">
                        Contributing to IT operations, web maintenance, and digital tools for team initiatives.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4 items-start border-t border-clay/10 dark:border-linen/10 pt-4">
                    <div className="w-8 h-8 rounded-lg bg-rosewood/10 text-rosewood dark:bg-rosewood/20 dark:text-rosewood flex items-center justify-center flex-shrink-0 text-sm font-semibold">
                      BC
                    </div>
                    <div>
                      <h4 className="font-display font-semibold text-mocha dark:text-linen">
                        English Language Course
                      </h4>
                      <span className="text-xs text-rosewood">British Council (2025)</span>
                      <p className="text-sm text-clay dark:text-linen/70 mt-1">
                        Enrolled in continuous language studies to refine advanced grammar, writing, and presentation tools.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Statistical Counters */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-6 max-w-2xl mx-auto w-full">
            <motion.div
              variants={itemVariants}
              className="bg-white/45 backdrop-blur-sm border border-clay/10 dark:bg-mocha/15 dark:border-linen/10 rounded-2xl p-6 flex flex-col items-center justify-center text-center shadow-sm"
            >
              <span className="font-display font-bold text-4xl md:text-5xl text-rosewood">
                <CountUp end={2} shouldReduceMotion={shouldReduceMotion} />
              </span>
              <span className="font-body text-sm font-medium text-mocha dark:text-linen mt-2">
                Projects Completed
              </span>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="bg-white/45 backdrop-blur-sm border border-clay/10 dark:bg-mocha/15 dark:border-linen/10 rounded-2xl p-6 flex flex-col items-center justify-center text-center shadow-sm"
            >
              <span className="font-display font-bold text-4xl md:text-5xl text-rosewood">
                <CountUp end={3} prefix="Year " shouldReduceMotion={shouldReduceMotion} />
              </span>
              <span className="font-body text-sm font-medium text-mocha dark:text-linen mt-2">
                Current Academic Year
              </span>
            </motion.div>
          </div>
        </motion.section>

        {/* Skills Section */}
        <motion.section 
          id="skills" 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="border-t border-clay/20 dark:border-linen/10 pt-16 flex flex-col gap-10 z-10"
        >
          <motion.div variants={itemVariants} className="flex flex-col gap-2">
            <h2 className="font-display font-bold text-3xl md:text-4xl text-mocha dark:text-linen">My Skills</h2>
            <p className="font-body text-clay dark:text-linen/70">Key strengths and technical areas I specialize in</p>
          </motion.div>

          {/* Technical Skills Subsection */}
          <div className="flex flex-col gap-6">
            <motion.h3 variants={itemVariants} className="font-display font-semibold text-xl text-mocha dark:text-linen border-l-4 border-rosewood pl-3">
              Technical Skills
            </motion.h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
              {skills
                .filter((skill) => skill.category === 'technical')
                .map((skill, index) => {
                  const Icon = skill.icon;
                  return (
                    <motion.div
                      key={index}
                      variants={itemVariants}
                      whileHover={shouldReduceMotion ? {} : { scale: 1.05 }}
                      className="bg-white/45 backdrop-blur-sm border border-clay/10 dark:bg-mocha/15 dark:border-linen/10 rounded-2xl p-6 flex flex-col items-center justify-center gap-3 text-center shadow-sm hover:shadow-md transition-all duration-300"
                    >
                      <div className="w-12 h-12 bg-rosewood/10 text-rosewood dark:bg-rosewood/20 dark:text-rosewood rounded-xl flex items-center justify-center text-2xl">
                        <Icon />
                      </div>
                      <span className="font-display font-bold text-base text-mocha dark:text-linen">{skill.name}</span>
                    </motion.div>
                  );
                })}
            </div>
          </div>

          {/* Tools & Development Subsection */}
          <div className="flex flex-col gap-6">
            <motion.h3 variants={itemVariants} className="font-display font-semibold text-xl text-mocha dark:text-linen border-l-4 border-rosewood pl-3">
              Tools & Development
            </motion.h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
              {skills
                .filter((skill) => skill.category === 'tools')
                .map((skill, index) => {
                  const Icon = skill.icon;
                  return (
                    <motion.div
                      key={index}
                      variants={itemVariants}
                      whileHover={shouldReduceMotion ? {} : { scale: 1.05 }}
                      className="bg-white/45 backdrop-blur-sm border border-clay/10 dark:bg-mocha/15 dark:border-linen/10 rounded-2xl p-6 flex flex-col items-center justify-center gap-3 text-center shadow-sm hover:shadow-md transition-all duration-300"
                    >
                      <div className="w-12 h-12 bg-rosewood/10 text-rosewood dark:bg-rosewood/20 dark:text-rosewood rounded-xl flex items-center justify-center text-2xl">
                        <Icon />
                      </div>
                      <span className="font-display font-bold text-base text-mocha dark:text-linen">{skill.name}</span>
                    </motion.div>
                  );
                })}
            </div>
          </div>
        </motion.section>

        {/* Projects Section */}
        <motion.section 
          id="projects" 
          variants={projectsContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="border-t border-clay/20 dark:border-linen/10 pt-16 flex flex-col gap-8 z-10"
        >
          <motion.div variants={projectCardVariants} className="flex flex-col gap-2">
            <h2 className="font-display font-bold text-3xl md:text-4xl text-mocha dark:text-linen">Featured Projects</h2>
            <p className="font-body text-clay dark:text-linen/70">Explore some of my academic and personal creations</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <motion.div 
                key={index} 
                variants={projectCardVariants}
                className="bg-white/50 backdrop-blur-sm border border-clay/25 dark:bg-mocha/15 dark:border-linen/10 rounded-3xl p-8 flex flex-col justify-between gap-6 shadow-md hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300"
              >
                <div className="flex flex-col gap-4">
                  <div className="flex flex-wrap gap-2">
                    {project.tags?.map((tag, tagIdx) => (
                      <span key={tagIdx} className="bg-linen text-clay dark:bg-clay/35 dark:text-linen text-xs px-3 py-1 rounded-full font-medium">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="font-display font-bold text-2xl text-mocha dark:text-linen">{project.title}</h3>
                  <p className="font-body text-sm text-clay dark:text-linen/80 leading-relaxed">{project.description}</p>
                </div>
                <div className="flex gap-4 border-t border-clay/10 dark:border-linen/10 pt-6">
                  <a 
                    href={project.live} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex-1 bg-mocha text-linen hover:bg-clay dark:bg-rosewood dark:text-mochaDark dark:hover:bg-rosewood/80 text-center font-medium py-3 rounded-xl shadow-sm transition-all duration-300 flex items-center justify-center gap-2 text-xs"
                    aria-label={`Open live demo of ${project.title}`}
                  >
                    <FaExternalLinkAlt className="text-[10px]" /> Live Demo
                  </a>
                  <a 
                    href={project.github} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex-1 bg-rosewood/15 text-rosewood hover:bg-rosewood/25 dark:bg-clay/20 dark:text-linen dark:hover:bg-clay/35 text-center font-medium py-3 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 text-xs"
                    aria-label={`View source code of ${project.title} on GitHub`}
                  >
                    <FaGithub /> Source Code
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Resume Section */}
        <motion.section 
          id="resume" 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="border-t border-clay/20 dark:border-linen/10 pt-16 flex flex-col gap-8 z-10"
        >
          <motion.div variants={itemVariants} className="flex flex-col gap-2">
            <h2 className="font-display font-bold text-3xl md:text-4xl text-mocha dark:text-linen">Resume</h2>
            <p className="font-body text-clay dark:text-linen/70">My academic background and education status</p>
          </motion.div>
          
          <motion.div 
            variants={itemVariants}
            className="bg-white/45 backdrop-blur-sm border border-clay/10 dark:bg-mocha/15 dark:border-linen/10 rounded-3xl p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 shadow-md"
          >
            <div className="flex flex-col gap-4">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-rosewood">
                  Education
                </span>
                <h3 className="font-display font-bold text-2xl text-mocha dark:text-linen mt-1">
                  {personalInfo.institution}
                </h3>
              </div>
              <p className="font-body text-base text-clay dark:text-linen/80">
                Pursuing a degree as a <strong className="text-mocha dark:text-linen">{personalInfo.title}</strong>.
              </p>
              <div className="flex items-center gap-2 text-sm text-clay dark:text-linen/60">
                <FaMapMarkerAlt className="text-rosewood" /> {personalInfo.location}
              </div>
            </div>
            <div className="flex flex-wrap gap-4 self-stretch md:self-auto justify-center">
              <motion.a
                whileHover={shouldReduceMotion ? {} : { scale: 1.05 }}
                whileTap={shouldReduceMotion ? {} : { scale: 0.95 }}
                href={personalInfo.resumeUrl}
                download="Malak_Gamal_CV.pdf"
                className="bg-mocha text-linen hover:bg-clay dark:bg-rosewood dark:text-mochaDark dark:hover:bg-rosewood/80 font-medium px-6 py-4 rounded-xl shadow-md transition-all duration-300 inline-flex items-center gap-2 text-sm whitespace-nowrap justify-center"
              >
                Download CV
              </motion.a>
              <motion.button
                whileHover={shouldReduceMotion ? {} : { scale: 1.05 }}
                whileTap={shouldReduceMotion ? {} : { scale: 0.95 }}
                onClick={() => navigateTo('/resume')}
                className="bg-rosewood/15 text-rosewood hover:bg-rosewood/25 dark:bg-clay/20 dark:text-linen dark:hover:bg-clay/35 font-medium px-6 py-4 rounded-xl transition-all duration-300 inline-flex items-center gap-2 text-sm whitespace-nowrap justify-center cursor-pointer"
              >
                View CV
              </motion.button>
            </div>
          </motion.div>

          {/* Career Path Timeline */}
          <motion.div 
            variants={itemVariants}
            className="bg-white/45 backdrop-blur-sm border border-clay/10 dark:bg-mocha/15 dark:border-linen/10 rounded-3xl p-8 flex flex-col gap-6 shadow-md"
          >
            <h3 className="font-display font-bold text-xl text-mocha dark:text-linen border-l-4 border-rosewood pl-3">
              Academic & Professional Path
            </h3>
            <div className="relative border-l border-clay/30 dark:border-linen/20 ml-4 pl-6 flex flex-col gap-8">
              {careerPath.map((item, idx) => (
                <div key={idx} className="relative">
                  <div className="absolute -left-[33px] top-1.5 w-4 h-4 rounded-full bg-rosewood border-4 border-linen dark:border-mochaDark shadow" />
                  <div className="flex flex-col gap-2">
                    <div className="flex flex-wrap items-baseline gap-2">
                      <span className="font-mono text-xs font-bold text-rosewood bg-rosewood/10 dark:bg-rosewood/20 px-2 py-0.5 rounded-md">
                        {item.timeframe}
                      </span>
                      <h4 className="font-display font-semibold text-lg text-mocha dark:text-linen">
                        {item.phase}
                      </h4>
                    </div>
                    <ul className="list-disc pl-5 text-sm text-clay dark:text-linen/80 flex flex-col gap-1.5">
                      {item.tasks.map((task, taskIdx) => (
                        <li key={taskIdx}>{task}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.section>

        {/* Contact Section */}
        <motion.section 
          id="contact" 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="border-t border-clay/20 dark:border-linen/10 pt-16 pb-8 flex flex-col md:flex-row gap-12 items-center justify-between z-10 w-full"
        >
          <motion.div variants={itemVariants} className="max-w-md flex flex-col gap-6 w-full">
            <div className="flex flex-col gap-2">
              <h2 className="font-display font-bold text-3xl md:text-4xl text-mocha dark:text-linen">Let's Connect</h2>
              <p className="font-body text-clay dark:text-linen/70 leading-relaxed">
                Have questions, opportunities, or projects you want to discuss? Feel free to reach out directly using the form, or via my contact details below.
              </p>
            </div>

            {/* Contact Details List */}
            <div className="flex flex-col gap-4 text-sm text-clay dark:text-linen/80">
              <a href={`mailto:${personalInfo.email}`} className="flex items-center gap-3 hover:text-rosewood transition-colors group">
                <div className="w-10 h-10 rounded-xl bg-rosewood/10 text-rosewood dark:bg-rosewood/20 flex items-center justify-center text-lg flex-shrink-0 group-hover:scale-105 transition-all">
                  <FaEnvelope />
                </div>
                <span>{personalInfo.email}</span>
              </a>
              <a href={`tel:${personalInfo.phone}`} className="flex items-center gap-3 hover:text-rosewood transition-colors group">
                <div className="w-10 h-10 rounded-xl bg-rosewood/10 text-rosewood dark:bg-rosewood/20 flex items-center justify-center text-lg flex-shrink-0 group-hover:scale-105 transition-all">
                  <FaPhone />
                </div>
                <span>{personalInfo.phone}</span>
              </a>
              <div className="flex items-center gap-3 group">
                <div className="w-10 h-10 rounded-xl bg-rosewood/10 text-rosewood dark:bg-rosewood/20 flex items-center justify-center text-lg flex-shrink-0 group-hover:scale-105 transition-all">
                  <FaMapMarkerAlt />
                </div>
                <span>{personalInfo.location}</span>
              </div>
            </div>
          </motion.div>

          <motion.div 
            variants={itemVariants}
            className="w-full max-w-md bg-white/40 backdrop-blur-md border border-clay/20 dark:bg-mocha/15 dark:border-linen/10 p-8 rounded-3xl shadow-xl w-full"
          >
            <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
              <AnimatePresence mode="wait">
                {submitStatus === 'success' && (
                  <motion.div
                    key="success-msg"
                    initial={{ opacity: 0, height: 0, y: -10 }}
                    animate={{ opacity: 1, height: 'auto', y: 0 }}
                    exit={{ opacity: 0, height: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="bg-clay/10 border border-clay/25 text-mocha dark:bg-rosewood/10 dark:border-rosewood/25 dark:text-linen p-4 rounded-xl flex items-center gap-3 text-sm font-medium overflow-hidden"
                  >
                    <FaCheckCircle className="text-rosewood text-xl flex-shrink-0" />
                    <span>Message sent successfully! I will respond shortly.</span>
                  </motion.div>
                )}

                {submitStatus === 'error' && (
                  <motion.div
                    key="error-msg"
                    initial={{ opacity: 0, height: 0, y: -10 }}
                    animate={{ opacity: 1, height: 'auto', y: 0 }}
                    exit={{ opacity: 0, height: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="bg-rosewood/10 border border-rosewood/20 text-rosewood p-4 rounded-xl flex items-center gap-3 text-sm font-medium overflow-hidden"
                  >
                    <FaExclamationTriangle className="text-xl flex-shrink-0" />
                    <span>Failed to send the message. Please check connection.</span>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="name" className="font-body text-xs font-bold text-mocha dark:text-linen tracking-wide uppercase">
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  placeholder="Your Name"
                  disabled={isSending}
                  {...register('name')}
                  className="w-full bg-linen/50 dark:bg-mochaDark/50 border border-clay/35 dark:border-linen/20 rounded-xl px-4 py-3 text-mocha dark:text-linen placeholder-clay/60 focus:outline-none focus:ring-2 focus:ring-rosewood/50 disabled:opacity-50 transition-all font-body text-sm"
                />
                {errors.name && (
                  <span className="text-rosewood text-xs font-semibold mt-1">
                    {errors.name.message}
                  </span>
                )}
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="email" className="font-body text-xs font-bold text-mocha dark:text-linen tracking-wide uppercase">
                  Email Address
                </label>
                <input
                  id="email"
                  type="text"
                  placeholder="you@example.com"
                  disabled={isSending}
                  {...register('email')}
                  className="w-full bg-linen/50 dark:bg-mochaDark/50 border border-clay/35 dark:border-linen/20 rounded-xl px-4 py-3 text-mocha dark:text-linen placeholder-clay/60 focus:outline-none focus:ring-2 focus:ring-rosewood/50 disabled:opacity-50 transition-all font-body text-sm"
                />
                {errors.email && (
                  <span className="text-rosewood text-xs font-semibold mt-1">
                    {errors.email.message}
                  </span>
                )}
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="message" className="font-body text-xs font-bold text-mocha dark:text-linen tracking-wide uppercase">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={4}
                  placeholder="Write your message here..."
                  disabled={isSending}
                  {...register('message')}
                  className="w-full bg-linen/50 dark:bg-mochaDark/50 border border-clay/35 dark:border-linen/20 rounded-xl px-4 py-3 text-mocha dark:text-linen placeholder-clay/60 focus:outline-none focus:ring-2 focus:ring-rosewood/50 disabled:opacity-50 transition-all font-body text-sm resize-none"
                />
                {errors.message && (
                  <span className="text-rosewood text-xs font-semibold mt-1">
                    {errors.message.message}
                  </span>
                )}
              </div>

              <motion.button
                whileHover={isSending ? {} : { scale: 1.02 }}
                whileTap={isSending ? {} : { scale: 0.98 }}
                type="submit"
                disabled={isSending}
                className="w-full bg-mocha text-linen hover:bg-clay dark:bg-rosewood dark:text-mochaDark dark:hover:bg-rosewood/80 font-medium py-3 rounded-xl shadow-md disabled:opacity-55 transition-all duration-300 flex items-center justify-center gap-2 text-sm"
              >
                {isSending ? (
                  <>
                    <FaSpinner className="animate-spin text-sm" /> Sending...
                  </>
                ) : (
                  <>
                    Send Message <FaPaperPlane className="text-xs" />
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </motion.section>
      </main>

      {/* Footer */}
      <footer className="border-t border-clay/10 dark:border-linen/10 py-8 px-8 flex flex-col md:flex-row justify-between items-center max-w-6xl mx-auto w-full gap-4 text-center md:text-left text-xs text-clay dark:text-linen/60">
        <p>&copy; {new Date().getFullYear()} {personalInfo.name}. All rights reserved.</p>
        <div className="flex gap-4 items-center">
          <a 
            href={personalInfo.github} 
            target="_blank" 
            rel="noreferrer" 
            className="w-8 h-8 rounded-lg bg-mocha/5 hover:bg-mocha/10 text-mocha dark:bg-linen/5 dark:hover:bg-linen/10 dark:text-linen flex items-center justify-center text-lg transition-colors duration-200"
            aria-label={`${personalInfo.name}'s GitHub Profile`}
          >
            <FaGithub />
          </a>
          <a 
            href={personalInfo.linkedin} 
            target="_blank" 
            rel="noreferrer" 
            className="w-8 h-8 rounded-lg bg-mocha/5 hover:bg-mocha/10 text-mocha dark:bg-linen/5 dark:hover:bg-linen/10 dark:text-linen flex items-center justify-center text-lg transition-colors duration-200"
            aria-label={`${personalInfo.name}'s LinkedIn Profile`}
          >
            <FaLinkedin />
          </a>
          {personalInfo.instagram && (
            <a 
              href={personalInfo.instagram} 
              target="_blank" 
              rel="noreferrer" 
              className="w-8 h-8 rounded-lg bg-mocha/5 hover:bg-mocha/10 text-mocha dark:bg-linen/5 dark:hover:bg-linen/10 dark:text-linen flex items-center justify-center text-lg transition-colors duration-200"
              aria-label="Instagram"
            >
              <FaInstagram />
            </a>
          )}
        </div>
      </footer>
    </div>
  );
}

export default App;
