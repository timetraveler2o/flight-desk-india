import React, { Component, ErrorInfo, ReactNode, memo } from 'react';
import { NavigateFunction } from 'react-router-dom';

interface ErrorBoundaryState {
  hasError: boolean;
  error?: Error;
  errorInfo?: ErrorInfo;
}

interface ErrorFallbackProps {
  error?: Error;
  errorInfo?: ErrorInfo;
  onRetry: () => void;
  onRefresh: () => void;
  navigate?: NavigateFunction;
}

// Memoized fallback component to prevent unnecessary re-renders
const ErrorFallback = memo<ErrorFallbackProps>(({ error, errorInfo, onRetry, onRefresh }) => {
  const isDevelopment = import.meta.env.DEV;
  
  return (
    <div 
      className="min-h-screen flex items-center justify-center bg-gray-50 px-4"
      role="alert"
      aria-live="assertive"
      aria-labelledby="error-title"
      aria-describedby="error-description"
    >
      <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-6 text-center">
        <div className="mb-4">
          <svg 
            className="mx-auto h-12 w-12 text-red-500" 
            fill="none" 
            viewBox="0 0 24 24" 
            stroke="currentColor"
            aria-hidden="true"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" 
            />
          </svg>
        </div>
        
        <h1 className="text-xl font-semibold text-gray-900 mb-2" id="error-title">
          Oops! Something went wrong
        </h1>
        
        <p className="text-gray-600 mb-6" id="error-description">
          We're sorry for the inconvenience. Please try refreshing the page or contact support if the problem persists.
        </p>
        
        {isDevelopment && error && (
          <details className="mb-4 text-left bg-gray-100 p-3 rounded text-sm">
            <summary className="cursor-pointer font-medium text-gray-700 mb-2">
              Error Details (Development Only)
            </summary>
            <div className="space-y-2">
              <div>
                <strong>Error:</strong> {sanitizeErrorMessage(error.message)}
              </div>
              {error.stack && (
                <div>
                  <strong>Stack:</strong>
                  <pre className="whitespace-pre-wrap text-xs mt-1 bg-white p-2 rounded border overflow-auto max-h-32">
                    {error.stack}
                  </pre>
                </div>
              )}
            </div>
          </details>
        )}
        
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={onRetry}
            className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            aria-label="Try again to reload the component"
            type="button"
          >
            Try Again
          </button>
          <button
            onClick={onRefresh}
            className="flex-1 px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-md font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
            aria-label="Refresh the entire page"
            type="button"
          >
            Refresh Page
          </button>
        </div>
      </div>
    </div>
  );
});

ErrorFallback.displayName = 'ErrorFallback';

// Sanitize error messages to prevent XSS attacks
const sanitizeErrorMessage = (message: string): string => {
  if (!message || typeof message !== 'string') return 'An unknown error occurred';
  
  // Remove potentially dangerous characters and limit length
  return message
    .replace(/[<>'"&]/g, '') // Remove HTML/JS injection characters
    .substring(0, 500) // Limit message length
    .trim();
};

interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: React.ComponentType<ErrorFallbackProps>;
  navigate?: NavigateFunction;
}

export default class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  private retryTimeoutId: number | null = null;

  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
    
    // Bind methods to ensure proper context
    this.handleRetry = this.handleRetry.bind(this);
    this.handleRefresh = this.handleRefresh.bind(this);
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      error
    };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    this.setState({
      error,
      errorInfo
    });

    // Log error in development mode
    if (import.meta.env.DEV) {
      console.group('🚨 ErrorBoundary caught an error');
      console.error('Error:', error);
      // console.error('Error Info:', errorInfo);
      // console.error('Component Stack:', errorInfo.componentStack);
      console.groupEnd();
    }

    // In production, you might want to send this to an error reporting service
    // Example: Sentry.captureException(error, { contexts: { react: errorInfo } });
  }

  componentWillUnmount(): void {
    if (this.retryTimeoutId) {
      clearTimeout(this.retryTimeoutId);
    }
  }

  // Retry handler to reset error state
  handleRetry(): void {
    this.setState({ 
      hasError: false, 
      error: undefined, 
      errorInfo: undefined 
    });
  }

  // Refresh handler to navigate to home or reload page
  handleRefresh(): void {
    // Clear any pending timeouts
    if (this.retryTimeoutId) {
      clearTimeout(this.retryTimeoutId);
    }

    // Try React Router navigation first, then fallback to window.location
    try {
      if (this.props.navigate) {
        this.props.navigate('/');
        return;
      }
      
      // Fallback: navigate to home page using window.location
      if (typeof window !== 'undefined' && window.location) {
        window.location.href = '/';
      }
    } catch (navigationError) {
      // Final fallback: reload the page
      if (typeof window !== 'undefined' && window.location) {
        window.location.reload();
      }
    }
  }

  render(): ReactNode {
    if (this.state.hasError) {
      const FallbackComponent = this.props.fallback || ErrorFallback;
      
      return (
        <FallbackComponent
          error={this.state.error}
          errorInfo={this.state.errorInfo}
          onRetry={this.handleRetry}
          onRefresh={this.handleRefresh}
          navigate={this.props.navigate}
        />
      );
    }

    return this.props.children;
  }
}