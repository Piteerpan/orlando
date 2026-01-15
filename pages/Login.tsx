
import React, { useState } from 'react';
import { MOCK_USERS } from '../constants';
import { User } from '../types';
import { Truck, ShieldCheck, ArrowRight, User as UserIcon, Lock } from 'lucide-react';

interface Props { onLogin: (u: User) => void; }

const Login: React.FC<Props> = ({ onLogin }) => {
  const [user, setUser] = useState('');
  const [pass, setPass] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const u = MOCK_USERS.find(x => x.username === user);
    if (u) {
      onLogin(u);
    } else {
      setError('Credenciales incorrectas. Intente nuevamente.');
      setTimeout(() => setError(''), 3000);
    }
  };

  return (
    <div className="min-h-screen flex bg-white overflow-hidden">
      {/* Columna Izquierda: Branding */}
      <div className="hidden lg:flex w-1/2 sidebar-gradient items-center justify-center p-12 text-white relative">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
        <div className="max-w-md relative z-10 text-center">
          <div className="bg-blue-500/20 w-24 h-24 rounded-3xl flex items-center justify-center mx-auto mb-8 border border-blue-400/30 backdrop-blur-xl">
            <Truck size={48} className="text-blue-400" />
          </div>
          <h2 className="text-4xl font-extrabold mb-4 tracking-tight">Sistema de Gestión de Recolección</h2>
          <p className="text-blue-200 text-lg mb-8 leading-relaxed">
            Plataforma oficial para la administración de partes diarios y control de flota municipal.
          </p>
          <div className="flex justify-center gap-4">
            <div className="flex items-center gap-2 bg-white/5 px-4 py-2 rounded-full text-sm">
              <ShieldCheck size={16} className="text-green-400" />
              <span>Acceso Seguro</span>
            </div>
            <div className="flex items-center gap-2 bg-white/5 px-4 py-2 rounded-full text-sm">
              <ArrowRight size={16} className="text-blue-400" />
              <span>Versión 2.0</span>
            </div>
          </div>
        </div>
      </div>

      {/* Columna Derecha: Formulario */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 lg:p-24 bg-gray-50">
        <div className="w-full max-w-sm">
          <div className="lg:hidden text-center mb-8">
            <Truck size={48} className="text-blue-600 mx-auto mb-2" />
            <h1 className="text-2xl font-bold">MuniApp</h1>
          </div>

          <div className="mb-10 text-center lg:text-left">
            <h1 className="text-3xl font-extrabold text-slate-900 mb-2">Bienvenido</h1>
            <p className="text-slate-500">Inicie sesión para acceder al panel administrativo.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Usuario</label>
              <div className="relative">
                <UserIcon className="absolute left-3 top-3.5 text-slate-400" size={18} />
                <input 
                  type="text" 
                  placeholder="Ej: admin_central" 
                  value={user} 
                  onChange={e => setUser(e.target.value)} 
                  className="w-full pl-10 pr-4 py-3.5 border border-slate-200 rounded-2xl outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all bg-white" 
                  required 
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Contraseña</label>
              <div className="relative">
                <Lock className="absolute left-3 top-3.5 text-slate-400" size={18} />
                <input 
                  type="password" 
                  placeholder="••••••••" 
                  value={pass} 
                  onChange={e => setPass(e.target.value)} 
                  className="w-full pl-10 pr-4 py-3.5 border border-slate-200 rounded-2xl outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all bg-white" 
                  required 
                />
              </div>
            </div>

            {error && (
              <div className="bg-red-50 text-red-600 p-3 rounded-xl text-sm font-medium border border-red-100 flex items-center gap-2 animate-pulse">
                <span>⚠️ {error}</span>
              </div>
            )}

            <button 
              type="submit" 
              className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-xl shadow-blue-500/20 active:scale-95 flex items-center justify-center gap-2 group"
            >
              Acceder al Sistema
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </form>

          <footer className="mt-12 text-center text-sm text-slate-400">
            &copy; {new Date().getFullYear()} Municipalidad | Área de Sistemas
          </footer>
        </div>
      </div>
    </div>
  );
};

export default Login;
