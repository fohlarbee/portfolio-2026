"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { MdDownload } from "react-icons/md";

interface PersonalInfo {
  full_name: string;
  title: string;
  subtitle?: string;
  email: string;
  phone: string;
  location: string;
  portfolio: string;
  github: string;
}

interface HeroProps {
  data: {
    personal_info: PersonalInfo;
  };
}

export default function Hero({ data }: HeroProps) {
  const { personal_info } = data;

  return (
    <section className="mb-24 sm:mb-32">
      <div className="flex flex-col sm:flex-row sm:items-center sm:gap-12 lg:gap-16">
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-8 sm:mb-0 sm:flex-shrink-0 flex flex-row sm:flex-col items-center gap-4"
        >
          <div className="relative w-32 h-32 sm:w-40 sm:h-40 lg:w-48 lg:h-48 rounded-full overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-white/10 backdrop-blur-sm rounded-full border-2 border-white/30 shadow-xl"></div>
            <div className="relative w-full h-full rounded-full overflow-hidden pt-2">
              <Image
                src="/Images/Profffessional-image.jpg"
                alt={`${personal_info.full_name} - ${personal_info.title}`}
                fill
                className="object-cover"
                style={{ objectPosition: "center 40%" }}
                priority
                sizes="(max-width: 640px) 128px, (max-width: 1024px) 160px, 192px"
              />
            </div>
            <div
              className="absolute inset-0 rounded-full border-2 border-white/20 animate-pulse-glow"
              style={{
                boxShadow: "0 0 20px rgba(255, 255, 255, 0.3)",
                animation: "pulseGlow 3s ease-in-out infinite",
              }}
            />
          </div>
          <motion.a
            href="/Olanrewaju-Samuel-Folaranmi-resume.pdf"
            download
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 px-4 py-2.5 sm:px-5 sm:py-3 rounded-lg bg-white/60 backdrop-blur-md border border-white/30 text-sm sm:text-base font-semibold text-neutral-900 hover:bg-white/80 hover:border-white/40 transition-all duration-200 shadow-sm hover:shadow-md"
          >
            <MdDownload className="w-4 h-4 sm:w-5 sm:h-5" />
            <span>Download Resume</span>
          </motion.a>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          className="flex-1"
        >
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-3 text-neutral-900 tracking-tight">
            {personal_info.full_name}
          </h1>
          <p className="text-xl sm:text-2xl text-neutral-600 mb-6 font-medium">
            {personal_info.title}
          </p>
          <p className="text-base sm:text-lg text-neutral-700 leading-relaxed max-w-2xl">
            {personal_info.subtitle ??
              "Building scalable backend systems and full-stack applications for fintech and SaaS. Focused on clean architecture, production reliability, and delivering value through code."}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
