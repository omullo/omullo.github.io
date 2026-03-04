'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ExternalLink, Code2 } from 'lucide-react';

export function Projects() {
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true });
  const [selectedCategory, setSelectedCategory] = useState('all');

  const projects = [
    {
      id: 1,
      title: 'Payment Processing Platform',
      category: 'fintech',
      description: 'High-throughput payment processing handling millions of daily transactions with real-time fraud detection.',
      tech: ['Node.js', 'PostgreSQL', 'Redis', 'Stripe API'],
      impact: '50M+',
      impactLabel: 'Transactions/Day',
      color: 'from-blue-500',
    },
    {
      id: 2,
      title: 'Trading Dashboard',
      category: 'fintech',
      description: 'Real-time trading platform with live market data, portfolio analysis, and advanced charting.',
      tech: ['React', 'WebSocket', 'D3.js', 'AWS'],
      impact: '10K+',
      impactLabel: 'Concurrent Users',
      color: 'from-cyan-500',
    },
    {
      id: 3,
      title: 'Microservices Architecture',
      category: 'infrastructure',
      description: 'Redesigned monolithic application into scalable microservices with Kubernetes orchestration.',
      tech: ['Go', 'Kubernetes', 'gRPC', 'Docker'],
      impact: '99.99%',
      impactLabel: 'Uptime',
      color: 'from-purple-500',
    },
    {
      id: 4,
      title: 'Enterprise Admin Portal',
      category: 'fullstack',
      description: 'Multi-tenant admin platform for managing users, permissions, and resources across deployments.',
      tech: ['React', 'Node.js', 'MongoDB', 'Auth0'],
      impact: '100+',
      impactLabel: 'Organizations',
      color: 'from-pink-500',
    },
    {
      id: 5,
      title: 'Data Analytics Pipeline',
      category: 'infrastructure',
      description: 'ETL pipeline processing petabytes of financial data with real-time dashboards and insights.',
      tech: ['Python', 'Spark', 'Kafka', 'BigQuery'],
      impact: '500%',
      impactLabel: 'Performance Gain',
      color: 'from-green-500',
    },
    {
      id: 6,
      title: 'Mobile Banking App',
      category: 'fullstack',
      description: 'End-to-end mobile banking with biometric auth, offline capabilities, and secure transactions.',
      tech: ['React Native', 'Express.js', 'SQLite', 'JWT'],
      impact: '1M+',
      impactLabel: 'Downloads',
      color: 'from-orange-500',
    },
  ];

  const categories = ['all', 'fintech', 'fullstack', 'infrastructure'];

  const filteredProjects =
    selectedCategory === 'all'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <section id="projects" ref={ref} className="py-20 md:py-32">
      <div className="container-responsive">
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Featured Projects</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mb-12" />

          {/* Category Filter */}
          <div className="flex flex-wrap gap-4 mb-12">
            {categories.map((cat) => (
              <motion.button
                key={cat}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedCategory(cat)}
                className={`px-6 py-2 rounded-full font-semibold capitalize smooth-transition ${
                  selectedCategory === cat
                    ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white'
                    : 'glass-effect text-gray-300 hover:text-white'
                }`}
              >
                {cat}
              </motion.button>
            ))}
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence>
              {filteredProjects.map((project, i) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ delay: i * 0.05 }}
                  whileHover={{ y: -5 }}
                  className="group relative glass-effect rounded-lg overflow-hidden hover:glow-effect smooth-transition"
                >
                  {/* Background gradient accent */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${project.color} to-transparent opacity-0 group-hover:opacity-10 smooth-transition`}
                  />

                  <div className="relative p-6">
                    {/* Project Header */}
                    <div className="flex items-start justify-between mb-4">
                      <h3 className="text-xl font-bold text-white flex-1 group-hover:gradient-text smooth-transition">
                        {project.title}
                      </h3>
                      <motion.span
                        whileHover={{ rotate: 45 }}
                        className="text-cyan-400 cursor-pointer"
                      >
                        <ExternalLink size={20} />
                      </motion.span>
                    </div>

                    {/* Description */}
                    <p className="text-gray-300 text-sm mb-4 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Impact Metric */}
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      className="bg-white/5 border border-white/10 rounded-lg p-3 mb-4 text-center"
                    >
                      <div className={`text-2xl font-bold bg-gradient-to-r ${project.color} to-cyan-500 bg-clip-text text-transparent`}>
                        {project.impact}
                      </div>
                      <p className="text-gray-400 text-xs">{project.impactLabel}</p>
                    </motion.div>

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech) => (
                        <motion.span
                          key={tech}
                          whileHover={{ scale: 1.05 }}
                          className="px-2 py-1 bg-white/5 border border-white/10 text-gray-300 text-xs rounded hover:border-cyan-500 smooth-transition"
                        >
                          {tech}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
