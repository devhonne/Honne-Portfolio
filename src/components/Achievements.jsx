import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Atom, Calendar } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { achievements } from '../data/portfolioData';

export default function Achievements() {
  return (
    <section id="achievements" className="section-card">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          badge="Honors &amp; Hackathons"
          title="Competitive Excellence &amp; Community"
          subtitle="Recognition earned through technical competitions, hackathon prototyping, and active participation in emerging quantum technology events."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {achievements.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="pink-card p-6 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="w-12 h-12 rounded-full bg-white shadow flex items-center justify-center text-pink-600">
                    {index === 0 ? <Trophy className="w-6 h-6" /> : <Atom className="w-6 h-6" />}
                  </div>

                  <span className="pill text-xs px-3 py-1">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{item.year}</span>
                  </span>
                </div>

                <div className="text-xs font-semibold uppercase tracking-wider text-pink-600 mb-1">
                  {item.category}
                </div>

                <h3 className="text-xl sm:text-2xl font-semibold text-black mb-2">
                  {item.title}
                </h3>

                <div className="text-xs font-semibold text-gray-600 mb-4">
                  Host: <span className="text-black">{item.organization}</span>
                </div>

                <p className="text-sm text-gray-700 leading-relaxed mb-6">
                  {item.description}
                </p>
              </div>

              <div className="pt-4 border-t border-pink-200">
                <span className="text-xs text-gray-600 font-medium block mb-2">Key Competencies:</span>
                <div className="flex flex-wrap gap-2">
                  {item.skillsGained.map((skill, sIdx) => (
                    <span key={sIdx} className="tag">{skill}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
