import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, 
  Download, 
  ExternalLink, 
  FileText, 
  Briefcase, 
  GraduationCap, 
  Award,
  Sparkles
} from 'lucide-react';
import { personalInfo, education, experiences, certifications, projects } from '../data/portfolioData';

export default function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[60] flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/50"
        />

        {/* Modal Dialog */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-pink-50 border-2 border-black rounded-xl shadow-2xl p-6 sm:p-8 z-10"
        >
          {/* Header Bar */}
          <div className="flex items-center justify-between pb-6 mb-6 border-b-2 border-black">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white shadow flex items-center justify-center text-pink-600">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-black">
                  Curriculum Vitae / Resume
                </h3>
                <p className="text-xs text-gray-600">
                  Devisree Honne • B.Tech CSE (AI &amp; ML) • SRM University AP
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-white text-black border-2 border-black hover:bg-pink-100 transition active:scale-90 cursor-pointer"
              aria-label="Close Resume Modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Download & Actions Banner */}
          <div className="pink-card mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-pink-600 shrink-0 mt-0.5" />
              <div>
                <span className="text-sm font-bold text-black block">Official Resume Ready</span>
                <span className="text-xs text-gray-700">
                  Formatted for AI/ML engineering, computer vision research, and software engineering roles.
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <a href={personalInfo.links.resumePdf} target="_blank" rel="noopener noreferrer" className="btn-light px-4 py-2 text-xs">
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Open in Tab</span>
              </a>

              <a href={personalInfo.links.resumePdf} download="Devisree_Honne_Resume.pdf" className="btn-dark px-4 py-2 text-xs">
                <Download className="w-3.5 h-3.5" />
                <span>Download PDF</span>
              </a>
            </div>
          </div>

          {/* Structured Resume Content Preview */}
          <div className="space-y-8 text-gray-700">

            {/* Header info */}
            <div className="text-center pb-6 border-b border-pink-200">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-black mb-1">
                {personalInfo.name}
              </h1>
              <p className="text-sm font-medium text-pink-600 mb-2">
                Computer Science &amp; Engineering (AI &amp; ML) Undergraduate
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-gray-600">
                <span>{personalInfo.location}</span>
                <span>•</span>
                <a href={personalInfo.links.linkedin} target="_blank" rel="noreferrer" className="link-blue">LinkedIn</a>
                <span>•</span>
                <a href={personalInfo.links.github} target="_blank" rel="noreferrer" className="link-blue">GitHub</a>
              </div>
            </div>

            {/* Education */}
            <div>
              <h2 className="text-sm font-bold uppercase tracking-wider text-pink-600 mb-3 flex items-center gap-2">
                <GraduationCap className="w-4 h-4" />
                <span>Education</span>
              </h2>
              <div className="p-4 rounded-xl bg-white shadow">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1">
                  <span className="font-bold text-black">{education.institution}</span>
                  <span className="text-xs text-pink-600 font-semibold">{education.duration}</span>
                </div>
                <div className="text-xs text-gray-800 mb-2">
                  {education.degree} in {education.major} (Specialization: {education.specialization})
                </div>
                <p className="text-xs text-gray-600">
                  Focus: Machine Learning, Deep Learning, Edge Computing, Data Structures &amp; Algorithms.
                </p>
              </div>
            </div>

            {/* Certifications */}
            <div>
              <h2 className="text-sm font-bold uppercase tracking-wider text-pink-600 mb-3 flex items-center gap-2">
                <Award className="w-4 h-4" />
                <span>Certifications</span>
              </h2>
              {certifications.map((cert, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-white shadow">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <span className="font-bold text-black">{cert.title}</span>
                    <span className="text-xs text-pink-600 font-semibold">{cert.status}</span>
                  </div>
                  <span className="text-xs text-gray-600 block mt-1">Issuer: {cert.issuer} ({cert.code})</span>
                </div>
              ))}
            </div>

            {/* Experience */}
            <div>
              <h2 className="text-sm font-bold uppercase tracking-wider text-pink-600 mb-3 flex items-center gap-2">
                <Briefcase className="w-4 h-4" />
                <span>Experience</span>
              </h2>
              <div className="space-y-3">
                {experiences.map((exp, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-white shadow">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1">
                      <span className="font-bold text-black">{exp.role}</span>
                      <span className="text-xs text-gray-600">{exp.period}</span>
                    </div>
                    <div className="text-xs text-pink-600 font-semibold mb-2">{exp.company}</div>
                    <p className="text-xs text-gray-700 leading-relaxed">{exp.summary}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Projects */}
            <div>
              <h2 className="text-sm font-bold uppercase tracking-wider text-pink-600 mb-3 flex items-center gap-2">
                <FileText className="w-4 h-4" />
                <span>Key Projects</span>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {projects.map((proj) => (
                  <div key={proj.id} className="p-3.5 rounded-xl bg-pink-100 shadow">
                    <div className="font-bold text-black text-sm mb-1">{proj.title}</div>
                    <div className="text-xs text-gray-600 line-clamp-2 mb-2">{proj.shortDescription}</div>
                    <div className="text-[11px] text-pink-600 font-medium">
                      {proj.technologies.slice(0, 3).join(' • ')}
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Footer Close */}
          <div className="flex items-center justify-between pt-6 mt-6 border-t-2 border-black">
            <span className="text-xs text-gray-600">
              File stored in: /public/Devisree_Honne_Resume.pdf
            </span>
            <button onClick={onClose} className="btn-light px-5 py-2 text-sm">
              Close
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
