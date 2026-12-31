import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

/**
 * Safety net to prevent silent blank white screens if an unexpected
 * runtime error ever occurs in the browser. Renders nothing extra when healthy.
 */
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = {
    hasError: false,
    errorMessage: '',
  };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error.message,
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Atlas Couscous runtime error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#F8F5ED] text-[#1F2420] px-6">
          <div className="max-w-md text-center space-y-4">
            <h1 className="font-serif-editorial text-2xl text-[#263E2B]">
              ATLAS COUSCOUS
            </h1>
            <p className="text-sm text-[#525B54]">
              Une erreur d&apos;affichage est survenue. Veuillez recharger la page.
              <br />
              A display error occurred. Please reload the page.
            </p>
            {this.state.errorMessage ? (
              <p className="text-xs text-[#525B54]/80 break-words">
                {this.state.errorMessage}
              </p>
            ) : null}
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex items-center justify-center bg-[#263E2B] px-5 py-2.5 text-sm font-medium text-white cursor-pointer hover:bg-[#1B2D1F]"
            >
              Recharger / Reload
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
