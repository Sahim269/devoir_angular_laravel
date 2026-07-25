import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth-guard';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: ()=>
      import('./feature/auth/pages/login-page/login-page').then(m=>m.LoginPage)
  },
  {
    path:'register',
    loadComponent: ()=>
      import('./feature/auth/pages/register-page/register-page').then(m=>m.RegisterPage)
  },
  {
    path:'',
    canActivate: [authGuard],
    loadComponent: ()=>
      import('./feature/tasks/pages/tasks-page/tasks-page').then(m=>m.TasksPage)
  },
  {
    path:'**',
    redirectTo: ''
  }
];
