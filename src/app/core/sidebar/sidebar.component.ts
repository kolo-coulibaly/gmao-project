import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { ContentSwitcherModule, IconModule, IconService, SideNavModule, ThemeModule, UIShellModule } from 'carbon-components-angular';
import { UsineService } from '../../schema/usine.service';
import Notification20 from '@carbon/icons/es/notification/20';
import UserAvatar20 from '@carbon/icons/es/user--avatar/20';
import Dashboard20 from '@carbon/icons/es/dashboard/20'

@Component({
  selector: 'app-sidebar',
  imports: [CommonModule, UIShellModule, IconModule, ThemeModule],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss',
})
export class SidebarComponent implements OnInit{
   @Input() isToggle  = new Input();
  active: boolean = true;
  hasActiveChild: boolean  = true;
  usinesList:any[] = [];

  constructor(protected iconService:IconService,  private usineSvc:UsineService) {
    this.iconService.registerAll([UserAvatar20, Dashboard20])
  }

  ngOnInit(): void {
     this.usineSvc.getUsines().subscribe(
      (data) => this.usinesList = data
    )
  }

}
