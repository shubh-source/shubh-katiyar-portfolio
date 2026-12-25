import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import { EclipseScene } from './components/EclipseScene';
import { CustomCursor } from './components/CustomCursor';
import { Preloader } from './components/Preloader';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { HomeDoSection } from './components/HomeDoSection';
import { DossierSection } from './components/DossierSection';
import { ArchiveSection } from './components/ArchiveSection';
import { ProtocolSection } from './components/ProtocolSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-[#050507] text-[#f2f0ec] bg-grid-subtle">
      {/* Cinematic preloader curtain */}
      <Preloader onComplete={() => setReady(true)} />

      {/* Atmospheric WebGL GLSL Eclipse Scene */}
      <EclipseScene />

      {/* Reticle cursor & volumetric spotlight */}
      <CustomCursor />

      {/* Subtle cinema post-fx layers */}
      <div className="vignette" aria-hidden="true" />
      <div className="scanlines" aria-hidden="true" />
      <div className="film-grain" aria-hidden="true" />

      {/* App Shell */}
      <Header />
      <main>
        <Hero ready={ready} />
        <HomeDoSection />
        <DossierSection />
        <ArchiveSection />
        <ProtocolSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
