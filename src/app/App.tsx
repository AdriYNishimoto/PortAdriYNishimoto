import { Suspense, lazy } from 'react';
import { Navigation } from '@/app/components/Navigation';
import { HeroSection } from '@/app/components/HeroSection';
import { ScrollToTop } from '@/app/components/ScrollToTop';

// Lazy load components below the fold
const AboutSection = lazy(() => import('@/app/components/AboutSection').then(module => ({ default: module.AboutSection })));
const TechnologiesSection = lazy(() => import('@/app/components/TechnologiesSection').then(module => ({ default: module.TechnologiesSection })));
const EducationSection = lazy(() => import('@/app/components/EducationSection').then(module => ({ default: module.EducationSection })));
const ProjectsSection = lazy(() => import('@/app/components/ProjectsSection').then(module => ({ default: module.ProjectsSection })));
const ContactSection = lazy(() => import('@/app/components/ContactSection').then(module => ({ default: module.ContactSection })));
const Footer = lazy(() => import('@/app/components/Footer').then(module => ({ default: module.Footer })));

export default function App() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navigation />
      <main>
        <HeroSection />
        <Suspense fallback={<div className="h-screen flex items-center justify-center text-purple-500">Loading...</div>}>
          <AboutSection />
          <TechnologiesSection />
          <EducationSection />
          <ProjectsSection />
          <ContactSection />
        </Suspense>
      </main>
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
      <ScrollToTop />
    </div>
  );
}