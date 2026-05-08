import { CommonModule } from '@angular/common';
import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, FormControl, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { BaseModal, ButtonModule, DropdownModule, GridModule, IconModule, InputModule, ListItem, ModalModule, ModalService, ProgressIndicatorModule, Step, UIShellModule } from 'carbon-components-angular';

@Component({
  selector: 'app-create-schema-form',
  imports: [CommonModule, ModalModule, FormsModule, ReactiveFormsModule, GridModule, ButtonModule, ProgressIndicatorModule, InputModule, DropdownModule, UIShellModule, IconModule],
  templateUrl: './create-schema-form.html',
  styleUrl: './create-schema-form.scss',
})
export class CreateSchemaForm extends BaseModal  implements OnInit{
  form = {
    name: '',
    country: '',
    city: '',
    street: '',
    latitude: null as number | null,
    longitude: null as number | null
  };

  constructor(@Inject(ModalService) protected modalService: ModalService) {
    super();
  }

  ngOnInit(): void {}

  onCancel(): void {
    this.closeModal();
  }

  onCreate(): void {
    if (this.form.name) {
      // TODO: appeler le service quand il sera créé
      console.log('Nouveau schema:', this.form);
      this.closeModal();
    }
  }

 
}


