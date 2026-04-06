import React from 'react';
import ReactDOM from 'react-dom/client';
import Smith from './components/Smith';

interface PCFContextValue {
  parameters?: Record<string, any>;
  notifyOutputChanged?: () => void;
}

export interface SmithComponentProps {
  context?: PCFContextValue;
}

const roots = new WeakMap<HTMLElement, ReactDOM.Root>();

// Export for PCF integration
(window as any).SmithComponent = {
  init: function(element: HTMLElement, context: PCFContextValue) {
    let root = roots.get(element);
    if (!root) {
      root = ReactDOM.createRoot(element);
      roots.set(element, root);
    }
    root.render(<Smith context={context} />);
  }
};

// For development
if (typeof window !== 'undefined' && !(window as any).isRunningInPCFContext) {
  const root = ReactDOM.createRoot(document.getElementById('root') || document.body);
  root.render(<Smith />);
}
