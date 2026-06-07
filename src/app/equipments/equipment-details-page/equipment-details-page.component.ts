import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { GridModule, TabsModule, UIShellModule } from 'carbon-components-angular';
import { CreateEquipmentFormComponent } from '../create-equipment-form/create-equipment-form.component';

@Component({
  selector: 'app-equipment-details-page',
  imports: [CommonModule, TabsModule, UIShellModule, GridModule, CreateEquipmentFormComponent],
  templateUrl: './equipment-details-page.component.html',
  styleUrl: './equipment-details-page.component.scss',
})
export class EquipmentDetailsPageComponent {

}

