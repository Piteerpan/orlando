
export enum UserRole {
  ADMIN = 'administrador',
  SUPERVISOR = 'supervisor',
  OPERATOR = 'operador'
}

export interface User {
  id: string;
  username: string;
  role: UserRole;
  fullName: string;
}

export interface Zona { nombre: string; }
export interface Camion { numero: string; patente: string; }
export interface Personal { legajo: string; apellido_nombre: string; }

export interface ParteDiario {
  id: string;
  fecha: string;
  zona: string;
  camion: string;
  patente: string;
  chofer: string;
  hora_inicio: string;
  hora_fin: string;
  legajos: string;
  nombres: string;
  observaciones: string;
  creado_por: string;
  created_at: string;
}

export interface AuditLog {
  id: string;
  timestamp: string;
  userId: string;
  action: 'CREATE' | 'UPDATE' | 'DELETE' | 'LOGIN';
  details: string;
}
