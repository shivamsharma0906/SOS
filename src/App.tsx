import React, { useEffect, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ConsultationBanner } from './components/ConsultationBanner';
import { WhatsAppFloatButton } from './components/WhatsAppFloatButton';
import { LocalBusinessSchema } from './components/LocalBusinessSchema';
import { Home } from './pages/Home';

function lazyWithPreload(
  importer: () => Promise<{ default: React.ComponentType<Record<string, never>> }>
) {
  let Loaded: React.ComponentType<Record<string, never>> | null = null;
  let pending: Promise<{ default: React.ComponentType<Record<string, never>> }> | null = null;

  const load = () => {
    if (!pending) {
      pending = importer().then((mod) => {
        Loaded = mod.default;
        return mod;
      });
    }
    return pending;
  };

  const LazyComponent = React.lazy(load);

  const PreloadableComponent: React.FC & { preload: () => Promise<unknown> } = () => {
    if (Loaded) {
      return <Loaded />;
    }
    return <LazyComponent />;
  };
  PreloadableComponent.preload = load;
  return PreloadableComponent;
}

// Route-level code splitting for non-home pages
const About = lazyWithPreload(() => import('./pages/About').then(m => ({ default: m.About })));
const Services = lazyWithPreload(() => import('./pages/Services').then(m => ({ default: m.Services })));
const ServiceDetail = lazyWithPreload(() => import('./pages/ServiceDetail').then(m => ({ default: m.ServiceDetail })));
const Doctors = lazyWithPreload(() => import('./pages/Doctors').then(m => ({ default: m.Doctors })));
const Centres = lazyWithPreload(() => import('./pages/Centres').then(m => ({ default: m.Centres })));
const CentreDetail = lazyWithPreload(() => import('./pages/CentreDetail').then(m => ({ default: m.CentreDetail })));
const Blog = lazyWithPreload(() => import('./pages/Blog').then(m => ({ default: m.Blog })));
const BlogPostDetail = lazyWithPreload(() => import('./pages/BlogPostDetail').then(m => ({ default: m.BlogPostDetail })));
const Contact = lazyWithPreload(() => import('./pages/Contact').then(m => ({ default: m.Contact })));
const PrivacyPolicy = lazyWithPreload(() => import('./pages/PrivacyPolicy').then(m => ({ default: m.PrivacyPolicy })));
const Terms = lazyWithPreload(() => import('./pages/Terms').then(m => ({ default: m.Terms })));
const Mentors = lazyWithPreload(() => import('./pages/Mentors').then(m => ({ default: m.Mentors })));
const XRayAtHome = lazyWithPreload(() => import('./pages/XRayAtHome').then(m => ({ default: m.XRayAtHome })));
const Physiotherapy = lazyWithPreload(() => import('./pages/Physiotherapy').then(m => ({ default: m.Physiotherapy })));
const HomeServices = lazyWithPreload(() => import('./pages/HomeServices').then(m => ({ default: m.HomeServices })));
const NotFound = lazyWithPreload(() => import('./pages/NotFound').then(m => ({ default: m.NotFound })));

export function preloadRouteForPath(pathname: string): Promise<unknown> | null {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  if (normalized === '/') return null;
  if (normalized === '/about') return About.preload();
  if (normalized === '/services') return Services.preload();
  if (
    normalized === '/services/x-ray-services-at-home' ||
    normalized === '/services/home-x-ray' ||
    normalized === '/x-ray-services-at-home' ||
    normalized === '/x-ray-at-home'
  ) {
    return XRayAtHome.preload();
  }
  if (normalized === '/services/physiotherapy' || normalized === '/physiotherapy') {
    return Physiotherapy.preload();
  }
  if (normalized === '/services/home-services' || normalized === '/home-services') {
    return HomeServices.preload();
  }
  if (normalized.startsWith('/services/')) return ServiceDetail.preload();
  if (normalized === '/doctors') return Doctors.preload();
  if (normalized === '/centres') return Centres.preload();
  if (normalized.startsWith('/centres/')) return CentreDetail.preload();
  if (normalized === '/mentors') return Mentors.preload();
  if (normalized === '/blog' || normalized === '/blogs' || normalized === '/testimonials') {
    return Blog.preload();
  }
  if (
    normalized.startsWith('/blog/') ||
    normalized === '/robotic-knee-replacement-recovery-mumbai' ||
    normalized === '/robotic-knee-replacement-surgery' ||
    normalized === '/back-pain-in-young-adults' ||
    normalized === '/ankle-sprain-vs-ankle-fracture'
  ) {
    return BlogPostDetail.preload();
  }
  if (normalized === '/contact') return Contact.preload();
  if (normalized === '/privacy-policy') return PrivacyPolicy.preload();
  if (normalized === '/terms') return Terms.preload();
  return NotFound.preload();
}

// Scroll to top on navigation
const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

export const App: React.FC = () => {
  return (
    <Router>
      <ScrollToTop />
      <LocalBusinessSchema />
      <Navbar />
      <main style={{ flexGrow: 1 }}>
        <Suspense fallback={<div style={{ minHeight: '60vh' }} />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/services/x-ray-services-at-home" element={<XRayAtHome />} />
            <Route path="/services/physiotherapy" element={<Physiotherapy />} />
            <Route path="/services/home-services" element={<HomeServices />} />
            <Route path="/services/home-x-ray" element={<Navigate to="/services/x-ray-services-at-home" replace />} />
            <Route path="/services/:slug" element={<ServiceDetail />} />
            <Route path="/x-ray-services-at-home" element={<Navigate to="/services/x-ray-services-at-home" replace />} />
            <Route path="/x-ray-at-home" element={<Navigate to="/services/x-ray-services-at-home" replace />} />
            <Route path="/physiotherapy" element={<Navigate to="/services/physiotherapy" replace />} />
            <Route path="/home-services" element={<Navigate to="/services/home-services" replace />} />
            <Route path="/doctors" element={<Doctors />} />
            <Route path="/centres" element={<Centres />} />
            <Route path="/centres/:slug" element={<CentreDetail />} />
            <Route path="/mentors" element={<Mentors />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blogs" element={<Navigate to="/blog" replace />} />
            <Route path="/blog/:slug" element={<BlogPostDetail />} />
            <Route path="/robotic-knee-replacement-recovery-mumbai" element={<Navigate to="/blog/robotic-knee-replacement-recovery-mumbai" replace />} />
            <Route path="/robotic-knee-replacement-surgery" element={<Navigate to="/blog/robotic-knee-replacement-surgery" replace />} />
            <Route path="/back-pain-in-young-adults" element={<Navigate to="/blog/back-pain-in-young-adults" replace />} />
            <Route path="/ankle-sprain-vs-ankle-fracture" element={<Navigate to="/blog/ankle-sprain-vs-ankle-fracture" replace />} />
            <Route path="/testimonials" element={<Navigate to="/blog" replace />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <ConsultationBanner />
      <Footer />
      <WhatsAppFloatButton />
    </Router>
  );
};

export default App;
