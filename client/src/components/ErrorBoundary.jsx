import { Component } from 'react';

export default class ErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col items-center justify-center gap-4 py-24 text-center px-6">
          <div className="text-5xl">😕</div>
          <h2 className="text-xl font-bold text-slate-900">Something went wrong</h2>
          <p className="text-slate-500">Please go back and try again.</p>
          <button
            onClick={() => window.history.back()}
            className="mt-2 px-5 py-2.5 bg-brand-600 text-white text-sm font-semibold rounded-lg hover:bg-brand-700"
          >
            Go Back
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
