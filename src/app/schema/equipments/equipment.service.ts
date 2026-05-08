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
      serialNumber: 'SN-123456',
      name: 'Pompe centrifuge',
      category: 'Mécanique',
      state: 'En-service',
      dateOfComminsioning: '2024-01-15',
      comment: 'Pompe principale circuit eau.'
    },
    {
      id: '2',
      code: 'EQ-002',
      reference: 'REF-2024-002',
      serialNumber: 'SN-789012',
      name: 'Compresseur',
      category: 'Électrique',
      state: 'En-maintenance',
      dateOfComminsioning: '2024-03-10',
      comment: 'Compresseur principal.'
    }
  ]);

  getAll() {
    return this.equipments;
  }

  getByStatus(status: Equipment['state']) {
    return this.equipments().filter(e => e.state === status);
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