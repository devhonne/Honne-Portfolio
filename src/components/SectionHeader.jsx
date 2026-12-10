import React from 'react';
import { motion } from 'framer-motion';

export default function SectionHeader({ badge, title, subtitle, align = 'center' }) {
  const isCenter = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5 }}
      className={`mb-10 md:mb-12 ${isCenter ? 'text-center max-w-3xl mx-auto' : 'max-w-2xl'}`}
    >
      {badge && (
        <h2 className="text-4xl md:text-6xl font-extrabold text-gray-800 uppercase mb-4">
          {badge}
        </h2>
      )}
      <h3 className="text-xl md:text-2xl font-bold text-pink-600 mb-3">
        {title}
      </h3>
      {subtitle && (
        <p className="text-base md:text-lg text-gray-700 leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
