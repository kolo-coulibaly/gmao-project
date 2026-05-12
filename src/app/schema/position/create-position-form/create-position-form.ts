import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { BaseModal, DropdownModule, GridModule, IconModule, InputModule, ModalModule, ThemeModule, ThemeType, UIShellModule } from 'carbon-components-angular';

@Component({
  selector: 'app-create-position-form',
  imports: [CommonModule, ModalModule, ThemeModule, UIShellModule, InputModule, GridModule, IconModule, DropdownModule],
  templateUrl: './create-position-form.html',
  styleUrl: './create-position-form.scss',
})
export class CreatePositionForm implements OnInit{
  parentLevelItems = []

  theme:ThemeType = 'g10'

  constructor(){
  }

  ngOnInit(): void {
    
  }

}
