import { Component, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { BreadcrumbService } from '@shared/breadcrumb.service';
import { TableModel, ModalService, TableHeaderItem, TableItem, TableModule, ButtonModule, GridModule, IconModule, ModalModule, PaginationModule, PlaceholderModule, UIShellModule } from 'carbon-components-angular';
import {Position, stubPositions } from '../../position/position.model';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { EquipmentService } from '../../equipment.service';
import { CategoryCreateFormComponent } from '../category-create-form/category-create-form.component';
import { GlobalIconService } from '../../../core/global-icon.service';

@Component({
  selector: 'app-category-list',
  imports: [CommonModule, RouterModule,PlaceholderModule, ModalModule, GridModule, TableModule, PaginationModule, IconModule, UIShellModule, ButtonModule],
  templateUrl: './category-list.component.html',
  styleUrl: './category-list.component.scss',
})
export class CategoryListComponent implements OnInit{
 model = new TableModel();
  showSelectionColumn = true;
  stickyHeader = false;
  skeleton = false;
  batchText = {
     SINGLE: '1 élément sélectionné',
      MULTIPLE: '{{count}} éléments sélectionnés'
  };

  @ViewChild('actionsTemplate') actionsTemplate!: TemplateRef<any>

  constructor(
    private globalIconsvc:GlobalIconService,
    private breadcrumSvc:BreadcrumbService,
    private modalService:ModalService, 
    private equipmentSvc:EquipmentService) {}

  ngOnInit() {

     this.model.header = [
      new TableHeaderItem({ data: 'Code' }),
      new TableHeaderItem({ data: 'Categorie' }),
      new TableHeaderItem({ data: 'description' }),
      new TableHeaderItem({ data: 'Classe' }),
      new TableHeaderItem({ data: 'Actions' })
     
    ];

    this.equipmentSvc.getCategories().subscribe(
      (data) => {
         this.prepareDataTable(data);
      }
    )

    
    
  }

  prepareDataTable(cats:any){
    let items:TableItem[][] = []
    for(let c of cats) {
      
      items.push([
        new TableItem({ data:  c.code}),
        new TableItem({ data: c.name }),
        new TableItem({ data: c.description }), 
        new TableItem({ data: c.equipmentClass ?  c.equipmentClass.code + "/" +c.equipmentClass.name : ''}), 
        new TableItem({data: c, template: this.actionsTemplate})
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
      component: CategoryCreateFormComponent
    })
    
  }

}

