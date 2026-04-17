import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Safety guard for sandboxed environments where 'fetch' might be restricted
if (typeof window !== 'undefined') {
  try {
    const descriptor = Object.getOwnPropertyDescriptor(window, 'fetch');
    if (descriptor && descriptor.configurable === false) {
      console.info('window.fetch is non-configurable, skipping guard.');
    } else {
      const originalFetch = window.fetch;
      Object.defineProperty(window, 'fetch', {
        configurable: true,
        enumerable: true,
        get: () => originalFetch,
        set: (val) => {
          console.warn('Something tried to override window.fetch. Blocked to prevent crash.', val);
        }
      });
    }
  } catch (e) {
    console.error('Fetch guard error:', e);
  }
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
