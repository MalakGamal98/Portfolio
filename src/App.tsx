import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaPaperPlane, 
  FaEnvelope, 
  FaCheckCircle, 
  FaGithub, 
  FaLinkedin, 
  FaMapMarkerAlt, 
  FaGraduationCap, 
  FaPhone,
  FaExternalLinkAlt
} from 'react-icons/fa';
import { personalInfo } from './data/personalInfo';
import { skills } from './data/skills';
import { projects } from './data/projects';

// Zod Schema for subscription form
const subscriptionSchema = z.object({
  email: z.string().min(1, 'Email is required').email('Please enter a valid email address'),
});

type SubscriptionInput = z.infer<typeof subscriptionSchema>;

function App() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<SubscriptionInput>({
    resolver: zodResolver(subscriptionSchema),
  });

  const onSubmit = () => {
    setIsSubmitted(true);
    reset();
  };

  return (
    <div className="min-h-screen bg-linen text-mocha flex flex-col justify-between selection:bg-rosewood selection:text-linen">
      {/* Navigation */}
      <header className="border-b border-clay/20 py-6 px-8 flex justify-between items-center max-w-6xl mx-auto w-full">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-mocha rounded-xl flex items-center justify-center shadow-lg">
            <span className="font-display font-bold text-linen text-xl">
              {personalInfo.name[0]}
            </span>
          </div>
          <span className="font-display font-bold text-xl tracking-tight text-mocha">
            {personalInfo.name}.
          </span>
        </div>
        <nav className="flex gap-6 text-sm font-medium">
          <a href="#about" className="hover:text-rosewood transition-colors duration-200">About</a>
          <a href="#skills" className="hover:text-rosewood transition-colors duration-200">Skills</a>
          <a href="#projects" className="hover:text-rosewood transition-colors duration-200">Projects</a>
          <a href="#subscribe" className="hover:text-rosewood transition-colors duration-200">Contact</a>
        </nav>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-8 py-12 md:py-16 flex flex-col gap-20 w-full flex-grow">
        
        {/* Hero Section */}
        <section id="about" className="flex flex-col md:flex-row gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex-1 flex flex-col gap-6"
          >
            <span className="text-rosewood font-semibold tracking-wider uppercase text-xs">
              Welcome to my portfolio
            </span>
            <h1 className="font-display font-bold text-5xl md:text-6xl leading-tight tracking-tight text-mocha">
              Hi, I'm {personalInfo.name}
            </h1>
            <p className="font-body text-lg leading-relaxed text-clay max-w-lg">
              I am a {personalInfo.title} at {personalInfo.institution}, graduating in {personalInfo.graduationYear}. I specialize in bridging technology and business strategies.
            </p>
            
            {/* Metadata Badges */}
            <div className="flex flex-wrap gap-4 text-sm text-clay">
              <span className="flex items-center gap-2">
                <FaMapMarkerAlt /> {personalInfo.location}
              </span>
              <span className="flex items-center gap-2">
                <FaGraduationCap /> Class of {personalInfo.graduationYear}
              </span>
              <span className="flex items-center gap-2">
                <FaPhone /> {personalInfo.phone}
              </span>
            </div>

            {/* Social & Contact Actions */}
            <div className="flex gap-4 items-center">
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="bg-mocha text-linen hover:bg-clay font-medium px-6 py-3 rounded-xl shadow-md transition-all duration-300 inline-flex items-center gap-2 text-sm"
              >
                <FaLinkedin /> LinkedIn
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                className="bg-rosewood/10 text-rosewood hover:bg-rosewood/20 font-medium px-6 py-3 rounded-xl transition-all duration-300 inline-flex items-center gap-2 text-sm"
              >
                <FaGithub /> GitHub
              </motion.a>
            </div>
          </motion.div>

          {/* Graphic/Avatar Placeholder */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="flex-1 w-full flex justify-center"
          >
            <div className="relative w-80 h-80 md:w-90 md:h-90 rounded-3xl overflow-hidden shadow-2xl bg-clay/20 flex items-center justify-center border border-clay/30">
              <div className="absolute inset-0 bg-gradient-to-tr from-mocha/20 via-rosewood/10 to-transparent pointer-events-none" />
              <span className="font-display font-semibold italic text-9xl text-clay/40">
                {personalInfo.name[0]}
              </span>
            </div>
          </motion.div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="border-t border-clay/20 pt-16 flex flex-col gap-10">
          <div className="flex flex-col gap-2">
            <h2 className="font-display font-bold text-3xl md:text-4xl text-mocha">My Skills</h2>
            <p className="font-body text-clay">Key strengths and technical areas I specialize in</p>
          </div>

          {/* Technical Skills Subsection */}
          <div className="flex flex-col gap-6">
            <h3 className="font-display font-semibold text-xl text-mocha border-l-4 border-rosewood pl-3">
              Technical Skills
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
              {skills
                .filter((skill) => skill.category === 'technical')
                .map((skill, index) => {
                  const Icon = skill.icon;
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.08 }}
                      whileHover={{ scale: 1.05 }}
                      className="bg-white/45 backdrop-blur-sm border border-clay/10 rounded-2xl p-6 flex flex-col items-center justify-center gap-3 text-center shadow-sm hover:shadow-md transition-all duration-300"
                    >
                      <div className="w-12 h-12 bg-rosewood/10 text-rosewood rounded-xl flex items-center justify-center text-2xl">
                        <Icon />
                      </div>
                      <span className="font-display font-bold text-base text-mocha">{skill.name}</span>
                    </motion.div>
                  );
                })}
            </div>
          </div>

          {/* Tools & Development Subsection */}
          <div className="flex flex-col gap-6">
            <h3 className="font-display font-semibold text-xl text-mocha border-l-4 border-rosewood pl-3">
              Tools & Development
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
              {skills
                .filter((skill) => skill.category === 'tools')
                .map((skill, index) => {
                  const Icon = skill.icon;
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.08 }}
                      whileHover={{ scale: 1.05 }}
                      className="bg-white/45 backdrop-blur-sm border border-clay/10 rounded-2xl p-6 flex flex-col items-center justify-center gap-3 text-center shadow-sm hover:shadow-md transition-all duration-300"
                    >
                      <div className="w-12 h-12 bg-rosewood/10 text-rosewood rounded-xl flex items-center justify-center text-2xl">
                        <Icon />
                      </div>
                      <span className="font-display font-bold text-base text-mocha">{skill.name}</span>
                    </motion.div>
                  );
                })}
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="border-t border-clay/20 pt-16 flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <h2 className="font-display font-bold text-3xl md:text-4xl text-mocha">Featured Projects</h2>
            <p className="font-body text-clay">Explore some of my academic and personal creations</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div key={index} className="bg-white/50 backdrop-blur-sm border border-clay/25 rounded-3xl p-8 flex flex-col justify-between gap-6 shadow-md hover:shadow-lg transition-all duration-300">
                <div className="flex flex-col gap-4">
                  <div className="flex flex-wrap gap-2">
                    {project.tags?.map((tag, tagIdx) => (
                      <span key={tagIdx} className="bg-linen text-clay text-xs px-3 py-1 rounded-full font-medium">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="font-display font-bold text-2xl text-mocha">{project.title}</h3>
                  <p className="font-body text-sm text-clay leading-relaxed">{project.description}</p>
                </div>
                <div className="flex gap-4 border-t border-clay/10 pt-6">
                  <a 
                    href={project.live} 
                    target="_blank" 
                    rel="noreferrer"
                    className="flex-1 bg-mocha text-linen hover:bg-clay text-center font-medium py-3 rounded-xl shadow-sm transition-all duration-300 flex items-center justify-center gap-2 text-xs"
                  >
                    <FaExternalLinkAlt className="text-[10px]" /> Live Demo
                  </a>
                  <a 
                    href={project.github} 
                    target="_blank" 
                    rel="noreferrer"
                    className="flex-1 bg-rosewood/15 text-rosewood hover:bg-rosewood/25 text-center font-medium py-3 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 text-xs"
                  >
                    <FaGithub /> Source Code
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Subscribe/Contact Section */}
        <section id="subscribe" className="border-t border-clay/20 pt-16 pb-8 flex flex-col md:flex-row gap-12 items-center justify-between">
          <div className="max-w-md flex flex-col gap-4">
            <h2 className="font-display font-bold text-3xl md:text-4xl text-mocha">Let's Connect</h2>
            <p className="font-body text-clay leading-relaxed">
              Have questions, opportunities, or projects you want to discuss? Feel free to reach out via email directly at <a href={`mailto:${personalInfo.email}`} className="text-rosewood underline">{personalInfo.email}</a> or fill out the form below.
            </p>
          </div>

          <div className="w-full max-w-md bg-white/40 backdrop-blur-md border border-clay/20 p-8 rounded-3xl shadow-xl">
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.form 
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit(onSubmit)}
                  className="flex flex-col gap-4"
                >
                  <div className="flex flex-col gap-2">
                    <label htmlFor="email" className="font-body text-sm font-semibold text-mocha flex items-center gap-2">
                      <FaEnvelope className="text-clay" /> Email Address
                    </label>
                    <input
                      id="email"
                      type="text"
                      placeholder="you@example.com"
                      {...register('email')}
                      className="w-full bg-linen/50 border border-clay/35 rounded-xl px-4 py-3 text-mocha placeholder-clay/60 focus:outline-none focus:ring-2 focus:ring-rosewood/50 transition-all font-body text-sm"
                    />
                    {errors.email && (
                      <span className="text-rosewood text-xs font-medium font-body mt-1">
                        {errors.email.message}
                      </span>
                    )}
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="w-full bg-mocha text-linen hover:bg-clay font-medium py-3 rounded-xl shadow-md transition-all duration-300 flex items-center justify-center gap-2 text-sm"
                  >
                    Send Message <FaPaperPlane className="text-xs" />
                  </motion.button>
                </motion.form>
              ) : (
                <motion.div 
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-6 flex flex-col items-center gap-4"
                >
                  <FaCheckCircle className="text-clay text-5xl" />
                  <div>
                    <h3 className="font-display font-bold text-xl text-mocha">Message Sent!</h3>
                    <p className="font-body text-sm text-clay mt-1">Thank you, I will get back to you soon.</p>
                  </div>
                  <button 
                    onClick={() => setIsSubmitted(false)}
                    className="text-xs text-rosewood hover:underline mt-2 font-medium"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-clay/10 py-8 text-center text-xs text-clay max-w-6xl mx-auto w-full">
        <p>&copy; {new Date().getFullYear()} {personalInfo.name}. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
