import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { Equipment } from '../equipment.model';
import { EquipmentService } from '../equipment.service';
import { CommonModule } from '@angular/common';
import { DatePickerModule, DropdownModule, GridModule, InputModule, ModalModule, ModalService, PlaceholderModule, UIShellModule } from 'carbon-components-angular';
import { CreateLevelComponent } from '../levels/create-level/create-level.component';

@Component({
  selector: 'app-create-equipment-form',
  imports: [CommonModule, ModalModule, PlaceholderModule, GridModule, UIShellModule, FormsModule, ReactiveFormsModule, InputModule, DropdownModule, DatePickerModule],
  templateUrl: './create-equipment-form.component.html',
  styleUrl: './create-equipment-form.component.scss'
})
export class CreateEquipmentFormComponent implements OnInit {

  createEquipmentForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private modalSvc: ModalService,
    private equipmentService: EquipmentService
  ) {}

  ngOnInit(): void {
    this.createEquipmentForm = this.fb.group({
      plant: [''],
      parentPosition: [''],
      code: ['', Validators.required],
      category: [''],
      name: ['', Validators.required],
      manufacturer: [''],
      model: [''],
      serialNumber: [''],
      reference: [''],
      dateOfAcquisition: [''],
      cost: [null],
      dateOfComminsioning: [''],
      installationCost: [null],
      height: [''],
      length: [''],
      weight: [''],
      width: [''],
      power: [''],
      volume: [''],
      voltage: [''],
      comment: ['']
    });
  }

  showLevelsList(): void {
    this.modalSvc.create({
      component: CreateLevelComponent
    });
  }

  createEquipment(): void {
    if (this.createEquipmentForm.valid) {
      const equipmentData: Equipment = {
        ...this.createEquipmentForm.value,
        id: Date.now().toString(),
        state: 'En-service' as Equipment['state'],
        dateOfComminsioning: this.createEquipmentForm.value.dateOfComminsioning || 
                             this.createEquipmentForm.value.dateOfAcquisition || ''
      };
      this.equipmentService.add(equipmentData);
      this.router.navigate(['/equipments']);
    }
  }

  cancel(): void {
    this.router.navigate(['/equipments']);
  }

}