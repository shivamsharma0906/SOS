import React from 'react'
import ReactDOM from 'react-dom/client'
import App, { preloadRouteForPath } from './App.tsx'
import './index.css'

const mountApp = () => {
  ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>,
  );
};

const routePreload = preloadRouteForPath(window.location.pathname);
if (routePreload) {
  routePreload.finally(mountApp);
} else {
  mountApp();
}
