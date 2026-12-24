import { Component, ErrorInfo, ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

/**
 * Root React ErrorBoundary preventing an unexpected runtime error inside a single
 * section or route from wiping the entire application to a blank white screen.
 */
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, message: error?.message || 'An unexpected rendering error occurred.' };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('[WINSTEPS ErrorBoundary]', error, info.componentStack);
  }

  handleReload = () => {
    window.location.reload();
  };

  handleGoHome = () => {
    window.location.assign('/');
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-white flex items-center justify-center px-6 py-16 text-center">
          <div className="max-w-md space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EBF0FF] border border-[#042ea8]/20 text-[11px] font-bold uppercase tracking-[0.16em] text-[#042ea8]">
              <span>WINSTEPS</span>
            </div>
            <h1 className="font-heading text-2xl sm:text-3xl font-bold text-[#10263E] tracking-tight">
              Something went wrong displaying this page.
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed">
              Please refresh the page or return to the Home page to continue browsing.
            </p>
            <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={this.handleReload}
                className="px-6 py-3 rounded-full bg-[#042ea8] text-white text-sm font-semibold hover:bg-[#032380] active:bg-[#02195c] transition-colors"
              >
                Reload Page
              </button>
              <button
                type="button"
                onClick={this.handleGoHome}
                className="px-6 py-3 rounded-full bg-white border border-slate-300 text-slate-800 text-sm font-semibold hover:border-[#042ea8] hover:text-[#042ea8] transition-colors"
              >
                Go Home
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
