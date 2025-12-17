import React, { useState } from 'react';
import { LayoutDashboard, Package, TrendingUp, Settings as SettingsIcon, Bell, Search, Bot } from 'lucide-react';
import SellerDashboard from './components/SellerDashboard';
import ProductList from './components/ProductList';
import LanguageSelector, { LANGUAGES } from './components/LanguageSelector';
import AgentInterface from './components/AgentInterface';
import SettingsPage from './components/SettingsPage';
import { getTranslation } from './utils/translations';

const Sidebar = ({ activeTab, onTabChange, t }) => {
  const NAV_ITEMS = [
    { icon: LayoutDashboard, label: t.sidebar.dashboard, id: 'dashboard' },
    { icon: Bot, label: t.sidebar.agent, id: 'agent' },
    { icon: Package, label: t.sidebar.products, id: 'products' },
    { icon: SettingsIcon, label: t.sidebar.settings, id: 'settings' },
  ];

  return (
    <aside style={{
      width: '260px',
      height: '100vh',
      position: 'fixed',
      left: 0,
      top: 0,
      borderRight: '1px solid var(--border-color)',
      padding: '2rem 1rem',
      display: 'flex',
      flexDirection: 'column',
      backgroundColor: 'var(--bg-secondary)',
      zIndex: 10
    }}>
      <div style={{ padding: '0 1rem 2rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <div style={{
          width: '32px', height: '32px',
          background: 'linear-gradient(135deg, #ff9900, #ffc800)',
          borderRadius: '6px'
        }}></div>
        <h1 style={{ fontSize: '1.25rem', fontWeight: '700', letterSpacing: '-0.025em' }}>
          Amazon <span style={{ color: 'var(--accent-secondary)' }}>NG</span>
        </h1>
      </div>

      <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            onClick={() => onTabChange(item.id)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              padding: '0.75rem 1rem',
              borderRadius: '8px',
              color: activeTab === item.id ? 'white' : 'var(--text-secondary)',
              background: activeTab === item.id ? 'rgba(139, 92, 246, 0.1)' : 'transparent',
              border: activeTab === item.id ? '1px solid rgba(139, 92, 246, 0.2)' : '1px solid transparent',
              transition: 'all 0.2s',
              textAlign: 'left',
              width: '100%'
            }}
          >
            <item.icon size={20} color={activeTab === item.id ? 'var(--accent-secondary)' : 'currentColor'} />
            <span style={{ fontSize: '0.95rem', fontWeight: activeTab === item.id ? 500 : 400 }}>{item.label}</span>
          </button>
        ))}
      </nav>

      <div style={{ padding: '1rem', borderTop: '1px solid var(--border-color)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: '#333' }}></div>
          <div>
            <p style={{ fontSize: '0.9rem', fontWeight: '500' }}>{t.sidebar.admin}</p>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{t.sidebar.proSeller}</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

const Header = ({ currentLang, onLanguageChange, t }) => (
  <header style={{
    height: '70px',
    borderBottom: '1px solid var(--border-color)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '0 2rem',
    backgroundColor: 'rgba(9, 9, 11, 0.8)',
    backdropFilter: 'blur(8px)',
    position: 'sticky',
    top: 0,
    zIndex: 5
  }}>
    <div style={{
      position: 'relative',
      width: '400px',
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
      padding: '0.5rem 1rem',
      backgroundColor: 'var(--bg-secondary)',
      borderRadius: '8px',
      border: '1px solid var(--border-color)'
    }}>
      <Search size={18} color="var(--text-secondary)" />
      <input
        type="text"
        placeholder={t.header.searchPlaceholder}
        style={{
          background: 'transparent',
          border: 'none',
          color: 'white',
          width: '100%',
          outline: 'none',
          fontSize: '0.9rem'
        }}
      />
    </div>

    <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
      <LanguageSelector currentLang={currentLang} onLanguageChange={onLanguageChange} />

      <button style={{ position: 'relative' }}>
        <Bell size={20} color="var(--text-secondary)" />
        <span style={{
          position: 'absolute', top: -2, right: -2,
          width: '8px', height: '8px',
          background: 'var(--accent-secondary)',
          borderRadius: '50%'
        }}></span>
      </button>
    </div>
  </header>
);

function App() {
  const [activeTab, setActiveTab] = useState('agent');
  const [currentLang, setCurrentLang] = useState(LANGUAGES[0]);
  const [isAmazonConnected, setIsAmazonConnected] = useState(false);

  const t = getTranslation(currentLang.code);

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <SellerDashboard currencySymbol={currentLang.currency} t={t.dashboard} />;
      case 'products':
        return <ProductList currencySymbol={currentLang.currency} t={t.inventory} />;
      case 'agent':
        return <AgentInterface currentLang={currentLang} t={t.agent} isConnected={isAmazonConnected} />;
      case 'settings':
        return <SettingsPage
          currentLang={currentLang}
          onLanguageChange={setCurrentLang}
          t={t.settings}
          isConnected={isAmazonConnected}
          onConnect={setIsAmazonConnected}
        />;
      default:
        return <div style={{ padding: '4rem', textAlign: 'center', color: 'var(--text-secondary)' }}>Work in progress...</div>;
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex' }}>
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} t={t} />

      <main style={{
        flex: 1,
        marginLeft: '260px',
        display: 'flex',
        flexDirection: 'column'
      }}>
        <Header currentLang={currentLang} onLanguageChange={setCurrentLang} t={t} />

        <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
          {renderContent()}
        </div>
      </main>
    </div>
  );
}

export default App;
