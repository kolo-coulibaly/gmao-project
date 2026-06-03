import { CommonModule } from '@angular/common';
import { Component, inject, Inject, OnInit } from '@angular/core';
import { ButtonModule, GridModule, IconModule, ModalButtonType, ModalModule, ModalService, PaginationModule, PlaceholderModule, TableHeaderItem, TableItem, TableModel, TableModule, UIShellModule } from 'carbon-components-angular';
import {BreadcrumbService} from '@shared/breadcrumb.service';
import { RouterLink, RouterModule } from '@angular/router';
import { CreateLevelComponent } from '../create-level/create-level.component';
import { EquipmentService } from '../../equipment.service';
import { AppStateService } from '../../../core/app-state.service';
import { filter, map, Observable, switchMap } from 'rxjs';

@Component({
  selector: 'app-level-list',
  imports: [CommonModule,RouterModule,PlaceholderModule, ModalModule, GridModule, TableModule, PaginationModule, IconModule, UIShellModule, ButtonModule],
  templateUrl: './level-list.component.html',
  styleUrl: './level-list.component.scss'
})
export class LevelListComponent implements OnInit{
  appStateSvc = inject(AppStateService);
  model = new TableModel();
  showSelectionColumn = true;
  stickyHeader = true;
  skeleton = false;
  batchText = '';

  

  constructor(
    private equpmentSvc:EquipmentService, private modalService:ModalService) {}

  ngOnInit() {
    this.appStateSvc.site$.pipe(
      filter(data => data != null),
      switchMap(data =>this.equpmentSvc.getLevels(data.id))
    ).subscribe(
      (levels:any[]) => this.prepareDataTable(levels)
    )
    this.model.header = [
      new TableHeaderItem({ data: 'Niveau' }),
      new TableHeaderItem({ data: 'Code' }),
      new TableHeaderItem({ data: 'Nom'}),
      new TableHeaderItem({data: 'site'}),
      new TableHeaderItem({data: 'Actions'})
    ];
    
  }

  prepareDataTable(levels:any[]) {
    let items: TableItem[][] = [];

    for (let level of levels) {
      items.push([
        new TableItem({data: level.number}),
        new TableItem({data: level.code}),
        new TableItem({data: level.name}),
        new TableItem({data: level.siteId.code}),
        new TableItem({data: level.siteId.id})
      ])

      this.model.data = items;
    }
  }

  getPage(page: number) {
		
	}
  selectPage(page:number) {
	
	}

  openCreateLevelForm() {
    this.modalService.create({
      component: CreateLevelComponent,
      inputs: {action:'create'}
    })
	}


}
