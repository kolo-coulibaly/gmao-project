import { Component, OnInit } from '@angular/core';
import { CreatePositionForm } from '../create-position-form/create-position-form';
import { TableHeaderItem, TableItem, TableModel, TableModule } from 'carbon-components-angular/table';
import { BreadcrumbService } from '@shared/breadcrumb.service';
import { ButtonModule, GridModule, IconModule, ModalModule, ModalService, PaginationModule, PlaceholderModule, UIShellModule } from 'carbon-components-angular';
import { Position, stubPositions } from '../position.model';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterModule } from '@angular/router';

@Component({
  selector: 'app-position-list',
  imports: [CommonModule, RouterModule,PlaceholderModule, ModalModule, GridModule, TableModule, PaginationModule, IconModule, UIShellModule, ButtonModule],
  templateUrl: './position-list.html',
  styleUrl: './position-list.scss',
})
export class PositionList implements OnInit{
  model = new TableModel();
  showSelectionColumn = true;
  stickyHeader = false;
  skeleton = false;
  batchText = {
     SINGLE: '1 élément sélectionné',
      MULTIPLE: '{{count}} éléments sélectionnés'
  };

  constructor(
    private breadcrumSvc:BreadcrumbService, private modalService:ModalService) {}

  ngOnInit() {

    
     this.model.header = [
      new TableHeaderItem({ data: 'Niveau' }),
      new TableHeaderItem({ data: 'Nom du niveau' }),
      new TableHeaderItem({ data: 'Position' }),
      new TableHeaderItem({ data: 'Code' }),
      new TableHeaderItem({ data: 'Parent' }),
      new TableHeaderItem({ data: 'Code Parent' }),
      new TableHeaderItem({ data: 'Niveau parent' }),
      new TableHeaderItem({ data: 'Nom niveau parent' })
     
    ];
   
    // this.model.data = [
    //     [
    //       new TableItem({ data:  'position.level.number'}),
    //       new TableItem({ data: 'position.level.name' }),
    //       new TableItem({ data: 'position.name' }), 
    //       new TableItem({ data: 'position.code' }), 
    //       new TableItem({ data: 'position.parent?.name' }), 
    //       new TableItem({ data: 'position.parent?.code' }), 
    //       new TableItem({ data: 'position.parent' }), 
    //       new TableItem({ data: 'position.parent?.levelName' })
    //     ]
    // ]
     this.prepareDataTable(stubPositions);
    
  }

  prepareDataTable(positions:Position[]){
    let items:TableItem[][] = []
    for(let position of positions) {
      
      items.push([
        new TableItem({ data:  'Niveau ' + position.level.number}),
        new TableItem({ data: position.level.name }),
        new TableItem({ data: position.name }), 
        new TableItem({ data: position.code }), 
        new TableItem({ data: position.parent?.name }), 
        new TableItem({ data: position.parent?.code }), 
        new TableItem({ data: position.parent? 'niveau ' + position.parent?.levelNumber : '' }), 
        new TableItem({ data: position.parent?.levelName })
      ]);
      
    }
    this.model.data = items

    
  }

  getPage(page: number) {

  }

    selectPage(page: number): void {
      this.model.currentPage = page;
    }

  openCreateLevelForm() {
    this.modalService.create({
      component: CreatePositionForm
    })
    
  }

}

