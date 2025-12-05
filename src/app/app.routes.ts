import { Routes } from '@angular/router';
import { MyFirstForm } from './pages/my-first-form/my-first-form';
import { LoginComponent } from './login/login';
import { RegisterComponent } from './register/register';
import { SelectProductComponent } from './select-product/select-product';
export const routes: Routes = [
  { path: '', redirectTo: 'my-first-form', pathMatch: 'full' },
  { path: 'my-first-form', component: MyFirstForm },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'product', component: SelectProductComponent },
];
