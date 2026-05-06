import { Injectable, signal } from '@angular/core';
import { Equipment } from './equipment.model';

@Injectable({
  providedIn: 'root'
})
export class EquipmentService {

  private equipments = signal<Equipment[]>([
    {
      id: '1',
      code: 'EQ-001',
      reference: 'REF-2024-001',
      numeroSerie: 'SN-123456',
      codeBarre: 'BC-789012',
      nom: 'Pompe centrifuge',
      categorie: 'Mécanique',
      localisation: 'Bâtiment A',
      etat: 'En service',
      dateAcquisition: '2024-01-15',
      description: 'Pompe principale circuit eau.'
    },
    {
      id: '2',
      code: 'EQ-002',
      reference: 'REF-2024-002',
      numeroSerie: 'SN-789012',
      codeBarre: 'BC-345678',
      nom: 'Compresseur',
      categorie: 'Électrique',
      localisation: 'Bâtiment B',
      etat: 'En maintenance',
      dateAcquisition: '2024-03-10',
      description: 'Compresseur principal.'
    }
  ]);

  getAll() {
    return this.equipments;
  }

  getByStatus(status: Equipment['etat']) {
    return this.equipments().filter(e => e.etat === status);
  }

  getById(id: string) {
    return this.equipments().find(e => e.id === id);
  }

  add(equipment: Omit<Equipment, 'id'>) {
    const newEquipment: Equipment = {
      ...equipment,
      id: Date.now().toString()
    };
    this.equipments.update(list => [...list, newEquipment]);
  }
}