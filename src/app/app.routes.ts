import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        redirectTo: '/schemas',
        pathMatch: 'full'
    },
    {
        path: 'schemas',
        loadChildren: () => import('./schema/schema.route').then(m => m.routes)
    }
];
