import { Routes } from '@angular/router';
// import { RegisterSelectionComponent } from './register/register';

export const authRoutes: Routes = [
  {
    path: 'login',
    loadComponent: () =>
      import('./login/login').then((m) => m.LoginComponent),
  },

  // {
  //   path: 'register',
  //   component: RegisterSelectionComponent,
  // },

  {
    path: 'register/doctor',
    loadComponent: () =>
      import('./register-doctor/register-doctor').then(
        (m) => m.RegisterDoctorComponent
      ),
  },

  {
    path: 'register/parent',
    loadComponent: () =>
      import('./register-parent/register-parent').then(
        (m) => m.RegisterParentComponent   // ✅ Correct Component Name
      ),
  },
];
