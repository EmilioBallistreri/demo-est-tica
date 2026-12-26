import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { applyClientThemeAndSeo } from './config/applyClientConfig';
import App from './App.tsx';

applyClientThemeAndSeo();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
