import { useEffect, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Mail, Moon, Sun } from 'lucide-react';
import { PROFILE } from '../../data/about';
import { useTheme } from '../../hooks/useTheme';
import { GithubIcon, LinkedinIcon } from '../ui/BrandIcons';
import BrandLogo from '../ui/BrandLogo';
import { MOTION_DURATION, MOTION_EASE, listItem, listStagger } from '../../lib/motion';

const NAV_ITEMS = [
  { to: '/', label: 'Home', num: '01' },
  { to: '/about', label: 'About', num: '02' },
  { to: '/experience', label: 'Experience', num: '03' },
  { to: '/skills', label: 'Skills', num: '04' },
  { to: '/problem-solving', label: 'Problem Solving', num: '05' },
  { to: '/contact', label: 'Contact', num: '06' },
];

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const drawerRef = useRef(null);
  const menuButtonRef = useRef(null);

  // Compress padding subtly on scroll while keeping navbar always pinned at top
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Body scroll lock & focus trap for mobile menu
  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const drawer = drawerRef.current;
    const focusables = drawer?.querySelectorAll(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
    );
    const first = focusables?.[0];
    const last = focusables?.[focusables.length - 1];
    first?.focus();

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
        return;
      }
      if (e.key === 'Tab' && focusables && focusables.length > 0) {
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <motion.header
        initial={false}
        className={`sticky top-0 z-40 transition-colors duration-200 ${
          scrolled
            ? 'border-b border-[var(--border)] bg-[var(--bg)]/90 backdrop-blur-md'
            : 'border-b border-transparent bg-[var(--bg)]/80 backdrop-blur-sm'
        }`}
      >
        <div
          className={`mx-auto flex max-w-[1160px] items-center justify-between px-4 sm:px-6 lg:px-8 transition-all duration-200 ${
            scrolled ? 'h-14' : 'h-[72px]'
          }`}
        >
          {/* Brand Logo */}
          <Link
            to="/"
            aria-label={PROFILE.name}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center shrink-0"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.03 }}
              transition={{ duration: 0.35, ease: MOTION_EASE }}
            >
              <BrandLogo size="md" />
            </motion.div>
          </Link>

          {/* Desktop Navigation with gliding active pill, soft tint & number reveal */}
          <motion.nav
            aria-label="Main navigation"
            initial="hidden"
            animate="visible"
            variants={listStagger}
            className="hidden lg:flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface)]/75 px-2 py-1"
          >
            {NAV_ITEMS.map((item) => (
              <motion.div key={item.to} variants={listItem}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `group relative inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm transition-colors duration-200 ${
                      isActive
                        ? 'font-medium text-[var(--text)]'
                        : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {isActive && (
                        <motion.span
                          layoutId="nav-active-pill"
                          transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                          className="absolute inset-0 rounded-full bg-[var(--accent-soft)] border border-[var(--accent)]/30"
                        />
                      )}
                      <span
                        className={`relative z-10 font-mono text-[10px] transition-all duration-200 ${
                          isActive
                            ? 'text-[var(--accent)] opacity-100'
                            : 'text-[var(--accent-2)] opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0'
                        }`}
                      >
                        {item.num}
                      </span>
                      <span className="relative z-10 transition-transform duration-150 group-hover:-translate-y-[1px]">
                        {item.label}
                      </span>
                      {isActive && (
                        <motion.span
                          layoutId="nav-active-dot"
                          transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                          aria-hidden="true"
                          className="relative z-10 h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
                        />
                      )}
                    </>
                  )}
                </NavLink>
              </motion.div>
            ))}
          </motion.nav>

          {/* Actions */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] transition-all duration-150 hover:border-[var(--accent)] hover:text-[var(--text)] active:scale-95 cursor-pointer"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={theme}
                  initial={{ opacity: 0, rotate: -30, scale: 0.8 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 30, scale: 0.8 }}
                  transition={{ duration: 0.18, ease: MOTION_EASE }}
                  className="inline-flex"
                >
                  {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                </motion.span>
              </AnimatePresence>
            </button>

            <a
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeFileName}
              className="group relative hidden sm:inline-flex items-center gap-1.5 overflow-hidden rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-3.5 py-2 text-xs font-medium text-[var(--text)] transition-colors duration-200 hover:border-[var(--accent)] hover:text-[var(--accent-contrast)]"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 -translate-x-full bg-[var(--accent)] transition-transform duration-200 group-hover:translate-x-0"
              />
              <span className="relative z-10">Resume</span>
              <ArrowUpRight className="relative z-10 h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            {/* Animated Hamburger -> X button */}
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex h-9 w-9 flex-col items-center justify-center gap-[5px] rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] lg:hidden cursor-pointer"
            >
              <span
                className={`h-[1.5px] w-4 bg-current transition-transform duration-200 ${
                  mobileOpen ? 'translate-y-[3.25px] rotate-45' : ''
                }`}
              />
              <span
                className={`h-[1.5px] w-4 bg-current transition-transform duration-200 ${
                  mobileOpen ? '-translate-y-[3.25px] -rotate-45' : ''
                }`}
              />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Full-Screen Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
            exit={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.28, ease: MOTION_EASE }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[var(--bg)] p-6 lg:hidden overflow-y-auto"
          >
            <div className="flex items-center justify-between border-b border-[var(--border)] pb-4">
              <BrandLogo size="sm" />
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  menuButtonRef.current?.focus();
                }}
                aria-label="Close navigation menu"
                className="inline-flex h-9 w-9 flex-col items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] cursor-pointer"
              >
                <span className="h-[1.5px] w-4 translate-y-[1px] rotate-45 bg-current" />
                <span className="h-[1.5px] w-4 -translate-y-[0.5px] -rotate-45 bg-current" />
              </button>
            </div>

            <motion.nav
              aria-label="Mobile links"
              initial="hidden"
              animate="visible"
              variants={listStagger}
              className="my-auto flex flex-col divide-y divide-[var(--border)]"
            >
              {NAV_ITEMS.map((item) => (
                <motion.div key={item.to} variants={listItem} className="overflow-hidden">
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center justify-between py-4 font-display text-2xl transition ${
                        isActive ? 'text-[var(--accent)]' : 'text-[var(--text)]'
                      }`
                    }
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-xs text-[var(--text-subtle)]">{item.num}</span>
                  </NavLink>
                </motion.div>
              ))}
            </motion.nav>

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.22, ease: MOTION_EASE }}
              className="space-y-4 border-t border-[var(--border)] pt-4"
            >
              <div className="flex items-center gap-3">
                <a
                  href={PROFILE.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)]"
                >
                  <GithubIcon className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)]"
                >
                  <LinkedinIcon className="h-4 w-4" />
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  aria-label="Email"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)]"
                >
                  <Mail className="h-4 w-4" />
                </a>
              </div>
              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFileName}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[var(--accent)] px-5 py-3 text-sm font-medium text-[var(--accent-contrast)]"
              >
                Download Resume
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
