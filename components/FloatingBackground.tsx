'use client';

import { motion } from 'framer-motion';

export function FloatingBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Floating shapes */}
      <motion.div
        animate={{
          y: [0, -30, 0],
          x: [0, 20, 0],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-gradient-to-r from-blue-500/20 to-purple-500/20 blur-3xl"
      />
      <motion.div
        animate={{
          y: [0, 30, 0],
          x: [0, -20, 0],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-gradient-to-r from-cyan-500/20 to-blue-500/20 blur-3xl"
      />
      <motion.div
        animate={{
          rotate: [0, 360],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        className="absolute top-1/2 right-1/3 w-80 h-80 rounded-full bg-gradient-to-r from-pink-500/10 to-cyan-500/10 blur-3xl"
      />

      {/* Grid background */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5" />
    </div>
  );
}
