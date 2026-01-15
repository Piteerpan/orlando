
import React, { useState, useEffect } from 'react';
import { StorageService } from '../services/storage';
import { User, ParteDiario, Personal, Camion, Zona } from '../types';
import { Save, Plus, Trash2, Calendar, MapPin, Truck as TruckIcon, User as UserIcon, Clock, AlertCircle } from 'lucide-react';

interface Props { user: User; onSuccess: () => void; editingId?: string; }

const ParteForm: React.FC<Props> = ({ user, onSuccess, editingId }) => {
  const [zonas] = useState<Zona[]>(StorageService.getZonas());
  const [camiones] = useState<Camion[]>(StorageService.getCamiones());
  const [allPersonal] = useState<Personal[]>(StorageService.getPersonal());
  const [formData, setFormData] = useState<Partial<ParteDiario>>({
    fecha: new Date().toISOString().split('T')[0], 
    zona: '', 
    camion: '', 
    patente: '', 
    chofer: '', 
    hora_inicio: '', 
    hora_fin: '', 
    observaciones: ''
  });
  const [staff, setStaff] = useState<Personal[]>([]);
  const [legajo, setLegajo] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (editingId) {
      const p = StorageService.getPartes().find(x => x.id === editingId);
      if (p) {
        setFormData(p);
        const ls = p.legajos.split(', ');
        const ns = p.nombres.split(', ');
        setStaff(ls.map((l, i) => ({ legajo: l, apellido_nombre: ns[i] })));
      }
    }
  }, [editingId]);

  const addAgent = () => {
    const p = allPersonal.find(x => x.legajo === legajo);
    if (p && !staff.find(s => s.legajo === legajo)) {
      setStaff([...staff, p]);
    } else if (!p) {
      alert("Legajo no encontrado en la base de datos.");
    }
    setLegajo('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.zona || !formData.camion || !formData.chofer || staff.length === 0) {
      alert("Por favor, complete los campos obligatorios y añada al menos un operario.");
      return;
    }

    setLoading(true);
    // Simular guardado
    setTimeout(() => {
      StorageService.saveParte({
        ...formData,
        legajos: staff.map(s => s.legajo).join(', '),
        nombres: staff.map(s => s.apellido_nombre).join(', ')
      }, user);
      setLoading(false);
      onSuccess();
    }, 800);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between bg-white p-6 rounded-[2rem] shadow-sm border border-slate-200">
        <div className="flex items-center gap-4">
          <div className="bg-blue-600 p-3 rounded-2xl text-white">
            <Save size={24} />
          </div>
          <div>
            <h2 className="text-2xl font-black text-slate-800 tracking-tighter">
              {editingId ? 'Editar Parte' : 'Registrar Parte Diario'}
            </h2>
            <p className="text-slate-500 text-sm">Carga oficial de datos de recolección.</p>
          </div>
        </div>
        <div className="hidden sm:flex items-center gap-2 text-amber-600 bg-amber-50 px-4 py-2 rounded-full border border-amber-100 font-bold text-xs uppercase">
          <AlertCircle size={14} />
          Campos obligatorios
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Sección 1: Datos de Identificación */}
        <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-200 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2 mb-4">
              <Calendar size={18} className="text-blue-500" /> Datos del Servicio
            </h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Fecha del Servicio</label>
                <input 
                  type="date" 
                  value={formData.fecha} 
                  onChange={e => setFormData({...formData, fecha: e.target.value})} 
                  className="w-full border border-slate-200 p-3.5 rounded-2xl outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all bg-slate-50 font-medium" 
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Zona de Recolección</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3.5 text-slate-400" size={18} />
                  <select 
                    value={formData.zona} 
                    onChange={e => setFormData({...formData, zona: e.target.value})} 
                    className="w-full pl-10 pr-4 py-3.5 border border-slate-200 rounded-2xl outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all bg-white font-medium"
                    required
                  >
                    <option value="">Seleccione Zona...</option>
                    {zonas.map(z => <option key={z.nombre} value={z.nombre}>{z.nombre}</option>)}
                  </select>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2 mb-4">
              <TruckIcon size={18} className="text-blue-500" /> Vehículo y Conductor
            </h3>
            
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">N° Camión</label>
                  <select 
                    value={formData.camion} 
                    onChange={e => {
                      const c = camiones.find(x => x.numero === e.target.value);
                      setFormData({...formData, camion: e.target.value, patente: c?.patente || ''});
                    }} 
                    className="w-full border border-slate-200 p-3.5 rounded-2xl outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all bg-white font-medium"
                    required
                  >
                    <option value="">N°...</option>
                    {camiones.map(c => <option key={c.numero} value={c.numero}>{c.numero}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Patente</label>
                  <input 
                    type="text" 
                    readOnly 
                    value={formData.patente} 
                    className="w-full border border-slate-200 p-3.5 rounded-2xl bg-slate-100 text-slate-500 font-bold uppercase" 
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Nombre del Chofer</label>
                <div className="relative">
                  <UserIcon className="absolute left-3 top-3.5 text-slate-400" size={18} />
                  <input 
                    type="text" 
                    placeholder="Nombre completo" 
                    value={formData.chofer} 
                    onChange={e => setFormData({...formData, chofer: e.target.value})} 
                    className="w-full pl-10 pr-4 py-3.5 border border-slate-200 rounded-2xl outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all bg-white font-medium" 
                    required
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sección 2: Horarios y Operarios */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-200">
            <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2 mb-6">
              <Clock size={18} className="text-blue-500" /> Control de Tiempos
            </h3>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Hora Inicio</label>
                <input 
                  type="time" 
                  value={formData.hora_inicio} 
                  onChange={e => setFormData({...formData, hora_inicio: e.target.value})} 
                  className="w-full border border-slate-200 p-4 rounded-2xl outline-none focus:ring-4 focus:ring-blue-500/10 transition-all bg-white text-xl font-black font-mono" 
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Hora Finalización</label>
                <input 
                  type="time" 
                  value={formData.hora_fin} 
                  onChange={e => setFormData({...formData, hora_fin: e.target.value})} 
                  className="w-full border border-slate-200 p-4 rounded-2xl outline-none focus:ring-4 focus:ring-blue-500/10 transition-all bg-white text-xl font-black font-mono" 
                />
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-200">
            <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2 mb-6">
              <Plus size={18} className="text-blue-500" /> Dotación de Personal
            </h3>
            <div className="flex gap-2 mb-4">
              <input 
                type="text" 
                placeholder="N° de Legajo" 
                value={legajo} 
                onChange={e => setLegajo(e.target.value)} 
                onKeyPress={e => e.key === 'Enter' && (e.preventDefault(), addAgent())}
                className="flex-1 border border-slate-200 p-3.5 rounded-2xl outline-none focus:ring-4 focus:ring-blue-500/10 bg-slate-50 font-bold" 
              />
              <button 
                type="button" 
                onClick={addAgent} 
                className="bg-blue-600 text-white w-14 rounded-2xl flex items-center justify-center hover:bg-blue-700 active:scale-95 transition-all shadow-lg shadow-blue-500/20"
              >
                <Plus />
              </button>
            </div>
            <div className="max-h-[140px] overflow-y-auto space-y-2 pr-2 custom-scrollbar">
              {staff.length === 0 ? (
                <p className="text-slate-400 text-sm italic text-center py-4">Añadir operarios al servicio...</p>
              ) : (
                staff.map(s => (
                  <div key={s.legajo} className="flex justify-between items-center bg-slate-50 p-3 rounded-xl border border-slate-100 group">
                    <div>
                      <span className="font-black text-slate-400 text-xs mr-2">L:{s.legajo}</span>
                      <span className="font-bold text-slate-700 text-sm uppercase">{s.apellido_nombre}</span>
                    </div>
                    <button 
                      type="button" 
                      onClick={() => setStaff(staff.filter(x => x.legajo !== s.legajo))} 
                      className="text-slate-300 hover:text-red-500 p-1 transition-colors"
                    >
                      <Trash2 size={16}/>
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Sección 3: Observaciones y Acción */}
        <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-200">
          <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Observaciones y Novedades del Turno</label>
          <textarea 
            placeholder="Describa cualquier incidente, retraso o anomalía detectada..." 
            value={formData.observaciones} 
            onChange={e => setFormData({...formData, observaciones: e.target.value})} 
            className="w-full border border-slate-200 p-6 rounded-[2rem] outline-none focus:ring-4 focus:ring-blue-500/10 transition-all bg-slate-50 min-h-[120px] font-medium italic" 
          />
        </div>

        <div className="flex justify-center pt-4">
          <button 
            type="submit" 
            disabled={loading}
            className="w-full max-w-md bg-blue-600 text-white py-5 rounded-[2rem] font-black text-xl flex items-center justify-center gap-3 hover:bg-blue-700 hover:shadow-2xl hover:shadow-blue-500/40 active:scale-95 transition-all disabled:bg-slate-400 disabled:scale-100"
          >
            {loading ? (
              <div className="w-6 h-6 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <>
                <Save size={24} />
                {editingId ? 'ACTUALIZAR PARTE' : 'GUARDAR PARTE DIARIO'}
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ParteForm;
