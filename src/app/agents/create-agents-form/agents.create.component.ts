import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import {
  ButtonModule,
  ComboBoxModule,
  DatePickerModule,
  DropdownModule,
  GridModule,
  InputModule,
  ModalModule,
  PlaceholderModule,
  UIShellModule
} from 'carbon-components-angular';

@Component({
  selector: 'app-agents-create',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    ModalModule,
    PlaceholderModule,
    GridModule,
    UIShellModule,
    FormsModule,
    ReactiveFormsModule,
    InputModule,
    DropdownModule,
    ComboBoxModule,
    DatePickerModule,
    ButtonModule
  ],
  templateUrl: './agents-create.component.html',
  styleUrl: './agents-create.component.scss'
})
export class AgentsCreateComponent implements OnInit {

  createAgentForm!: FormGroup;

  classes = [
    
  ];

  specialites = [
    { content: 'Mécanique', value: 'MECANIQUE', selected: false },
    { content: 'Électricité', value: 'ELECTRICITE', selected: false },
    { content: 'Instrumentation', value: 'INSTRUMENTATION', selected: false },
    { content: 'Informatique', value: 'INFORMATIQUE', selected: false },
    { content: 'Hydraulique', value: 'HYDRAULIQUE', selected: false },
    { content: 'Pneumatique', value: 'PNEUMATIQUE', selected: false },
    { content: 'Soudure', value: 'SOUDURE', selected: false },
  ];

  constructor(
    private fb: FormBuilder,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.createAgentForm = this.fb.group({
      code: ['', Validators.required],
      nom: ['', Validators.required],
      prenoms: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      classe: ['', Validators.required],
      specialite: ['', Validators.required],
      fonction: ['', Validators.required],
      telephone: ['', Validators.required],
      dateEmbauche: ['', Validators.required],
    });
  }

  get controls(): { [key: string]: AbstractControl } {
    return this.createAgentForm.controls;
  }

  createAgent(): void {
    if (!this.createAgentForm.valid) {
      Object.values(this.controls).forEach(control => {
        if (control.invalid) {
          control.markAsDirty();
          control.updateValueAndValidity({ onlySelf: true });
        }
      });
      return;
    }
    const agentData = {
      ...this.createAgentForm.value,
      id: Date.now().toString(),
    };
    console.log('Agent créé :', agentData);
    this.router.navigate(['/agents']);
  }

  cancel(): void {
    this.router.navigate(['/agents']);
  }
}