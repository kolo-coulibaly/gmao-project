import { CommonModule } from '@angular/common';
import { Component, Inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import {
  ButtonModule,
  UIShellModule,
  InputModule,
  ModalModule,
  ModalService,
  BaseModal
} from 'carbon-components-angular';
import { GridModule } from 'carbon-components-angular/grid';

@Component({
  selector: 'app-create-schema-form',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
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
export class CreateSchemaForm extends BaseModal implements OnInit {

  form = {
    code:'',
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
