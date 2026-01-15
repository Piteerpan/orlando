
import React, { useState, useEffect } from 'react';
import { User } from './types';
import { StorageService } from './services/storage';
import Layout from './components/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import ParteForm from './pages/ParteForm';
import ParteList from './pages/ParteList';
import Admin from './pages/Admin';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [editingId, setEditingId] = useState<string | undefined>();
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    StorageService.init();
    const saved = localStorage.getItem('muni_session');
    if (saved) setUser(JSON.parse(saved));
    setIsReady(true);
  }, []);

  const handleLogin = (u: User) => {
    setUser(u);
    localStorage.setItem('muni_session', JSON.stringify(u));
    StorageService.logAction(u, 'LOGIN', 'Inicio de sesión exitoso');
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('muni_session');
    setActiveTab('dashboard');
  };

  if (!isReady) return null;
  if (!user) return <Login onLogin={handleLogin} />;

  return (
    <Layout 
      user={user} 
      activeTab={activeTab} 
      setActiveTab={(t) => { setActiveTab(t); setEditingId(undefined); }} 
      onLogout={handleLogout}
    >
      <div className="animate-fade-in">
        {activeTab === 'dashboard' && <Dashboard />}
        {activeTab === 'nuevo' && (
          <ParteForm 
            user={user} 
            editingId={editingId} 
            onSuccess={() => setActiveTab('listado')} 
          />
        )}
        {activeTab === 'listado' && (
          <ParteList 
            user={user} 
            onEdit={(id) => { setEditingId(id); setActiveTab('nuevo'); }} 
          />
        )}
        {activeTab === 'admin' && <Admin />}
      </div>
    </Layout>
  );
};

export default App;
