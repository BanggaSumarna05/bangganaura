// Highly robust patch for window.fetch to make it compatible with sandboxed iframes.
// Defining both a getter and setter prevents "Cannot set property fetch of #<Window> which has only a getter" errors.
try {
  let currentFetch = window.fetch;
  const descriptor = {
    get: function() {
      return currentFetch;
    },
    set: function(val) {
      currentFetch = val;
    },
    configurable: true,
    enumerable: true
  };

  try {
    Object.defineProperty(window, 'fetch', descriptor);
  } catch (e) {
    console.warn("Could not patch window.fetch directly in main.tsx:", e);
  }

  if (typeof Window !== 'undefined' && Window.prototype) {
    try {
      Object.defineProperty(Window.prototype, 'fetch', descriptor);
    } catch (e) {
      console.warn("Could not patch Window.prototype.fetch in main.tsx:", e);
    }
  }
} catch (globalError) {
  console.error("Critical error in main.tsx fetch patch:", globalError);
}

import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
