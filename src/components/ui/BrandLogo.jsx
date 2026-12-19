import PropTypes from 'prop-types';

/**
 * Custom geometric "SAHIL" wordmark SVG inspired by the original portfolio logo,
 * re-crafted in the Warm Charcoal + Violet + Amber editorial palette.
 */
const BrandLogo = ({ size = 'md', className = '' }) => {
  const heightClass = {
    sm: 'h-7 w-auto',
    md: 'h-8 sm:h-9 w-auto',
    lg: 'h-12 sm:h-14 w-auto',
  }[size] || 'h-8 sm:h-9 w-auto';

  return (
    <span className={`inline-flex items-center select-none ${className}`}>
      <svg
        viewBox="0 0 212 52"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="SAHIL"
        className={heightClass}
      >
        {/* S */}
        <path
          d="M 38 13 H 15 C 9.5 13 6 16 6 20.5 C 6 25 9.5 26.8 15 26.8 H 30 C 35.5 26.8 39 28.8 39 33.8 C 39 38.5 35.5 41.5 30 41.5 H 7"
          stroke="var(--text)"
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* A (geometric open-left crossbar) */}
        <path
          d="M 52 41.5 L 67 12.5 L 82 41.5"
          stroke="var(--text)"
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 67 29.5 H 76.5"
          stroke="var(--text)"
          strokeWidth="4.2"
          strokeLinecap="round"
        />

        {/* H (architectural stems with clean crossbar) */}
        <path
          d="M 96 12.5 V 41.5 M 124 12.5 V 41.5 M 96 27 H 124"
          stroke="var(--text)"
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* I (signature angled violet accent blade + amber spark) */}
        <path
          d="M 140 15.5 L 149 11.5 L 146.5 41.5 H 140 Z"
          fill="var(--accent)"
        />
        <circle cx="144.5" cy="7" r="2.3" fill="var(--amber)" />

        {/* L */}
        <path
          d="M 164 12.5 V 41.5 H 194"
          stroke="var(--text)"
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
};

BrandLogo.propTypes = {
  size: PropTypes.oneOf(['sm', 'md', 'lg']),
  className: PropTypes.string,
};

export default BrandLogo;
