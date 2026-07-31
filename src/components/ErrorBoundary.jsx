import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("ErrorBoundary caught an error", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-expo-900 text-white flex flex-col items-center justify-center p-6 text-center">
          <div className="bg-red-500/10 border border-red-500/30 p-8 rounded-2xl max-w-lg w-full shadow-2xl backdrop-blur-md">
            <h2 className="text-xl font-bold text-red-400 mb-2">Oops! Something went wrong.</h2>
            <p className="text-gray-300 text-sm mb-4">
              {this.state.error && this.state.error.toString()}
            </p>
            <button
              onClick={() => window.location.reload()}
              className="px-5 py-2.5 bg-cyan-500 hover:bg-cyan-600 text-expo-900 font-semibold rounded-xl transition-all shadow-lg"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;