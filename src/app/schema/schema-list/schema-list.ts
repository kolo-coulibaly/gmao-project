import { CommonModule } from '@angular/common';
import { Component, Inject, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import {
  ButtonModule,
  IconModule,
  ModalModule,
  ModalService,
  PlaceholderModule,
  TableHeaderItem,
  TableModel,
  TableModule,
  TilesModule,
  UIShellModule
} from 'carbon-components-angular';
import { GridModule } from 'carbon-components-angular/grid';
import { CreateSchemaForm } from '../create-schema-form/create-schema-form';

@Component({
  selector: 'app-schema-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    UIShellModule,
    TilesModule,
    GridModule,
    TableModule,
    IconModule,
    ButtonModule,
    ModalModule,
    PlaceholderModule
  ],
  templateUrl: './schema-list.html',
  styleUrl: './schema-list.scss',
})
export class SchemaList implements OnInit {

  model: TableModel = new TableModel();
  showSelectionColumn = true;
  stickyHeader = false;
  skeleton = false;
  batchText = {
    SINGLE: '1 élément sélectionné',
    MULTIPLE: '{{count}} éléments sélectionnés'
  };

  constructor(@Inject(ModalService) protected modalService: ModalService) {}

  ngOnInit(): void {
    this.model.header = [
      new TableHeaderItem({ data: 'Code' }),
      new TableHeaderItem({ data: 'Nom' })
    ];
  }

  openCreateSchemaForm(): void {
    this.modalService.create({
      component: CreateSchemaForm
    });
  }
}