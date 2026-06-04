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
        content: "Correctives"
      },
      {
        route: [''],
        href: '',
        routeExtras: [''],
        content: "Preventives ",
      },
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
        content: "Toutes les demande d'OT",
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
        content: "Structure des équipements",
      },
      {
        route: ['equipments/classes-list'],
        href: '',
        routeExtras: [''],
        content: "Classe",
      },
      {
        route: ['equipments/category-list'],
        href: '',
        routeExtras: [''],
        content: "Categories",
      },
      {
        route: ['equipments/levels'],
        href: '',
        routeExtras: [''],
        content: "Niveaux",
      },
      {
        route: ['equipments/positions'],
        href: '',
        routeExtras: [''],
        content: "Positions",
      }


    ]
  },
   {
    type: "menu",
    title: "Gestion des utlisateurs",
    menuItems: [
     
      {
        route: ['schemas/positions'],
        href: '',
        routeExtras: [''],
        content: "Agents",
      },
      {
        route: ['schemas/positions'],
        href: '',
        routeExtras: [''],
        content: "Utilisateurs",
      },
      {
        route: ['schemas/positions'],
        href: '',
        routeExtras: [''],
        content: "Roles",
      },
      {
        route: ['schemas/positions'],
        href: '',
        routeExtras: [''],
        content: "Groupes",
      }


    ]
  },
  {
    type: "menu",
    title: "Parametres",
    menuItems: [
      {
        route: ['/schemas'],
        href: '',
        routeExtras: [''],
        content: "Usines",
      },
      {
        route: ['equipments/manufacturers'],
        href: '',
        routeExtras: [''],
        content: "Fournsseurs",
      },
      {
        route: ['schemas/positions'],
        href: '',
        routeExtras: [''],
        content: "Fabriquants",
      },
     
      {
        route: ['schemas/positions'],
        href: '',
        routeExtras: [''],
        content: "Organisations",
      }

    ]
  }
 
]
