'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { HiMenu, HiX } from 'react-icons/hi';

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    if (pathname !== '/') {
      window.location.href = `/#${id}`;
      return;
    }
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const navItems = ['About', 'Skills', 'Experience', 'Projects', 'Contact'];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/70 backdrop-blur-xl border-b border-white/20 shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
        <div className="flex items-center justify-between h-16">
          <Link href="/">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-4 py-2 rounded-lg bg-white/60 backdrop-blur-md border border-white/30 text-sm font-semibold text-neutral-900 hover:bg-white/80 hover:border-white/40 transition-all duration-200 shadow-sm hover:shadow-md font-mono tracking-wider"
            >
              OSF
            </motion.button>
          </Link>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-4 lg:gap-6">
            {navItems.map((item) => (
              <motion.a
                key={item}
                href={item === 'Projects' ? '/projects' : `#${item.toLowerCase()}`}
                onClick={(e) => {
                  if (item !== 'Projects') {
                    e.preventDefault();
                    scrollToSection(item.toLowerCase());
                  }
                }}
                whileHover={{ y: -2 }}
                whileTap={{ y: 0 }}
                className="text-sm text-neutral-700 hover:text-neutral-900 transition-colors px-3 py-1.5 rounded-md hover:bg-white/40 backdrop-blur-sm cursor-pointer"
              >
                {item}
              </motion.a>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            whileTap={{ scale: 0.95 }}
            className="md:hidden p-2 rounded-lg bg-white/60 backdrop-blur-md border border-white/30 text-neutral-900 hover:bg-white/80 transition-all duration-200"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <HiX className="w-6 h-6" />
            ) : (
              <HiMenu className="w-6 h-6" />
            )}
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-white/90 backdrop-blur-xl border-t border-white/20"
          >
            <div className="max-w-4xl mx-auto px-4 sm:px-6 py-4 space-y-2">
              {navItems.map((item) => (
                <motion.a
                  key={item}
                  href={item === 'Projects' ? '/projects' : `#${item.toLowerCase()}`}
                  onClick={(e) => {
                    if (item !== 'Projects') {
                      e.preventDefault();
                      scrollToSection(item.toLowerCase());
                    } else {
                      setIsMobileMenuOpen(false);
                    }
                  }}
                  whileTap={{ scale: 0.98 }}
                  className="block px-4 py-3 rounded-lg text-base font-medium text-neutral-700 hover:text-neutral-900 hover:bg-white/40 backdrop-blur-sm transition-colors"
                >
                  {item}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
