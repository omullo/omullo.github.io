import React from 'react';
import Hero from '../sections/Hero';
import LifeChapters from '../sections/LifeChapters';
import Briefly from '../sections/Briefly';
import Contact from '../sections/Contact';

const Home = () => {
    return (
        <div className="page-home">
            <Hero />
            <LifeChapters />
            <Briefly />
            <Contact />
        </div>
    );
};

export default Home;
