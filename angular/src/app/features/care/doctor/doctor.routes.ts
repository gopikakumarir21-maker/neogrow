import { Routes } from '@angular/router';

export const doctorRoutes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },

  { path: 'dashboard', loadComponent: () => import('./doctor-dashboard/doctor-dashboard').then(m => m.DoctorDashboardComponent) },
  { path: 'vaccinations', loadComponent: () => import('./doctor-vaccinations/doctor-vaccinations').then(m => m.DoctorVaccinationsComponent) },
  { path: 'children', loadComponent: () => import('./children/children').then(m => m.DoctorChildrenComponent) },
  { path: 'milestone/:childId', loadComponent: () => import('./doctor-milestone/doctor-milestone').then(m => m.DoctorMilestoneComponent) }
];


