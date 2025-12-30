import React from 'react';
import { resumeData } from '../data/resume';

const Projects = () => {
    return (
        <section className="section projects-section" id="projects">
            <div className="container">
                <h2 className="section-title">Selected Work</h2>
                <div className="bento-grid">
                    {/* Featured Project - Large Span */}
                    <div className="card-glass" style={{ gridColumn: 'span 2', gridRow: 'span 2' }}>
                        <ProjectContent project={resumeData.projects[0]} isFeatured />
                    </div>

                    {/* Secondary Items */}
                    <div className="card-glass" style={{ gridColumn: 'span 2' }}>
                        <ProjectContent project={resumeData.projects[1]} />
                    </div>

                    {/* Skills 'Bento' Block */}
                    <div className="card-glass" style={{ gridColumn: 'span 1', gridRow: 'span 1' }}>
                        <h3 className="project-title" style={{ fontSize: '1.2rem' }}>Tech Stack</h3>
                        <div className="skills-mini-list">
                            {resumeData.skills.slice(0, 4).map(s => <span key={s} className="tag">{s}</span>)}
                        </div>
                    </div>

                    <div className="card-glass" style={{ gridColumn: 'span 1', gridRow: 'span 1', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--text-color)', color: 'var(--bg-color)' }}>
                        <h3>View GitHub</h3>
                    </div>
                </div>
            </div>
        </section>
    );
};

const ProjectContent = ({ project, isFeatured }) => (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
        <h3 className="project-title" style={{ fontSize: isFeatured ? '2rem' : '1.5rem' }}>{project.title}</h3>
        <p className="project-desc" style={{ flex: 1 }}>{project.description}</p>
        <div className="project-tags">
            {project.tags.map(tag => <span key={tag} className="tag">{tag}</span>)}
        </div>
    </div>
);

export default Projects;
