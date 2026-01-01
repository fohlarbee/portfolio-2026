'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';
import { FaExternalLinkAlt, FaGooglePlay, FaAppStore } from 'react-icons/fa';

interface Project {
  id: number;
  title: string;
  description: string;
  category: string;
  website: string | null;
  playstore: string | null;
  appstore: string | null;
  imageFolder: string;
  images: string[];
  features: string[];
}

interface ProjectCardProps {
  project: Project;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const mainImage = project.images[0];
  const imagePath = `/${project.imageFolder}/${mainImage}`;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ y: -5 }}
      className="rounded-xl overflow-hidden bg-white/40 backdrop-blur-xl border border-white/30 shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col h-full"
    >
      <div className="relative w-full h-64 sm:h-80 overflow-hidden bg-neutral-100">
        <Image
          src={imagePath}
          alt={project.title}
          fill
          className="object-contain"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
        <div className="absolute top-4 right-4">
          <span className="px-3 py-1 rounded-full bg-white/80 backdrop-blur-sm text-xs font-semibold text-neutral-900">
            {project.category}
          </span>
        </div>
      </div>
      
      <div className="p-6 flex flex-col flex-1">
        <h3 className="text-2xl font-bold text-neutral-900 mb-3">{project.title}</h3>
        <div className="mb-4 flex-1 min-h-[120px]">
          <p className="text-base text-neutral-700 leading-relaxed">
            {project.description}
          </p>
        </div>
        
        <div className="mb-4">
          <h4 className="text-sm font-semibold text-neutral-500 uppercase tracking-wider mb-2">
            Key Features
          </h4>
          <ul className="space-y-1.5">
            {project.features.map((feature, idx) => (
              <li key={idx} className="text-sm text-neutral-700 flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-2 flex-shrink-0"></span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/20 mt-auto">
          {project.website && (
            <motion.a
              href={project.website}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/60 backdrop-blur-md border border-white/30 text-sm font-semibold text-neutral-900 hover:bg-white/80 transition-all duration-200 shadow-sm"
            >
              <FaExternalLinkAlt className="w-3 h-3" />
              <span>Website</span>
            </motion.a>
          )}
          {project.playstore && (
            <motion.a
              href={project.playstore}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/60 backdrop-blur-md border border-white/30 text-sm font-semibold text-neutral-900 hover:bg-white/80 transition-all duration-200 shadow-sm"
            >
              <FaGooglePlay className="w-4 h-4" />
              <span>Play Store</span>
            </motion.a>
          )}
          {project.appstore && (
            <motion.a
              href={project.appstore}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/60 backdrop-blur-md border border-white/30 text-sm font-semibold text-neutral-900 hover:bg-white/80 transition-all duration-200 shadow-sm"
            >
              <FaAppStore className="w-4 h-4" />
              <span>App Store</span>
            </motion.a>
          )}
        </div>
      </div>
    </motion.div>
  );
}
