
import React, { useState } from 'react';
import { User, UserRole } from '../types';
import { 
  FileText, 
  List, 
  Settings, 
  LogOut, 
  Truck, 
  LayoutDashboard, 
  FileSpreadsheet, 
  Menu, 
  X,
  Bell
} from 'lucide-react';

interface LayoutProps {
  user: User;
  onLogout: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ user, onLogout, activeTab, setActiveTab, children }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const menuItems = [
    { id: 'dashboard', label: 'Inicio', icon: LayoutDashboard, roles: [UserRole.ADMIN, UserRole.SUPERVISOR, UserRole.OPERATOR] },
    { id: 'nuevo', label: 'Nuevo Parte', icon: FileText, roles: [UserRole.ADMIN, UserRole.SUPERVISOR, UserRole.OPERATOR] },
    { id: 'listado', label: 'Listado de Partes', icon: List, roles: [UserRole.ADMIN, UserRole.SUPERVISOR, UserRole.OPERATOR] },
    { id: 'reportes', label: 'Exportación', icon: FileSpreadsheet, roles: [UserRole.ADMIN, UserRole.SUPERVISOR] },
    { id: 'admin', label: 'Auditoría', icon: Settings, roles: [UserRole.ADMIN] },
  ];

  const handleTabChange = (id: string) => {
    setActiveTab(id);
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen flex bg-[#f1f5f9]">
      {/* Sidebar Desktop */}
      <aside className="hidden lg:flex sidebar-gradient text-white w-72 flex-col fixed h-full shadow-2xl z-50">
        <div className="p-8 flex items-center gap-4">
          <div className="bg-blue-500 p-2 rounded-xl shadow-lg shadow-blue-500/20">
            <Truck className="text-white w-6 h-6" />
          </div>
          <div>
            <span className="font-extrabold text-xl tracking-tight">MuniApp</span>
            <p className="text-[10px] text-blue-400 font-bold uppercase tracking-widest">Gestión Flota</p>
          </div>
        </div>

        <nav className="flex-1 px-4 mt-4 space-y-1">
          {menuItems.filter(i => i.roles.includes(user.role)).map(item => (
            <button 
              key={item.id} 
              onClick={() => handleTabChange(item.id)} 
              className={`w-full flex items-center gap-3 px-6 py-4 rounded-2xl transition-all duration-200 group ${
                activeTab === item.id 
                ? 'bg-blue-600 shadow-lg shadow-blue-600/30 text-white' 
                : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <item.icon className={`w-5 h-5 ${activeTab === item.id ? 'text-white' : 'group-hover:text-blue-400 transition-colors'}`} />
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-6 border-t border-slate-800 bg-black/20">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 font-bold border border-blue-500/30">
              {user.fullName.charAt(0)}
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-bold truncate">{user.fullName}</p>
              <p className="text-[10px] text-slate-500 font-bold uppercase">{user.role}</p>
            </div>
          </div>
          <button 
            onClick={onLogout} 
            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl border border-slate-700 text-slate-400 hover:bg-red-500 hover:text-white hover:border-red-500 transition-all font-bold text-sm"
          >
            <LogOut className="w-4 h-4" /> Cerrar Sesión
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 lg:ml-72 flex flex-col min-h-screen">
        {/* Top Header */}
        <header className="bg-white/80 backdrop-blur-md sticky top-0 z-40 h-20 flex items-center justify-between px-6 lg:px-12 border-b border-slate-200">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsMobileMenuOpen(true)}
              className="lg:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-lg"
            >
              <Menu size={24} />
            </button>
            <h1 className="font-black text-slate-800 uppercase tracking-tighter text-xl">
              {menuItems.find(i => i.id === activeTab)?.label || activeTab}
            </h1>
          </div>
          
          <div className="flex items-center gap-4">
            <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-all relative">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="hidden sm:block text-right">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Estado</p>
              <p className="text-xs font-bold text-green-500 flex items-center gap-1 justify-end">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span> Conectado
              </p>
            </div>
          </div>
        </header>

        {/* Dynamic Content */}
        <main className="p-6 lg:p-12 max-w-7xl mx-auto w-full animate-in fade-in slide-in-from-bottom-4 duration-500">
          {children}
        </main>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-[100] bg-slate-900/90 backdrop-blur-sm animate-in fade-in">
          <div className="absolute right-4 top-4">
            <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 text-white bg-white/10 rounded-full">
              <X size={32} />
            </button>
          </div>
          <div className="flex flex-col h-full justify-center p-8 space-y-4 text-center">
            {menuItems.filter(i => i.roles.includes(user.role)).map(item => (
              <button 
                key={item.id} 
                onClick={() => handleTabChange(item.id)}
                className={`text-2xl font-bold py-4 transition-all ${activeTab === item.id ? 'text-blue-400' : 'text-white'}`}
              >
                {item.label}
              </button>
            ))}
            <button 
              onClick={onLogout}
              className="text-2xl font-bold py-4 text-red-400 mt-8"
            >
              Cerrar Sesión
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Layout;
