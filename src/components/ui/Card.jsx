import PropTypes from 'prop-types';

/**
 * Clean editorial surface container with 1px warm border.
 */
const Card = ({ children, className = '', hover = false, as = 'div', ...props }) => {
  const Component = as;
  const hoverClasses = hover
    ? 'transition-colors duration-200 hover:border-[var(--border-strong)]'
    : '';

  return (
    <Component
      className={`relative min-w-0 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] ${hoverClasses} ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
};

Card.propTypes = {
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
  hover: PropTypes.bool,
  as: PropTypes.elementType,
};

export default Card;
