import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { 
  ButtonModule,
  ComboBoxModule,
  DropdownModule, 
  GridModule, 
  InputModule, 
  ModalModule, 
  PlaceholderModule, 
  UIShellModule,
  DatePickerModule
} from 'carbon-components-angular';

@Component({
  selector: 'app-create-user-form',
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
    ButtonModule,
    DatePickerModule
  ],
  templateUrl: './users-create.component.html',
  styleUrl: './users-create.component.scss'
})
export class CreateUserFormComponent implements OnInit {

  createUserForm!: FormGroup;

  roles = [
  { content: 'Administrateur', value: 'ADMINISTRATEUR', selected: false },
  { content: 'Ingénieur méthode', value: 'ING_METHODE', selected: false },
  { content: 'Opérateur', value: 'OPERATEUR', selected: false },
  { content: 'Maintenancier', value: 'MAINTENANCIER', selected: false },
  { content: 'Technicien maintenance', value: 'TECH_MAINTENANCE', selected: false },
  { content: 'Technicien IT', value: 'TECH_IT', selected: false },
  { content: 'DRH', value: 'DRH', selected: false },
  { content: 'Financier', value: 'FINANCIER', selected: false },
];

  constructor(
    private fb: FormBuilder,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.createUserForm = this.fb.group({
      nom: ['', Validators.required],
      prenom: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      motDePasse: ['', [Validators.required, Validators.minLength(8)]],
      confirmerMotDePasse: ['', Validators.required],
      role: ['', Validators.required],
      fonction: ['', Validators.required],
      dateEmbauche: ['', Validators.required],
      telephone: [''],
    });
  }

  get controls(): { [key: string]: AbstractControl } {
    return this.createUserForm.controls;
  }

  createUser(): void {
    if (!this.createUserForm.valid) {
      Object.values(this.controls).forEach(control => {
        if (control.invalid) {
          control.markAsDirty();
          control.updateValueAndValidity({ onlySelf: true });
        }
      });
      return;
    }
    const userData = {
      ...this.createUserForm.value,
      id: Date.now().toString(),
      dateCreation: new Date().toISOString().split('T')[0]
    };
    
    console.log('Utilisateur créé :', userData);
    this.router.navigate(['/users']);
  }

  cancel(): void {
    this.router.navigate(['/users']);
  }
}