import { Routes } from "@angular/router";

export const routes:Routes = [
    {
        path: '',
        loadComponent: () => import('./users-list/user-list.component').then(c => c.UsersListComponent),
    },
    {
        path: 'create',
        loadComponent: () => import('./users-create-form/users-create.component').then(c => c.CreateUserFormComponent)
    }
   
]