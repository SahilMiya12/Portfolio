import PropTypes from 'prop-types';
import Reveal from './Reveal';
import MaskHeading from './MaskHeading';

/**
 * Editorial section with index number, hairline divider, mask-reveal heading, and 1160px max-width container.
 */
const Section = ({
  id,
  number,
  eyebrow,
  title,
  titleAs = 'h2',
  subtitle,
  action,
  children,
  className = '',
  ruled = true,
  immediate = false,
}) => (
  <section
    id={id}
    className={`py-14 md:py-20 scroll-mt-20 ${ruled ? 'border-t border-[var(--border)]' : ''} ${className}`}
  >
    <div className="mx-auto w-full max-w-[1160px] px-4 sm:px-6 lg:px-8">
      {(number || eyebrow || title || subtitle || action) && (
        <header className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            {(number || eyebrow) && (
              <Reveal variant="fadeUp" immediate={immediate}>
                <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-widest text-[var(--accent-2)]">
                  {number && <span>{number}</span>}
                  {number && eyebrow && <span aria-hidden="true">/</span>}
                  {eyebrow && <span>{eyebrow}</span>}
                </div>
              </Reveal>
            )}
            {title && (
              <MaskHeading
                as={titleAs}
                immediate={immediate}
                delay={0.05}
                className="mt-3 font-display text-[clamp(2rem,4vw,2.75rem)] leading-[1.08] text-[var(--text)]"
              >
                {title}
              </MaskHeading>
            )}
            {subtitle && (
              <Reveal variant="fadeUp" immediate={immediate} delay={0.1}>
                <p className="mt-3 max-w-[65ch] text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
                  {subtitle}
                </p>
              </Reveal>
            )}
          </div>
          {action && (
            <Reveal variant="fadeIn" immediate={immediate} delay={0.12} className="shrink-0">
              {action}
            </Reveal>
          )}
        </header>
      )}
      {children}
    </div>
  </section>
);

Section.propTypes = {
  id: PropTypes.string,
  number: PropTypes.string,
  eyebrow: PropTypes.node,
  title: PropTypes.string,
  titleAs: PropTypes.oneOf(['h1', 'h2']),
  subtitle: PropTypes.string,
  action: PropTypes.node,
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
  ruled: PropTypes.bool,
  immediate: PropTypes.bool,
};

export default Section;
