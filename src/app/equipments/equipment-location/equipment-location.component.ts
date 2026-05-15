import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import {
  ButtonModule,
  UIShellModule,
  TableModule,
  TableModel,
  TableItem,
  TableHeaderItem,
  TagModule,
  TagType,
  IconModule
} from 'carbon-components-angular';
import { GridModule } from 'carbon-components-angular/grid';
import { EquipmentService, LocationNode } from '../equipment.service';
import { Equipment } from '../equipment.model';

@Component({
  selector: 'app-equipment-location',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    UIShellModule,
    GridModule,
    ButtonModule,
    TableModule,
    TagModule,
    IconModule
  ],
  templateUrl: './equipment-location.component.html',
  styleUrl: './equipment-location.component.scss'
})
export class EquipmentLocationComponent implements OnInit {

  equipment: Equipment | undefined;
  tree: LocationNode[] = [];
  expandedNodes = new Set<string>();
  selectedNodeId: string | null = null;

  model = new TableModel();

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private equipmentService: EquipmentService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    this.equipment = this.equipmentService.getById(id!);
    this.tree = this.equipmentService.getLocationTree();

    // Auto-expand jusqu'à l'équipement courant
    this.expandPathToEquipment(this.tree, id!);

    // Sélectionner l'équipement dans l'arbre
    this.selectedNodeId = id!;

    this.buildTable();
  }

  /** Expand récursivement les noeuds qui contiennent l'équipement */
  expandPathToEquipment(nodes: LocationNode[], equipmentId: string): boolean {
    for (const node of nodes) {
      if (node.id === equipmentId) {
        return true;
      }
      if (node.children && this.expandPathToEquipment(node.children, equipmentId)) {
        this.expandedNodes.add(node.id);
        return true;
      }
    }
    return false;
  }

  toggleNode(node: LocationNode): void {
    if (this.expandedNodes.has(node.id)) {
      this.expandedNodes.delete(node.id);
    } else {
      this.expandedNodes.add(node.id);
    }
  }

  isExpanded(node: LocationNode): boolean {
    return this.expandedNodes.has(node.id);
  }

  selectNode(node: LocationNode): void {
    this.selectedNodeId = node.id;
    // Si c'est un équipement, naviguer vers ses détails
    if (node.type === 'equipement') {
      const eq = this.equipmentService.getById(node.id);
      if (eq) this.buildTableForEquipment(eq);
    }
  }

  getNodeIcon(type: LocationNode['type']): string {
    switch (type) {
      case 'usine':     return 'factory';
      case 'niveau':    return 'layers';
      case 'position':  return 'location';
      case 'equipement': return 'tools';
      default: return 'folder';
    }
  }

  private buildTable(): void {
    if (!this.equipment) return;
    this.model.header = [
      new TableHeaderItem({ data: 'Code' }),
      new TableHeaderItem({ data: 'Référence' }),
      new TableHeaderItem({ data: 'Nom' }),
      new TableHeaderItem({ data: 'Catégorie' }),
      new TableHeaderItem({ data: 'État' }),
      new TableHeaderItem({ data: 'Date de mise en service' }),
    ];
    this.buildTableForEquipment(this.equipment);
  }

  buildTableForEquipment(eq: Equipment): void {
    this.model.data = [[
      new TableItem({ data: eq.code }),
      new TableItem({ data: eq.reference }),
      new TableItem({ data: eq.name }),
      new TableItem({ data: eq.category }),
      new TableItem({ data: eq.state }),
      new TableItem({ data: eq.dateOfComminsioning }),
    ]];
  }

  getTagType(state: Equipment['state']): TagType {
    switch (state) {
      case 'En-service':     return 'green';
      case 'En-maintenance': return 'cyan';
      case 'En-panne':       return 'red';
      case 'Hors-service':   return 'gray';
      default:               return 'gray';
    }
  }

  goBack(): void {
    this.router.navigateByUrl('/schemas/equipments');
  }
}