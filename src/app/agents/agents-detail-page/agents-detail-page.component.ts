import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { GridModule, TabsModule, UIShellModule } from 'carbon-components-angular';

@Component({
  selector: 'app-equipment-details-page',
  imports: [CommonModule, TabsModule, UIShellModule, GridModule],
  templateUrl: './agents-detail-page.component.html',
  styleUrl: './agents-detail-page.component.scss',
})
export class AgentsDetailPageComponent {

}

