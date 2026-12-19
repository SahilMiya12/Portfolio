import { Link } from 'react-router-dom';
import { ArrowUp, Mail, Sparkles } from 'lucide-react';
import {
  GithubIcon,
  InstagramIcon,
  LinkedinIcon,
  TwitterXIcon,
} from '../ui/BrandIcons';
import { PROFILE } from '../../data/about';
import { useAnimationSettings } from '../../hooks/useAnimationSettings';
import BrandLogo from '../ui/BrandLogo';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const { animationsEnabled, toggleAnimations } = useAnimationSettings();

  const socials = [
    { name: 'GitHub', url: PROFILE.social.github, Icon: GithubIcon },
    { name: 'LinkedIn', url: PROFILE.social.linkedin, Icon: LinkedinIcon },
    { name: 'Twitter', url: PROFILE.social.twitter, Icon: TwitterXIcon },
    { name: 'Instagram', url: PROFILE.social.instagram, Icon: InstagramIcon },
    { name: 'Email', url: `mailto:${PROFILE.email}`, Icon: Mail },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--bg)]">
      <div className="mx-auto max-w-[1160px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2 space-y-4">
            <Link
              to="/"
              aria-label={PROFILE.name}
              onClick={scrollToTop}
              className="inline-flex items-center"
            >
              <BrandLogo size="md" />
            </Link>
            <p className="max-w-sm text-sm text-[var(--text-muted)] leading-relaxed">
              {PROFILE.role} · Sri Eshwar College of Engineering (Anna University), 2024–2028.
            </p>
            <div className="flex items-center gap-2">
              {socials.map(({ name, url, Icon }) => (
                <a
                  key={name}
                  href={url}
                  target={name === 'Email' ? undefined : '_blank'}
                  rel={name === 'Email' ? undefined : 'noopener noreferrer'}
                  aria-label={name}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] transition-all duration-150 hover:-translate-y-0.5 hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-wider text-[var(--text-subtle)]">
              Pages
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link to="/about" className="link-underline text-[var(--text-muted)] hover:text-[var(--text)]">
                  About & Education
                </Link>
              </li>
              <li>
                <Link
                  to="/experience"
                  className="link-underline text-[var(--text-muted)] hover:text-[var(--text)]"
                >
                  Experience
                </Link>
              </li>
              <li>
                <Link to="/skills" className="link-underline text-[var(--text-muted)] hover:text-[var(--text)]">
                  Skills
                </Link>
              </li>
              <li>
                <Link
                  to="/problem-solving"
                  className="link-underline text-[var(--text-muted)] hover:text-[var(--text)]"
                >
                  Problem Solving
                </Link>
              </li>
              <li>
                <Link to="/contact" className="link-underline text-[var(--text-muted)] hover:text-[var(--text)]">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-wider text-[var(--text-subtle)]">
              Links
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <a
                  href={PROFILE.resumeUrl}
                  download={PROFILE.resumeFileName}
                  className="link-underline text-[var(--text-muted)] hover:text-[var(--text)]"
                >
                  Resume (PDF)
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline text-[var(--text-muted)] hover:text-[var(--text)]"
                >
                  GitHub (@{PROFILE.social.githubUsername})
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline text-[var(--text-muted)] hover:text-[var(--text)]"
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[var(--border)] pt-6 text-xs text-[var(--text-subtle)] sm:flex-row sm:items-center">
          <p>© {currentYear} {PROFILE.name}</p>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={toggleAnimations}
              aria-pressed={animationsEnabled}
              className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-muted)] transition hover:border-[var(--accent)] hover:text-[var(--text)] cursor-pointer"
            >
              <Sparkles className="h-3 w-3 text-[var(--accent)]" />
              Animations: {animationsEnabled ? 'On' : 'Off'}
            </button>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex items-center gap-1 rounded-md border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-muted)] transition hover:border-[var(--accent)] hover:text-[var(--text)] cursor-pointer"
            >
              Top
              <ArrowUp className="h-3 w-3" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
