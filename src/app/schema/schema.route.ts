import { Routes } from "@angular/router";

export const routes:Routes = [
    {
        path: '',
        loadComponent: () => import('./schema/schema.component').then(c => c.SchemaComponent),

        children: [
            {
                path:'',
                loadComponent: () => import('./schema-list/schema-list').then(c => c.SchemaList)
            },
            {
                path: 'create',
                loadComponent:() => import('./schema-create-page/schema-create-page').then(c =>c.SchemaCreatePage)
            },
            {
                path: ':id/details',
                loadComponent:() => import('./usine-details-page/usine-details-page.component').then(c =>c.UsineDetailsPageComponent)
            },
             {
                path: 'levels',
                loadComponent: () => import('../equipments/levels/level-list/level-list.component').then(c =>c.LevelListComponent)
            },
            {
                path: 'levels/create',
                loadComponent: () => import('../equipments/levels/create-level/create-level.component').then(c => c.CreateLevelComponent)
            },
            {
                path: 'positions/create',
                loadComponent: () => import('../equipments/position/create-position-form/create-position-form').then(c => c.CreatePositionForm)
            },
            {
                path:'positions',
                loadComponent: () => import('../equipments/position/position-list/position-list').then(c => c.PositionList)
            }
            

        ]
    }
   
]