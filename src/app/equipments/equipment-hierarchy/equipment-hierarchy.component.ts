import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, OnInit, TemplateRef, ViewChild } from '@angular/core';
import {
  ButtonModule,
  UIShellModule,
  TableModule,
  TableModel,
  TableItem,
  TableHeaderItem,
  TagModule,
  TagType,
  IconModule,
  TreeviewModule
} from 'carbon-components-angular';
import { GridModule } from 'carbon-components-angular/grid';
import { EquipmentService, LocationNode } from '../equipment.service';
import { Equipment } from '../equipment.model';

export interface Node2 {
  id: string;
  value: string,
  label: string,
  icon?: any;
  expanded?: boolean;
  disabled?: boolean;
  children?:Node2[]
}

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
    IconModule,
    TreeviewModule
  ],
  templateUrl: './equipment-hierarchy.component.html',
  styleUrl: './equipment-hierarchy.component.scss'
})

export class EquipmentHierarchyComponent implements OnInit, AfterViewInit {

  tree: LocationNode[] = [];
  expandedNodes = new Set<string>();
  selectedNodeId: string | null = null;
  selectedNodeLabel: string = '';

  tree2: Node2[] = [];


  model = new TableModel();
  hasSelection = false;

   batchText = {
    SINGLE: '1 élément sélectionné',
    MULTIPLE: '{{count}} éléments sélectionnés'
  };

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


  @ViewChild('document') documentIcon!:TemplateRef<any>
  ngAfterViewInit(): void {
    this.tree2 = [
			
			{
        id:'1',
        value:'MAN-03 / Usine MAN',
        label:"MAN-03 / Usine MAN",
        icon: 'folder',
        expanded:true,
        children:[
          {
				id: "3",
				value: "Business automation",
				label: "Business automation",
				children: [
					{
						id: "3-1",
						value: "Business process automation",
						label: "Business process automation",
						icon: this.documentIcon
					},
					{
						id: "3-2",
						value: "Business process mapping",
						label: "Business process mapping",
						icon: this.documentIcon
					},
          {
				id: "1",
				value: "Artificial intelligence",
				label: "Artificial intelligence",
				icon: this.documentIcon
			},
			{
				id: "2",
				value: "Blockchain",
				label: "Blockchain",
				icon: this.documentIcon
			}
				],
				icon: "folder"
			},
			
			{
				id: "5",
				value: "Cloud computing",
				label: "Cloud computing",
				expanded: false,
				children: [
					{
						id: "5-1",
						value: "Containers",
						label: "Containers",
						icon: this.documentIcon
					},
					{
						id: "5-2",
						value: "Databases",
						label: "Databases",
						icon: this.documentIcon
					},
					{
						id: "5-3",
						value: "DevOps",
						label: "DevOps",
						expanded: false,
						children: [
							{
								id: "5-4",
								value: "Solutions",
								label: "Solutions",
								icon: this.documentIcon
							},
							{
								id: "5-5",
								value: "Case studies",
								label: "Case studies",
								expanded: false,
								children: [
									{
										id: "5-6",
										value: "Resources",
										label: "Resources",
										icon: this.documentIcon
									},
                  {
                    id: "4",
                    value: "Business operations",
                    label: "Business operations",
                    icon: this.documentIcon
                  }
								],
								icon: "folder"
							}
						],
						icon: "folder"
					}
				],
				icon: "folder"
			},
			{
				id: "6",
				value: "Data & Analytics",
				label: "Data & Analytics",
				children: [
					{
						id: "6-1",
						value: "Big data",
						label: "Big data",
						icon: this.documentIcon
					},
					{
						id: "6-2",
						value: "Business intelligence",
						label: "Business intelligence",
						icon: this.documentIcon
					}
				],
				icon: "folder"
			},
			{
				id: "7",
				value: "IT infrastructure",
				label: "IT infrastructure",
				expanded: false,
				disabled: false,
				children: [
					{
						id: "7-1",
						value: "Data storage",
						label: "Data storage",
						icon: this.documentIcon
					},
					{
						id: "7-2",
						value: "Enterprise servers",
						label: "Enterprise servers",
						icon: this.documentIcon
					},
					{
						id: "8",
						value: "Hybrid cloud infrastructure",
						label: "Hybrid cloud infrastructure",
						expanded: true,
						children: [
							{
								id: "8-1",
								value: "Insights",
								label: "Insights",
								icon: this.documentIcon
							},
							{
								id: "8-2",
								value: "Benefits",
								label: "Benefits",
								icon: this.documentIcon
							}
						],
						icon: "folder"
					}
				],
				icon: "folder"
			}
        ]
      }
		];
  }
}