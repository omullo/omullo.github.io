import React, { useState, useMemo } from 'react';
import { resumeData } from '../data/resume';

const Resume = () => {
    // Current year hardcoded or dynamic
    const currentYear = new Date().getFullYear();
    const startYear = 2017;
    const [selectedYear, setSelectedYear] = useState(currentYear);

    // Helper to parse dates like "Aug. 2017 - May 2021" or "July 2021 - Current"
    const isActiveInYear = (period, year) => {
        if (!period) return false;

        try {
            const parts = period.split('-');
            const startStr = parts[0].trim(); // e.g., "Aug. 2017"
            const endStr = parts[1] ? parts[1].trim() : "Current"; // e.g., "May 2021" or "Current"

            const parseYear = (str) => {
                if (str.toLowerCase() === 'current') return currentYear;
                const match = str.match(/\d{4}/);
                return match ? parseInt(match[0], 10) : null;
            };

            const startY = parseYear(startStr);
            const endY = parseYear(endStr);

            if (!startY) return false;

            // If the item started in or before the selected year
            // AND the item ended in or after the selected year (or is current)
            return startY <= year && (endY === null || endY >= year);
        } catch (e) {
            console.warn("Date parsing error", e);
            return false;
        }
    };

    const filteredExperience = useMemo(() =>
        resumeData.experience.filter(item => isActiveInYear(item.period, selectedYear)),
        [selectedYear]);

    const filteredEducation = useMemo(() =>
        resumeData.education.filter(item => isActiveInYear(item.period, selectedYear)),
        [selectedYear]);

    const filteredProjects = useMemo(() =>
        resumeData.projects.filter(item => isActiveInYear(item.period, selectedYear)),
        [selectedYear]);

    // Some activities/awards are static strings in the data, so we can't filter them by year easily 
    // without changing the data structure. For now, we'll show them only in "Current" (max year) view 
    // or always show them? Let's show them always but maybe fade them? 
    // Actually, user asked for "what was happening then". 
    // Since strict dates aren't on skills/awards, let's just show Experience/Education/Projects which have dates.

    return (
        <section className="section resume-page" id="resume">
            <div className="container" style={{ paddingTop: '4rem' }}>
                <div className="resume-header">
                    <h1 className="page-title">Career Timeline</h1>
                    <div className="timeline-control">
                        <label>Time Travel: <span>{selectedYear}</span></label>
                        <input
                            type="range"
                            min={startYear}
                            max={currentYear}
                            value={selectedYear}
                            onChange={(e) => setSelectedYear(parseInt(e.target.value, 10))}
                            className="year-slider"
                        />
                        <div className="timeline-labels">
                            <span>{startYear}</span>
                            <span>Present</span>
                        </div>
                    </div>
                </div>

                <div className="resume-content-dynamic">
                    {filteredExperience.length === 0 && filteredEducation.length === 0 && filteredProjects.length === 0 && (
                        <p className="empty-state">No major records found for {selectedYear}.</p>
                    )}

                    {filteredExperience.length > 0 && (
                        <div className="resume-section">
                            <h3>Experience</h3>
                            {filteredExperience.map((job, idx) => (
                                <div key={idx} className="resume-item fade-in">
                                    <div className="resume-item-header">
                                        <h4>{job.role}</h4>
                                        <span className="company">{job.company}</span>
                                    </div>
                                    <p className="meta">{job.location} | {job.period}</p>
                                    <p className="description">{job.description}</p>
                                </div>
                            ))}
                        </div>
                    )}

                    {filteredEducation.length > 0 && (
                        <div className="resume-section">
                            <h3>Education</h3>
                            {filteredEducation.map((edu, idx) => (
                                <div key={idx} className="resume-item fade-in">
                                    <h4>{edu.school}</h4>
                                    <p>{edu.degree}</p>
                                    <p className="meta">{edu.period}</p>
                                </div>
                            ))}
                        </div>
                    )}

                    {filteredProjects.length > 0 && (
                        <div className="resume-section">
                            <h3>Projects in {selectedYear}</h3>
                            {filteredProjects.map((proj, idx) => (
                                <div key={idx} className="resume-item fade-in">
                                    <h4>{proj.title}</h4>
                                    <p className="meta">{proj.period}</p>
                                    <p className="description">{proj.description}</p>
                                    <div className="tags">
                                        {proj.tags?.map(tag => <span key={tag} className="tag">{tag}</span>)}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default Resume;
