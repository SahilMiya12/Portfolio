import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import Button from '../components/ui/Button';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { heroItem } from '../lib/motion';

const NotFoundPage = () => {
  useDocumentMeta({
    title: '404 | Page Not Found',
    description: 'The requested page could not be found.',
    path: '/404',
  });

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={heroItem}
      className="mx-auto flex min-h-[65vh] max-w-xl flex-col items-start justify-center px-4 sm:px-6"
    >
      <span className="font-mono text-xs uppercase tracking-widest text-[var(--accent-2)]">
        404 / Not Found
      </span>
      <h1 className="mt-3 font-display text-5xl text-[var(--text)]">Page not found</h1>
      <p className="mt-4 text-base text-[var(--text-muted)]">
        The route you requested does not exist or has been moved.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button to="/">
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Button>
        <Link
          to="/contact"
          className="inline-flex items-center rounded-lg border border-[var(--border-strong)] px-5 py-2.5 text-sm font-medium text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
        >
          Contact
        </Link>
      </div>
    </motion.div>
  );
};

export default NotFoundPage;
