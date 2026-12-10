import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Cpu, CheckCircle2, AlertCircle } from 'lucide-react';
import { Github } from './Icons';

export default function ProjectModal({ project, isOpen, onClose }) {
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

  if (!isOpen || !project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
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
          className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-pink-50 border-2 border-black rounded-xl shadow-2xl p-6 sm:p-8 z-10"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-xl bg-white text-black border-2 border-black hover:bg-pink-100 transition active:scale-90 cursor-pointer"
            aria-label="Close Project Details"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Category Tag */}
          <div className="pill text-xs mb-3">
            <Cpu className="w-3.5 h-3.5" />
            <span>{project.category}</span>
          </div>

          {/* Title */}
          <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-800 mb-4 pr-12">
            {project.title}
          </h3>

          {/* Project Visual */}
          <div className="relative rounded-xl overflow-hidden border-2 border-black mb-6 aspect-video">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover object-center"
              loading="lazy"
            />
          </div>

          {/* Full Description */}
          <div className="mb-6">
            <h4 className="text-sm font-bold uppercase tracking-wider text-pink-600 mb-2">
              System Architecture &amp; Overview
            </h4>
            <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
              {project.description}
            </p>
          </div>

          {/* Key Engineering Highlights */}
          {project.highlights && (
            <div className="mb-6">
              <h4 className="text-sm font-bold uppercase tracking-wider text-pink-600 mb-3">
                Key Technical Highlights
              </h4>
              <div className="space-y-2">
                {project.highlights.map((highlight, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-sm text-gray-700">
                    <CheckCircle2 className="w-4 h-4 text-pink-600 shrink-0 mt-0.5" />
                    <span>{highlight}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tech Stack Badges */}
          <div className="mb-8">
            <h4 className="text-sm font-bold uppercase tracking-wider text-pink-600 mb-3">
              Technologies &amp; Frameworks
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span key={tech} className="tag">{tech}</span>
              ))}
            </div>
          </div>

          {/* Placeholder Notice */}
          {project.isPlaceholderLink && (
            <div className="p-3.5 rounded-xl bg-yellow-50 border-2 border-yellow-400 text-yellow-900 text-xs flex items-start gap-2.5 mb-6">
              <AlertCircle className="w-4 h-4 text-yellow-600 shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold block">GitHub Link Notice:</span>
                This repository link is a structured placeholder for publishing: <code className="bg-yellow-100 px-1 py-0.5 rounded">{project.github}</code>. Update this in <code>src/data/portfolioData.js</code> once your public repository is ready.
              </div>
            </div>
          )}

          {/* Modal Actions */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t-2 border-black">
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn-dark text-sm">
              <Github className="w-4 h-4" />
              <span>View GitHub Repository ↗</span>
            </a>

            <button onClick={onClose} className="btn-light text-sm">
              Close Window
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
