import ServicesPage from './pages/Services';
import PortfolioPage from './pages/Portfolio';

export function normalizePath(path) {
  const p = (path || '/').split(/[?#]/)[0].replace(/\/+$/, '');
  return p === '' ? '/' : p;
}

export default function App({ path }) {
  return normalizePath(path) === '/portfolio' ? <PortfolioPage /> : <ServicesPage />;
}
