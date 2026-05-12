import { Injectable, signal } from '@angular/core';
import { Equipment } from './equipment.model';

export interface LocationNode {
  id: string;
  label: string;
  type: 'usine' | 'niveau' | 'position' | 'equipement';
  children?: LocationNode[];
}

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
      comment: 'Pompe principale circuit eau.',
      positionId: 'POS-001'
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
      comment: 'Compresseur principal.',
      positionId: 'POS-002'
    }
  ]);

  // Données mockées de la hiérarchie
  private locationTree: LocationNode[] = [
    {
      id: 'USN-001',
      label: 'Usine Abidjan',
      type: 'usine',
      children: [
        {
          id: 'LVL-001',
          label: 'Niveau 1 — Production',
          type: 'niveau',
          children: [
            {
              id: 'POS-001',
              label: 'Position A — Circuit eau',
              type: 'position',
              children: [
                { id: '1', label: 'Pompe centrifuge (EQ-001)', type: 'equipement' }
              ]
            },
            {
              id: 'POS-002',
              label: 'Position B — Compression',
              type: 'position',
              children: [
                { id: '2', label: 'Compresseur (EQ-002)', type: 'equipement' }
              ]
            }
          ]
        },
        {
          id: 'LVL-002',
          label: 'Niveau 2 — Stockage',
          type: 'niveau',
          children: [
            {
              id: 'POS-003',
              label: 'Position C — Zone stockage',
              type: 'position',
              children: []
            }
          ]
        }
      ]
    }
  ];

  getAll() {
    return this.equipments;
  }

  getByStatus(status: Equipment['state']) {
    return this.equipments().filter(e => e.state === status);
  }

  getById(id: string) {
    return this.equipments().find(e => e.id === id);
  }

  getLocationTree(): LocationNode[] {
    return this.locationTree;
  }

  add(equipment: Omit<Equipment, 'id'>) {
    const newEquipment: Equipment = {
      ...equipment,
      id: Date.now().toString()
    };
    this.equipments.update(list => [...list, newEquipment]);
  }
}