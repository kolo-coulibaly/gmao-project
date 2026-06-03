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
    code: new FormControl('', Validators.required),
    name: new FormControl('', [Validators.required]),
    geographicalLocation: this.fb.group({
        country: new FormControl(''),
        city: new FormControl(),
        street: new FormControl()
      }),
      gpsCoordinate: this.fb.group({
        latitude: new FormControl(),
        longitude: new FormControl()
      })
    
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
    this.usineSvc.createSite(this.createUsineForm.value).subscribe(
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
