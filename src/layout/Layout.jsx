import React from 'react';
import { useLocation } from 'react-router-dom';
import Navigation from '../components/Navigation';
import { AnimatePresence, motion } from 'framer-motion';

const Layout = ({ children }) => {
    const location = useLocation();

    return (
        <div className="site-wrapper">
            <div className="vignette-overlay"></div>
            <Navigation />
            <AnimatePresence mode="wait">
                <motion.main
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                    className="page-content"
                >
                    {children}
                </motion.main>
            </AnimatePresence>
        </div>
    );
};

export default Layout;
