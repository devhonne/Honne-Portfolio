import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowRight, 
  FileText, 
  Mail, 
  MapPin, 
  GraduationCap, 
  CheckCircle2,
  Terminal
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { scrollToSection } from '../utils/helpers';

export default function Hero({ onOpenResume }) {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(120);

  // Typewriter effect for animated role titles
  useEffect(() => {
    const roles = personalInfo.roles;
    const fullRole = roles[currentRoleIndex];

    const handleTyping = () => {
      if (!isDeleting) {
        // Typing forward
        setCurrentText(fullRole.substring(0, currentText.length + 1));
        if (currentText.length + 1 === fullRole.length) {
          // Pause at full word before deleting
          setTypingSpeed(1800);
          setIsDeleting(true);
        } else {
          setTypingSpeed(90);
        }
      } else {
        // Deleting
        setCurrentText(fullRole.substring(0, currentText.length - 1));
        if (currentText.length === 0) {
          setIsDeleting(false);
          setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
          setTypingSpeed(400);
        } else {
          setTypingSpeed(45);
        }
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentRoleIndex, typingSpeed]);

  return (
    <section id="hero" className="section-card mt-24 py-16 md:py-24">
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

          {/* Left Column: Hero Content */}
          <motion.div
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 flex flex-col items-start text-left space-y-4"
          >
            {/* University & Degree Pill */}
            <div className="pill text-xs sm:text-sm">
              <span>{personalInfo.degree}</span>
              <span className="text-gray-400">•</span>
              <span className="text-black">{personalInfo.university} '27</span>
            </div>

            {/* Name Heading */}
            <h1 className="text-5xl md:text-6xl font-bold text-black">Hi, I'm</h1>
            <h1 className="text-4xl md:text-5xl font-bold text-pink-600">{personalInfo.name}</h1>

            {/* Animated Role Titles */}
            <p className="text-xl md:text-2xl font-medium min-h-[2.25rem]">
              <span className="text-gray-700">Specializing as an </span>
              <span className="text-black font-semibold">
                {currentText}
                <span className="animate-pulse text-pink-600">|</span>
              </span>
            </p>

            {/* Professional Introduction */}
            <p className="text-lg md:text-xl text-gray-700 leading-relaxed max-w-2xl">
              {personalInfo.bio}
            </p>

            {/* Call To Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto pt-2">
              <button onClick={() => scrollToSection('projects')} className="btn-dark w-full sm:w-auto group">
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>

              <button onClick={onOpenResume} className="btn-light w-full sm:w-auto">
                <FileText className="w-4 h-4 text-pink-600" />
                <span>Download Resume</span>
              </button>

              <button
                onClick={() => scrollToSection('contact')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-medium text-gray-700 hover:text-pink-600 transition-colors cursor-pointer"
              >
                <Mail className="w-4 h-4" />
                <span>Contact</span>
              </button>
            </div>

            {/* Quick Meta Badges */}
            <div className="flex flex-wrap items-center gap-3 pt-4">
              <span className="pill text-xs">
                <MapPin className="w-3.5 h-3.5" />
                <span>Amaravati, Andhra Pradesh, India</span>
              </span>
              <span className="pill text-xs">
                <GraduationCap className="w-3.5 h-3.5" />
                <span>SRM University AP</span>
              </span>
              <span className="pill text-xs">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Oracle Java SE 17 Certified</span>
              </span>
            </div>
          </motion.div>

          {/* Right Column: Profile Code Card */}
          <motion.div
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="w-full max-w-md rounded-xl bg-white border-2 border-black shadow-lg overflow-hidden">
              {/* Title Bar */}
              <div className="flex items-center justify-between px-4 py-3 bg-pink-100 border-b-2 border-black">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-pink-500 inline-block" />
                  <span className="w-3 h-3 rounded-full bg-pink-300 inline-block" />
                  <span className="w-3 h-3 rounded-full bg-pink-200 inline-block" />
                </div>
                <div className="flex items-center gap-1 text-[11px] font-mono text-gray-700">
                  <Terminal className="w-3 h-3 text-pink-600" />
                  <span>devisree_profile.py</span>
                </div>
                <div className="w-10" />
              </div>

              {/* Code Body */}
              <div className="p-4 sm:p-5 font-mono text-xs sm:text-[13px] leading-relaxed text-gray-800 overflow-x-auto">
                <div className="text-gray-400 mb-1"># Devisree Honne • Technical Profile</div>
                <div>
                  <span className="text-pink-600">class</span> <span className="text-blue-700">AIEngineer</span>:
                </div>
                <div className="pl-4">
                  <span className="text-pink-600">name</span> = <span className="text-green-700">"Devisree Honne"</span>
                </div>
                <div className="pl-4">
                  <span className="text-pink-600">university</span> = <span className="text-green-700">"SRM University AP"</span>
                </div>
                <div className="pl-4">
                  <span className="text-pink-600">specialization</span> = <span className="text-green-700">"AI &amp; ML (2027)"</span>
                </div>
                <div className="pl-4">
                  <span className="text-pink-600">certifications</span> = [<span className="text-green-700">"OCP: Java SE 17"</span>]
                </div>
                <div className="pl-4">
                  <span className="text-pink-600">patent_application</span> = <span className="text-green-700">"IN-202641108206"</span>
                </div>
                <div className="pl-4">
                  <span className="text-pink-600">core_stack</span> = [
                </div>
                <div className="pl-8 text-blue-700">
                  "Python", "PyTorch", "TinyML",
                </div>
                <div className="pl-8 text-blue-700">
                  "Airflow", "Docker", "Qiskit", "React"
                </div>
                <div className="pl-4">]</div>
                <div className="pl-4 mt-1">
                  <span className="text-pink-600">def</span> <span className="text-blue-700">objective</span>():
                </div>
                <div className="pl-8 text-green-700">
                  return "Deploying edge AI &amp; scalable pipelines"
                </div>
              </div>

              {/* Footer Links */}
              <div className="px-4 py-3 bg-pink-50 border-t-2 border-black flex items-center justify-between text-xs">
                <span className="text-gray-700">Connect with me:</span>
                <div className="flex items-center gap-3">
                  <a href={personalInfo.links.github} target="_blank" rel="noopener noreferrer" className="link-blue">
                    GitHub ↗
                  </a>
                  <a href={personalInfo.links.linkedin} target="_blank" rel="noopener noreferrer" className="link-blue">
                    LinkedIn ↗
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Key Stats Strip */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-14"
        >
          {personalInfo.stats.map((stat, i) => (
            <div key={i} className="pink-card flex flex-col items-center justify-center text-center">
              <div className="text-2xl sm:text-3xl font-extrabold text-pink-600 mb-1">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm text-gray-700 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
