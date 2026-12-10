import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Research from './components/Research';
import Certifications from './components/Certifications';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';

export default function App() {
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);

  const openResume = () => setIsResumeModalOpen(true);
  const closeResume = () => setIsResumeModalOpen(false);

  return (
    <div className="min-h-screen bg-neutral-100 text-black relative">
      {/* Fixed Navigation Bar */}
      <Navbar onOpenResume={openResume} />

      {/* Main Content Sections */}
      <main className="relative flex flex-col">
        {/* 1. Hero Section */}
        <Hero onOpenResume={openResume} />

        {/* 2. About Me Section */}
        <About />

        {/* 3. Technical Skills Section */}
        <Skills />

        {/* 4. Projects Section */}
        <Projects />

        {/* 5. Experience Section */}
        <Experience />

        {/* 6. Research & Publications Section */}
        <Research />

        {/* 7. Certifications Section */}
        <Certifications />

        {/* 8. Achievements Section */}
        <Achievements />

        {/* 9. Contact Section */}
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Resume Viewer & Downloader Modal */}
      <ResumeModal
        isOpen={isResumeModalOpen}
        onClose={closeResume}
      />
    </div>
  );
}
