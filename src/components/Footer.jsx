import React from 'react';
import { ArrowUp, Mail } from 'lucide-react';
import { Github, Linkedin } from './Icons';
import { personalInfo, navItems } from '../data/portfolioData';
import { scrollToSection } from '../utils/helpers';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-pink-900 text-white mt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-pink-700">

          {/* Brand info */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white text-pink-900 flex items-center justify-center font-bold text-sm">
                DH
              </div>
              <div>
                <span className="text-lg font-semibold">{personalInfo.name}</span>
                <p className="text-xs text-pink-200">{personalInfo.degree}</p>
              </div>
            </div>

            <p className="text-sm text-pink-100 leading-relaxed max-w-sm">
              Engineering edge-native machine learning models, robust distributed data pipelines, and hybrid quantum circuits. Based at {personalInfo.university}.
            </p>

            <div className="flex items-center gap-4 text-xl">
              <a href={personalInfo.links.github} target="_blank" rel="noopener noreferrer" className="hover:text-pink-400 transition" aria-label="GitHub">
                <Github className="w-5 h-5" />
              </a>
              <a href={personalInfo.links.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-pink-400 transition" aria-label="LinkedIn">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href={`mailto:${personalInfo.links.email}`} className="hover:text-pink-400 transition" aria-label="Email">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Nav Links */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-sm font-semibold uppercase tracking-wider">Navigation</h4>
            <div className="grid grid-cols-2 gap-2 text-sm">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.href.substring(1));
                  }}
                  className="text-pink-100 hover:text-pink-400 transition py-1"
                >
                  {item.name}
                </a>
              ))}
            </div>
          </div>

          {/* Tech Stack credits */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-sm font-semibold uppercase tracking-wider">Built With Modern Stack</h4>
            <div className="flex flex-wrap gap-1.5 text-xs">
              {['React 19', 'Vite', 'Tailwind CSS', 'Framer Motion', 'Lucide Icons'].map((t) => (
                <span key={t} className="px-2.5 py-1 rounded-full bg-pink-800">{t}</span>
              ))}
            </div>
            <p className="text-xs text-pink-200 pt-2">
              Optimized for performance, responsiveness, and recruiter readability.
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-sm md:text-base font-semibold text-center md:text-left">
            © {CURRENT_YEAR} {personalInfo.name}. All rights reserved. • {personalInfo.university}
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white text-black hover:bg-pink-100 transition active:scale-90 cursor-pointer text-sm"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
