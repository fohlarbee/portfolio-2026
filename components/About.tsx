'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

interface AboutProps {
  summary: string;
}

export default function About({ summary }: AboutProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="mb-24 sm:mb-32" ref={ref}>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.5 }}
        className="text-2xl sm:text-3xl font-bold mb-6 text-neutral-900"
      >
        About
      </motion.h2>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="prose prose-neutral max-w-none rounded-xl p-8 bg-white/40 backdrop-blur-xl border border-white/30 shadow-lg"
      >
        <p className="text-base sm:text-lg text-neutral-700 leading-relaxed">
          {summary}
        </p>
      </motion.div>
    </section>
  );
}
