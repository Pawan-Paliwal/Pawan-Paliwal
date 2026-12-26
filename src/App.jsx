import React from 'react';
import { MotionConfig } from 'framer-motion';
import BootLoader from './components/BootLoader.jsx';
import BlueprintCursor from './components/BlueprintCursor.jsx';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import StatsStrip from './components/StatsStrip.jsx';
import EngineeringShowcase from './components/EngineeringShowcase.jsx';
import About from './components/About.jsx';
import SpecialistServices from './components/SpecialistServices.jsx';
import Projects from './components/Projects.jsx';
import AskMeSection from './components/AskMeSection.jsx';
import AskDrawer from './components/AskDrawer.jsx';
import Experience from './components/Experience.jsx';
import Education from './components/Education.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#F8F5EE] text-[#161614]">
        <BootLoader />
        <BlueprintCursor />

        <div className="vlines" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
        </div>

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[130] focus:bg-[#1E3A6E] focus:px-4 focus:py-2 focus:text-white mono-label"
        >
          Skip to main content
        </a>

        <Navbar />

        <main id="main-content" className="relative z-10">
          <Hero />
          <StatsStrip />
          <EngineeringShowcase />
          <About />
          <SpecialistServices />
          <Projects />
          <AskMeSection />
          <Experience />
          <Education />
          <Contact />
        </main>

        <Footer />
        <AskDrawer />
      </div>
    </MotionConfig>
  );
}
