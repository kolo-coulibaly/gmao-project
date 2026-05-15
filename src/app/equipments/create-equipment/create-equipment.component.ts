import { CommonModule } from '@angular/common';
import { Component, Inject, OnInit, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import {
  ButtonModule,
  ModalModule,
  ModalService,
  UIShellModule,
  InputModule,
  DatePickerModule,
  BaseModal
} from 'carbon-components-angular';
import { GridModule } from 'carbon-components-angular/grid';
import { EquipmentService } from '../equipment.service';
import { Equipment } from '../equipment.model';
import { CreateEquipmentFormComponent } from '../create-equipment-form/create-equipment-form.component';

@Component({
  selector: 'app-create-equipment',
  standalone: true,
  imports: [
    CreateEquipmentFormComponent,
    CommonModule,
    FormsModule,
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

  form:Equipment = {
    id:'',
    code: '',
    reference: '',
    serialNumber: '',
    name: '',
    category: '',
    state: 'En-service' as Equipment['state'],
    dateOfComminsioning: '',
    comment: ''
  };

  @Output() cancelButtonClicked = new EventEmitter();
  @Output() createButtonClicked = new EventEmitter();

  constructor(
    @Inject(ModalService) protected modalService: ModalService,
    private equipmentService: EquipmentService
  ) {
    super();
  }

  ngOnInit(): void {}

  onCancel(): void {
    this.cancelButtonClicked.emit();
    this.closeModal();
  }

  onCreate(): void {
    if (this.form.code && this.form.name) {
      this.equipmentService.add(this.form);
      this.createButtonClicked.emit();
      this.closeModal();
    }
  }
}