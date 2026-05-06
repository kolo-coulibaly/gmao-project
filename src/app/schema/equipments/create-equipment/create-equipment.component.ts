import { CommonModule } from '@angular/common';
import { Component, Inject, OnInit, Output, EventEmitter } from '@angular/core';
import { RouterModule } from '@angular/router';
import {
  ButtonModule,
  ModalModule,
  ModalService,
  UIShellModule,
  InputModule,
  DatePickerModule,
  BaseModal,
  ListItem
} from 'carbon-components-angular';
import { GridModule } from 'carbon-components-angular/grid';

@Component({
  selector: 'app-create-equipment',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    ModalModule,
    UIShellModule,
    GridModule,
    InputModule,
    DatePickerModule,
    ButtonModule
  ],
  templateUrl: './create-equipment.component.html',
  styleUrl: './create-equipment.component.scss'
})
export class CreateEquipmentComponent extends BaseModal implements OnInit {

  // Catégorie
  categoryItems: ListItem[] = [
    { content: 'Mécanique', selected: false },
    { content: 'Électrique', selected: false },
    { content: 'Hydraulique', selected: false },
    { content: 'Pneumatique', selected: false },
    { content: 'Instrumentation', selected: false }
  ];

  // État
  statusItems: ListItem[] = [
    { content: 'En service', selected: false },
    { content: 'En maintenance', selected: false },
    { content: 'En panne', selected: false },
    { content: 'Hors service', selected: false }
  ];

  @Output() cancelButtonClicked = new EventEmitter();
  @Output() createButtonClicked = new EventEmitter();

  constructor(@Inject(ModalService) protected modalService: ModalService) {
    super();
  }

  ngOnInit(): void {}

  onCancel(): void {
    this.cancelButtonClicked.emit();
    this.closeModal();
  }

  onCreate(): void {
    this.createButtonClicked.emit();
    this.closeModal();
  }
}