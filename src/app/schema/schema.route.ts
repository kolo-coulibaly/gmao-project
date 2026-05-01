import { Routes } from "@angular/router";

export const routes:Routes = [
    {
        path: 'levels',
        loadComponent: () => import('./levels/level-list/level-list.component').then(c =>c.LevelListComponent)
        
    }
]