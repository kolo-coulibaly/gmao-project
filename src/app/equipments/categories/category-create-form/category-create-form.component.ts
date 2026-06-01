import { Component, inject, OnInit } from '@angular/core';
import { NonNullableFormBuilder, FormGroup, FormControl, Validators, AbstractControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { BaseModal, ButtonModule, GridModule, InputModule, ModalModule, ModalService, UIShellModule } from 'carbon-components-angular';
import { EquipmentService } from '../../equipment.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-category-create-form',
  imports: [CommonModule, GridModule, UIShellModule, ModalModule, FormsModule, ReactiveFormsModule, InputModule, ButtonModule],
  templateUrl: './category-create-form.component.html',
  styleUrl: './category-create-form.component.scss',
})
export class CategoryCreateFormComponent extends BaseModal implements OnInit {
fb = inject(NonNullableFormBuilder);
  createCatForm:FormGroup = this.fb.group({
    code: new FormControl('', [Validators.required]),
    name: new FormControl('', [Validators.required]),
    description: new FormControl('', [Validators.required])
  })

  constructor(protected modalSvc:ModalService, private equipmentSvc:EquipmentService) {
    super();
  }

  ngOnInit(): void {
    
  }

  get controls(): {[key:string]: AbstractControl<any, any>} {
    return this.createCatForm.controls;
  }

  submitForm() {
    if (!this.createCatForm.valid) {
      
      Object.values(this.controls).forEach(control => {
        if (!control.valid) {
          control.markAsDirty();
          control.updateValueAndValidity({onlySelf:true})
        }
      })

      return;
    }
    this.equipmentSvc.createCategory(this.createCatForm.value).subscribe(
      (success) => {
        this.closeModal();
      }, 
      (error) => console.error(error)
    )
  }

}
