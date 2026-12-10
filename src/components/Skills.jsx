import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Code2, 
  Brain, 
  Database, 
  Layout, 
  Cpu, 
  Atom, 
  Search
} from 'lucide-react';
import SectionHeader from './SectionHeader';
import { skillsCategories } from '../data/portfolioData';

const iconMap = {
  Code2: Code2,
  Brain: Brain,
  Database: Database,
  Layout: Layout,
  Cpu: Cpu,
  Atom: Atom,
};

export default function Skills() {
  const [activeTab, setActiveTab] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filterTabs = ['All', 'Languages', 'AI & ML', 'Data Eng', 'Web Dev', 'Tools', 'Quantum'];

  // Map tab names to category keywords
  const matchesTab = (categoryName, tab) => {
    if (tab === 'All') return true;
    if (tab === 'Languages' && categoryName.includes('Languages')) return true;
    if (tab === 'AI & ML' && categoryName.includes('AI, ML')) return true;
    if (tab === 'Data Eng' && categoryName.includes('Data Engineering')) return true;
    if (tab === 'Web Dev' && categoryName.includes('Web')) return true;
    if (tab === 'Tools' && categoryName.includes('Developer Tools')) return true;
    if (tab === 'Quantum' && categoryName.includes('Quantum')) return true;
    return false;
  };

  const filteredCategories = skillsCategories
    .filter(cat => matchesTab(cat.category, activeTab))
    .map(cat => ({
      ...cat,
      skills: cat.skills.filter(skill => 
        skill.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        skill.badge.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }))
    .filter(cat => cat.skills.length > 0);

  return (
    <section id="skills" className="section-card">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          badge="Technical Skills"
          title="Engineered for Scalability & Intelligence"
          subtitle="A comprehensive toolkit spanning foundational programming languages, production machine learning libraries, distributed data pipelines, and emerging quantum computing frameworks."
        />

        {/* Filter Controls & Search */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 w-full md:w-auto">
            {filterTabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition active:scale-90 cursor-pointer ${
                  activeTab === tab
                    ? 'bg-black text-white'
                    : 'bg-white text-pink-600 shadow hover:bg-pink-100'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Search Bar */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              placeholder="Filter skills (e.g. Docker, Python)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-14 py-2.5 rounded-xl text-sm bg-white border-2 border-black text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-300"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-500 hover:text-pink-600 cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Skills Category Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredCategories.map((catGroup, index) => {
              const IconComponent = iconMap[catGroup.icon] || Code2;

              return (
                <motion.div
                  key={catGroup.category}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="pink-card flex flex-col"
                >
                  {/* Header */}
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-10 h-10 rounded-full bg-white shadow flex items-center justify-center text-pink-600">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-black">
                        {catGroup.category}
                      </h3>
                      <span className="text-xs text-gray-600">
                        {catGroup.skills.length} core competencies
                      </span>
                    </div>
                  </div>

                  {/* Skill Tiles */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-4">
                    {catGroup.skills.map((skill) => (
                      <div
                        key={skill.name}
                        title={skill.badge}
                        className="relative bg-white rounded-lg shadow-md overflow-hidden h-24 flex flex-col"
                      >
                        <div className="flex-1 flex items-center justify-center px-2 text-center">
                          <span className="text-xs sm:text-sm font-semibold text-black leading-tight">
                            {skill.name}
                          </span>
                        </div>
                        <div className="w-full text-center bg-black/50 text-white py-1 px-1">
                          <span className="text-[10px] font-medium line-clamp-1">{skill.badge}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Category Bottom Accent */}
                  <div className="mt-auto pt-4 flex items-center justify-between text-xs text-gray-600">
                    <span>Proficiency Level</span>
                    <span className="text-pink-600 font-semibold">Production-Ready</span>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {filteredCategories.length === 0 && (
          <div className="text-center py-16 white-card">
            <p className="text-base font-medium text-black mb-2">No skills found matching "{searchQuery}"</p>
            <p className="text-xs text-gray-600">Try adjusting your search query or reset the category filter.</p>
          </div>
        )}
      </div>
    </section>
  );
}
