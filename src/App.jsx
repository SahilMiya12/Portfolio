import { Suspense, lazy } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { ThemeProvider } from './context/ThemeContext';
import { AnimationProvider } from './context/AnimationContext';
import { useAnimationSettings } from './hooks/useAnimationSettings';
import Layout from './components/layout/Layout';
import RouteErrorBoundary from './components/ui/RouteErrorBoundary';
import { PageSkeleton } from './components/ui/Skeleton';
import { pageTransition } from './lib/motion';

const HomePage = lazy(() => import('./pages/HomePage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ExperiencePage = lazy(() => import('./pages/ExperiencePage'));
const SkillsPage = lazy(() => import('./pages/SkillsPage'));
const ProblemSolvingPage = lazy(() => import('./pages/ProblemSolvingPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

const AnimatedRoutes = () => {
  const location = useLocation();
  const { animationsEnabled } = useAnimationSettings();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={animationsEnabled ? 'initial' : false}
        animate="animate"
        exit={animationsEnabled ? 'exit' : undefined}
        variants={pageTransition}
      >
        <RouteErrorBoundary key={location.pathname}>
          <Suspense fallback={<PageSkeleton />}>
            <Routes location={location}>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/education" element={<Navigate to="/about#education" replace />} />
              <Route path="/experience" element={<ExperiencePage />} />
              <Route path="/skills" element={<SkillsPage />} />
              <Route path="/problem-solving" element={<ProblemSolvingPage />} />
              <Route path="/projects" element={<Navigate to="/#work" replace />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </RouteErrorBoundary>
      </motion.div>
    </AnimatePresence>
  );
};

const AppShell = () => {
  const { animationsEnabled } = useAnimationSettings();

  return (
    <MotionConfig reducedMotion={animationsEnabled ? 'never' : 'always'}>
      <ThemeProvider>
        <BrowserRouter>
          <Layout>
            <AnimatedRoutes />
          </Layout>
        </BrowserRouter>
      </ThemeProvider>
    </MotionConfig>
  );
};

function App() {
  return (
    <AnimationProvider>
      <AppShell />
    </AnimationProvider>
  );
}

export default App;
