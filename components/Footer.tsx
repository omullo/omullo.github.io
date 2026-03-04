'use client';

import { motion } from 'framer-motion';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 py-12">
      <div className="container-responsive">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center space-y-4"
        >
          <p className="text-gray-400">
            Crafted with <span className="text-red-500">❤️</span> and cutting-edge technology
          </p>
          <p className="text-gray-500 text-sm">
            © {currentYear} Frank Omullo. All rights reserved.
          </p>
          <p className="text-gray-600 text-xs">
            Built with Next.js, React, Framer Motion, and Tailwind CSS
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
