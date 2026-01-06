import { Component, OnInit, Inject } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { PLATFORM_ID } from '@angular/core';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="flex h-screen bg-gray-50">
      <!-- SIDEBAR -->
      <aside class="w-64 bg-white border-r border-gray-200 flex flex-col shadow-sm">
        <!-- Sidebar Header -->
        <div class="p-6 border-b border-gray-100">
          <div class="flex items-center gap-3 mb-8">
            <div class="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-500 rounded-lg flex items-center justify-center">
              <span class="material-icons text-white text-xl">admin_panel_settings</span>
            </div>
            <h2 class="text-lg font-semibold text-gray-800">Admin Dashboard</h2>
          </div>
          
          <div class="flex items-center gap-3 p-3 bg-blue-50 rounded-lg border border-blue-100">
            <div class="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-semibold text-base">
              A
            </div>
            <div class="flex flex-col">
              <span class="text-sm font-semibold text-gray-800">Admin User</span>
              <span class="text-xs text-gray-600">Administrator</span>
            </div>
          </div>
        </div>

        <!-- Navigation Menu -->
        <nav class="flex-1 p-4">
          <ul class="space-y-1">
            <li class="flex items-center gap-3 p-3 rounded-lg bg-blue-50 text-blue-600 cursor-pointer font-medium relative">
              <span class="material-icons text-xl">dashboard</span>
              <span class="text-sm flex-1">Dashboard</span>
              <div class="absolute left-0 top-1/2 transform -translate-y-1/2 w-1 h-5 bg-blue-600 rounded-r"></div>
            </li>
            
            <li class="flex items-center gap-3 p-3 rounded-lg text-gray-600 hover:bg-gray-100 hover:text-blue-600 cursor-pointer transition-colors"
                (click)="gotoDoctors()">
              <span class="material-icons text-xl">medical_services</span>
              <span class="text-sm flex-1">Doctors</span>
              <span *ngIf="counts.doctors > 0" class="bg-blue-600 text-white text-xs font-semibold px-2 py-0.5 rounded-full min-w-5 text-center">
                {{counts.doctors}}
              </span>
            </li>
            
            <li class="flex items-center gap-3 p-3 rounded-lg text-gray-600 hover:bg-gray-100 hover:text-blue-600 cursor-pointer transition-colors"
                (click)="gotoParents()">
              <span class="material-icons text-xl">family_restroom</span>
              <span class="text-sm flex-1">Parents</span>
              <span *ngIf="counts.parents > 0" class="bg-blue-600 text-white text-xs font-semibold px-2 py-0.5 rounded-full min-w-5 text-center">
                {{counts.parents}}
              </span>
            </li>
            
            <li class="flex items-center gap-3 p-3 rounded-lg text-gray-600 hover:bg-gray-100 hover:text-blue-600 cursor-pointer transition-colors"
                (click)="gotoChildren()">
              <span class="material-icons text-xl">child_care</span>
              <span class="text-sm flex-1">Children</span>
            </li>
            
            <li class="flex items-center gap-3 p-3 rounded-lg text-gray-600 hover:bg-gray-100 hover:text-blue-600 cursor-pointer transition-colors"
                (click)="gotoAppointments()">
              <span class="material-icons text-xl">event</span>
              <span class="text-sm flex-1">Appointments</span>
            </li>
            
            <li class="flex items-center gap-3 p-3 rounded-lg text-gray-600 hover:bg-gray-100 hover:text-blue-600 cursor-pointer transition-colors"
                (click)="gotoRegisterDoctor()">
              <span class="material-icons text-xl">person_add</span>
              <span class="text-sm flex-1">Register Doctor</span>
            </li>
            
            <li class="flex items-center gap-3 p-3 rounded-lg text-gray-600 hover:bg-gray-100 hover:text-blue-600 cursor-pointer transition-colors"
                (click)="gotoNotifications()">
              <span class="material-icons text-xl">notifications</span>
              <span class="text-sm flex-1">Notifications</span>
              <span *ngIf="unreadNotifications > 0" class="w-2 h-2 bg-red-500 rounded-full"></span>
            </li>
            
            <div class="h-5"></div>
            
            <li class="flex items-center gap-3 p-3 rounded-lg text-red-600 hover:bg-red-50 hover:text-red-700 cursor-pointer transition-colors mt-4"
                (click)="logout()">
              <span class="material-icons text-xl">logout</span>
              <span class="text-sm flex-1">Logout</span>
            </li>
          </ul>
        </nav>
        
        <!-- Sidebar Footer -->
        <div class="p-4 border-t border-gray-100 bg-gray-50">
          <div class="flex items-center gap-2 mb-2">
            <span class="w-2 h-2 bg-green-500 rounded-full"></span>
            <span class="text-xs text-gray-600">System Online</span>
          </div>
          <div class="text-right">
            <span class="text-xs text-gray-500">v2.1.0</span>
          </div>
        </div>
      </aside>

      <!-- MAIN CONTENT -->
      <main class="flex-1 flex flex-col overflow-hidden">
        <!-- HEADER -->
        <header class="bg-white border-b border-gray-200 px-8 py-4">
          <div class="flex justify-between items-center">
            <div class="flex items-center gap-2">
              <span class="material-icons text-gray-600 text-lg">home</span>
              <span class="text-sm text-gray-600 font-medium">Dashboard</span>
            </div>
            <div class="flex items-center gap-6">
              <div class="relative w-72">
                <span class="material-icons absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg">search</span>
                <input type="text" 
                       class="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-300 rounded-lg text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                       placeholder="Search users...">
              </div>
              <div class="flex items-center gap-2 text-sm text-gray-600">
                <span class="material-icons text-gray-500 text-base">calendar_today</span>
                <span>{{ currentDate | date:'MMM d, yyyy' }}</span>
              </div>
            </div>
          </div>
        </header>

        <!-- STATS SUMMARY -->
        <section class="px-8 pt-6">
          <h2 class="text-2xl font-semibold text-gray-800 mb-5">Overview</h2>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
            <!-- Parents Card -->
            <div class="bg-white rounded-xl border border-gray-200 p-5 flex items-center gap-4 hover:border-blue-400 transition-colors shadow-sm">
              <div class="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600">
                <span class="material-icons text-2xl">groups</span>
              </div>
              <div class="flex-1">
                <p class="text-sm text-gray-600 mb-1">Total Parents</p>
                <p class="text-2xl font-bold text-gray-800">{{ counts.parents }}</p>
                <div class="flex items-center gap-1 text-xs text-green-600 font-medium mt-1">
                  <span class="material-icons text-sm">trending_up</span>
                  <span>+12%</span>
                </div>
              </div>
            </div>
            
            <!-- Doctors Card -->
            <div class="bg-white rounded-xl border border-gray-200 p-5 flex items-center gap-4 hover:border-blue-400 transition-colors shadow-sm">
              <div class="w-14 h-14 bg-green-50 rounded-xl flex items-center justify-center text-green-600">
                <span class="material-icons text-2xl">local_hospital</span>
              </div>
              <div class="flex-1">
                <p class="text-sm text-gray-600 mb-1">Total Doctors</p>
                <p class="text-2xl font-bold text-gray-800">{{ counts.doctors }}</p>
                <div class="flex items-center gap-1 text-xs text-green-600 font-medium mt-1">
                  <span class="material-icons text-sm">trending_up</span>
                  <span>+5%</span>
                </div>
              </div>
            </div>
            
            <!-- Admins Card -->
            <div class="bg-white rounded-xl border border-gray-200 p-5 flex items-center gap-4 hover:border-blue-400 transition-colors shadow-sm">
              <div class="w-14 h-14 bg-purple-50 rounded-xl flex items-center justify-center text-purple-600">
                <span class="material-icons text-2xl">security</span>
              </div>
              <div class="flex-1">
                <p class="text-sm text-gray-600 mb-1">Total Admins</p>
                <p class="text-2xl font-bold text-gray-800">{{ counts.admins }}</p>
                <div class="text-xs text-gray-600 font-medium mt-1">Active</div>
              </div>
            </div>
            
            <!-- Total Users Card -->
            <div class="bg-white rounded-xl border border-gray-200 p-5 flex items-center gap-4 hover:border-blue-400 transition-colors shadow-sm">
              <div class="w-14 h-14 bg-orange-50 rounded-xl flex items-center justify-center text-orange-600">
                <span class="material-icons text-2xl">people</span>
              </div>
              <div class="flex-1">
                <p class="text-sm text-gray-600 mb-1">Total Users</p>
                <p class="text-2xl font-bold text-gray-800">{{ counts.parents + counts.doctors + counts.admins }}</p>
                <div class="text-xs text-gray-600 font-medium mt-1">All Users</div>
              </div>
            </div>
          </div>
        </section>

        <!-- MAIN CONTENT AREA -->
        <div class="flex-1 px-8 pb-8 overflow-y-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
          <!-- USERS TABLE (2/3 width) -->
          <div class="lg:col-span-2 bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            <div class="px-6 py-5 border-b border-gray-100 flex justify-between items-center">
              <h3 class="text-lg font-semibold text-gray-800">User Management</h3>
              <button class="flex items-center gap-2 px-4 py-2 border border-blue-600 text-blue-600 rounded-lg text-sm font-medium hover:bg-blue-50 transition-colors"
                      (click)="loadUsers()">
                <span class="material-icons text-lg">refresh</span>
                Refresh
              </button>
            </div>
            <div class="overflow-x-auto">
              <table class="w-full">
                <thead class="bg-gray-50">
                  <tr>
                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-gray-100">
                  <tr *ngFor="let u of users" class="hover:bg-gray-50 transition-colors">
                    <td class="px-6 py-4">
                      <div class="flex items-center gap-3">
                        <div class="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-500 rounded-lg flex items-center justify-center text-white font-semibold text-base">
                          {{ getInitials(u?.name) }}
                        </div>
                        <div class="flex flex-col">
                          <span class="text-sm font-medium text-gray-800">{{ u?.name || 'N/A' }}</span>
                          <span class="text-xs text-gray-500">ID: {{ u?.id || 'N/A' }}</span>
                        </div>
                      </div>
                    </td>
                    <td class="px-6 py-4 text-sm text-gray-600">{{ u?.email || 'N/A' }}</td>
                    <td class="px-6 py-4">
                      <span [class]="getRoleBadgeClasses(u?.userType)" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium">
                        <span class="material-icons text-sm">{{ getRoleIcon(u?.userType) }}</span>
                        {{ u?.userType || 'N/A' }}
                      </span>
                    </td>
                    <td class="px-6 py-4">
                      <span class="inline-flex px-3 py-1.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        Active
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <!-- QUICK ACTIONS & ACTIVITY (1/3 width) -->
          <div class="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            <!-- Quick Actions -->
            <div class="px-6 py-5 border-b border-gray-100">
              <h3 class="text-lg font-semibold text-gray-800 mb-4">Quick Actions</h3>
              <div class="grid grid-cols-2 gap-3">
                <button class="flex flex-col items-center justify-center p-4 bg-gray-50 border border-gray-200 rounded-lg hover:bg-blue-50 hover:border-blue-300 hover:text-blue-600 transition-colors"
                        (click)="gotoRegisterDoctor()">
                  <span class="material-icons text-2xl mb-2">person_add</span>
                  <span class="text-xs font-medium">Add Doctor</span>
                </button>
                
                <button class="flex flex-col items-center justify-center p-4 bg-gray-50 border border-gray-200 rounded-lg hover:bg-blue-50 hover:border-blue-300 hover:text-blue-600 transition-colors"
                        (click)="gotoNotifications()">
                  <span class="material-icons text-2xl mb-2">notifications</span>
                  <span class="text-xs font-medium">Send Notification</span>
                </button>
                
                <button class="flex flex-col items-center justify-center p-4 bg-gray-50 border border-gray-200 rounded-lg hover:bg-blue-50 hover:border-blue-300 hover:text-blue-600 transition-colors">
                  <span class="material-icons text-2xl mb-2">report</span>
                  <span class="text-xs font-medium">Generate Report</span>
                </button>
                
                <button class="flex flex-col items-center justify-center p-4 bg-gray-50 border border-gray-200 rounded-lg hover:bg-blue-50 hover:border-blue-300 hover:text-blue-600 transition-colors">
                  <span class="material-icons text-2xl mb-2">settings</span>
                  <span class="text-xs font-medium">Settings</span>
                </button>
              </div>
            </div>
            
            <!-- Recent Activity -->
            <div class="px-6 py-5">
              <h4 class="text-base font-semibold text-gray-800 mb-4">Recent Activity</h4>
              <div class="space-y-4">
                <div class="flex items-start gap-3">
                  <div class="w-9 h-9 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600 flex-shrink-0">
                    <span class="material-icons text-base">person_add</span>
                  </div>
                  <div class="flex-1">
                    <p class="text-sm text-gray-800 mb-1">New doctor registration completed</p>
                    <span class="text-xs text-gray-500">10 minutes ago</span>
                  </div>
                </div>
                
                <div class="flex items-start gap-3">
                  <div class="w-9 h-9 bg-green-50 rounded-lg flex items-center justify-center text-green-600 flex-shrink-0">
                    <span class="material-icons text-base">event_available</span>
                  </div>
                  <div class="flex-1">
                    <p class="text-sm text-gray-800 mb-1">Appointment scheduled successfully</p>
                    <span class="text-xs text-gray-500">2 hours ago</span>
                  </div>
                </div>
                
                <div class="flex items-start gap-3">
                  <div class="w-9 h-9 bg-purple-50 rounded-lg flex items-center justify-center text-purple-600 flex-shrink-0">
                    <span class="material-icons text-base">security_update</span>
                  </div>
                  <div class="flex-1">
                    <p class="text-sm text-gray-800 mb-1">System security update completed</p>
                    <span class="text-xs text-gray-500">Yesterday</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  `,
  styles: [`
    @import url('https://fonts.googleapis.com/icon?family=Material+Icons');
    
    /* Custom scrollbar */
    ::-webkit-scrollbar {
      width: 6px;
      height: 6px;
    }
    
    ::-webkit-scrollbar-track {
      background: #f1f1f1;
      border-radius: 3px;
    }
    
    ::-webkit-scrollbar-thumb {
      background: #c1c1c1;
      border-radius: 3px;
    }
    
    ::-webkit-scrollbar-thumb:hover {
      background: #a8a8a8;
    }
  `]
})
export class AdminDashboardComponent implements OnInit {
  users: any[] = [];
  counts = {
    parents: 0,
    doctors: 0,
    admins: 0
  };
  unreadNotifications = 3;
  currentDate = new Date();

  constructor(
    private http: HttpClient,
    private router: Router,
    private cdr: ChangeDetectorRef,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit(): void {
    this.loadUsers();
    this.cdr.detectChanges();
  }

  getInitials(name: string | undefined): string {
    if (!name || name.trim() === '') return 'U';
    const parts = name.split(' ');
    if (parts.length >= 2) {
      return (parts[0].charAt(0) + parts[1].charAt(0)).toUpperCase();
    }
    return name.charAt(0).toUpperCase();
  }

  getRoleIcon(userType: string | undefined): string {
    if (!userType) return 'person';
    
    switch(userType.toLowerCase()) {
      case 'admin': return 'security';
      case 'doctor': return 'medical_services';
      case 'parent': return 'family_restroom';
      default: return 'person';
    }
  }

  getRoleBadgeClasses(userType: string | undefined): string {
    if (!userType) return 'bg-gray-100 text-gray-800';
    
    switch(userType.toLowerCase()) {
      case 'admin': return 'bg-purple-100 text-purple-800';
      case 'doctor': return 'bg-green-100 text-green-800';
      case 'parent': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  }

  loadUsers() {
    this.http.get("http://localhost:3007/api/auth/all-users")
      .subscribe({
        next: (res: any) => {
          if (res.success) {
            this.users = res.users || [];
            this.counts = res.counts || {
              parents: 0,
              doctors: 0,
              admins: 0
            };
            this.cdr.detectChanges();
          } else {
            console.error('Failed to load users:', res.message);
            this.users = [];
          }
        },
        error: (error) => {
          console.error('Error loading users:', error);
          this.users = [];
          this.cdr.detectChanges();
        }
      });
  }

  gotoDoctors() {
    this.router.navigate(['/admin/doctors']);
  }

  gotoParents() {
    this.router.navigate(['/admin/parent-list']);
  }

  gotoChildren() {
    this.router.navigate(['/admin/children']);
  }

  gotoAppointments() {
    this.router.navigate(['/admin/appointments']);
  }

  gotoRegisterDoctor() {
    this.router.navigate(['/admin/register-doctor']);
  }

  gotoNotifications() {
    this.router.navigate(['/admin/notifications']);
  }

  logout() {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem('token');
    }
    this.http.post("http://localhost:3007/api/auth/logout", {})
      .subscribe(() => {
        this.router.navigate(['/auth/login']);
      });
  }
}