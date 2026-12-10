import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Mail, 
  Send, 
  Copy, 
  Check, 
  MapPin, 
  Clock, 
  AlertCircle,
  CheckCircle2
} from 'lucide-react';
import { Github, Linkedin } from './Icons';
import SectionHeader from './SectionHeader';
import { personalInfo } from '../data/portfolioData';
import { copyToClipboard } from '../utils/helpers';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isCopied, setIsCopied] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCopyEmail = async () => {
    const success = await copyToClipboard(personalInfo.links.email);
    if (success) {
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2500);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate clean dispatch and generate mailto link fallback
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      
      const mailtoUrl = `mailto:${personalInfo.links.email}?subject=${encodeURIComponent(
        formData.subject || 'Portfolio Inquiry from ' + formData.name
      )}&body=${encodeURIComponent(
        `Hi Devisree,\n\nName: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
      )}`;
      
      window.location.href = mailtoUrl;
    }, 600);
  };

  return (
    <section id="contact" className="section-card">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          badge="Get In Touch"
          title="Let's Build Something Exceptional"
          subtitle="Open to software engineering internships, AI/ML research collaborations, and high-impact technical discussions."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start max-w-6xl mx-auto">
          {/* Left Column: Direct Contact Info & Socials */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-6"
          >
            {/* Quick Status Card */}
            <div className="pink-card p-6">
              <div className="flex items-center gap-2 text-pink-600 text-xs font-semibold uppercase tracking-wider mb-2">
                <span className="w-2 h-2 rounded-full bg-pink-600 animate-pulse" />
                <span>Current Availability</span>
              </div>
              <h3 className="text-xl font-bold text-black mb-2">
                Open for Opportunities
              </h3>
              <p className="text-sm text-gray-700 leading-relaxed mb-6">
                Actively seeking AI/ML engineering, computer vision, data engineering internships, and research collaborations for 2025/2026.
              </p>

              <div className="space-y-3 pt-4 border-t border-pink-200 text-sm text-gray-700">
                <div className="flex items-center gap-2.5">
                  <MapPin className="w-4 h-4 text-pink-600 shrink-0" />
                  <span>{personalInfo.location}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-pink-600 shrink-0" />
                  <span>Timezone: {personalInfo.timezone}</span>
                </div>
              </div>
            </div>

            {/* Email Card with Copy Button */}
            <div className="pink-card p-6">
              <span className="text-xs font-semibold uppercase tracking-wider text-gray-700 block mb-2">
                Direct Email (Placeholder)
              </span>
              <div className="flex items-center justify-between gap-3 p-3 rounded-xl bg-white shadow mb-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <Mail className="w-4 h-4 text-pink-600 shrink-0" />
                  <span className="text-sm text-black truncate">
                    {personalInfo.links.email}
                  </span>
                </div>

                <button
                  onClick={handleCopyEmail}
                  className="btn-dark px-3 py-1.5 text-xs shrink-0"
                  title="Copy email address"
                >
                  {isCopied ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-start gap-2 text-xs text-yellow-900 bg-yellow-50 p-2.5 rounded-lg border-2 border-yellow-400">
                <AlertCircle className="w-3.5 h-3.5 text-yellow-600 shrink-0 mt-0.5" />
                <span>{personalInfo.links.emailPlaceholderNote}</span>
              </div>
            </div>

            {/* Connect on GitHub & LinkedIn */}
            <div className="flex flex-col gap-3 text-lg">
              <a
                href={personalInfo.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-blue-700 hover:underline"
              >
                <Linkedin className="w-5 h-5" /> LinkedIn <span className="text-sm text-gray-600">/in/devisreehonne ↗</span>
              </a>
              <a
                href={personalInfo.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-black hover:underline"
              >
                <Github className="w-5 h-5" /> GitHub <span className="text-sm text-gray-600">/devisree-honne ↗</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-7 pink-card p-6 sm:p-8"
          >
            <h3 className="text-2xl font-bold text-black mb-2">
              Send a Direct Message
            </h3>
            <p className="text-sm text-gray-700 mb-6">
              Fill in your details below to open a direct email or dispatch an inquiry.
            </p>

            {isSubmitted ? (
              <div className="p-6 rounded-xl bg-white shadow text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-pink-600 mx-auto" />
                <h4 className="text-lg font-bold text-black">Opening Email Client...</h4>
                <p className="text-sm text-gray-700">
                  Thank you! Your default mail client has been launched with your message pre-filled. You can also reach out directly via LinkedIn.
                </p>
                <button onClick={() => setIsSubmitted(false)} className="btn-dark text-sm mt-3">
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">Your Name *</label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="e.g. Sarah Jenkins"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full p-3 rounded-xl text-sm bg-white border-2 border-black text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-300"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">Your Email *</label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="e.g. sjenkins@company.com"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full p-3 rounded-xl text-sm bg-white border-2 border-black text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-300"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">Subject</label>
                  <input
                    type="text"
                    name="subject"
                    placeholder="e.g. Internship Opportunity / Technical Collaboration"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full p-3 rounded-xl text-sm bg-white border-2 border-black text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-300"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">Message *</label>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    placeholder="Describe your project, team opportunity, or inquiry..."
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full p-3 rounded-xl text-sm bg-white border-2 border-black text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-300 h-32 resize-none"
                  />
                </div>

                <button type="submit" disabled={isSubmitting} className="btn-dark w-full sm:w-auto disabled:opacity-50">
                  <Send className="w-4 h-4" />
                  <span>{isSubmitting ? 'Preparing Email...' : 'Send Message'}</span>
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
