import React from 'react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorId: null };
  }

  static getDerivedStateFromError() {
    return { hasError: true, errorId: `${Date.now()}` };
  }

  componentDidCatch(error, errorInfo) {
    // Intentionally avoid logging sensitive data. In production, send a sanitized
    // error report to an observability endpoint.
    console.error('HealthTrack AI crashed:', error, errorInfo);
  }

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
          <div className="max-w-lg w-full bg-white rounded-xl shadow-md border border-gray-200 p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h1 className="text-xl font-bold text-gray-900">Something went wrong</h1>
                <p className="mt-2 text-sm text-gray-600">
                  HealthTrack AI hit an unexpected error. Your data is still on this device.
                </p>
                <p className="mt-3 text-xs text-gray-500">
                  Error reference: <span className="font-mono">{this.state.errorId}</span>
                </p>
              </div>
              <div className="shrink-0 w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center">
                <span className="text-blue-700 font-bold">HT</span>
              </div>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={this.handleReload}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
              >
                Reload app
              </button>
              <a
                className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 transition"
                href="/"
              >
                Go to home
              </a>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

