import React from 'react';
import { resumeData } from '../data/resume';

const About = () => {
    return (
        <section className="section about" id="about">
            <div className="container">
                <h2 className="section-title">About Me</h2>
                <div className="about-content">
                    <p>{resumeData.profile.summary}</p>

                    <div className="about-grid">
                        <div className="skills-column">
                            <h3>Skills</h3>
                            <h4>Technical</h4>
                            <div className="skills-tags">
                                {resumeData.skills.map(skill => (
                                    <span key={skill} className="skill-tag">{skill}</span>
                                ))}
                            </div>
                            <h4>Languages</h4>
                            <div className="skills-tags">
                                {resumeData.languages.map(lang => (
                                    <span key={lang} className="skill-tag">{lang}</span>
                                ))}
                            </div>
                        </div>

                        <div className="education-column">
                            <h3>Education</h3>
                            {resumeData.education.map((edu, idx) => (
                                <div key={idx} className="education-item">
                                    <h4>{edu.school}</h4>
                                    <p>{edu.degree}</p>
                                    <span className="period">{edu.period}</span>
                                </div>
                            ))}

                            <h3>Awards</h3>
                            <ul className="list-unstyled">
                                {resumeData.awards.map((award, idx) => (
                                    <li key={idx}>{award}</li>
                                ))}
                            </ul>

                            <h3>Activities & Volunteering</h3>
                            <ul className="list-unstyled">
                                {resumeData.activities.map((act, idx) => (
                                    <li key={idx}>{act}</li>
                                ))}
                                {resumeData.volunteering.map((vol, idx) => (
                                    <li key={idx + 10}>{vol}</li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
