import React, { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { ParticleBackground } from './components/ParticleBackground';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { FloatingTelegram } from './components/FloatingTelegram';
import { HeroAndServices } from './components/sections/HeroAndServices';
import { ContentShowcaseSections } from './components/sections/ContentShowcaseSections';
import { PricingAndPanelsSections } from './components/sections/PricingAndPanelsSections';
import { EnterpriseSolutionsSection } from './components/sections/EnterpriseSolutionsSection';
import { TrustAndContactSections } from './components/sections/TrustAndContactSections';
import { AuthPage } from './pages/AuthPage';
import { PortalPage } from './pages/PortalPage';
import { AdminPage } from './pages/AdminPage';
import { QuotePage } from './pages/QuotePage';
import { ResellerApplyPage } from './pages/ResellerApplyPage';
import { LearningCentrePage } from './pages/LearningCentrePage';
import { ResellerDashboardPage } from './pages/ResellerDashboardPage';
import { TranslationProvider, useTranslation } from './context/TranslationContext';
import { AuthProvider } from './context/AuthContext';

const ROUTE_TITLES: Record<string, string> = {
  '/': 'Famous Media Technologies | Subscriptions, Reseller Panels, Restream & App Rebranding',
  '/channels': 'Check Channels | Famous Media Technologies',
  '/subscription': 'Streaming Subscription Plans from $10 | Famous Media Technologies',
  '/reseller-panels': 'Reseller Panels — 120 Credits for $300 | Famous Media Technologies',
  '/restream': 'Restream Services from $150/mo | Famous Media Technologies',
  '/app-rebrand': 'App Rebrand for $150 | Famous Media Technologies',
  '/server-solutions': 'Server & VPS Engineering | Famous Media Technologies',
  '/drm-solutions': 'DRM & Streaming Security | Famous Media Technologies',
  '/request-quote': 'Request a Quote | Famous Media Technologies',
  '/reseller-apply': 'Become a Reseller | Famous Media Technologies',
  '/learning-centre': 'Learning Centre | Famous Media Technologies',
  '/reseller': 'Reseller Operations Hub | Famous Media Technologies',
  '/showcase': 'Content & Channel Showcase | Famous Media Technologies',
  '/faq': 'FAQ | Famous Media Technologies',
  '/contact': 'Contact | Famous Media Technologies',
  '/login': 'Login | Famous Media Technologies',
  '/register': 'Register | Famous Media Technologies',
  '/portal': 'Client & Reseller Portal | Famous Media Technologies',
  '/admin': 'Admin Dashboard | Famous Media Technologies',
};

const ROUTE_TARGET_IDS: Record<string, string> = {
  '/subscription': 'subscription',
  '/reseller-panels': 'reseller-panels',
  '/restream': 'restream',
  '/app-rebrand': 'app-rebrand',
  '/faq': 'faq',
  '/contact': 'contact',
};

const ScrollAndTitleManager: React.FC = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    document.title = ROUTE_TITLES[pathname] ?? ROUTE_TITLES['/'];
    const targetId = hash ? hash.slice(1) : ROUTE_TARGET_IDS[pathname];
    if (targetId && pathname !== '/') {
      const timer = window.setTimeout(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
      return () => window.clearTimeout(timer);
    }
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [pathname, hash]);

  return null;
};

const HomePage: React.FC = () => (
  <>
    <HeroAndServices />
    <ContentShowcaseSections />
    <PricingAndPanelsSections />
    <EnterpriseSolutionsSection />
    <TrustAndContactSections />
  </>
);

