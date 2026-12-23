import {telemetry,ErrorBoundary} from './telemetry.js';
import {StrictMode} from 'react';import {createRoot} from 'react-dom/client';import './style.css';
import {App} from './App.js';telemetry();createRoot(document.getElementById('root')!).render(<StrictMode><ErrorBoundary fallback={<main><h1>Something went wrong</h1><p>Reload to try again.</p></main>}><App/></ErrorBoundary></StrictMode>);
