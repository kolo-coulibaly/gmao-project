import { Component, EventEmitter, Output } from '@angular/core';
import { Equipment } from '../equipment.model';
import { EquipmentService } from '../equipment.service';
import { CommonModule } from '@angular/common';
import { DatePickerModule, DropdownModule, GridModule, InputModule, UIShellModule } from 'carbon-components-angular';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-create-equipment-form',
  imports: [CommonModule, GridModule, UIShellModule, FormsModule, ReactiveFormsModule, InputModule, DropdownModule, DatePickerModule],
  templateUrl: './create-equipment-form.component.html',
  styleUrl: './create-equipment-form.component.scss',
})
export class CreateEquipmentFormComponent {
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
    private equipmentService: EquipmentService) {

  }

  ngOnInit(): void {}

}
