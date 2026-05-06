import { Routes } from "@angular/router";

export const routes:Routes = [
    {
        path: '',
        loadComponent: () => import('./schema/schema.component').then(c => c.SchemaComponent),
        children: [
             {
                path: 'levels',
                loadComponent: () => import('./levels/level-list/level-list.component').then(c =>c.LevelListComponent)
            },
            {
                path: 'levels/create',
                loadComponent: () => import('./levels/create-level/create-level.component').then(c => c.CreateLevelComponent)
            },
            {
                path: 'positions/create',
                loadComponent: () => import('./position/create-position-form/create-position-form').then(c => c.CreatePositionForm)
            },
            {
                path:'positions',
                loadComponent: () => import('./position/position-list/position-list').then(c => c.PositionList)
            }
        ]
    }
   
]