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
  TagType,
  IconModule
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
    TagModule,
    IconModule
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
  statusFilter: Equipment['state'] | undefined;

  selectedEquipment: Equipment | null = null;

  batchText = {
    SINGLE: '1 élément sélectionné',
    MULTIPLE: '{{count}} éléments sélectionnés'
  };

  constructor(
    @Inject(ModalService) protected modalService: ModalService,
    private equipmentService: EquipmentService,
    private route: ActivatedRoute
  ) {}

  viewMode: 'list' | 'split' | 'detail' = 'list';

setViewMode(mode: 'list' | 'split' | 'detail') {
  this.viewMode = mode;
  
  // Désélectionner si on passe en mode liste
  if (mode === 'list') {
    this.clearSelection();
  }
}

  ngOnInit(): void {
    this.statusFilter = this.route.snapshot.data['statusFilter'];

    this.model.header = [
      new TableHeaderItem({ data: 'Code' }),
      new TableHeaderItem({ data: 'Référence' }),
      new TableHeaderItem({ data: 'Nom' }),
      new TableHeaderItem({ data: 'Catégorie' }),
      new TableHeaderItem({ data: 'État' }),
      new TableHeaderItem({ data: 'Fabricant' }),
      new TableHeaderItem({ data: 'Modèle' }),
      new TableHeaderItem({ data: 'N° Série' }),
      new TableHeaderItem({ data: 'Usine' }),
      new TableHeaderItem({ data: 'Position Parent' }),
    ];
  }

  ngAfterViewInit(): void {
    this.refreshTable();
    //effect(() => { this.refreshTable(); });
  }

  refreshTable(): void {
    const equipments = this.statusFilter
      ? this.equipmentService.getByStatus(this.statusFilter)
      : this.equipmentService.getAll()();

    this.model.data = equipments.map(e => [
      new TableItem({ data: e.code }),
      new TableItem({ data: e.reference }),
      new TableItem({ data: e.name }),
      new TableItem({ data: e.category }),
      new TableItem({ data: e.state }),
      new TableItem({ data: e.manufacturer || '-' }),
      new TableItem({ data: e.model || '-' }),
      new TableItem({ data: e.serialNumber || '-' }),
      new TableItem({ data: e.plant || '-' }),
      new TableItem({ data: e.parentPosition || '-' }),
    ]);

    this.model.totalDataLength = equipments.length;
  }

  selectEquipment(equipment: Equipment): void {
    this.selectedEquipment = equipment;
  }

  clearSelection(): void {
    this.selectedEquipment = null;
  }

  selectPage(page: number): void {
    this.model.currentPage = page;
  }

  openCreateEquipmentForm(): void {
    this.modalService.create({ component: CreateEquipmentComponent });
  }

  getTagType(etat: Equipment['state']): TagType {
    switch (etat) {
      case 'En-service':     return 'green';
      case 'En-maintenance': return 'cyan';
      case 'En-panne':       return 'red';
      case 'Hors-service':   return 'gray';
      default:               return 'gray';
    }
  }
}