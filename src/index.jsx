import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import ErrorBoundary from './components/ErrorBoundary';
import { Auth0Provider } from '@auth0/auth0-react';
import CONFIG from './config';

const root = ReactDOM.createRoot(document.getElementById('root'));

// Validate Auth0 credentials
if (!CONFIG.AUTH0.DOMAIN || !CONFIG.AUTH0.CLIENT_ID) {
  console.warn('⚠️ Auth0 credentials not configured. Some features may not work.');
}

root.render(
  <React.StrictMode>
    <ErrorBoundary>
      <Auth0Provider
        domain={CONFIG.AUTH0.DOMAIN}
        clientId={CONFIG.AUTH0.CLIENT_ID}
        authorizationParams={{
          redirect_uri: window.location.origin
        }}
      >
        <App />
      </Auth0Provider>
    </ErrorBoundary>
  </React.StrictMode>
);
