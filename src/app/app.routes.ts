import { Routes } from '@angular/router';
import { LoginComponent } from './features/auth/login/login';
import { DashboardComponent } from './features/dashboard/dashboard';
import { InventoryListComponent } from './features/inventory/list/inventory-list';
import { InventoryFormComponent } from './features/inventory/add-edit/inventory-form';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  { path: 'login', component: LoginComponent },

  {
    path: 'dashboard',
    component: DashboardComponent,
    canActivate: [authGuard],
  },

  {
    path: 'inventory',
    component: InventoryListComponent,
    canActivate: [authGuard],
  },

  {
    path: 'inventory/add',
    component: InventoryFormComponent,
    canActivate: [authGuard],
  },

  {
    path: 'inventory/edit/:id',
    component: InventoryFormComponent,
    canActivate: [authGuard],
  },

  { path: '**', redirectTo: 'login' },
];
