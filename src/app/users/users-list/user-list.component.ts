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
import { User } from '../users.model';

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
  private users: User[] = [];

  constructor(
    @Inject(ModalService) protected modalService: ModalService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.model.header = [
      new TableHeaderItem({ data: 'Nom' }),
      new TableHeaderItem({ data: 'Prénom' }),
      new TableHeaderItem({ data: 'Email' }),
      new TableHeaderItem({ data: 'Role' }),
      new TableHeaderItem({ data: 'Date d\'embauche' }),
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
      new TableItem({ data: u.role }),
      new TableItem({ data: u.dateEmbauche }),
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