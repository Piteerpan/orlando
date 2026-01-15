
import { ParteDiario, Personal, Camion, Zona, AuditLog, User } from '../types';
import { INITIAL_ZONAS, INITIAL_CAMIONES, INITIAL_PERSONAL } from '../constants';

const KEYS = {
  PARTES: 'muni_v2_partes',
  PERSONAL: 'muni_v2_personal',
  CAMIONES: 'muni_v2_camiones',
  ZONAS: 'muni_v2_zonas',
  AUDIT: 'muni_v2_audit'
};

export const StorageService = {
  init() {
    if (!localStorage.getItem(KEYS.ZONAS)) localStorage.setItem(KEYS.ZONAS, JSON.stringify(INITIAL_ZONAS));
    if (!localStorage.getItem(KEYS.CAMIONES)) localStorage.setItem(KEYS.CAMIONES, JSON.stringify(INITIAL_CAMIONES));
    if (!localStorage.getItem(KEYS.PERSONAL)) localStorage.setItem(KEYS.PERSONAL, JSON.stringify(INITIAL_PERSONAL));
    if (!localStorage.getItem(KEYS.PARTES)) localStorage.setItem(KEYS.PARTES, JSON.stringify([]));
    if (!localStorage.getItem(KEYS.AUDIT)) localStorage.setItem(KEYS.AUDIT, JSON.stringify([]));
  },

  getPartes(): ParteDiario[] { return JSON.parse(localStorage.getItem(KEYS.PARTES) || '[]'); },
  getPersonal(): Personal[] { return JSON.parse(localStorage.getItem(KEYS.PERSONAL) || '[]'); },
  getCamiones(): Camion[] { return JSON.parse(localStorage.getItem(KEYS.CAMIONES) || '[]'); },
  getZonas(): Zona[] { return JSON.parse(localStorage.getItem(KEYS.ZONAS) || '[]'); },
  getAuditLogs(): AuditLog[] { return JSON.parse(localStorage.getItem(KEYS.AUDIT) || '[]'); },

  saveParte(parte: Partial<ParteDiario>, user: User): ParteDiario {
    const partes = this.getPartes();
    const now = new Date().toISOString();
    let result: ParteDiario;

    if (parte.id) {
      const idx = partes.findIndex(p => p.id === parte.id);
      result = { ...partes[idx], ...parte } as ParteDiario;
      partes[idx] = result;
      this.logAction(user, 'UPDATE', `Modificó parte camión ${result.camion}`);
    } else {
      result = { 
        ...parte, 
        id: crypto.randomUUID(), 
        created_at: now, 
        creado_por: user.username 
      } as ParteDiario;
      partes.push(result);
      this.logAction(user, 'CREATE', `Creó nuevo parte camión ${result.camion}`);
    }
    localStorage.setItem(KEYS.PARTES, JSON.stringify(partes));
    return result;
  },

  deleteParte(id: string, user: User) {
    const partes = this.getPartes().filter(p => p.id !== id);
    localStorage.setItem(KEYS.PARTES, JSON.stringify(partes));
    this.logAction(user, 'DELETE', `Eliminó parte ID: ${id}`);
  },

  logAction(user: User, action: AuditLog['action'], details: string) {
    const logs = this.getAuditLogs();
    logs.push({
      id: crypto.randomUUID(),
      timestamp: new Date().toISOString(),
      userId: user.username,
      action,
      details
    });
    localStorage.setItem(KEYS.AUDIT, JSON.stringify(logs.slice(-500)));
  }
};
