import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import {
  ButtonModule,
  UIShellModule,
  TagModule,
  TilesModule
} from 'carbon-components-angular';
import { GridModule } from 'carbon-components-angular/grid';

@Component({
  selector: 'app-equipment-detail',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    UIShellModule,
    GridModule,
    ButtonModule,
    TagModule,
    TilesModule
  ],
  templateUrl: './equipment-detail.component.html',
  styleUrl: './equipment-detail.component.scss'
})
export class EquipmentDetailComponent implements OnInit {

  equipment = {
    code: 'EQ-001',
    reference: 'REF-2024-001',
    serialNumber: 'SN-123456',
    barcode: 'BC-789012',
    name: 'Pompe centrifuge',
    category: 'Mécanique',
    location: 'Bâtiment A - Salle 12',
    status: 'En service',
    acquisitionDate: '2024-01-15',
    description: 'Pompe principale du circuit eau de refroidissement.'
  };

  ngOnInit(): void {}
}