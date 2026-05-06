import { CommonModule } from '@angular/common';
import { Component, Inject, OnInit, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import {
  ButtonModule,
  ModalModule,
  ModalService,
  UIShellModule,
  InputModule,
  DatePickerModule,
  BaseModal
} from 'carbon-components-angular';
import { GridModule } from 'carbon-components-angular/grid';
import { EquipmentService } from '../equipment.service';
import { Equipment } from '../equipment.model';

@Component({
  selector: 'app-create-equipment',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    ModalModule,
    UIShellModule,
    GridModule,
    InputModule,
    DatePickerModule,
    ButtonModule
  ],
  templateUrl: './create-equipment.component.html',
  styleUrl: './create-equipment.component.scss'
})
export class CreateEquipmentComponent extends BaseModal implements OnInit {

  form = {
    code: '',
    reference: '',
    numeroSerie: '',
    codeBarre: '',
    nom: '',
    categorie: '',
    localisation: '',
    etat: 'En service' as Equipment['etat'],
    dateAcquisition: '',
    description: ''
  };

  @Output() cancelButtonClicked = new EventEmitter();
  @Output() createButtonClicked = new EventEmitter();

  constructor(
    @Inject(ModalService) protected modalService: ModalService,
    private equipmentService: EquipmentService
  ) {
    super();
  }

  ngOnInit(): void {}

  onCancel(): void {
    this.cancelButtonClicked.emit();
    this.closeModal();
  }

  onCreate(): void {
    if (this.form.code && this.form.nom) {
      this.equipmentService.add(this.form);
      this.createButtonClicked.emit();
      this.closeModal();
    }
  }
}