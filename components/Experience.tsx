'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

export function Experience() {
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true });

  const experiences = [
    {
      title: 'Senior Software Engineer',
      company: 'Tech Company',
      period: '2020 - Present',
      description: 'Leading architecture decisions for scalable fintech platforms serving millions of users.',
      skills: ['System Design', 'Fintech', 'Team Leadership'],
    },
    {
      title: 'Full-Stack Engineer',
      company: 'Startup',
      period: '2018 - 2020',
      description: 'Built payment processing and trading systems from scratch, scaling to handle billions in transactions.',
      skills: ['Full-Stack', 'Payments', 'Infrastructure'],
    },
    {
      title: 'Software Engineer',
      company: 'Enterprise Corp',
      period: '2015 - 2018',
      description: 'Developed and maintained critical banking systems with focus on security and performance.',
      skills: ['Banking', 'Security', 'Performance'],
    },
  ];

  return (
    <section id="experience" ref={ref} className="py-20 md:py-32">
      <div className="container-responsive">
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Experience</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mb-16" />

          <div className="space-y-8">
            {experiences.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -50 }}
                animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
                transition={{ delay: i * 0.1, duration: 0.8 }}
                className="glass-effect p-8 rounded-lg hover:glow-effect smooth-transition"
                whileHover={{ x: 10 }}
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="text-xl font-bold text-white">{exp.title}</h3>
                    <p className="text-accent">{exp.company}</p>
                  </div>
                  <span className="text-gray-400 text-sm">{exp.period}</span>
                </div>
                <p className="text-gray-300 mb-4 leading-relaxed">{exp.description}</p>
                <div className="flex flex-wrap gap-2">
                  {exp.skills.map((skill) => (
                    <motion.span
                      key={skill}
                      whileHover={{ scale: 1.05 }}
                      className="px-3 py-1 bg-blue-500/20 text-blue-300 text-sm rounded-full border border-blue-500/30"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
