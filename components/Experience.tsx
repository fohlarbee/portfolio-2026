'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

interface Experience {
  company: string;
  role: string;
  start_date: string;
  end_date: string;
  tagline?: string;
  responsibilities: string[];
}

interface ExperienceProps {
  experiences: Experience[];
}

export default function Experience({ experiences }: ExperienceProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="experience" className="mb-24 sm:mb-32" ref={ref}>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.5 }}
        className="text-2xl sm:text-3xl font-bold mb-8 text-neutral-900"
      >
        Work Experience
      </motion.h2>
      <div className="space-y-8 sm:space-y-12">
        {experiences.map((exp, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.6, delay: index * 0.15 }}
            className="relative pl-6 sm:pl-8"
          >
            <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-gradient-to-b from-white/40 via-white/20 to-transparent"></div>
            <div className="absolute -left-2 top-0 w-4 h-4 bg-white/80 backdrop-blur-sm border-2 border-white/40 rounded-full shadow-lg"></div>
            <motion.div
              whileHover={{ x: 10 }}
              className="rounded-xl p-6 bg-white/40 backdrop-blur-xl border border-white/30 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <div className="mb-2">
                <h3 className="text-xl sm:text-2xl font-semibold text-neutral-900 mb-1">
                  {exp.role}
                </h3>
                <p className="text-base sm:text-lg text-neutral-600 font-medium mb-2">
                  {exp.company}
                </p>
                <p className="text-sm sm:text-base text-neutral-500 mb-4">
                  {exp.start_date} — {exp.end_date}
                </p>
                {exp.tagline && (
                  <p className="text-sm sm:text-base text-neutral-600 italic mb-4 border-l-2 border-white/40 pl-4">
                    {exp.tagline}
                  </p>
                )}
              </div>
              <ul className="space-y-2 sm:space-y-3">
                {exp.responsibilities.map((responsibility, idx) => (
                  <motion.li
                    key={idx}
                    initial={{ opacity: 0, x: -10 }}
                    animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
                    transition={{ delay: index * 0.15 + idx * 0.1 + 0.3, duration: 0.3 }}
                    className="text-sm sm:text-base text-neutral-700 leading-relaxed pl-4 relative before:content-[''] before:absolute before:left-0 before:top-2 before:w-1.5 before:h-1.5 before:rounded-full before:bg-neutral-400/60"
                  >
                    {responsibility}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
