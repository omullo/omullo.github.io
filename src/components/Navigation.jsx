import React from 'react';

import ModeToggle from './ModeToggle';
import ThemeToggle from './ThemeToggle';

const Navigation = () => {
    return (
        <nav className="site-nav">
            <div className="nav-container">
                <a href="#home" className="site-logo">
                    Otieno Omullo
                </a>
                <div className="nav-links">
                    <a href="#home" className="nav-link">Home</a>
                    <a href="#gallery" className="nav-link">Gallery</a>
                    <a href="#resume" className="nav-link">Resume</a>
                    <a href="#contact" className="nav-link">Contact</a>
                    <div className="nav-actions">
                        <ThemeToggle />
                        <ModeToggle />
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navigation;
