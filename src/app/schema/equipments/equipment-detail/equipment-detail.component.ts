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
  selector: 'app-equipment-detail',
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
  templateUrl: './equipment-detail.component.html',
  styleUrl: './equipment-detail.component.scss'
})
export class EquipmentDetailComponent extends BaseModal implements OnInit {

  @Input() equipmentId!: string;
  equipment: Equipment | undefined;

  constructor(
    @Inject(ModalService) protected modalService: ModalService,
    private equipmentService: EquipmentService
  ) {
    super();
  }

  ngOnInit(): void {
    this.equipment = this.equipmentService.getById(this.equipmentId);
  }
}