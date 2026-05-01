import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { ContentSwitcherModule, IconModule, IconService, SideNavModule, UIShellModule } from 'carbon-components-angular';

@Component({
  selector: 'app-sidebar',
  imports: [CommonModule, UIShellModule, IconModule],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss',
})
export class SidebarComponent implements OnInit{
   @Input() isToggle  = new Input();
  active: boolean = true;
  hasActiveChild: boolean  = true;

  constructor(protected iconService:IconService) {
    this.iconService.registerAll([])
  }

  ngOnInit(): void {
    
  }
}
