import { Routes } from '@angular/router';
import { RegisterComponent } from './register/register';
import { Login } from './login/login';

export const routes: Routes = [
  { path: '', component: RegisterComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'login', component: Login } 
];

