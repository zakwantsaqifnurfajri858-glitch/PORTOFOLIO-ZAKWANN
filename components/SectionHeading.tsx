'use client';

import { motion } from 'framer-motion';

interface SectionHeadingProps {
  title: string;
  subtitle: string;
  className?: string;
}

export default function SectionHeading({ title, subtitle, className = '' }: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      className={`max-w-3xl ${className}`}
    >
      <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-1 text-xs uppercase tracking-[0.28em] text-slate-300/90">
        {title}
      </span>
      <h2 className="mt-5 text-3xl font-semibold tracking-tight text-slate-100 sm:text-4xl">
        {subtitle}
      </h2>
    </motion.div>
  );
}
