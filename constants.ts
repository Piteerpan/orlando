
import { UserRole, Zona, Camion, Personal } from './types';

export const INITIAL_ZONAS: Zona[] = [
  { nombre: 'Centro' }, { nombre: 'Norte' }, { nombre: 'Sur' }, 
  { nombre: 'Este' }, { nombre: 'Oeste' }, { nombre: 'Industrial' }
];

export const INITIAL_CAMIONES: Camion[] = [
  { numero: '101', patente: 'AF-123-JK' },
  { numero: '102', patente: 'AF-456-LL' },
  { numero: '201', patente: 'AE-789-MM' },
  { numero: '305', patente: 'AD-012-NN' }
];

export const INITIAL_PERSONAL: Personal[] = [
  { legajo: '1001', apellido_nombre: 'GARCIA, JUAN' },
  { legajo: '1002', apellido_nombre: 'MARTINEZ, PEDRO' },
  { legajo: '1003', apellido_nombre: 'RODRIGUEZ, RAUL' },
  { legajo: '1004', apellido_nombre: 'LOPEZ, CARLOS' }
];

export const MOCK_USERS = [
  { id: '1', username: 'admin', role: UserRole.ADMIN, fullName: 'Admin General' },
  { id: '2', username: 'supervisor', role: UserRole.SUPERVISOR, fullName: 'Control Turno' },
  { id: '3', username: 'operador', role: UserRole.OPERATOR, fullName: 'Ingreso Datos' }
];
