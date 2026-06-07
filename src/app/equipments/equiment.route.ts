import { Routes } from "@angular/router";

export const routes:Routes = [
    {
        path: '',
        loadComponent: () => import('./equipment-list/equipment-list.component').then(c => c.EquipmentListComponent)
    },
    {
        path: 'create',
        loadComponent: () => import('./create-equipment/create-equipment.component').then(c => c.CreateEquipmentComponent)
    },
    {
        path: 'details-page',
        loadComponent: () => import('./equipment-details-page/equipment-details-page.component').then(c => c.EquipmentDetailsPageComponent)
    },
    {
        path: 'en-service',
        loadComponent: () => import('./equipment-list/equipment-list.component').then(c => c.EquipmentListComponent),
        data: { statusFilter: 'En service' }
    },
    {
        path: 'hierarchy',
        loadComponent: () => import('./equipment-hierarchy/equipment-hierarchy.component').then(c => c.EquipmentHierarchyComponent)
    },
    {
        path: ':id/location',
        loadComponent: () => import('./equipment-location/equipment-location.component').then(c => c.EquipmentLocationComponent)
    },
    {
        path: 'classes-list',
        loadComponent: () => import('./classes/class-list/class-list.component').then(c => c.ClassListComponent)
    },
    {
        path: 'category-list',
        loadComponent: () => import('./categories/category-list/category-list.component').then(c => c.CategoryListComponent)
    },
    {
        path:'positions',
        loadComponent: () => import('./position/position-list/position-list').then(c => c.PositionList)
    },
    {
        path: 'levels',
        loadComponent: () => import('./levels/level-list/level-list.component').then(c =>c.LevelListComponent)
    },
    {
        path: 'manufacturers',
        loadComponent: () => import('./manufacturers/mannufacturer-list/mannufacturer-list.component').then(c =>c.MannufacturerListComponent)
    }
]