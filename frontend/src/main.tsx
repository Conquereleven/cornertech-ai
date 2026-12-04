import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import PublicApp from './PublicApp';


const container = document.getElementById('root')!;
const app = <StrictMode><PublicApp /></StrictMode>;
const isConnectReview = window.location.pathname.replace(/\/+$/, '') === '/customer-stories/3l-dubai'
  && window.location.search === '?review=connect';

if (isConnectReview) {
  const robots = document.querySelector('meta[name="robots"]') ?? document.createElement('meta');
  robots.setAttribute('name', 'robots');
  robots.setAttribute('content', 'noindex, nofollow');
  if (!robots.parentNode) document.head.append(robots);
  document.title = 'CornerTech Connect · 3L Dubai review';
  // Separate root: no public navigation, checkout, auth, or data-service components.
  container.replaceChildren();
  const root = createRoot(container);
  void import('./components/public/ConnectReview').then(({ ConnectReview }) => {
    root.render(<StrictMode><ConnectReview /></StrictMode>);
  }).catch(() => {
    container.textContent = 'The review replay is unavailable. Please reload and try again.';
  });
} else if (container.hasChildNodes()) hydrateRoot(container, app);
else createRoot(container).render(app);
