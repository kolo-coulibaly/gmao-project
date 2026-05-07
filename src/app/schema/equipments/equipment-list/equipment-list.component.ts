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
<<<<<<< HEAD
  TagModule,
  TagType
=======
  IconModule
>>>>>>> develop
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
<<<<<<< HEAD
    TagModule
=======
    IconModule
>>>>>>> develop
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
<<<<<<< HEAD
      new TableHeaderItem({ data: 'Actions' }),
=======
      new TableHeaderItem({ data: 'Date d\'acquisition' })
>>>>>>> develop
    ];
  }

<<<<<<< HEAD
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
=======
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
>>>>>>> develop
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