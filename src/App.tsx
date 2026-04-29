import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Services from './components/Services';
import Experience from './components/Experience';
import Highlights from './components/Highlights';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackgroundEffect from './components/BackgroundEffect';
import LoadingScreen from './components/LoadingScreen';
import CustomCursor from './components/CustomCursor';

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export default function App() {
  return (
    <div className="relative min-h-screen selection:bg-cyber-blue selection:text-black scroll-smooth overflow-x-hidden">
      {/* Preloader */}
      <LoadingScreen />

      {/* Custom Mouse Follower */}
      <div className="hidden lg:block">
        <CustomCursor />
      </div>

      {/* Dynamic Technological Background */}
      <BackgroundEffect />
      
      {/* Navigation */}
      <Navbar />

      <main>
        {/* Hero Section */}
        <Hero />

        {/* About Section */}
        <About />

        {/* Technologies / Skills Section */}
        <Skills />

        {/* Featured Projects Section */}
        <Projects />

        {/* Services Section */}
        <Services />

        {/* Professional Experience Section */}
        <Experience />

        {/* Differentiators and Results Section */}
        <Highlights />

        {/* Contact Section */}
        <Contact />
      </main>

      {/* Footer Section */}
      <Footer />
    </div>
  );
}
