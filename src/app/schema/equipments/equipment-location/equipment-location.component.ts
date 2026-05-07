import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import {
  ButtonModule,
  UIShellModule,
  BreadcrumbModule,
  TagModule
} from 'carbon-components-angular';
import { GridModule } from 'carbon-components-angular/grid';

@Component({
  selector: 'app-equipment-location',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    UIShellModule,
    GridModule,
    ButtonModule,
    BreadcrumbModule,
    TagModule
  ],
  templateUrl: './equipment-location.component.html',
  styleUrl: './equipment-location.component.scss'
})
export class EquipmentLocationComponent implements OnInit {

  equipment = {
    code: 'EQ-001',
    name: 'Pompe centrifuge',
    status: 'En service'
  };

  locationTree = [
    { level: 0, name: 'Site principal', type: 'Site' },
    { level: 1, name: 'Bâtiment A', type: 'Bâtiment' },
    { level: 2, name: 'Salle 12', type: 'Salle' },
    { level: 3, name: 'Zone technique', type: 'Zone' },
    { level: 4, name: 'Pompe centrifuge', type: 'Équipement' }
  ];

  ngOnInit(): void {}
}