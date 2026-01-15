import React from 'react';
import { StorageService } from '../services/storage';
import { History, Shield } from 'lucide-react';

const Admin: React.FC = () => {
  const logs = StorageService.getAuditLogs().reverse();

  return (
    <div className="space-y-6">
      <div className="bg-amber-50 p-6 rounded-xl border-l-4 border-amber-500 flex gap-4">
        <Shield className="text-amber-600" size={32} />
        <div><h2 className="font-bold text-amber-900">Auditoría del Sistema</h2><p className="text-amber-700">Registro histórico de todas las operaciones realizadas.</p></div>
      </div>
      <div className="bg-white rounded-xl shadow-sm">
        <div className="p-4 border-b font-bold flex items-center gap-2"><History size={18}/> Logs de Actividad</div>
        <div className="max-h-[600px] overflow-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-50 sticky top-0">
              <tr><th className="p-4">Timestamp</th><th className="p-4">Usuario</th><th className="p-4">Acción</th><th className="p-4">Detalles</th></tr>
            </thead>
            <tbody>
              {logs.map(l => (
                <tr key={l.id} className="border-b">
                  <td className="p-4 text-gray-400 font-mono text-xs">{new Date(l.timestamp).toLocaleString()}</td>
                  <td className="p-4 font-bold">{l.userId === '1' ? 'admin' : 'usuario'}</td>
                  <td className="p-4"><span className="px-2 py-0.5 bg-gray-100 rounded text-[10px] font-bold">{l.action}</span></td>
                  <td className="p-4 text-gray-600">{l.details}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Admin;