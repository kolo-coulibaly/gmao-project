import { CommonModule } from '@angular/common';
import { Component, inject, OnInit, HostBinding } from '@angular/core';
import { RouterModule } from '@angular/router';

import Notification20 from '@carbon/icons/es/notification/20';
import UserAvatar20 from '@carbon/icons/es/user--avatar/20';
// import AppSwitcher20 from '@carbon/icons/es/app-switcher/20';
import {HeaderModule, IconModule, IconService, NavigationItem, ThemeModule, ThemeType, ToggleModule, UIShellModule} from 'carbon-components-angular'
import { SidebarComponent } from '../sidebar/sidebar.component';


@Component({
  selector: 'app-header',
  imports: [CommonModule, ThemeModule, RouterModule, HeaderModule, UIShellModule, IconModule, SidebarComponent],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent implements OnInit{

  @HostBinding('class.cds--header') headerClass = true;


  

  navigationItems: NavigationItem[] = [];

  hasHamburger: boolean = true;
  active: boolean = true;
  secondAction: boolean = true;
  hasActiveChild: boolean = true;
  theme:ThemeType = 'g100';

  constructor(protected iconService:IconService) {
     this.iconService.registerAll([Notification20, UserAvatar20])
  }



  ngOnInit(): void {
    this.hasHamburger = true;
    this.navigationItems = [
     {
        type: "item",
        content: "Catalog",
        route: ["catalog"],
        href: "/catalog"
      },
      {
        type: "item",
        content: "Docs",
        isCurrentPage: true,
       route: ['docs']
      },
      {
        type: "item",
        content: "Support",
        route: ['support']
      },
      {
        type: "menu",
        title: "Manage",
        menuItems: [
          {
            route: [''],
            href: '',
            routeExtras: [''],
            content: "Link 1",
          },
          {
            route: [''],
            href: '',
         routeExtras: [''],
            content: "Link 2",
          },
          {
            route: [''],
            href: '',
            routeExtras: [''],
            content: "Link 3",
          }
        ]
     }
    ]
  }

  expanded(event: Event): void {
    this.hasHamburger = !this.hasHamburger;
  }

}
