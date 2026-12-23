import React from 'react';import {createRoot} from 'react-dom/client';import {App} from './App.js';import './style.css';
import {ErrorBoundary} from '@sentry/react';import {startTelemetry} from './telemetry.js';
startTelemetry();
createRoot(document.getElementById('root')!).render(<React.StrictMode><ErrorBoundary fallback={<main><h1>Matchday desk</h1><p role="alert">The dashboard encountered an error. Reload to try again.</p></main>}><App/></ErrorBoundary></React.StrictMode>);
