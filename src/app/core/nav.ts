import { NavigationItem } from "carbon-components-angular/ui-shell";

export const navigationItems: NavigationItem[] = [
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
            route: [''],
            href: '',
            routeExtras: [''],
            content: "En service",
          },
          {
            route: ['schemas/levels'],
            href: '',
            routeExtras: [''],
            content: "Aboreseances",
          },
          {
            route: [''],
            href: '',
            routeExtras: [''],
            content: "Stock",
          },
          {
            route: ['schemas/levels'],
            href: '',
            routeExtras: [''],
            content: "Niveaux",
          },
          {
            route: ['schemas/positions'],
            href: '',
            routeExtras: [''],
            content: "Positions",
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
            route: ['/schemas'],
            href: '',
            routeExtras: [''],
            content: "Aboreseances",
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