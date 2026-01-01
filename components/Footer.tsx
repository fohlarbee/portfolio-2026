"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

interface PersonalInfo {
  full_name: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  portfolio: string;
  github: string;
  linkedin?: string;
  twitter?: string;
}

interface FooterProps {
  personalInfo: PersonalInfo;
}

export default function Footer({ personalInfo }: FooterProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { label: "GitHub", href: personalInfo.github, icon: FaGithub },
    { label: "LinkedIn", href: personalInfo.linkedin || "#", icon: FaLinkedin },
    { label: "Twitter", href: personalInfo.twitter || "#", icon: FaTwitter },
    { label: "Email", href: `mailto:${personalInfo.email}`, icon: MdEmail },
  ];

  return (
    <motion.footer
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.6 }}
      className="border-t border-white/20 mt-24 sm:mt-32 pt-8 pb-12"
    >
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
        <p className="text-sm text-neutral-500">
          © {currentYear} {personalInfo.full_name}. All rights reserved.
        </p>
        <div className="flex items-center gap-4 sm:gap-6">
          {socialLinks.map((link, index) => {
            const IconComponent = link.icon;
            return (
              <motion.a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={
                  link.href.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
                initial={{ opacity: 0, y: 10 }}
                animate={
                  isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }
                }
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ y: -2, scale: 1.1 }}
                className="text-neutral-500 hover:text-neutral-900 transition-colors p-2 rounded-md hover:bg-white/30 backdrop-blur-sm flex items-center gap-2"
                aria-label={link.label}
              >
                <IconComponent className="w-4 h-4" />
                <span className="text-sm hidden sm:inline">{link.label}</span>
              </motion.a>
            );
          })}
        </div>
      </div>
    </motion.footer>
  );
}
