/**
 * ErrorBoundary — React error boundary for the 3D ocean viewport.
 *
 * Catches WebGL crashes, Three.js errors, and unhandled React errors
 * that occur during rendering of the ocean viewport subtree.
 * Falls back to a graceful 2D canvas view rather than crashing the app.
 */

import React, { Component, ErrorInfo, ReactNode } from 'react';
import { AlertCircle, RefreshCcw, Monitor } from 'lucide-react';

interface ErrorBoundaryProps {
  children: ReactNode;
  /** Custom fallback component (receives error + reset handler) */
  fallback?: (error: Error, reset: () => void) => ReactNode;
  /** Called when an error is caught, for external telemetry */
  onError?: (error: Error, info: ErrorInfo) => void;
  /** Displayed label in the default fallback UI */
  context?: string;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
  errorInfo: ErrorInfo | null;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error: Error): Partial<ErrorBoundaryState> {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    this.setState({ errorInfo });
    if (this.props.onError) {
      this.props.onError(error, errorInfo);
    }
    // Log to console for development diagnostics
    console.error('[OceanXplorer ErrorBoundary]', error.message, errorInfo.componentStack);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null, errorInfo: null });
  };

  render() {
    if (this.state.hasError && this.state.error) {
      if (this.props.fallback) {
        return this.props.fallback(this.state.error, this.handleReset);
      }

      return (
        <DefaultErrorFallback
          error={this.state.error}
          context={this.props.context || 'Component'}
          onReset={this.handleReset}
        />
      );
    }

    return this.props.children;
  }
}

interface DefaultErrorFallbackProps {
  error: Error;
  context: string;
  onReset: () => void;
}

export const DefaultErrorFallback: React.FC<DefaultErrorFallbackProps> = ({
  error,
  context,
  onReset
}) => (
  <div
    style={{
      position: 'absolute',
      inset: 0,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'rgba(2, 6, 23, 0.95)',
      backdropFilter: 'blur(12px)',
      zIndex: 50,
      padding: '32px',
      gap: '16px',
      textAlign: 'center'
    }}
  >
    <div style={{
      width: 56,
      height: 56,
      borderRadius: '12px',
      background: 'rgba(239, 68, 68, 0.12)',
      border: '1px solid rgba(239, 68, 68, 0.35)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      <AlertCircle size={28} color="#ef4444" />
    </div>

    <div>
      <h2 style={{ fontSize: '16px', fontWeight: 700, color: '#f8fafc', margin: '0 0 6px 0' }}>
        {context} Render Error
      </h2>
      <p style={{ fontSize: '12px', color: '#94a3b8', margin: 0, maxWidth: '360px', lineHeight: 1.5 }}>
        A rendering error occurred in this component. WebGL context may have been lost or geometry data was invalid.
      </p>
    </div>

    <div style={{
      background: 'rgba(239, 68, 68, 0.08)',
      border: '1px solid rgba(239, 68, 68, 0.2)',
      borderRadius: '6px',
      padding: '10px 14px',
      maxWidth: '400px',
      textAlign: 'left'
    }}>
      <code style={{ fontSize: '10.5px', color: '#fca5a5', fontFamily: 'monospace', lineHeight: 1.6 }}>
        {error.message}
      </code>
    </div>

    <div style={{ display: 'flex', gap: '10px' }}>
      <button
        onClick={onReset}
        style={{
          background: 'rgba(56, 189, 248, 0.15)',
          border: '1px solid rgba(56, 189, 248, 0.4)',
          color: '#38bdf8',
          borderRadius: '8px',
          padding: '8px 18px',
          fontSize: '12px',
          fontWeight: 700,
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '6px'
        }}
      >
        <RefreshCcw size={14} />
        <span>Retry Render</span>
      </button>
    </div>
  </div>
);

/**
 * ViewportErrorBoundary — Specialized boundary for the 3D ocean viewport.
 * Catches WebGL errors and offers a 2D fallback.
 */
interface ViewportErrorBoundaryProps {
  children: ReactNode;
  on2DFallback?: () => void;
  onError?: (error: Error, info: ErrorInfo) => void;
}

export const ViewportErrorBoundary: React.FC<ViewportErrorBoundaryProps> = ({
  children,
  on2DFallback,
  onError
}) => (
  <ErrorBoundary
    context="3D Ocean Viewport (WebGL)"
    onError={onError}
    fallback={(error, reset) => (
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'rgba(2, 6, 23, 0.97)',
          gap: '16px',
          padding: '32px',
          textAlign: 'center'
        }}
      >
        <div style={{
          width: 56,
          height: 56,
          borderRadius: '12px',
          background: 'rgba(239, 68, 68, 0.12)',
          border: '1px solid rgba(239, 68, 68, 0.35)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <AlertCircle size={28} color="#ef4444" />
        </div>

        <div>
          <h2 style={{ fontSize: '15px', fontWeight: 700, color: '#f8fafc', margin: '0 0 6px 0' }}>
            3D WebGL Viewport Error
          </h2>
          <p style={{ fontSize: '11.5px', color: '#94a3b8', margin: 0, maxWidth: '340px', lineHeight: 1.5 }}>
            The Three.js WebGL context failed. This may be caused by GPU driver issues, memory pressure, or an unsupported browser version.
          </p>
        </div>

        <div style={{
          background: 'rgba(239, 68, 68, 0.08)',
          border: '1px solid rgba(239, 68, 68, 0.2)',
          borderRadius: '6px',
          padding: '10px 14px',
          maxWidth: '400px',
          textAlign: 'left'
        }}>
          <code style={{ fontSize: '10px', color: '#fca5a5', fontFamily: 'monospace' }}>
            {error.message}
          </code>
        </div>

        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', justifyContent: 'center' }}>
          <button
            onClick={reset}
            style={{
              background: 'rgba(56, 189, 248, 0.15)',
              border: '1px solid rgba(56, 189, 248, 0.4)',
              color: '#38bdf8',
              borderRadius: '8px',
              padding: '8px 16px',
              fontSize: '11px',
              fontWeight: 700,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <RefreshCcw size={13} />
            <span>Retry 3D View</span>
          </button>

          {on2DFallback && (
            <button
              onClick={on2DFallback}
              style={{
                background: 'rgba(52, 211, 153, 0.15)',
                border: '1px solid rgba(52, 211, 153, 0.4)',
                color: '#34d399',
                borderRadius: '8px',
                padding: '8px 16px',
                fontSize: '11px',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px'
              }}
            >
              <Monitor size={13} />
              <span>Switch to 2D Map</span>
            </button>
          )}
        </div>
      </div>
    )}
  >
    {children}
  </ErrorBoundary>
);
