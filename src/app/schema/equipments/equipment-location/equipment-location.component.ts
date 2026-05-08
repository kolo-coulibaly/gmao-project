import { CommonModule } from '@angular/common';
import { Component, Inject, Input, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import {
  ButtonModule,
  ModalModule,
  ModalService,
  UIShellModule,
  TagModule,
  BaseModal
} from 'carbon-components-angular';
import { GridModule } from 'carbon-components-angular/grid';
import { Equipment } from '../equipment.model';
import { EquipmentService } from '../equipment.service';

@Component({
  selector: 'app-equipment-location',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    ModalModule,
    UIShellModule,
    GridModule,
    ButtonModule,
    TagModule
  ],
  templateUrl: './equipment-location.component.html',
  styleUrl: './equipment-location.component.scss'
})
export class EquipmentLocationComponent extends BaseModal implements OnInit {

  @Input() equipmentId!: string;
  equipment: Equipment | undefined;
  locationTree: { level: number; name: string; type: string }[] = [];

  constructor(
    @Inject(ModalService) protected modalService: ModalService,
    private equipmentService: EquipmentService
  ) {
    super();
  }

  ngOnInit(): void {
    this.equipment = this.equipmentService.getById(this.equipmentId);

    if (this.equipment) {
      this.locationTree = [
        { level: 0, name: 'Site principal', type: 'Site' },
        { level: 1, name: 'this.equipment.localisation', type: 'Bâtiment' },
        { level: 2, name: this.equipment.name, type: 'Équipement' }
      ];
    }
  }
}