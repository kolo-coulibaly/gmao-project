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
import { UsineService } from '../usine.service';
import { UsineItemCardComponent } from '../usine-item-card/usine-item-card.component';

@Component({
  selector: 'app-schema-list',
  imports: [CommonModule,ModalModule, IconModule, RouterModule, UIShellModule, GridModule, TableModule, IconModule, ButtonModule, UsineItemCardComponent],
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

  usinesList:any[] = []


  constructor(private modalService: ModalService, private usineSvc:UsineService) {
    
  }

  ngOnInit(): void {
    this.loadUsines()
    // this.model.header = [
    //   new TableHeaderItem({ data: 'Code' }),
    //   new TableHeaderItem({ data: 'Nom' })
    // ];
  }


  loadUsines() {
    this.usineSvc.getUsines().subscribe(
      (data) => {
        console.log(data)
         this.usinesList = data
          // this.prepareData(data)
      }
    )
  }

  prepareData(usine:any[]) {

  }

  openCreateSchemaForm(): void {
    this.modalService.create({
      component: CreateSchemaForm
    });
  }
}
