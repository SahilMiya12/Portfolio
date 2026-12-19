import { Component } from 'react';
import PropTypes from 'prop-types';
import Button from './Button';

/**
 * Per-route ErrorBoundary so an unexpected runtime error in one page doesn't crash the shell.
 */
class RouteErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-6 text-center">
          <span className="rounded-full border border-rose-500/30 bg-rose-500/10 px-3 py-1 text-xs font-medium text-rose-400">
            Something went wrong
          </span>
          <h1 className="mt-4 text-2xl font-bold text-[var(--text)]">
            Unable to render this page
          </h1>
          <p className="mt-2 text-sm text-[var(--text-muted)]">
            {this.state.error?.message || 'An unexpected error occurred.'}
          </p>
          <div className="mt-6 flex gap-3">
            <Button
              onClick={() => {
                this.setState({ hasError: false, error: null });
              }}
            >
              Try again
            </Button>
            <Button variant="secondary" to="/">
              Go home
            </Button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

RouteErrorBoundary.propTypes = {
  children: PropTypes.node.isRequired,
};

export default RouteErrorBoundary;
