import { CommonModule } from '@angular/common';
import { Component, inject, Inject, OnInit } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, FormsModule, NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import {
  ButtonModule,
  UIShellModule,
  InputModule,
  ModalModule,
  ModalService,
  BaseModal
} from 'carbon-components-angular';
import { GridModule } from 'carbon-components-angular/grid';
import { UsineService } from '../usine.service';

@Component({
  selector: 'app-create-schema-form',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule,
    ModalModule,
    UIShellModule,
    GridModule,
    InputModule,
    ButtonModule
  ],
  templateUrl: './create-schema-form.html',
  styleUrl: './create-schema-form.scss'
})
export class CreateSchemaForm implements OnInit {
  fb = inject(NonNullableFormBuilder);
  createUsineForm:FormGroup = this.fb.group({
    code: new FormControl(),
    name: new FormControl(),
    telephone: new FormControl(),
    email: new FormControl('', [Validators.email]),
    managerFirstName: new FormControl(),
    managerLastName: new FormControl(),
    country: new FormControl(),
    city: new FormControl(),
    street: new FormControl(),
  })

  constructor(private router:Router, private usineSvc:UsineService) {
    // super();
  }

  ngOnInit(): void {}

  onCancel(): void {
    // this.closeModal();
  
  }

  get controls():{[key:string]: AbstractControl<any, any>} {
    return this.createUsineForm.controls;
  }

  createUsine(): void {
    this.validateFormInput();
    console.log(this.createUsineForm.value);

    // Construct data
    const data = {
      code: this.createUsineForm.value.code,
      name: this.createUsineForm.value.name,
      telephone: this.createUsineForm.value.telephone,
      email: this.createUsineForm.value.email,
      managerFirstName: this.createUsineForm.value.managerFirstName,
      managerLastName: this.createUsineForm.value.managerLastName,
      geographicalAddress: {
        country: this.createUsineForm.value.country,
        city: this.createUsineForm.value.city,
        street: this.createUsineForm.value.street
      }
    }
    
    this.usineSvc.createSite(data).subscribe(
      (success) => {this.router.navigateByUrl('/schemas')},
      (error) => console.error(error)
    )
  }

  private validateFormInput() {
    if (!this.createUsineForm.valid) {
      Object.values(this.controls).forEach(control => {
        if (control.invalid) {
          control.markAsDirty();
          control.updateValueAndValidity({onlySelf: true})
        }
      })
      return;
    }
  }
}
