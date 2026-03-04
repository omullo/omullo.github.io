'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

export function Skills() {
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true });

  const skillCategories = [
    {
      category: 'Backend',
      skills: [
        { name: 'Node.js/Express', level: 95 },
        { name: 'Python', level: 90 },
        { name: 'Go', level: 80 },
        { name: 'Java', level: 75 },
      ],
    },
    {
      category: 'Frontend',
      skills: [
        { name: 'React/Next.js', level: 90 },
        { name: 'TypeScript', level: 95 },
        { name: 'Tailwind CSS', level: 92 },
        { name: 'Vue.js', level: 75 },
      ],
    },
    {
      category: 'Infrastructure',
      skills: [
        { name: 'AWS', level: 90 },
        { name: 'Kubernetes', level: 88 },
        { name: 'Docker', level: 92 },
        { name: 'Terraform', level: 85 },
      ],
    },
    {
      category: 'Fintech',
      skills: [
        { name: 'Payment Systems', level: 95 },
        { name: 'Trading Platforms', level: 88 },
        { name: 'Blockchain', level: 80 },
        { name: 'Compliance', level: 85 },
      ],
    },
  ];

  const SkillBar = ({ name, level }: { name: string; level: number }) => (
    <motion.div
      initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1 } : { opacity: 0 }}
      className="mb-4"
    >
      <div className="flex justify-between mb-2">
        <span className="text-gray-300 font-medium">{name}</span>
        <motion.span
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 0.5 }}
          className="text-cyan-400 font-bold"
        >
          {level}%
        </motion.span>
      </div>
      <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : { width: 0 }}
          transition={{ delay: 0.2, duration: 1, ease: 'easeOut' }}
          className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full"
        />
      </div>
    </motion.div>
  );

  return (
    <section id="skills" ref={ref} className="py-20 md:py-32">
      <div className="container-responsive">
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Skills & Expertise</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mb-16" />

          <div className="grid md:grid-cols-2 gap-8">
            {skillCategories.map((category, i) => (
              <motion.div
                key={category.category}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ delay: i * 0.1 }}
                className="glass-effect p-8 rounded-lg hover:glow-effect smooth-transition"
              >
                <h3 className="text-2xl font-bold text-white mb-6 gradient-text">
                  {category.category}
                </h3>
                <div className="space-y-1">
                  {category.skills.map((skill) => (
                    <SkillBar key={skill.name} {...skill} />
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Gamification Badge Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ delay: 0.4 }}
            className="mt-16"
          >
            <h3 className="text-2xl font-bold text-white mb-8">Achievements & Badges</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { emoji: '🏆', label: 'Expert Architect' },
                { emoji: '🚀', label: 'Shipped Millions' },
                { emoji: '👥', label: 'Team Leader' },
                { emoji: '🔒', label: 'Security Expert' },
              ].map((badge, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="glass-effect p-4 rounded-lg text-center hover:glow-effect smooth-transition cursor-pointer"
                >
                  <div className="text-4xl mb-2">{badge.emoji}</div>
                  <p className="text-gray-300 text-sm font-medium">{badge.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
