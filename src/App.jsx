import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import LoadingScreen from './components/LoadingScreen';
import BackgroundParticles from './components/BackgroundParticles';
import MouseGlow from './components/MouseGlow';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Achievements from './components/Achievements';
import GithubStats from './components/GithubStats';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      <AnimatePresence>
        {isLoading && (
          <LoadingScreen onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      <div className="relative min-h-screen bg-darkBg text-textPrimary selection:bg-primaryAccent selection:text-white">
        {/* Canvas background nodes */}
        <BackgroundParticles />

        {/* Ambient glow follower */}
        <MouseGlow />

        {/* Header Navigation */}
        <Navbar />

        {/* Page Sections */}
        <main className="relative z-10">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Achievements />
          <GithubStats />
          <Contact />
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </>
  );
}

export default App;
