import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ButtonModule, GridModule, IconModule, ModalButtonType, ModalModule, ModalService, PaginationModule, PlaceholderModule, TableHeaderItem, TableItem, TableModel, TableModule, UIShellModule } from 'carbon-components-angular';
import {BreadcrumbService} from '@shared/breadcrumb.service';
import { RouterLink, RouterModule } from '@angular/router';
import { CreateLevelComponent } from '../create-level/create-level.component';

@Component({
  selector: 'app-level-list',
  imports: [CommonModule,RouterModule,PlaceholderModule, ModalModule, GridModule, TableModule, PaginationModule, IconModule, UIShellModule, ButtonModule],
  templateUrl: './level-list.component.html',
  styleUrl: './level-list.component.scss'
})
export class LevelListComponent implements OnInit{
  model = new TableModel();
  showSelectionColumn = true;
  stickyHeader = true;
  skeleton = false;
  batchText = '';

  constructor(
    private breadcrumSvc:BreadcrumbService, private modalService:ModalService) {}

  ngOnInit() {
    this.model.data = [
      [
        new TableItem({ data: '0', expandedData: 'Lorem upsumdbhbdhfduddhgfdufye'}),
        new TableItem({ data: 'High Level equipment' }),
        new TableItem({ data: '' })
      ],
      [
        new TableItem({ data: '1', expandedData: 'Lorem upsumdbhbdhfduddhgfdufye'}),
        new TableItem({ data: 'Sub equipment' }),
        new TableItem({ data: '0' })
      ],
      [
        new TableItem({ data: '2', expandedData: 'Lorem upsumdbhbdhfduddhgfdufye'}),
        new TableItem({ data: 'Sub equipment' }),
        new TableItem({ data: '1' })
      ],
      [
        new TableItem({ data: '3', expandedData: 'Lorem upsumdbhbdhfduddhgfdufye'}),
        new TableItem({ data: 'Function position level' }),
        new TableItem({ data: '2' })
      ],
      [
        new TableItem({ data: '4', expandedData: 'Lorem upsumdbhbdhfduddhgfdufye'}),
        new TableItem({ data: 'Equipment position' }),
        new TableItem({ data: '3' })
      ]
      // [
      //   new TableItem({ data: 'Repo 2', expandedData: 'Row description' }),
      //   new TableItem({ data: 'Date' }),
      //   new TableItem({ data: 'Date' }),
      //   new TableItem({ data: '123' }),
      //   new TableItem({ data: '456' }),
      //   new TableItem({ data: 'Links' }),
      // ]
      
    ];
    this.model.header = [
      new TableHeaderItem({ data: 'Niveau' }),
      new TableHeaderItem({ data: 'Nom' }),
      new TableHeaderItem({ data: 'Niveau Parent' })
     
    ];

    this.model.pageLength = 10;
		this.model.totalDataLength = 105;
		this.selectPage(1);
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
      component: CreateLevelComponent
    })
		
	}

}