const SubPageShell: React.FC<{
  title: string;
  subtitle: string;
  children: React.ReactNode;
}> = ({ title, subtitle, children }) => {
  const { t } = useTranslation();
  return (
    <div style={{ paddingTop: '12px' }}>
      <div className="container-shell" style={{ marginBottom: '8px' }}>
        <div className="bento-card" style={{ padding: '24px 28px' }}>
          <span className="eyebrow-label">✦ FAMOUS MEDIA TECHNOLOGIES</span>
          <h1 className="font-display" style={{ fontSize: 'clamp(26px, 3.4vw, 38px)', marginTop: '8px' }}>
            {t(title)}
          </h1>
          <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginTop: '8px' }}>
            {t(subtitle)}
          </p>
        </div>
      </div>
      {children}
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <TranslationProvider>
      <AuthProvider>
        <BrowserRouter>
          <ScrollAndTitleManager />
          <ParticleBackground />

          <div
            style={{
              position: 'relative',
              zIndex: 1,
              minHeight: '100vh',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <Header />

            <main style={{ flex: 1 }}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route
                  path="/channels"
                  element={
                    <SubPageShell
                      title="Check Channels"
                      subtitle="Browse example channel categories, live sports, movies, series, and platform capabilities."
                    >
                      <ContentShowcaseSections />
                    </SubPageShell>
                  }
                />
                <Route
                  path="/subscription"
                  element={
                    <SubPageShell
                      title="Streaming Subscription Plans"
                      subtitle="Clear USD pricing from $10 with device checks and direct Telegram guidance."
                    >
                      <PricingAndPanelsSections />
                    </SubPageShell>
                  }
                />
                <Route
                  path="/reseller-panels"
                  element={
                    <SubPageShell
                      title="Reseller Panels — 120 Credits for $300"
                      subtitle="Manage your own customer base across 14 supported panel options."
                    >
                      <PricingAndPanelsSections />
                    </SubPageShell>
                  }
                />
                <Route
                  path="/restream"
                  element={
                    <SubPageShell
                      title="Restream Services"
                      subtitle="High-performance restream infrastructure from $150/mo with anti-buffer technology."
                    >
                      <PricingAndPanelsSections />
                    </SubPageShell>
                  }
                />
                <Route
                  path="/app-rebrand"
                  element={
                    <SubPageShell
                      title="App Rebrand — $150"
                      subtitle="Put your own brand name, logo, and colours on a supported streaming application."
                    >
                      <PricingAndPanelsSections />
                    </SubPageShell>
                  }
                />
                <Route
                  path="/faq"
                  element={
                    <SubPageShell
                      title="Frequently Asked Questions"
                      subtitle="Answers covering Subscriptions, Reseller Panels, Restream Services, App Rebranding, and Telegram orders."
                    >
                      <TrustAndContactSections />
                    </SubPageShell>
                  }
                />
                <Route
                  path="/contact"
                  element={
                    <SubPageShell
                      title="Contact Famous Media Technologies"
                      subtitle="Send an enquiry directly via Telegram (@Phamouxetv) or explore payment options."
                    >
                      <TrustAndContactSections />
                    </SubPageShell>
                  }
                />
                <Route path="/login" element={<AuthPage />} />
                <Route path="/register" element={<AuthPage />} />
                <Route path="/portal" element={<PortalPage />} />
                <Route path="/admin" element={<AdminPage />} />
                <Route path="/request-quote" element={<QuotePage />} />
                <Route path="/reseller-apply" element={<ResellerApplyPage />} />
                <Route path="/learning-centre" element={<LearningCentrePage />} />
                <Route path="/reseller" element={<ResellerDashboardPage />} />
                <Route
                  path="/server-solutions"
                  element={
                    <SubPageShell
                      title="Full IPTV Server & VPS Engineering"
                      subtitle="Dedicated load-balanced Xtream UI / XUI One clusters, unmetered uplinks, and custom infrastructure."
                    >
                      <EnterpriseSolutionsSection />
                    </SubPageShell>
                  }
                />
                <Route
                  path="/drm-solutions"
                  element={
                    <SubPageShell
                      title="DRM & Advanced Streaming Security"
                      subtitle="Tokenized stream locks, hidden backend DNS protection, and hardened APK signing."
                    >
                      <EnterpriseSolutionsSection />
                    </SubPageShell>
                  }
                />
                <Route
                  path="/showcase"
                  element={
                    <SubPageShell
                      title="Content & Platform Showcase"
                      subtitle="Explore Movies, Series, Live Sports, and multi-device streaming experiences."
                    >
                      <ContentShowcaseSections />
                    </SubPageShell>
                  }
                />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </main>

            <Footer />
            <FloatingTelegram />
          </div>
        </BrowserRouter>
      </AuthProvider>
    </TranslationProvider>
  );
};

export default App;
