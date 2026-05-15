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
        path: ':id',
        loadComponent: () => import('./equipment-detail/equipment-detail.component').then(c => c.EquipmentDetailComponent)
    },
    {
        path: ':id/location',
        loadComponent: () => import('./equipment-location/equipment-location.component').then(c => c.EquipmentLocationComponent)
    },
]