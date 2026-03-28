import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

console.log('Main.tsx: Application starting...');

const rootElement = document.getElementById('root');
if (!rootElement) {
  console.error('Main.tsx: Root element not found!');
} else {
  console.log('Main.tsx: Root element found, rendering...');
  try {
    createRoot(rootElement).render(
      <StrictMode>
        <App />
      </StrictMode>,
    );
  } catch (error) {
    console.error('Main.tsx: Render failed:', error);
    // Let the index.html error handler catch this if it bubbles up
    throw error;
  }
}
