import { Routes } from "@angular/router";

export const routes:Routes = [
    {
        path: '',
        loadComponent: () => import('./agents-list/agents-list.component').then(c => c.AgentsListComponent),
    },
    {
        path: 'create',
        loadComponent: () => import('./create-agents-form/agents.create.component').then(c => c.AgentsCreateComponent)
    },
    {
        path: 'detail-page',
        loadComponent: () => import('./agents-detail-page/agents-detail-page.component').then(c => c.AgentsDetailPageComponent)
    }
   
]