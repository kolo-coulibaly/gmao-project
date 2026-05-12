import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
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
  selector: 'app-equipment-hierarchy',
  standalone: true,
  imports: [
    CommonModule,
    UIShellModule,
    GridModule,
    ButtonModule,
    TableModule,
    TagModule,
    IconModule
  ],
  templateUrl: './equipment-hierarchy.component.html',
  styleUrl: './equipment-hierarchy.component.scss'
})
export class EquipmentHierarchyComponent implements OnInit {

  tree: LocationNode[] = [];
  expandedNodes = new Set<string>();
  selectedNodeId: string | null = null;
  selectedNodeLabel: string = '';

  model = new TableModel();
  hasSelection = false;

  constructor(private equipmentService: EquipmentService) {}

  ngOnInit(): void {
    this.tree = this.equipmentService.getLocationTree();

    // Auto-expand toutes les usines au chargement
    this.tree.forEach(node => {
      this.expandedNodes.add(node.id);
      // Expand aussi les niveaux pour aller directement aux positions
      if (node.children) {
        node.children.forEach(child => {
          this.expandedNodes.add(child.id);
        });
      }
    });

    this.model.header = [
      new TableHeaderItem({ data: 'Code' }),
      new TableHeaderItem({ data: 'Nom' }),
      new TableHeaderItem({ data: 'Catégorie' }),
      new TableHeaderItem({ data: 'État' }),
      new TableHeaderItem({ data: 'Date mise en service' }),
    ];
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

  /** Filtre les enfants pour ne garder que positions et équipements */
  getVisibleChildren(node: LocationNode): LocationNode[] {
    if (!node.children) return [];
    const result: LocationNode[] = [];
    for (const child of node.children) {
      if (child.type === 'niveau') {
        // On saute le niveau et on remonte ses enfants (positions)
        if (child.children) result.push(...child.children);
      } else {
        result.push(child);
      }
    }
    return result;
  }

  selectNode(node: LocationNode): void {
    if (node.type === 'usine') {
      this.toggleNode(node);
      return;
    }

    if (node.type === 'position') {
      this.selectedNodeId = node.id;
      this.selectedNodeLabel = node.label;
      const equipments = this.getEquipmentsForNode(node);
      this.loadEquipments(equipments);
      this.hasSelection = true;
      return;
    }

    if (node.type === 'equipement') {
      this.selectedNodeId = node.id;
      this.selectedNodeLabel = node.label;
      const eq = this.equipmentService.getById(node.id);
      this.loadEquipments(eq ? [eq] : []);
      this.hasSelection = true;
    }
  }

  private getEquipmentsForNode(node: LocationNode): Equipment[] {
    const result: Equipment[] = [];
    if (!node.children) return result;
    for (const child of node.children) {
      if (child.type === 'equipement') {
        const eq = this.equipmentService.getById(child.id);
        if (eq) result.push(eq);
      }
    }
    return result;
  }

  private loadEquipments(equipments: Equipment[]): void {
    if (equipments.length === 0) {
      this.model.data = [];
      return;
    }
    this.model.data = equipments.map(e => [
      new TableItem({ data: e.code }),
      new TableItem({ data: e.name }),
      new TableItem({ data: e.category }),
      new TableItem({ data: e.state }),
      new TableItem({ data: e.dateOfComminsioning }),
    ]);
    this.model.totalDataLength = equipments.length;
  }

  getTagType(state: string): TagType {
    switch (state) {
      case 'En-service':     return 'green';
      case 'En-maintenance': return 'cyan';
      case 'En-panne':       return 'red';
      case 'Hors-service':   return 'gray';
      default:               return 'gray';
    }
  }
}