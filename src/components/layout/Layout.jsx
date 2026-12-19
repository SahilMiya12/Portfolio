import { useEffect, useLayoutEffect } from 'react';
import PropTypes from 'prop-types';
import { useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import Preloader from '../ui/Preloader';
import CustomCursor from '../ui/CustomCursor';
import BackgroundAura from '../ui/BackgroundAura';

/**
 * Main layout shell using native browser scrolling, first-visit preloader, and desktop cursor ring.
 */
const Layout = ({ children }) => {
  const { pathname, hash } = useLocation();

  // Reset scroll to top immediately on route change so hash scrolls glide top -> down
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  useEffect(() => {
    if (hash) {
      const id = hash.slice(1);
      let attempts = 0;
      let timer;

      const tryScroll = () => {
        const target = document.getElementById(id);
        if (target) {
          const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - 88);
          window.scrollTo({ top, behavior: 'smooth' });
          return;
        }
        attempts += 1;
        if (attempts < 25) {
          timer = setTimeout(tryScroll, 60);
        }
      };

      timer = setTimeout(tryScroll, 90);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [pathname, hash]);

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip">
      <BackgroundAura />
      <Preloader />
      <CustomCursor />
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  );
};

Layout.propTypes = {
  children: PropTypes.node.isRequired,
};

export default Layout;
