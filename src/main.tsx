import { lazy, StrictMode, Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import { AuthScreen } from './components/AuthScreen';
import './index.css';

// Keep the sign-in layout available without creating a client or a mock session.
const url = import.meta.env.VITE_SUPABASE_URL?.trim();
const key = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim();
const configured = url && key && !url.includes('YOUR_PROJECT_ID') && key !== 'YOUR_SUPABASE_ANON_KEY';
const App = lazy(() => import('./App'));

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Suspense fallback={<div className="min-h-dvh grid place-items-center">Chargement…</div>}>
      {configured ? <App /> : <AuthScreen preview />}
    </Suspense>
  </StrictMode>,
);

if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  navigator.serviceWorker.register('/sw.js').catch(error => {
    console.warn('GymHack — service worker indisponible', error);
  });
}
