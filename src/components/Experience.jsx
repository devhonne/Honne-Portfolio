import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, CheckCircle2, AlertTriangle } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { experiences } from '../data/portfolioData';

export default function Experience() {
  return (
    <section id="experience" className="section-card">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          badge="Work & Research Experience"
          title="Practical Engineering in Production & Labs"
          subtitle="Applied experience translating deep learning research and computer vision pipelines into practical, resource-constrained environments."
        />

        <div className="max-w-4xl mx-auto">
          <div className="relative border-l-2 border-black ml-4 sm:ml-8 space-y-10">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative pl-6 sm:pl-10"
              >
                {/* Timeline node */}
                <div className="absolute -left-[17px] top-1.5 w-8 h-8 rounded-full bg-pink-600 border-2 border-black flex items-center justify-center text-white">
                  <Briefcase className="w-3.5 h-3.5" />
                </div>

                {/* Experience Card */}
                <div className="pink-card p-6 sm:p-8">
                  {/* Header Row */}
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-3">
                    <div>
                      <span className="tag mb-2">{exp.type}</span>
                      <h3 className="text-xl sm:text-2xl font-semibold text-black">
                        {exp.role}
                      </h3>
                      <div className="text-sm font-semibold text-pink-600">
                        {exp.company}
                      </div>
                    </div>

                    <div className="flex flex-col sm:items-end text-xs text-gray-600 mt-1 sm:mt-0">
                      <div className="flex items-center gap-1.5 text-black font-medium">
                        <Calendar className="w-3.5 h-3.5 text-pink-600" />
                        <span>{exp.period}</span>
                      </div>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        <MapPin className="w-3.5 h-3.5" />
                        <span>{exp.location}</span>
                      </div>
                    </div>
                  </div>

                  {/* Date Verification Note */}
                  {exp.dateNote && (
                    <div className="flex items-start gap-2 p-3 rounded-xl bg-yellow-50 border-2 border-yellow-400 text-yellow-900 text-xs mb-5">
                      <AlertTriangle className="w-4 h-4 text-yellow-600 shrink-0 mt-0.5" />
                      <span>
                        <strong className="font-semibold">Publication Notice:</strong> {exp.dateNote}
                      </span>
                    </div>
                  )}

                  {/* Summary */}
                  <p className="text-sm sm:text-base text-gray-700 mb-5 leading-relaxed">
                    {exp.summary}
                  </p>

                  {/* Bullet Points */}
                  <div className="space-y-2.5 mb-6">
                    {exp.responsibilities.map((resp, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-sm text-gray-700">
                        <CheckCircle2 className="w-4 h-4 text-pink-600 shrink-0 mt-0.5" />
                        <span>{resp}</span>
                      </div>
                    ))}
                  </div>

                  {/* Skills tags */}
                  <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-pink-200">
                    <span className="text-xs text-gray-600 font-medium">Competencies:</span>
                    {exp.skills.map((skill) => (
                      <span key={skill} className="tag">{skill}</span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
