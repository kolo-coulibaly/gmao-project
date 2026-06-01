import { CommonModule } from '@angular/common';
import { Component, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { ButtonModule, GridModule, IconModule, ModalModule, ModalService, PaginationModule, PlaceholderModule, TableHeaderItem, TableItem, TableModel, TableModule, UIShellModule } from 'carbon-components-angular';
import { ClassCreateFormComponent } from '../class-create-form/class-create-form.component';
import { EquipmentService } from '../../equipment.service';
import { RouterModule } from '@angular/router';
import {Position, stubPositions } from '../../position/position.model';

@Component({
  selector: 'app-class-list',
  imports: [CommonModule, RouterModule,PlaceholderModule, ModalModule, GridModule, TableModule, PaginationModule, IconModule, UIShellModule, ButtonModule],
  templateUrl: './class-list.component.html',
  styleUrl: './class-list.component.scss',
})
export class ClassListComponent implements OnInit {

  @ViewChild('actionsTemplate') actionsTemplate!:TemplateRef<any>
  model = new TableModel();
  showSelectionColumn = true;
  stickyHeader = true;
  skeleton = false;
  batchText = '';

  constructor(private modalSvc: ModalService, private eqpmtSvc: EquipmentService) { }

  ngOnInit(): void {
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
    this.prepareDataTable(stubPositions);
    // this.eqpmtSvc.getEquipmentClasses().subscribe(
    //   (data: any[]) => {
    //     this.prepareData(data)
    //   }
    // )

    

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

  private prepareData(classes: any[]) {
    let items: TableItem[][] = []
    for (let c of classes) {
      items.push(
        [
          new TableItem({ data: c.code }),
          new TableItem({ data: c.name }),
          new TableItem({ data: c.description }),
          new TableItem({ data: c.id, template: this.actionsTemplate})
        ]
      )
    }

    this.model.data = items
    this.model.totalDataLength = items.length
  }

  openClassCreateForm() {
    this.modalSvc.create({
      component: ClassCreateFormComponent,
       inputs:{action:'create'}
    })
  }

  showClassDetails(classId:String) {
      this.modalSvc.create({
        component: ClassCreateFormComponent,
        inputs:{action:'edit', id:classId}
      })
  }

}
