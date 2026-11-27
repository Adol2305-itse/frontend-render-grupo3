//import { Routes } from '@angular/router';

//export const routes: Routes = [];

//Agregar ruta al Dashboard

import { Routes } from '@angular/router';
import { Login } from './auth/login/login';
import { DashboardComponent } from './dashboard/dashboard.component';

export const routes: Routes = [

  { path: 'login', component: Login },
  { path: 'dashboard', component: DashboardComponent },

  { path: '', redirectTo: 'login', pathMatch: 'full' }

];