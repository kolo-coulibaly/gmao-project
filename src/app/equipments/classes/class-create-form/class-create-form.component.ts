import { Component, inject, OnInit } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, FormsModule, NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { BaseModal, ButtonModule, GridModule, InputModule, ModalModule, ModalService, UIShellModule } from 'carbon-components-angular';
import { EquipmentService } from '../../equipment.service';

@Component({
  selector: 'app-class-create-form',
  imports: [GridModule, ModalModule, ButtonModule, FormsModule, ReactiveFormsModule, UIShellModule, InputModule],
  templateUrl: './class-create-form.component.html',
  styleUrl: './class-create-form.component.scss',
})
export class ClassCreateFormComponent extends BaseModal implements OnInit {
  fb = inject(NonNullableFormBuilder);
  createClassForm:FormGroup = this.fb.group({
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
    return this.createClassForm.controls;
  }

  submitForm() {
    if (!this.createClassForm.valid) {
      
      Object.values(this.controls).forEach(control => {
        if (!control.valid) {
          control.markAsDirty();
          control.updateValueAndValidity({onlySelf:true})
        }
      })

      return;
    }
    const formValue = this.createClassForm.value;
    this.equipmentSvc.createClass(formValue.code, formValue.name, formValue.description).subscribe(
      (success) => {
        this.closeModal();
      }, 
      (error) => console.error(error)
    )
  }


}
