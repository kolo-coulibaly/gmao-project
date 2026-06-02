import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';

import {
  GridModule,
  InputModule,        
  DatePickerModule,
  ButtonModule
} from 'carbon-components-angular';

import { Equipment } from '../equipment.model';
import { EquipmentService } from '../equipment.service';

@Component({
  selector: 'app-create-equipment-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule,
    GridModule,
    InputModule,           
    DatePickerModule,
    ButtonModule
  ],
  templateUrl: './create-equipment-form.component.html',
  styleUrl: './create-equipment-form.component.scss'
})
export class CreateEquipmentFormComponent implements OnInit {

  createEquipmentForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private equipmentService: EquipmentService,
    private router: Router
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

  createEquipment(): void {
    if (this.createEquipmentForm.valid) {
      const equipmentData: Equipment = {
        ...this.createEquipmentForm.value,
        id: Date.now().toString(),
        state: 'En-service' as Equipment['state'],
        dateOfComminsioning: this.createEquipmentForm.value.dateOfComminsioning || this.createEquipmentForm.value.dateOfAcquisition || ''
      };

      this.equipmentService.add(equipmentData);
      console.log('Équipement créé :', equipmentData);
      this.router.navigate(['/equipments']);
    } else {
      this.createEquipmentForm.markAllAsTouched();
      console.log('Veuillez remplir les champs obligatoires');
    }
  }

  cancel(): void {
    this.router.navigate(['/equipments']);
  }
}