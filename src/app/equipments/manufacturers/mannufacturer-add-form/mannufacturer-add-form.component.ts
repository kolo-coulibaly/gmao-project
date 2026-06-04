import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { NonNullableFormBuilder, FormGroup, FormControl, Validators, AbstractControl, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { PlaceholderModule, ModalModule, GridModule, TableModule, PaginationModule, IconModule, UIShellModule, ButtonModule, ModalService, BaseModal, InputModule } from 'carbon-components-angular';
import { EquipmentService } from '../../equipment.service';
import { ManufacturerService } from '../manufacturer.service';

@Component({
  selector: 'app-mannufacturer-add-form',
  imports: [CommonModule, RouterModule,PlaceholderModule, ModalModule, GridModule, TableModule, IconModule, UIShellModule, ButtonModule, InputModule, ReactiveFormsModule, FormsModule],
  templateUrl: './mannufacturer-add-form.component.html',
  styleUrl: './mannufacturer-add-form.component.scss',
})
export class MannufacturerAddFormComponent extends BaseModal implements OnInit {
fb = inject(NonNullableFormBuilder);
  addManufacturerForm:FormGroup = this.fb.group({
    code: new FormControl(null, [Validators.required]),
    name: new FormControl(null, [Validators.required]),
    langKey: new FormControl(),
    currency: new FormControl(),
    representativeFirstName: new FormControl(),
    representativeLastName: new FormControl(),
    representativeEmail: new FormControl(),
    representativeTelephone: new FormControl(),
  })

  constructor(protected modalSvc:ModalService, private manufacturerSvc:ManufacturerService) {
    super();
  }

  ngOnInit(): void {
    
  }

  get controls(): {[key:string]: AbstractControl<any, any>} {
    return this.addManufacturerForm.controls;
  }

  submitForm() {
    if (!this.addManufacturerForm.valid) {
      
      Object.values(this.controls).forEach(control => {
        if (!control.valid) {
          control.markAsDirty();
          control.updateValueAndValidity({onlySelf:true})
        }
      })

      return;
    }
    this.manufacturerSvc.addManufacturer(this.addManufacturerForm.value).subscribe(
      (success) => {
        this.closeModal();
      }, 
      (error) => console.error(error)
    )
  }

}
