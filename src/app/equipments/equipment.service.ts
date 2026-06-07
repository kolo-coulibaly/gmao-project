import { Injectable, signal } from '@angular/core';
import { Equipment } from './equipment.model';
import { HttpClient, HttpErrorResponse, HttpParams } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { catchError, Observable, of } from 'rxjs';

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
  readonly resourcesSvrBaseUrl = environment.resourcesSvrBaseUrl.assetsMgtSvc;

  constructor(private httpClient:HttpClient) {}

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
    positionId: 'POS-001',
    manufacturer: 'Grundfos',
    model: 'CR 45-2',
    plant: 'Usine Abidjan',
    cost: 1250000,
    installationCost: 450000,
    parentPosition: 'Position A — Circuit eau'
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
    positionId: 'POS-002',
    manufacturer: 'Atlas Copco',
    model: 'GA 37',
    plant: 'Usine Abidjan',
    cost: 8900000,
    installationCost: 1200000,
    parentPosition: 'Position B — Compression'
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

  // Equipment classes REST API call
  createClass(code:string, name:string, description:string):Observable<any> {
    let params = new HttpParams()
        .append("code", code)
        .append("name", name)
        .append("description", description)
    const url = this.resourcesSvrBaseUrl + "/assets/classes"
    return this.httpClient.post(url,null, {params: params})
  }

  getEquipmentClasses():Observable<any[]> {
     const url = this.resourcesSvrBaseUrl + "/assets/classes"
    return this.httpClient.get<any[]>(url);
  }

   // Create Categories  REST API call
  createCategory(data:any):Observable<any> {
    const url = this.resourcesSvrBaseUrl + "/assets/categories";
    return this.httpClient.post(url, JSON.stringify(data), {
      headers:{'Content-Type':'application/json'}
    });
  }

  // Get all Categories  REST API call
  getCategories():Observable<any[]> {
     const url = this.resourcesSvrBaseUrl + "/assets/categories"
    return this.httpClient.get<any[]>(url).pipe(
      catchError(err => {
        if (err instanceof HttpErrorResponse && err.status === 404) {
          return of([])
        }
        throw(err);
      })
    );
  }

  // Get all Level Rest API services
  getLevels(siteId:string):Observable<any[]> {
    const url = this.resourcesSvrBaseUrl + `/assets/sites/${siteId}/levels`;

    return this.httpClient.get<any[]>(url).pipe(
        catchError(err => {
          if (err instanceof HttpErrorResponse && err.status === 404) {
            return of([])
          }
          throw(err);
        })
      )
  }

  // Add new Level Rest API services
  addLevel(data:any):Observable<any> {
    const url = this.resourcesSvrBaseUrl + "/assets/levels";
    return this.httpClient.post(url, JSON.stringify(data), {
      headers:{'Content-Type':'application/json'}
    });
  }

  // Get next Level of site Rest API services
  getNextLevelOfSite(siteId:string):Observable<any> {
    const url = this.resourcesSvrBaseUrl + `/assets/sites/${siteId}/nextlevel`;
    return this.httpClient.get(url);
  }


}
