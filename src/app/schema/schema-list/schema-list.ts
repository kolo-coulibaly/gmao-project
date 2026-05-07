import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ButtonModule, GridModule, IconModule, TableHeaderItem, TableModel, TableModule, TilesModule, UIShellModule } from 'carbon-components-angular';

@Component({
  selector: 'app-schema-list',
  imports: [CommonModule, RouterModule, UIShellModule,TilesModule, GridModule, TableModule, IconModule, ButtonModule],
  templateUrl: './schema-list.html',
  styleUrl: './schema-list.scss',
})
export class SchemaList implements OnInit{
  model:TableModel = new TableModel();

  showSelectionColumn = true;
  stickyHeader = false;
  skeleton = false;
  batchText = {
    SINGLE: '1 élément sélectionné',
    MULTIPLE: '{{count}} éléments sélectionnés'
  }

  ngOnInit(): void {
    this.model.header = [
      new TableHeaderItem({data: 'Code'}),
      new TableHeaderItem({data: 'Nom'})
    ]
  }
}
