import { Component, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { MannufacturerAddFormComponent } from '../mannufacturer-add-form/mannufacturer-add-form.component';
import { BreadcrumbService } from '@shared/breadcrumb.service';
import { TableModel, ModalService, TableHeaderItem, TableItem, ButtonModule, GridModule, IconModule, ModalModule, PaginationModule, PlaceholderModule, TableModule, UIShellModule } from 'carbon-components-angular';
import { GlobalIconService } from '../../../core/global-icon.service';
import { EquipmentService } from '../../equipment.service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ManufacturerService } from '../manufacturer.service';

@Component({
  selector: 'app-mannufacturer-list',
  imports: [CommonModule, RouterModule,PlaceholderModule, ModalModule, GridModule, TableModule, PaginationModule, IconModule, UIShellModule, ButtonModule],
  templateUrl: './mannufacturer-list.component.html',
  styleUrl: './mannufacturer-list.component.scss',
})
export class MannufacturerListComponent implements OnInit{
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
    private breadcrumSvc:BreadcrumbService,
    private modalService:ModalService,
    private manufacturerSvc: ManufacturerService) {}

  ngOnInit() {

     this.model.header = [
      new TableHeaderItem({ data: 'Code' }),
      new TableHeaderItem({ data: 'Fournisseur' }),
      new TableHeaderItem({ data: 'Langue' }),
      new TableHeaderItem({ data: 'Devise monetaire' }),
      new TableHeaderItem({ data: 'Nom du contact' }),
      new TableHeaderItem({ data: 'Adresse e-mail' }),
      new TableHeaderItem({ data: 'Numéro de telephone' }),
      new TableHeaderItem({ data: 'Actions' })
    ];

    this.manufacturerSvc.getManufacturers().subscribe(
      (data) => {
         this.prepareDataTable(data);
      }
    )

    
    
  }

  prepareDataTable(manufacturers:any){
    let items:TableItem[][] = []
    for(let c of manufacturers) {
      
      items.push([
        new TableItem({ data:  c.code}),
        new TableItem({ data: c.name }),
        new TableItem({ data: c.langKey }), 
        new TableItem({ data: c.currency }), 
        new TableItem({data: c.representative?.name.firstName + " " + c.representative?.name.lastName}),
        new TableItem({data: c.representative?.email }),
        new TableItem({data: c.representative?.telephone }),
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
      component: MannufacturerAddFormComponent
    })
    
  }

}


