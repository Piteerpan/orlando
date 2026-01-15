
import React from 'react';
import { StorageService } from '../services/storage';
import { FileText, Truck, Users, Map, CheckCircle2, Clock } from 'lucide-react';

const Dashboard: React.FC = () => {
  const partes = StorageService.getPartes();
  const camiones = StorageService.getCamiones();
  const personal = StorageService.getPersonal();
  const zonas = StorageService.getZonas();

  const cards = [
    { label: 'Servicios Hoy', val: partes.length, icon: FileText, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Flota Activa', val: camiones.length, icon: Truck, color: 'text-indigo-600', bg: 'bg-indigo-50' },
    { label: 'Personal Total', val: personal.length, icon: Users, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: 'Zonas Cubiertas', val: zonas.length, icon: Map, color: 'text-orange-600', bg: 'bg-orange-50' },
  ];

  return (
    <div className="space-y-10">
      <header>
        <h1 className="text-4xl font-black text-slate-900 tracking-tight">Panel de Control</h1>
        <p className="text-slate-500 font-medium mt-1">Gestión operativa de recolección de residuos.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((c, i) => (
          <div key={i} className="bg-white p-6 rounded-[2rem] shadow-sm border border-slate-100 hover:shadow-xl transition-all group">
            <div className={`${c.bg} ${c.color} w-14 h-14 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
              <c.icon size={28} />
            </div>
            <p className="text-slate-500 text-sm font-bold uppercase tracking-wider">{c.label}</p>
            <p className="text-4xl font-black text-slate-900 mt-1">{c.val}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white rounded-[2rem] shadow-sm border border-slate-100 overflow-hidden">
          <div className="p-8 border-b border-slate-50 flex items-center justify-between">
            <h3 className="text-xl font-bold flex items-center gap-2"><CheckCircle2 className="text-blue-600" /> Actividad Reciente</h3>
          </div>
          <div className="divide-y divide-slate-50">
            {partes.length === 0 ? (
              <div className="p-20 text-center text-slate-300 italic">No hay registros hoy.</div>
            ) : (
              partes.slice(-5).reverse().map(p => (
                <div key={p.id} className="p-6 hover:bg-slate-50 transition-colors flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="bg-slate-100 w-12 h-12 rounded-full flex items-center justify-center font-black text-slate-500">#{p.camion}</div>
                    <div>
                      <p className="font-bold text-slate-800">{p.chofer.toUpperCase()}</p>
                      <p className="text-xs text-slate-400 font-bold">{p.zona} • {p.fecha}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1 text-blue-600 font-black text-sm"><Clock size={14}/> {p.hora_inicio}</div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="bg-white rounded-[2rem] shadow-sm border border-slate-100 p-8">
          <h3 className="text-xl font-bold mb-6">Cobertura por Zona</h3>
          <div className="space-y-6">
            {zonas.map((z, idx) => {
              const count = partes.filter(p => p.zona === z.nombre).length;
              const percent = Math.min((count / 5) * 100, 100);
              return (
                <div key={idx}>
                  <div className="flex justify-between text-xs font-black uppercase text-slate-500 mb-2">
                    <span>{z.nombre}</span>
                    <span>{percent}%</span>
                  </div>
                  <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-600 transition-all duration-1000" style={{ width: `${percent}%` }}></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
