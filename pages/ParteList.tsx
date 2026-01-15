import React, { useState } from 'react';
import { StorageService } from '../services/storage';
import { ExportService } from '../services/export';
import { ParteDiario, User, UserRole } from '../types';
import { Search, FileSpreadsheet, FileText, Edit, Trash2 } from 'lucide-react';

interface Props { user: User; onEdit: (id: string) => void; }

const ParteList: React.FC<Props> = ({ user, onEdit }) => {
  const [partes, setPartes] = useState(StorageService.getPartes());
  const [search, setSearch] = useState('');

  const filtered = partes.filter(p => p.chofer.toLowerCase().includes(search.toLowerCase()) || p.camion.includes(search));

  return (
    <div className="space-y-4">
      <div className="bg-white p-4 rounded-xl flex justify-between items-center shadow-sm">
        <div className="relative w-1/3">
          <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
          <input type="text" placeholder="Buscar chofer o camión..." value={search} onChange={e => setSearch(e.target.value)} className="pl-10 pr-4 py-2 border rounded-lg w-full" />
        </div>
        <div className="flex gap-2">
          <button onClick={() => ExportService.toExcel(filtered)} className="bg-green-100 text-green-700 px-4 py-2 rounded flex gap-2"><FileSpreadsheet size={18}/> Excel</button>
          <button onClick={() => ExportService.toPDF(filtered)} className="bg-red-100 text-red-700 px-4 py-2 rounded flex gap-2"><FileText size={18}/> PDF</button>
        </div>
      </div>
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="p-4">Fecha</th><th className="p-4">Zona</th><th className="p-4">Camión</th><th className="p-4">Chofer</th><th className="p-4">Horario</th><th className="p-4 text-right">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(p => (
              <tr key={p.id} className="border-b hover:bg-gray-50">
                <td className="p-4">{p.fecha}</td><td className="p-4">{p.zona}</td><td className="p-4">{p.camion}</td><td className="p-4">{p.chofer}</td>
                <td className="p-4 text-sm font-mono">{p.hora_inicio} - {p.hora_fin || '--:--'}</td>
                <td className="p-4 text-right flex justify-end gap-2">
                  <button onClick={() => onEdit(p.id)} className="text-blue-600 p-1"><Edit size={18}/></button>
                  {user.role === UserRole.ADMIN && <button onClick={() => {
                    if(confirm('¿Eliminar?')) { StorageService.deleteParte(p.id, user); setPartes(StorageService.getPartes()); }
                  }} className="text-red-600 p-1"><Trash2 size={18}/></button>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ParteList;