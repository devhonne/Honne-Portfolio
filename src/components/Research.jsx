import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Copy, Check, Atom } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { researchAndPublications } from '../data/portfolioData';
import { copyToClipboard } from '../utils/helpers';

export default function Research() {
  const [copiedId, setCopiedId] = useState(null);

  const handleCopy = async (text, id) => {
    const success = await copyToClipboard(text);
    if (success) {
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    }
  };

  return (
    <section id="research" className="section-card">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          badge="Intellectual Property &amp; Research"
          title="Patents, Publications &amp; Explorations"
          subtitle="Advancing applied machine intelligence in high-impact domains: privacy-aware personal safety systems and hybrid quantum computation."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {researchAndPublications.map((item, index) => {
            const isPatent = !!item.patentNote;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="pink-card p-6 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  {/* Top Status & Badge */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span className="pill text-xs px-3 py-1">
                      {isPatent ? <ShieldCheck className="w-3.5 h-3.5" /> : <Atom className="w-3.5 h-3.5" />}
                      <span>{item.type}</span>
                    </span>
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-black text-white">
                      {item.status}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-semibold text-black mb-2">
                    {item.title}
                  </h3>

                  <div className="text-xs font-semibold text-pink-600 mb-4">
                    Domain: {item.domain}
                  </div>

                  <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-6">
                    {item.description}
                  </p>

                  {/* Highlights */}
                  <div className="space-y-2.5 mb-6">
                    {item.highlights.map((h, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-sm text-gray-700">
                        <span className="w-1.5 h-1.5 rounded-full bg-pink-600 shrink-0 mt-2" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Reference Box */}
                <div className="pt-4 border-t border-pink-200">
                  {isPatent ? (
                    <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl bg-white shadow">
                      <div className="flex flex-col">
                        <span className="text-[10px] uppercase font-semibold text-gray-500">
                          Patent Application Reference ID
                        </span>
                        <span className="font-mono text-sm font-bold text-pink-600">
                          {item.referenceId}
                        </span>
                      </div>

                      <button
                        onClick={() => handleCopy(item.referenceId, item.referenceId)}
                        className="btn-dark px-3 py-1.5 text-xs"
                        title="Copy Reference ID"
                      >
                        {copiedId === item.referenceId ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy Ref</span>
                          </>
                        )}
                      </button>
                    </div>
                  ) : (
                    <div className="flex items-center justify-between text-xs text-gray-600">
                      <span>Research Focus:</span>
                      <span className="text-pink-600 font-semibold">NISQ Quantum Machine Learning</span>
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
