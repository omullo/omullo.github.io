import React from 'react';
import ResumeSection from '../sections/Resume';

const ResumePage = () => {
    return (
        <div className="page-resume">
            <div className="container" style={{ paddingTop: '4rem' }}>
                <h1 className="page-title">Career Timeline</h1>
            </div>
            <ResumeSection />
        </div>
    );
};

export default ResumePage;
