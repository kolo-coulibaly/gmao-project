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
        content: "Toutes les interventions",
      },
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
        content: "Demandes d'interventions",
      }
      

    ]
  },
  {
    type: "menu",
    title: "Equipements",
    menuItems: [
      {
        route: ['equipments'],
        href: '',
        routeExtras: [''],
        content: "Liste des équipements",
      },

      {
        route: ['equipments/hierarchy'], 
        href: '',
        routeExtras: [''],
        content: "Hiérarchie des équipements",
      },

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
        content: "Stock",
      },


    ]
  },
  {
    type: "menu",
    title: "Parametrages",
    menuItems: [
      {
        route: ['/schemas'],
        href: '',
        routeExtras: [''],
        content: "Usines",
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
  }
]
