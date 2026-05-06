import { Component } from '@angular/core';
import { CreatePositionForm } from '../create-position-form/create-position-form';
import { TableHeaderItem, TableItem, TableModel, TableModule } from 'carbon-components-angular/table';
import { BreadcrumbService } from '@shared/breadcrumb.service';
import { ButtonModule, GridModule, IconModule, ModalModule, ModalService, PaginationModule, PlaceholderModule, UIShellModule } from 'carbon-components-angular';
import { Position, stubPositions } from '../position.mdel';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-position-list',
  imports: [CommonModule,RouterLink,PlaceholderModule, ModalModule, GridModule, TableModule, PaginationModule, IconModule, UIShellModule, ButtonModule],
  templateUrl: './position-list.html',
  styleUrl: './position-list.scss',
})
export class PositionList {
model = new TableModel();
  showSelectionColumn = true;
  stickyHeader = true;
  skeleton = false;
  batchText = '';

  constructor(
    private breadcrumSvc:BreadcrumbService, private modalService:ModalService) {}

  ngOnInit() {
    this.prepareDataTable(stubPositions)
    this.model.header = [
      new TableHeaderItem({ data: 'Niveau' }),
      new TableHeaderItem({ data: 'Nom du niveau' }),
      new TableHeaderItem({ data: 'Position' }),
      new TableHeaderItem({ data: 'Code' }),
      new TableHeaderItem({ data: 'Parent' }),
      new TableHeaderItem({ data: 'Code Parent' }),
      new TableHeaderItem({ data: 'Niveau parent' }),
      new TableHeaderItem({ data: 'Nom niveau parent' }),
      new TableHeaderItem({ data: 'Nom niveau parent' }),
      new TableHeaderItem({ data: 'Nom niveau parent' })
     
    ];
    
   
    

    this.model.pageLength = 2;
    this.model.totalDataLength = stubPositions.length;
    this.selectPage(1);
  }

  prepareDataTable(positions:Position[]){
    let items:TableItem[][] = []
    for(let position of positions) {
      items.push([
        new TableItem({ data: 'Niveau ' + position.level.number}),
        new TableItem({ data: position.level.name }),
        new TableItem({ data: position.name }), 
        new TableItem({ data: position.code }), 
        new TableItem({ data: position.parent?.name }), 
        new TableItem({ data: position.parent?.code }), 
        new TableItem({ data: 'niveau ' + position.parent?.levelNumber }), 
        new TableItem({ data: position.parent?.levelName }),
        new TableItem({ data: position.parent?.levelName }),
        new TableItem({ data: position.parent?.levelName })
      ]);

    }

    this.model.data = items
  }

  getPage(page: number) {
    const line = (line:any) => [`Item ${line}:1!`, { name: "Item", surname: `${line}:2` }];

    const fullPage:any[] = [];

    for (let i = (page - 1) * this.model.pageLength; i < page * this.model.pageLength && i < this.model.totalDataLength; i++) {
      fullPage.push(line(i + 1));
    }

    return new Promise(resolve => {
      setTimeout(() => resolve(fullPage), 150);
    });
  }
  selectPage(page:number) {
    // this.getPage(page).then((data: Array<Array<any>>) => {
    // 	// set the data and update page
    // 	this.model.data = this.prepareData(data);
    // 	this.model.currentPage = page;
    // });
  }

  openCreateLevelForm() {
    this.modalService.create({
      component: CreatePositionForm
    })
    
  }

}

