"use client";

import { Component, type ReactNode } from "react";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

// Scoped error boundary for the hero 3D canvas. WebGL support, GPU driver
// quirks, and context-loss are all things a portfolio visitor's machine can
// trigger that have nothing to do with the rest of the site — this makes
// sure a failure there degrades to "no 3D object" instead of the whole page
// crashing to the global error screen.
export class Hero3DErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: unknown) {
    console.warn("Hero 3D object failed to render, hiding it gracefully:", error);
  }

  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}
