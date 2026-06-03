import { CommonModule } from '@angular/common';
import { Component, Inject, OnInit, AfterViewInit, TemplateRef, ViewChild } from '@angular/core';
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
import { CreateUserFormComponent } from '../users-create-form/users-create.component';

export interface User {
  id: string;
  nom: string;
  prenom: string;
  email: string;
  departement: string;
  role: string;
  actif: boolean;
  dateCreation: string;
}

@Component({
  selector: 'app-users-list',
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
  templateUrl: './user-list.component.html',
  styleUrl: './user-list.component.scss'
})
export class UsersListComponent implements OnInit, AfterViewInit {

  @ViewChild('actionsTemplate') actionsTemplate!: TemplateRef<any>;

  model = new TableModel();
  skeleton = false;
  showSelectionColumn = true;
  stickyHeader = false;

  selectedUser: User | null = null;

  batchText = {
    SINGLE: '1 élément sélectionné',
    MULTIPLE: '{{count}} éléments sélectionnés'
  };

  // Données mockées
  private users: User[] = [
    {
      id: '1',
      nom: 'KOUASSI',
      prenom: 'Jean',
      email: 'jean.kouassi@gmao.ci',
      departement: 'Maintenance',
      role: 'Maintenancier',
      actif: true,
      dateCreation: '2024-01-10'
    },
    {
      id: '2',
      nom: 'BAMBA',
      prenom: 'Aminata',
      email: 'aminata.bamba@gmao.ci',
      departement: 'Méthodes',
      role: 'Ingénieur méthode',
      actif: true,
      dateCreation: '2024-02-15'
    },
    {
      id: '3',
      nom: 'KONÉ',
      prenom: 'Ibrahim',
      email: 'ibrahim.kone@gmao.ci',
      departement: 'Production',
      role: 'Opérateur',
      actif: false,
      dateCreation: '2024-03-20'
    },
    {
      id: '4',
      nom: 'DIALLO',
      prenom: 'Fatou',
      email: 'fatou.diallo@gmao.ci',
      departement: 'IT',
      role: 'Technicien IT',
      actif: true,
      dateCreation: '2024-04-05'
    }
  ];

  constructor(
    @Inject(ModalService) protected modalService: ModalService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.model.header = [
      new TableHeaderItem({ data: 'Nom' }),
      new TableHeaderItem({ data: 'Prénom' }),
      new TableHeaderItem({ data: 'Email' }),
      new TableHeaderItem({ data: 'Departement' }),
      new TableHeaderItem({ data: 'Role' }),
      new TableHeaderItem({ data: 'Statut' }),
      new TableHeaderItem({ data: 'Date de création' }),
    ];
  }

  ngAfterViewInit(): void {
    this.refreshTable();
  }

  refreshTable(): void {
    this.model.data = this.users.map(u => [
      new TableItem({ data: u.nom }),
      new TableItem({ data: u.prenom }),
      new TableItem({ data: u.email }),
      new TableItem({ data: u.departement }),
      new TableItem({ data: u.role }),
      new TableItem({ data: u.actif ? 'Actif' : 'Inactif' }),
      new TableItem({ data: u.dateCreation }),
    ]);

    this.model.totalDataLength = this.users.length;
  }

  selectUser(user: User): void {
    this.selectedUser = user;
  }

  clearSelection(): void {
    this.selectedUser = null;
  }

  selectPage(page: number): void {
    this.model.currentPage = page;
  }

  openCreateUserFormComponent(): void {
      this.modalService.create({ component: CreateUserFormComponent });
    }

  getTagType(actif: boolean): TagType {
    return actif ? 'green' : 'gray';
  }
}