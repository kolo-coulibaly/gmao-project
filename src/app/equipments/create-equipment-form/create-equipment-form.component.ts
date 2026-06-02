import { Component, EventEmitter, Output } from '@angular/core';
import { Equipment } from '../equipment.model';
import { EquipmentService } from '../equipment.service';
import { CommonModule } from '@angular/common';
import { DatePickerModule, DropdownModule, GridModule, InputModule, ModalModule, ModalService, PlaceholderModule, UIShellModule } from 'carbon-components-angular';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CreateLevelComponent } from '../levels/create-level/create-level.component';

@Component({
  selector: 'app-create-equipment-form',
  imports: [CommonModule, ModalModule, PlaceholderModule, GridModule, UIShellModule, FormsModule, ReactiveFormsModule, InputModule, DropdownModule, DatePickerModule],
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
    private Modalsvc:ModalService,
    private equipmentService: EquipmentService) {

  }

  ngOnInit(): void {}


  public showLevelsList() {
    this.Modalsvc.create({
      component:CreateLevelComponent
    })
  }

}
