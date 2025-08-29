import 'zone.js';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideRouter, Routes, withInMemoryScrolling } from '@angular/router';
import { provideAnimations } from '@angular/platform-browser/animations';
import { AppComponent } from './app/app.component';
import { authGuard } from './app/services/auth.guard';

import { DashboardComponent } from './app/features/dashboard.component';
import { ProductListComponent } from './app/features/products/product-list.component';
import { ProductFormComponent } from './app/features/products/product-form.component';
import { CategoryListComponent } from './app/features/categories/category-list.component';
import { CategoryFormComponent } from './app/features/categories/category-form.component';
import { SupplierListComponent } from './app/features/suppliers/supplier-list.component';
import { SupplierFormComponent } from './app/features/suppliers/supplier-form.component';
import { LoginComponent } from './app/components/auth/login/login.component';
import { RegisterComponent } from './app/components/auth/register/register.component';

const routes: Routes = [
  { path: '', component: DashboardComponent, canActivate: [authGuard] },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'products', component: ProductListComponent, canActivate: [authGuard] },
  { path: 'products/new', component: ProductFormComponent, canActivate: [authGuard] },
  { path: 'categories', component: CategoryListComponent, canActivate: [authGuard] },
  { path: 'categories/new', component: CategoryFormComponent, canActivate: [authGuard] },
  { path: 'suppliers', component: SupplierListComponent, canActivate: [authGuard] },
  { path: 'suppliers/new', component: SupplierFormComponent, canActivate: [authGuard] },
  { path: '**', redirectTo: '' }
];

bootstrapApplication(AppComponent, {
  providers: [
    provideHttpClient(),
    provideRouter(routes, withInMemoryScrolling({scrollPositionRestoration:'top'})),
    provideAnimations(),
  ]
}).catch(err => console.error(err));
