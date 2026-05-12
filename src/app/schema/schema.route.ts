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
            },
            {
                path: 'equipments',
                loadComponent: () => import('./equipments/equipment-list/equipment-list.component').then(c => c.EquipmentListComponent)
            },
            {
                path: 'equipments/create',
                loadComponent: () => import('./equipments/create-equipment/create-equipment.component').then(c => c.CreateEquipmentComponent)
            },

            {
            path: 'equipments/en-service',
            loadComponent: () => import('./equipments/equipment-list/equipment-list.component').then(c => c.EquipmentListComponent),
            data: { statusFilter: 'En service' }
            },


            {
                path: 'equipments/hierarchy',
                loadComponent: () => import('./equipments/equipment-hierarchy/equipment-hierarchy.component').then(c => c.EquipmentHierarchyComponent)
            },

            
            {
                path: 'equipments/:id',
                loadComponent: () => import('./equipments/equipment-detail/equipment-detail.component').then(c => c.EquipmentDetailComponent)
            },
            {
                path: 'equipments/:id/location',
                loadComponent: () => import('./equipments/equipment-location/equipment-location.component').then(c => c.EquipmentLocationComponent)
            },

        ]
    }
   
]