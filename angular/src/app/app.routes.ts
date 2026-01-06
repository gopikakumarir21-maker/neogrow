import { Routes } from '@angular/router';
import { HomeComponent } from './features/care/pages/home/home';

export const routes: Routes = [
  // Home page
  { path: '', component: HomeComponent },

  // Auth
  {
    path: 'auth',
    loadChildren: () =>
      import('./features/care/auth/auth.routes').then((m) => m.authRoutes)
  },

  // Parent
  {
    path: 'parent',
    loadChildren: () =>
      import('./features/care/parent/paret.routes').then((m) => m.parentRoutes)
  },

  // Admin
  {
    path: 'admin',
    loadChildren: () =>
      import('./features/care/admin/admin.routes').then((m) => m.adminRoutes)
  },

  // ⭐ DOCTOR (THE MISSING ONE)
  {
    path: 'doctor',
    loadChildren: () =>
      import('./features/care/doctor/doctor.routes').then((m) => m.doctorRoutes)
  }
];
