import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { resumeData } from '../data/resume';
import '../sections/Sections.css'; // Ensure we have styles

const Timeline = () => {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"]
    });

    const scaleY = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    return (
        <section className="section timeline-section" ref={ref} style={{ position: 'relative', overflow: 'hidden' }}>
            <div className="container">
                <h2 className="section-title">Journey</h2>

                <div className="timeline-container">
                    {/* Vertical Line */}
                    <motion.div
                        className="timeline-line"
                        style={{ scaleY }}
                    />

                    <div className="timeline-items">
                        {resumeData.experience.map((job, index) => (
                            <TimelineItem key={index} job={job} index={index} />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

const TimelineItem = ({ job, index }) => {
    return (
        <motion.div
            className="timeline-item"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
        >
            <div className="timeline-marker"></div>
            <div className="timeline-content card-material">
                <span className="timeline-year">{job.period}</span>
                <h3 className="timeline-role">{job.role}</h3>
                <h4 className="timeline-company">{job.company}</h4>
                <p className="timeline-location">{job.location}</p>
                <p className="timeline-description">{job.description}</p>
            </div>
        </motion.div>
    );
};

export default Timeline;
