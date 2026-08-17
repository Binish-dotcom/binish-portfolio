import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollProgress from './components/ScrollProgress';
import BackToTop from './components/BackToTop';
import PageTransition from './components/PageTransition';
import useScrollToTop from './hooks/useScrollToTop';

import Home from './pages/Home';
import Projects from './pages/Projects';
import ProjectDetail from './pages/ProjectDetail';
import ApiPlayground from './pages/ApiPlayground';
import Resume from './pages/Resume';
import NotFound from './pages/NotFound';

export default function App() {
  const location = useLocation();
  useScrollToTop();

  return (
    <div className="min-h-screen bg-paper text-navy-900 font-sans selection:bg-sky-500 selection:text-white">
      <ScrollProgress />
      <Navbar />

      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<PageTransition><Home /></PageTransition>} />
          <Route path="/projects" element={<PageTransition><Projects /></PageTransition>} />
          <Route path="/projects/:id" element={<PageTransition><ProjectDetail /></PageTransition>} />
          <Route path="/playground" element={<PageTransition><ApiPlayground /></PageTransition>} />
          <Route path="/resume" element={<PageTransition><Resume /></PageTransition>} />

          {/* Legacy deep-links now live as anchor sections on the single-page Home,
              matching the reference site's flow — kept so old links / bookmarks still work. */}
          <Route path="/about" element={<Navigate to="/#about" replace />} />
          <Route path="/skills" element={<Navigate to="/#skills" replace />} />
          <Route path="/experience" element={<Navigate to="/#experience" replace />} />
          <Route path="/education" element={<Navigate to="/#education" replace />} />
          <Route path="/contact" element={<Navigate to="/#contact" replace />} />

          <Route path="*" element={<PageTransition><NotFound /></PageTransition>} />
        </Routes>
      </AnimatePresence>

      <Footer />
      <BackToTop />
    </div>
  );
}
