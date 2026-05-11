import { CommonModule } from '@angular/common';
import { Component, inject, OnInit, HostBinding } from '@angular/core';
import { RouterModule } from '@angular/router';

import Notification20 from '@carbon/icons/es/notification/20';
import UserAvatar20 from '@carbon/icons/es/user--avatar/20';
import Apps20 from '@carbon/icons/es/apps/20';
import {HeaderAction, HeaderModule, I18nModule, IconModule, IconService, NavigationItem, ThemeModule, ThemeType, ToggleModule, UIShellModule} from 'carbon-components-angular'
import { SidebarComponent } from '../sidebar/sidebar.component';
import {navigationItems} from './../nav';
import { UsineService } from '../../schema/usine.service';

@Component({
  selector: 'app-header',
  imports: [CommonModule, ThemeModule, SidebarComponent, RouterModule,I18nModule, HeaderModule, UIShellModule, IconModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent implements OnInit{

  @HostBinding('class.cds--header') headerClass = true;
  @HostBinding("class.cds--switcher") switcher = true;


  

  navigationItems: NavigationItem[] = navigationItems;

  hasHamburger: boolean = true;
  active: boolean = false;
  firstAction: boolean = false;
  secondAction: boolean = false;
  hasActiveChild: boolean = true;
  theme:ThemeType = 'g100';
  expand = true;
  constructor(protected iconService:IconService) {
     this.iconService.registerAll([Notification20, UserAvatar20, Apps20])
  }



  ngOnInit(): void {
    this.hasHamburger = true;

    this.navigationItems = navigationItems
  }

  expanded(event: Event): void {
    this.hasHamburger = !this.hasHamburger;
  }

  toggleSwitcher(event:Event) {
    event.stopPropagation();
    console.log("expanded")
  }



}
