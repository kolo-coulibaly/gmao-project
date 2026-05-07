import { CommonModule } from '@angular/common';
import { Component, inject, OnInit, HostBinding } from '@angular/core';
import { RouterModule } from '@angular/router';

import Notification20 from '@carbon/icons/es/notification/20';
import UserAvatar20 from '@carbon/icons/es/user--avatar/20';
import Apps20 from '@carbon/icons/es/apps/20';
import {HeaderModule, I18nModule, IconModule, IconService, NavigationItem, ThemeModule, ThemeType, ToggleModule, UIShellModule} from 'carbon-components-angular'
import { SidebarComponent } from '../sidebar/sidebar.component';
import {navigationItems} from './../nav';

@Component({
  selector: 'app-header',
  imports: [CommonModule, ThemeModule, RouterModule,I18nModule, HeaderModule, UIShellModule, IconModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent implements OnInit{

  @HostBinding('class.cds--header') headerClass = true;
  @HostBinding("class.cds--switcher") switcher = true;


  

  navigationItems: NavigationItem[] = navigationItems;

  hasHamburger: boolean = true;
  active: boolean = false;
  secondAction: boolean = true;
  hasActiveChild: boolean = true;
  theme:ThemeType = 'g100';
  expand = true;
  constructor(protected iconService:IconService) {
     this.iconService.registerAll([Notification20, UserAvatar20, Apps20])
  }



  ngOnInit(): void {
    this.hasHamburger = true;
    this.navigationItems = [
     {
        type: "item",
        content: "Tableau de bord",
        route: ["catalog"],
        isCurrentPage: true,
        href: "/catalog"
      },

      {
        type: "menu",
        title: "Maintenances",
        menuItems: [
          {
            route: [''],
            href: '',
            routeExtras: [''],
            content: "Correctives",
          },
          {
            route: [''],
            href: '',
            routeExtras: [''],
            content: "Predictives systematiques",
          },
          {
            route: [''],
            href: '',
            routeExtras: [''],
            content: "Prédictive conditionnelles",
          }
          
        ]
     },
      {
        type: "menu",
        title: "Interventions",
        menuItems: [
          {
            route: [''],
            href: '',
            routeExtras: [''],
            content: "Demande de OT",
          },
          {
            route: [''],
            href: '',
            routeExtras: [''],
            content: "Toutes les interventions",
          }
          
        ]
     },
     {
        type: "menu",
        title: "Equipements",
        menuItems: [
          {
            route: ['schemas/equipments'],
            href: '',
            routeExtras: [''],
            content: "Liste des équipements",
          },

          {
            route: ['/schemas/equipments/en-service'],
            href: '/schemas/equipments/en-service',
            routeExtras: [''],
            content: "En service",
          },
          {
            route: ['schemas/levels'],
            href: '',
            routeExtras: [''],
            content: "Arborescences",
          },
          {
            route: [''],
            href: '',
            routeExtras: [''],
            content: "Stock",
          }
          
        ]
     },
       {
        type: "menu",
        title: "Parametrages",
        menuItems: [
          {
            route: [''],
            href: '',
            routeExtras: [''],
            content: "En service",
          },
          {
            route: [''],
            href: '',
            routeExtras: [''],
            content: "Arborescences",
          },
          {
            route: [''],
            href: '',
            routeExtras: [''],
            content: "Stock",
          }
          
        ]
     }
    ]
  }

  expanded(event: Event): void {
    this.hasHamburger = !this.hasHamburger;
  }

}
