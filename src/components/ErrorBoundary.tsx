/**
 * Top-level error boundary: a render crash in any screen shows a calm
 * recovery message with a reload button instead of a blank page.
 * Development builds also surface the error details.
 */
import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  error: Error | null;
}

export default class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Render error caught by ErrorBoundary.', error, info.componentStack);
  }

  private handleReload = () => {
    window.location.reload();
  };

  render() {
    if (!this.state.error) return this.props.children;
    const dev = import.meta.env.DEV;
    return (
      <div className="min-h-dvh flex flex-col items-center justify-center px-6 py-12 text-center">
        <div className="w-full max-w-sm flex flex-col gap-4">
          <p className="text-[11px] uppercase tracking-[0.22em] text-glow-400/80 font-medium">
            Something went wrong
          </p>
          <h1 className="text-2xl font-semibold text-mist-100">
            The app hit an unexpected problem
          </h1>
          <p className="text-sm text-mist-300 leading-relaxed">
            Your data is safe. Reload the app to keep going.
          </p>
          <button
            type="button"
            onClick={this.handleReload}
            className="rounded-2xl bg-glow-400 disabled:opacity-45 disabled:cursor-not-allowed text-night-950 font-semibold px-4 py-3.5 w-full hover:bg-glow-300 active:scale-[0.99] transition-transform"
          >
            Reload
          </button>
          {dev && (
            <details className="max-w-full text-left">
              <summary className="cursor-pointer text-xs text-mist-300 hover:text-mist-100">
                Error details (development)
              </summary>
              <pre className="mt-2 max-h-64 overflow-auto whitespace-pre-wrap break-words rounded-xl border border-white/10 bg-white/5 p-3 text-xs text-mist-300">
                {this.state.error.message}
                {'\n'}
                {this.state.error.stack}
              </pre>
            </details>
          )}
        </div>
      </div>
    );
  }
}
