import { CommonModule, } from '@angular/common';
import { Component, EventEmitter, Inject, Input, OnInit, Output } from '@angular/core';
import { RouterModule } from '@angular/router';
import { InputModule, DropdownModule, ButtonModule, UIShellModule, ListItem, ModalService, ModalModule, BaseModal } from 'carbon-components-angular';
import { GridModule } from 'carbon-components-angular/grid';

@Component({
  selector: 'app-create-level',
  imports: [CommonModule, RouterModule, ModalModule, UIShellModule, GridModule, InputModule, DropdownModule, ButtonModule],
  templateUrl: './create-level.component.html',
  styleUrl: './create-level.component.scss'
})
export class CreateLevelComponent extends BaseModal implements OnInit{
	dropdown26Invalid = false;
	dropdown26InvalidText = "";
	dropdown26Size = "md";
	dropdown26Warn = false;
	dropdown26WarnText = "";
	dropdown26Disabled = false;
	dropdown26DropUp = false;
	dropdown26Type: "single" | "multi" = "single";
	parentLevelItems:ListItem[] = [
    {content: 'Niveau 0/Equipement superieur', selected: false},
    {content: 'Niveau 1/ Sous Equipement', selected: false},
    {content: 'Niveau 2/ Sous/Equipement', selected: false},
    {content: 'Miveau 3/ Position fonctionnelle', selected: false},
  ];

	@Output() dropdown26Selected = new EventEmitter<any>();
	@Output() dropdown26Close = new EventEmitter<any>();

	@Output() cancelButtonClicked = new EventEmitter();

	@Output() createButtonClicked = new EventEmitter();

  constructor(protected modalService: ModalService) {
      super()
  }

  ngOnInit(): void {
    
  }
}
