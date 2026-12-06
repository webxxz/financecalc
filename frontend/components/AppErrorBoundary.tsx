"use client";

import { Component, type ErrorInfo, type ReactNode } from "react";

type AppErrorBoundaryProps = {
  children: ReactNode;
};

type AppErrorBoundaryState = {
  hasError: boolean;
};

export default class AppErrorBoundary extends Component<AppErrorBoundaryProps, AppErrorBoundaryState> {
  state: AppErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): AppErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Unhandled client error", error, errorInfo);
  }

  reset = () => {
    this.setState({ hasError: false });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="mx-auto max-w-lg py-16 text-center">
          <p className="eyebrow justify-center">Error</p>
          <h2 className="display-tight mt-4 text-2xl">Something went wrong</h2>
          <p className="mt-2 text-sm text-content-secondary">Refresh the page or try again in a moment.</p>
          <button type="button" onClick={this.reset} className="btn btn-primary mt-6">
            Try again
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
