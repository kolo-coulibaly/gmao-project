import { CommonModule } from '@angular/common';
import { Component, effect, Inject, OnInit, AfterViewInit, TemplateRef, ViewChild } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import {
  ButtonModule,
  ModalModule,
  ModalService,
  UIShellModule,
  TableModule,
  TableModel,
  TableItem,
  TableHeaderItem,
  PaginationModule,
  PlaceholderModule,
  TagModule,
  TagType
} from 'carbon-components-angular';
import { GridModule } from 'carbon-components-angular/grid';
import { EquipmentService } from '../equipment.service';
import { Equipment } from '../equipment.model';
import { CreateEquipmentComponent } from '../create-equipment/create-equipment.component';

@Component({
  selector: 'app-equipment-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    ModalModule,
    UIShellModule,
    GridModule,
    ButtonModule,
    TableModule,
    PaginationModule,
    PlaceholderModule,
    TagModule
  ],
  templateUrl: './equipment-list.component.html',
  styleUrl: './equipment-list.component.scss'
})
export class EquipmentListComponent implements OnInit, AfterViewInit {

  @ViewChild('actionsTemplate') actionsTemplate!: TemplateRef<any>;

  model = new TableModel();
  skeleton = false;
  showSelectionColumn = true;
  stickyHeader = false;
  statusFilter: Equipment['etat'] | undefined;

  selectedEquipment: Equipment | null = null;
  locationTree: { level: number; name: string; type: string }[] = [];

  batchText = {
    SINGLE: '1 élément sélectionné',
    MULTIPLE: '{{count}} éléments sélectionnés'
  };

  constructor(
    @Inject(ModalService) protected modalService: ModalService,
    private equipmentService: EquipmentService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.statusFilter = this.route.snapshot.data['statusFilter'];

    this.model.header = [
      new TableHeaderItem({ data: 'Code' }),
      new TableHeaderItem({ data: 'Référence' }),
      new TableHeaderItem({ data: 'Nom' }),
      new TableHeaderItem({ data: 'Catégorie' }),
      new TableHeaderItem({ data: 'Localisation' }),
      new TableHeaderItem({ data: 'État' }),
      new TableHeaderItem({ data: 'Actions' }),
    ];
  }

  ngAfterViewInit(): void {
    // ✅ actionsTemplate disponible ici
    this.refreshTable();

    // ✅ réagir aux changements du signal
    effect(() => {
      this.refreshTable();
    });
  }

  refreshTable(): void {
    const equipments = this.statusFilter
      ? this.equipmentService.getByStatus(this.statusFilter)
      : this.equipmentService.getAll()();

    this.model.data = equipments.map(e => [
      new TableItem({ data: e.code }),
      new TableItem({ data: e.reference }),
      new TableItem({ data: e.nom }),
      new TableItem({ data: e.categorie }),
      new TableItem({ data: e.localisation }),
      new TableItem({ data: e.etat }),
      new TableItem({ data: e, template: this.actionsTemplate }),
    ]);

    this.model.totalDataLength = equipments.length;
  }

  selectEquipment(equipment: Equipment): void {
    this.selectedEquipment = equipment;
    this.locationTree = [
      { level: 0, name: 'Site principal', type: 'Site' },
      { level: 1, name: equipment.localisation, type: 'Bâtiment' },
      { level: 2, name: equipment.nom, type: 'Équipement' }
    ];
  }

  clearSelection(): void {
    this.selectedEquipment = null;
    this.locationTree = [];
  }

  selectPage(page: number): void {
    this.model.currentPage = page;
  }

  openCreateEquipmentForm(): void {
    this.modalService.create({
      component: CreateEquipmentComponent
    });
  }

  getTagType(etat: Equipment['etat']): TagType {
    switch (etat) {
      case 'En service': return 'green';
      case 'En maintenance': return 'cyan';
      case 'En panne': return 'red';
      case 'Hors service': return 'gray';
      default: return 'gray';
    }
  }
}