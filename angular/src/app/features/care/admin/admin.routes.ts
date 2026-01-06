import { Routes } from '@angular/router';

export const adminRoutes: Routes = [

  // ⭐ Admin Dashboard
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./admin-dashboard/admin-dashboard')
        .then(m => m.AdminDashboardComponent)
  },

  // ⭐ Parent List
  {
    path: 'parents',
    loadComponent: () =>
      import('./parent-list/parent-list')
        .then(m => m.ParentListComponent)
  },

  // ⭐ Doctor List
  {
    path: 'doctors',
    loadComponent: () =>
      import('./doctor-list/doctor-list')
        .then(m => m.DoctorListComponent)
  },

  // ⭐ Register Doctor
  {
    path: 'register-doctor',
    loadComponent: () =>
      import('../auth/register-doctor/register-doctor')
        .then(m => m.RegisterDoctorComponent)
  },

  {
  path: 'doctors',
  loadComponent: () => 
    import('./doctor-list/doctor-list')
      .then(m => m.DoctorListComponent)
},

{
  path: 'notifications',
  loadComponent: () =>
    import('./notifications/notifications')
      .then(m => m.AdminNotificationsComponent)
},

{
  path: 'children',
  loadComponent: () =>
    import('./admin-children/admin-children').then(m => m.AdminChildrenComponent)
},

{
  path: 'appointments',
  loadComponent: () =>
    import('./admin-appoinment/admin-appoinment').then(m => m.AdminAppointmentsComponent)
}


];

