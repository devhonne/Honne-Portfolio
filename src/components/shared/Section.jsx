import { motion } from "framer-motion";

export default function Section({ id, title, children, className = "" }) {
  return (
    <motion.section
      id={id}
      aria-labelledby={id ? `${id}-title` : undefined}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`scroll-mt-28 ${className}`}
    >
      {title && (
        <h2 id={id ? `${id}-title` : undefined} className="section-title mb-6">
          {title}
        </h2>
      )}
      {children}
    </motion.section>
  );
}
