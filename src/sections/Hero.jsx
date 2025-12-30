import React from 'react';
import { resumeData } from '../data/resume';


const Hero = () => {
    return (
        <section className="hero">
            <div className="container">
                <div className="hero-content">
                    <div className="hero-text">
                        <h1 className="hero-title" style={{ fontSize: '4rem', marginBottom: '1rem' }}>
                            Hi, I'm Frank
                        </h1>
                        <p className="hero-subtitle" style={{ fontSize: '1.2rem', maxWidth: '600px', marginBottom: '2rem' }}>
                            This is a personal website where I highlight stuff important to me and let you journey with me.
                        </p>
                        <div className="hero-actions">
                            <a href="#life-chapters" className="btn-primary-material">Shall we?</a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
