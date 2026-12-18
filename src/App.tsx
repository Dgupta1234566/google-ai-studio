import React, { useEffect, useState } from 'react';
import { AppRoute, Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ProductsPage } from './pages/ProductsPage';
import { MockupsPage } from './pages/MockupsPage';
import { ServicesPage } from './pages/ServicesPage';
import { ClientsPage } from './pages/ClientsPage';
import { ContactPage } from './pages/ContactPage';
import { ClientMarquee } from './components/ClientMarquee';

const ROUTE_TITLES: Record<AppRoute, string> = {
  '/': 'Excel Print and Packs Pvt. Ltd. | Printing, Packaging & Promotion',
  '/products': 'Products | Excel Print and Packs Pvt. Ltd.',
  '/mockups': 'Mockups & Standard Sizes | Excel Print and Packs Pvt. Ltd.',
  '/services': 'Services | Excel Print and Packs Pvt. Ltd.',
  '/clients': 'Clients | Excel Print and Packs Pvt. Ltd.',
  '/contact': 'Contact Us | Excel Print and Packs Pvt. Ltd.',
};

function normalizePath(pathname: string): AppRoute {
  if (pathname === '/products') return '/products';
  if (pathname === '/mockups') return '/mockups';
  if (pathname === '/services') return '/services';
  if (pathname === '/clients') return '/clients';
  if (pathname === '/contact') return '/contact';
  return '/';
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<AppRoute>(() =>
    normalizePath(window.location.pathname),
  );
  const [prefillMessage, setPrefillMessage] = useState<string>('');
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      return localStorage.getItem('epp-theme') === 'dark';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    try {
      localStorage.setItem('epp-theme', isDark ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
  }, [isDark]);

  useEffect(() => {
    document.title = ROUTE_TITLES[currentPath];
  }, [currentPath]);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (path: AppRoute, nextPrefill?: string) => {
    if (nextPrefill !== undefined) {
      setPrefillMessage(nextPrefill);
    } else if (path !== '/contact') {
      setPrefillMessage('');
    }

    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path);
    }
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  return (
    <div className="min-h-screen flex flex-col overflow-x-clip bg-[#FAF8F4] dark:bg-[#111318] text-[#111318] dark:text-[#FAF8F4] transition-colors duration-150">
      <Navbar
        currentPath={currentPath}
        onNavigate={(path) => navigate(path)}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
      />

      <main className="flex-1">
        {currentPath === '/' && <HomePage onNavigate={navigate} />}
        {currentPath === '/products' && <ProductsPage onNavigate={navigate} />}
        {currentPath === '/mockups' && <MockupsPage onNavigate={navigate} />}
        {currentPath === '/services' && <ServicesPage onNavigate={navigate} />}
        {currentPath === '/clients' && <ClientsPage onNavigate={navigate} />}
        {currentPath === '/contact' && (
          <ContactPage prefillMessage={prefillMessage} />
        )}
      </main>

      <ClientMarquee onNavigate={(path) => navigate(path)} />
      <Footer onNavigate={(path) => navigate(path)} />
    </div>
  );
}
