import React from 'react';
import { motion } from 'framer-motion';
import { 
  GraduationCap, 
  Cpu, 
  Code2, 
  Brain, 
  MapPin, 
  CheckCircle2,
  Sparkles
} from 'lucide-react';
import SectionHeader from './SectionHeader';
import { personalInfo, education } from '../data/portfolioData';

export default function About() {
  return (
    <section id="about" className="section-card">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          badge="About Me"
          title="Bridging Theoretical AI with High-Impact Engineering"
          subtitle="A passionate Computer Science Engineering undergraduate specializing in AI & ML, dedicated to crafting resilient edge systems, automated data architectures, and quantum algorithms."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Main Story & Philosophy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 flex flex-col justify-between"
          >
            <div className="space-y-4 text-gray-700 leading-relaxed text-lg md:text-xl">
              <div className="flex items-center gap-2 text-pink-600 font-semibold text-sm">
                <Sparkles className="w-4 h-4" />
                <span>Professional Background</span>
              </div>

              {personalInfo.aboutDetailed.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Core Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
              <div className="pink-card p-4">
                <div className="w-9 h-9 rounded-full bg-white shadow flex items-center justify-center text-pink-600 mb-2">
                  <Cpu className="w-4 h-4" />
                </div>
                <div className="text-sm font-bold text-black mb-0.5">Edge AI &amp; TinyML</div>
                <p className="text-xs text-gray-600">On-device quantization, INT8 inference, and sub-watt microcontrollers.</p>
              </div>
              <div className="pink-card p-4">
                <div className="w-9 h-9 rounded-full bg-white shadow flex items-center justify-center text-pink-600 mb-2">
                  <Code2 className="w-4 h-4" />
                </div>
                <div className="text-sm font-bold text-black mb-0.5">Reliable Systems</div>
                <p className="text-xs text-gray-600">Robust Java SE 17 design, Dockerized services, and clean architecture.</p>
              </div>
              <div className="pink-card p-4">
                <div className="w-9 h-9 rounded-full bg-white shadow flex items-center justify-center text-pink-600 mb-2">
                  <Brain className="w-4 h-4" />
                </div>
                <div className="text-sm font-bold text-black mb-0.5">Quantum ML</div>
                <p className="text-xs text-gray-600">Variational Quantum Circuits (VQCs) and Qiskit circuit optimization.</p>
              </div>
            </div>
          </motion.div>

          {/* Academic Background Card & Quick Facts */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-5 flex flex-col justify-between space-y-6"
          >
            {/* Education Box */}
            <div className="pink-card p-6 flex-1">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2 text-pink-600 font-semibold text-sm">
                  <GraduationCap className="w-5 h-5" />
                  <span>Academic Qualification</span>
                </div>
                <span className="tag">{education.duration}</span>
              </div>

              <h3 className="text-xl font-bold text-black mb-1">
                {education.degree}
              </h3>
              <div className="text-sm font-semibold text-pink-600 mb-2">
                {education.major}
              </div>
              <div className="text-xs text-gray-700 mb-4 inline-block bg-white px-2 py-1 rounded-md shadow-sm">
                Specialization: {education.specialization}
              </div>

              <div className="flex items-center gap-2 text-sm text-gray-700 mb-4 pb-4 border-b border-pink-200">
                <MapPin className="w-4 h-4 text-pink-600 shrink-0" />
                <span>{education.institution}, {education.location}</span>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-semibold text-gray-800 uppercase tracking-wider mb-2">
                  Key Academic Highlights:
                </div>
                {education.highlights.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-gray-700">
                    <CheckCircle2 className="w-4 h-4 text-pink-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Summary Snapshot Card */}
            <div className="white-card">
              <div className="grid grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="text-gray-500 block">Graduation:</span>
                  <span className="text-black font-semibold">{personalInfo.graduation}</span>
                </div>
                <div>
                  <span className="text-gray-500 block">Status:</span>
                  <span className="text-pink-600 font-semibold">Active Student</span>
                </div>
                <div>
                  <span className="text-gray-500 block">Primary Focus:</span>
                  <span className="text-black font-semibold">AI, ML &amp; Edge Systems</span>
                </div>
                <div>
                  <span className="text-gray-500 block">Languages:</span>
                  <span className="text-black font-semibold">Python, Java, C++, SQL</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
