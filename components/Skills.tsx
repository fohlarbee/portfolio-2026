'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

interface SkillsProps {
  skills: {
    ai_ml?: string[];
    languages: string[];
    backend: string[];
    frontend: string[];
    databases: string[];
    devops_cloud: string[];
    other?: string[];
  };
}

const skillCardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      delay: i * 0.1,
      duration: 0.5,
      ease: 'easeOut',
    },
  }),
};

export default function Skills({ skills }: SkillsProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const skillCategories = [
    ...(skills.ai_ml?.length ? [{ title: 'AI / ML', items: skills.ai_ml }] : []),
    { title: 'Languages', items: skills.languages },
    { title: 'Backend', items: skills.backend },
    { title: 'Frontend', items: skills.frontend },
    { title: 'Databases', items: skills.databases },
    { title: 'DevOps & Cloud', items: skills.devops_cloud },
    ...(skills.other?.length ? [{ title: 'Other', items: skills.other }] : []),
  ];

  return (
    <section id="skills" className="mb-24 sm:mb-32" ref={ref}>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.5 }}
        className="text-2xl sm:text-3xl font-bold mb-8 text-neutral-900"
      >
        Skills & Tech Stack
      </motion.h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {skillCategories.map((category, index) => (
          <motion.div
            key={category.title}
            custom={index}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            variants={skillCardVariants}
            whileHover={{ y: -5, scale: 1.02 }}
            className="group relative rounded-xl p-6 bg-white/40 backdrop-blur-xl border border-white/30 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative z-10">
              <h3 className="text-lg font-semibold mb-4 text-neutral-900 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-neutral-400"></span>
                {category.title}
              </h3>
              <ul className="space-y-2.5">
                {category.items.map((skill) => (
                  <motion.li
                    key={skill}
                    initial={{ opacity: 0, x: -10 }}
                    animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
                    transition={{ delay: index * 0.1 + 0.2, duration: 0.3 }}
                    className="text-sm sm:text-base text-neutral-700 pl-4 relative before:content-[''] before:absolute before:left-0 before:top-2 before:w-1.5 before:h-1.5 before:rounded-full before:bg-neutral-400/60"
                  >
                    {skill}
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
