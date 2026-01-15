import { ParteDiario } from '../types';
import * as XLSX from 'xlsx';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';

export const ExportService = {
  toExcel(data: ParteDiario[]) {
    const ws = XLSX.utils.json_to_sheet(data.map(p => ({
      Fecha: p.fecha, Zona: p.zona, Camion: p.camion, Patente: p.patente, 
      Chofer: p.chofer, 'Inicio': p.hora_inicio, 'Fin': p.hora_fin,
      Personal: p.nombres, Observaciones: p.observaciones
    })));
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'PARTES');
    XLSX.writeFile(wb, `Partes_${new Date().getTime()}.xlsx`);
  },

  toPDF(data: ParteDiario[]) {
    const doc = new jsPDF({ orientation: 'landscape' });
    doc.text('MUNICIPALIDAD - PARTES DE RECOLECCION', 14, 15);
    autoTable(doc, {
      head: [["Fecha", "Zona", "Camion", "Patente", "Chofer", "Inicio", "Fin", "Observaciones"]],
      body: data.map(p => [p.fecha, p.zona, p.camion, p.patente, p.chofer, p.hora_inicio, p.hora_fin, p.observaciones]),
      startY: 20,
      theme: 'grid'
    });
    doc.save(`Partes_${new Date().getTime()}.pdf`);
  }
};