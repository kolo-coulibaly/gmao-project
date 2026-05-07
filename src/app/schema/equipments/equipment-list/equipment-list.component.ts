import { CommonModule } from '@angular/common';
import { Component, Inject, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { EquipmentDetailComponent } from '../equipment-detail/equipment-detail.component';
import { EquipmentLocationComponent } from '../equipment-location/equipment-location.component';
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
  IconModule
} from 'carbon-components-angular';
import { GridModule } from 'carbon-components-angular/grid';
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
    IconModule
  ],
  templateUrl: './equipment-list.component.html',
  styleUrl: './equipment-list.component.scss'
})
export class EquipmentListComponent implements OnInit {

  model = new TableModel();
  skeleton = false;
  showSelectionColumn = true;
  stickyHeader = false;

  batchText = {
    SINGLE: '1 élément sélectionné',
    MULTIPLE: '{{count}} éléments sélectionnés'
  };

  constructor(@Inject(ModalService) protected modalService: ModalService) {}

  ngOnInit(): void {
    this.model.header = [
      new TableHeaderItem({ data: 'Code' }),
      new TableHeaderItem({ data: 'Référence' }),
      new TableHeaderItem({ data: 'Numéro de série' }),
      new TableHeaderItem({ data: 'Code barre / QR' }),
      new TableHeaderItem({ data: 'Nom' }),
      new TableHeaderItem({ data: 'Catégorie' }),
      new TableHeaderItem({ data: 'Localisation' }),
      new TableHeaderItem({ data: 'État' }),
      new TableHeaderItem({ data: 'Date d\'acquisition' })
    ];

    this.model.data = [
      [
        new TableItem({ data: 'EQ-001' }),
        new TableItem({ data: 'REF-2024-001 JVCRTOGFU' }),
        new TableItem({ data: 'SN-123456 JGFD6SYUIOHG' }),
        new TableItem({ data: 'BC-789012' }),
        new TableItem({ data: 'Pompe centrifuge' }),
        new TableItem({ data: 'Mécanique' }),
        new TableItem({ data: 'Bâtiment A' }),
        new TableItem({ data: 'En service' }),
        new TableItem({ data: '2026-01-15' })
      ],
      [
        new TableItem({ data: 'EQ-002' }),
        new TableItem({ data: 'REF-2024-002' }),
        new TableItem({ data: 'SN-789012' }),
        new TableItem({ data: 'BC-345678' }),
        new TableItem({ data: 'Compresseur' }),
        new TableItem({ data: 'Électrique' }),
        new TableItem({ data: 'Bâtiment B' }),
        new TableItem({ data: 'En maintenance' }),
        new TableItem({ data: '2026-03-10' })
      ]
    ];

    this.model.totalDataLength = 2;
  }

  selectPage(page: number): void {
    this.model.currentPage = page;
  }

  openCreateEquipmentForm(): void {
    this.modalService.create({
      component: CreateEquipmentComponent 
    });
  }

  openEquipmentDetail(equipmentId: string): void {
  this.modalService.create({
    component: EquipmentDetailComponent,
    inputs: { equipmentId }
  });
  }

  openEquipmentLocation(equipmentId: string): void {
  this.modalService.create({
    component: EquipmentLocationComponent,
    inputs: { equipmentId }
  });
  }
}