import PropTypes from 'prop-types';

export const Skeleton = ({ className = 'h-6 w-full' }) => (
  <div
    aria-hidden="true"
    className={`animate-pulse rounded-xl bg-[var(--surface-2)] ${className}`}
  />
);

Skeleton.propTypes = {
  className: PropTypes.string,
};

export const PageSkeleton = () => (
  <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 space-y-8">
    <div className="space-y-4 max-w-2xl">
      <Skeleton className="h-6 w-32 rounded-full" />
      <Skeleton className="h-12 w-3/4" />
      <Skeleton className="h-5 w-full" />
    </div>
    <div className="grid gap-6 md:grid-cols-3">
      <Skeleton className="h-56 md:col-span-2 rounded-[var(--radius)]" />
      <Skeleton className="h-56 rounded-[var(--radius)]" />
      <Skeleton className="h-48 rounded-[var(--radius)]" />
      <Skeleton className="h-48 rounded-[var(--radius)]" />
      <Skeleton className="h-48 rounded-[var(--radius)]" />
    </div>
  </div>
);
