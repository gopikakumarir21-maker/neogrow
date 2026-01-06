import { Routes } from '@angular/router';
import { ParentDashboardComponent } from './parent-dashboard/parent-dashboard';

export const parentRoutes: Routes = [

  // DEFAULT → DASHBOARD
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },

  // PARENT HOME
  { path: 'dashboard', component: ParentDashboardComponent },

  // CHILDREN PAGE
  {
    path: 'children',
    loadComponent: () =>
      import('./children/children')
        .then(m => m.ChildrenComponent)
  },

  // GROWTH PAGE
  {
    path: 'child/:id/growth',
    loadComponent: () =>
      import('./growth/growth')
        .then(m => m.GrowthComponent)
  },

  // DOCTOR LIST PAGE
  {
    path: 'doctors',
    loadComponent: () =>
      import('./parent-doctor-list/parent-doctor-list')
        .then(m => m.ParentDoctorListComponent)
  },

  // CHILD SELECTION BEFORE BOOKING
  {
    path: 'select-child',
    loadComponent: () =>
      import('./select-child/select-child')
        .then(m => m.SelectChildComponent)
  },

  // ⭐ APPOINTMENT BOOKING PAGE ⭐    <-- YOU MISSED THIS EARLIER
  {
    path: 'appointment',
    loadComponent: () =>
      import('./appoinment/appoinment')
        .then(m => m.AppointmentComponent)
  },

  {
  path: "child/:childId/milestones",
  loadComponent: () =>
    import("./child-milestones/child-milestones")
      .then(m => m.ChildMilestonesComponent)
},

{
  path: 'child/:childId/vaccinations',
  loadComponent: () =>
    import('./child-vaccinations/child-vaccinations')
      .then(m => m.ChildVaccinationsComponent)
}




];
