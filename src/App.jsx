import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import '@fontsource/inter';
import '@fontsource/playfair-display';
import Layout from './layout/Layout';
import Home from './pages/Home';
import Gallery from './pages/Gallery';
import ResumePage from './pages/Resume';
import Contact from './pages/Contact';
import './sections/Sections.css';
import './index.css';

function App() {
  return (
    <Router>
      <Layout>
        <section id="home">
          <Home />
        </section>
        <section id="gallery">
          <Gallery />
        </section>
        <section id="resume">
          <ResumePage />
        </section>
        <section id="contact">
          <Contact />
        </section>
      </Layout>
    </Router>
  );
}

export default App;
