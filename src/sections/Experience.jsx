import React from 'react';
import { resumeData } from '../data/resume';

const Experience = () => {
    return (
        <section className="section experience" id="experience">
            <div className="container">
                <h2 className="section-title">Experience</h2>
                <div className="experience-list">
                    {resumeData.experience.map((job, index) => (
                        <div key={index} className="experience-item">
                            <div className="experience-header">
                                <h3 className="company">{job.company}</h3>
                                <span className="period">{job.period}</span>
                            </div>
                            <h4 className="role">{job.role}</h4>
                            <p className="location">{job.location}</p>
                            <p className="description">{job.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
