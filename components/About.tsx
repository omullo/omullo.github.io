'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

export function About() {
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };

  const stats = [
    { value: '10+', label: 'Years in Software' },
    { value: '5+', label: 'Years as Senior Engineer' },
    { value: '100+', label: 'Projects Delivered' },
    { value: '50+', label: 'Team Members Mentored' },
  ];

  return (
    <section id="about" ref={ref} className="py-20 md:py-32">
      <div className="container-responsive">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          <motion.div variants={itemVariants} className="mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">About Me</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-cyan-500" />
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div variants={itemVariants} className="space-y-6">
              <p className="text-gray-300 text-lg leading-relaxed">
                I'm a senior software engineer with a passion for building scalable systems that solve real-world problems. My expertise spans full-stack development, system architecture, and fintech innovation.
              </p>
              <p className="text-gray-300 text-lg leading-relaxed">
                With a strong foundation in computer science and years of hands-on experience, I've contributed to building platforms that serve millions of users. I thrive at the intersection of technical excellence and product vision.
              </p>
              <p className="text-gray-300 text-lg leading-relaxed">
                When I'm not coding, I'm engaging with the tech community, contributing to open-source, and exploring the future of fintech innovation.
              </p>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="grid grid-cols-2 gap-6"
            >
              {stats.map((stat, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.05 }}
                  className="glass-effect p-6 rounded-lg text-center hover:glow-effect smooth-transition"
                >
                  <div className="text-3xl font-bold gradient-text mb-2">
                    {stat.value}
                  </div>
                  <p className="text-gray-400 text-sm">{stat.label}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
