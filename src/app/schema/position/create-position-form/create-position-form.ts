import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { DropdownModule, GridModule, IconModule, InputModule, ThemeModule, ThemeType, UIShellModule } from 'carbon-components-angular';

@Component({
  selector: 'app-create-position-form',
  imports: [CommonModule, ThemeModule, UIShellModule, InputModule, GridModule, IconModule, DropdownModule],
  templateUrl: './create-position-form.html',
  styleUrl: './create-position-form.scss',
})
export class CreatePositionForm {
  parentLevelItems = []

  theme:ThemeType = 'g10'

}
