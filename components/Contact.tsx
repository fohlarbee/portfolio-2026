'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { MdEmail, MdLocationOn, MdPhone } from 'react-icons/md';
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';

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

interface ContactProps {
  personalInfo: PersonalInfo;
}

export default function Contact({ personalInfo }: ContactProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const contactItems = [
    {
      label: 'Email',
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
      isLink: true,
      icon: MdEmail,
    },
    {
      label: 'Phone',
      value: '+2348161174630',
      href: 'tel:+2348161174630',
      isLink: true,
      icon: MdPhone,
    },
    {
      label: 'Location',
      value: personalInfo.location,
      href: null,
      isLink: false,
      icon: MdLocationOn,
    },
    {
      label: 'GitHub',
      value: personalInfo.github.replace('https://', ''),
      href: personalInfo.github,
      isLink: true,
      icon: FaGithub,
    },
    {
      label: 'LinkedIn',
      value: 'View Profile →',
      href: personalInfo.linkedin || '#',
      isLink: true,
      icon: FaLinkedin,
    },
    {
      label: 'Twitter',
      value: 'Follow →',
      href: personalInfo.twitter || '#',
      isLink: true,
      icon: FaTwitter,
    },
  ];

  return (
    <section id="contact" className="mb-12" ref={ref}>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.5 }}
        className="text-2xl sm:text-3xl font-bold mb-8 text-neutral-900"
      >
        Contact
      </motion.h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
        {contactItems.map((item, index) => {
          const IconComponent = item.icon;
          return (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.02, y: -2 }}
              className="rounded-xl p-5 sm:p-6 bg-white/40 backdrop-blur-xl border border-white/30 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 rounded-lg bg-white/50 backdrop-blur-sm">
                  <IconComponent className="w-5 h-5 text-neutral-700" />
                </div>
                <h3 className="text-xs font-semibold text-neutral-500 uppercase tracking-wider">
                  {item.label}
                </h3>
              </div>
              {item.isLink && item.href ? (
                <a
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="text-base sm:text-lg text-neutral-700 hover:text-neutral-900 transition-colors inline-block"
                >
                  {item.value}
                </a>
              ) : (
                <p className="text-base sm:text-lg text-neutral-700">{item.value}</p>
              )}
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
