import { CommonModule } from '@angular/common';
import { Component, OnInit, HostBinding, inject } from '@angular/core';
import { RouterModule } from '@angular/router';

import Notification20 from '@carbon/icons/es/notification/20';
import UserAvatar20 from '@carbon/icons/es/user--avatar/20';
import Apps20 from '@carbon/icons/es/apps/20';
import Building20 from '@carbon/icons/es/building/20';
import Logout20 from '@carbon/icons/es/logout/20';
import UserProfile20 from '@carbon/icons/es/user--profile/20';
import List20 from '@carbon/icons/es/list/20';

import {
  HeaderModule,
  I18nModule,
  IconModule,
  IconService,
  NavigationItem,
  PanelModule,
  ThemeModule,
  ThemeType,
  UIShellModule
} from 'carbon-components-angular';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { navigationItems } from './../nav';
import { GlobalIconService } from '../global-icon.service';
import { EquipmentService } from '../../equipments/equipment.service';
import { UsineService } from '../../schema/usine.service';
import { AppStateService } from '../app-state.service';

@Component({
  selector: 'app-header',
  imports: [CommonModule, ThemeModule, SidebarComponent, RouterModule, I18nModule, HeaderModule, UIShellModule, IconModule, PanelModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent implements OnInit {
  appStateStore = inject(AppStateService);
  currentSite = this.appStateStore.siteValue();
  @HostBinding('class.cds--header') headerClass = true;
  @HostBinding('class.cds--switcher') switcher = true;

  navigationItems: NavigationItem[] = navigationItems;

  hasHamburger = true;
  active = false;
  theme: ThemeType = 'g100';

  usinesPanelOpen = false;
  userPanelOpen = false;

  usines:any[] = [];
  usineSelected:any;

  currentUser = {
    profile: 'Mon profil',
    task: 'Mes tâches',
    intervention: 'Mes interventions',
  };

  constructor(private globalIconSvc:GlobalIconService, private usineSvc:UsineService) {
  }

  ngOnInit(): void {
    this.appStateStore.site$.subscribe((data) => this.currentSite =  data);
    this.usineSvc.getUsines().subscribe(
      (data ) => {
        this.usines = data;
        if (!this.currentSite) {
          if (this.usines.length > 0) {
            console.log(this.usines[0])
            this.selectUsine(this.usines[0]);
          }
        }
        
      }
    );
    this.navigationItems = navigationItems;
  }

  toggleUsinesPanel(): void {
    this.usinesPanelOpen = !this.usinesPanelOpen;
    if (this.usinesPanelOpen) this.userPanelOpen = false;
  }

  toggleUserPanel(): void {
    this.userPanelOpen = !this.userPanelOpen;
    if (this.userPanelOpen) this.usinesPanelOpen = false;
  }

  selectUsine(site:any): void {
    this.usineSelected =  site;
    this.appStateStore.changeSiteValue(this.usineSelected)
    this.usinesPanelOpen = false;
  }

  logout(): void {
    console.log('Déconnexion...');
  }
}