import React from 'react';
import { motion } from 'framer-motion';
import { Award, CheckCircle2, ShieldCheck, Bookmark } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { certifications } from '../data/portfolioData';

export default function Certifications() {
  return (
    <section id="certifications" className="section-card">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          badge="Verified Credentials"
          title="Industry Standard Certifications"
          subtitle="Rigorous professional examinations validating software engineering rigor, language mastery, and architectural foundations."
        />

        <div className="max-w-4xl mx-auto">
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="pink-card p-6 sm:p-10"
            >
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-8 pb-8 border-b border-pink-200">
                <div className="flex items-center gap-4 sm:gap-6">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl bg-white border-2 border-black flex items-center justify-center shrink-0">
                    <Award className="w-8 h-8 sm:w-10 sm:h-10 text-pink-600" />
                  </div>

                  <div>
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="tag">{cert.issuer}</span>
                      <span className="tag">{cert.code}</span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold text-black">
                      {cert.title}
                    </h3>
                    <p className="text-sm font-medium text-gray-600">
                      Standard: Oracle Certified Professional (OCP)
                    </p>
                  </div>
                </div>

                <div className="flex flex-col sm:items-end text-xs">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-black text-white font-semibold mb-1">
                    <ShieldCheck className="w-4 h-4" />
                    <span>{cert.status}</span>
                  </div>
                  <span className="text-xs text-gray-600">{cert.date}</span>
                </div>
              </div>

              <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-6">
                {cert.description}
              </p>

              {/* Covered Competencies */}
              <div className="mb-6">
                <h4 className="text-sm font-bold uppercase tracking-wider text-pink-600 mb-3 flex items-center gap-1.5">
                  <Bookmark className="w-4 h-4" />
                  <span>Demonstrated Core Competencies</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {cert.topics.map((topic, i) => (
                    <div key={i} className="flex items-start gap-2 text-sm text-gray-700 p-2.5 rounded-lg bg-white shadow-sm">
                      <CheckCircle2 className="w-4 h-4 text-pink-600 shrink-0 mt-0.5" />
                      <span>{topic}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Verification Notice */}
              <div className="p-4 rounded-xl bg-white shadow flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                <div className="text-gray-600">
                  <span className="text-black font-semibold block sm:inline mr-2">Verification Notice:</span>
                  <span>Official Oracle Digital Badge and Certificate ID available upon verification request.</span>
                </div>

                <a href={cert.credentialLink} target="_blank" rel="noopener noreferrer" className="link-blue shrink-0">
                  Oracle CertView →
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
