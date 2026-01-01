'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

interface EducationItem {
  institution: string;
  degree?: string;
  program?: string;
  start_date?: string;
  end_date?: string;
  status?: string;
  details: string;
}

interface EducationProps {
  education: EducationItem[];
  certifications: string[];
}

export default function Education({ education, certifications }: EducationProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="education" className="mb-24 sm:mb-32" ref={ref}>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.5 }}
        className="text-2xl sm:text-3xl font-bold mb-8 text-neutral-900"
      >
        Education & Certifications
      </motion.h2>

      <div className="mb-12">
        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-xl sm:text-2xl font-semibold mb-6 text-neutral-900"
        >
          Education
        </motion.h3>
        <div className="space-y-8">
          {education.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
              transition={{ duration: 0.6, delay: index * 0.15 + 0.2 }}
              className="relative pl-6 sm:pl-8"
            >
              <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-gradient-to-b from-white/40 via-white/20 to-transparent"></div>
              <div className="absolute -left-2 top-0 w-4 h-4 bg-white/80 backdrop-blur-sm border-2 border-white/40 rounded-full shadow-lg"></div>
              <motion.div
                whileHover={{ x: 10 }}
                className="rounded-xl p-6 bg-white/40 backdrop-blur-xl border border-white/30 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <h4 className="text-lg sm:text-xl font-semibold text-neutral-900 mb-1">
                  {edu.degree || edu.program}
                </h4>
                <p className="text-base sm:text-lg text-neutral-600 font-medium mb-2">
                  {edu.institution}
                </p>
                <p className="text-sm sm:text-base text-neutral-500 mb-3">
                  {edu.start_date && edu.end_date
                    ? `${edu.start_date} — ${edu.end_date}`
                    : edu.status}
                </p>
                <p className="text-sm sm:text-base text-neutral-700 leading-relaxed">
                  {edu.details}
                </p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <h3 className="text-xl sm:text-2xl font-semibold mb-6 text-neutral-900">
          Certifications
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
              whileHover={{ scale: 1.02, y: -2 }}
              className="rounded-lg p-4 bg-white/40 backdrop-blur-xl border border-white/30 shadow-md hover:shadow-lg transition-all duration-300"
            >
              <p className="text-base sm:text-lg text-neutral-700 pl-4 relative before:content-[''] before:absolute before:left-0 before:top-2 before:w-1.5 before:h-1.5 before:rounded-full before:bg-neutral-400/60">
                {cert}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
