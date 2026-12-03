import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Tier 1 Google Maps Platform Quota and Auth Error Handling
(window as any).gm_authFailure = () => {
  window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
};
const origError = console.error;
console.error = (...args: unknown[]) => {
  const msg = args.map((a) => String(a)).join(' ');
  if (
    msg.includes('OverQuotaMapError') ||
    msg.includes('QuotaExceededError') ||
    msg.includes('InvalidKeyMapError') ||
    msg.includes('RefererNotAllowedMapError') ||
    msg.includes('ApiNotActivatedMapError') ||
    msg.includes('BillingNotEnabledMapError') ||
    msg.includes('MissingKeyMapError')
  ) {
    window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
    console.warn('[Google Maps Platform Notice]:', ...args);
    return;
  }
  origError.apply(console, args);
};

createRoot(document.getElementById('root')!).render(<App />);

