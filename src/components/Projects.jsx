import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Eye } from 'lucide-react';
import { Github } from './Icons';
import SectionHeader from './SectionHeader';
import ProjectModal from './ProjectModal';
import { projects } from '../data/portfolioData';

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const categories = ['All', 'AI & Embedded Edge', 'Computer Vision', 'Data Engineering', 'Full-Stack Web', 'Quantum Machine Learning'];

  const filteredProjects = activeCategory === 'All'
    ? projects
    : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="section-card">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          badge="Featured Engineering Work"
          title="Engineered for Impact & Performance"
          subtitle="A selection of end-to-end technical implementations across Edge AI / TinyML, Computer Vision, high-throughput Data Engineering, MERN full-stack development, and Quantum Computing."
        />

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition active:scale-90 cursor-pointer ${
                activeCategory === cat
                  ? 'bg-black text-white'
                  : 'bg-white text-pink-600 shadow hover:bg-pink-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence>
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="pink-card flex flex-col justify-between group"
              >
                <div>
                  {/* Thumbnail */}
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="relative block aspect-video w-full overflow-hidden rounded-lg border-2 border-black mb-4 cursor-pointer"
                    title="Quick View Details"
                  >
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <span className="absolute top-2 left-2 tag">{project.category}</span>
                    <span className="absolute bottom-2 right-2 p-1.5 rounded-lg bg-white text-black shadow opacity-0 group-hover:opacity-100 transition-opacity">
                      <Eye className="w-4 h-4" />
                    </span>
                  </button>

                  <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                  <p className="text-sm text-gray-600 mb-4 line-clamp-3">{project.shortDescription}</p>

                  {/* Tech Badges */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span key={tech} className="tag">{tech}</span>
                    ))}
                    {project.technologies.length > 4 && (
                      <span className="inline-block px-2.5 py-1 rounded-full text-xs text-gray-600">
                        +{project.technologies.length - 4} more
                      </span>
                    )}
                  </div>
                </div>

                {/* Footer Actions */}
                <div className="flex items-center justify-between gap-3 pt-3 border-t border-pink-200">
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-black hover:text-pink-600 transition-colors cursor-pointer"
                  >
                    <span>View Architecture</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 link-blue text-sm"
                  >
                    <Github className="w-4 h-4" />
                    <span>Code →</span>
                  </a>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Modal for Details */}
        <ProjectModal
          project={selectedProject}
          isOpen={!!selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </section>
  );
}
