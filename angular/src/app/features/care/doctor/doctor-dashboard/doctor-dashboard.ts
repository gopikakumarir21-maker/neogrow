import {
  Component,
  OnInit,
  Inject,
  PLATFORM_ID,
  ChangeDetectorRef,
} from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-doctor-dashboard',
  standalone: true,
  imports: [CommonModule, HttpClientModule, RouterModule],
  template: `
    <div *ngIf="doctor" class="min-h-screen bg-gray-50">
      <!-- Professional Header -->
      <header class="bg-white border-b border-gray-200 px-8 h-16 flex items-center justify-between sticky top-0 z-50 shadow-sm">
        <div class="flex items-center gap-12">
          <!-- Brand -->
          <div class="flex items-center gap-3">
            <div class="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg p-2">
              <svg class="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2L2 7L12 12L22 7L12 2Z"/>
                <path d="M2 17L12 22L22 17" stroke="white" stroke-width="2"/>
                <path d="M2 12L12 17L22 12" stroke="white" stroke-width="2"/>
              </svg>
            </div>
            <h1 class="text-2xl font-bold text-gray-800">Neo<span class="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Grow</span></h1>
          </div>
          
          <!-- Navigation -->
          <nav class="flex gap-1">
            <a routerLink="/doctor/dashboard" 
               class="flex items-center gap-2 px-5 py-2 text-blue-600 bg-blue-50 rounded-lg font-medium">
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z"/>
              </svg>
              <span>Dashboard</span>
            </a>
            <a routerLink="/doctor/vaccinations" 
               class="flex items-center gap-2 px-5 py-2 text-gray-600 hover:text-blue-600 hover:bg-gray-50 rounded-lg font-medium transition-colors">
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17 3.34a10 10 0 1 1 -14.995 8.984L2 12l.005-.324A10 10 0 0 1 17 3.34z"/>
              </svg>
              <span>Vaccinations</span>
            </a>
            <a routerLink="/doctor/children" 
               class="flex items-center gap-2 px-5 py-2 text-gray-600 hover:text-blue-600 hover:bg-gray-50 rounded-lg font-medium transition-colors">
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 4.5c1.5 0 3 1.5 3 3v1.5h-6v-1.5c0-1.5 1.5-3 3-3z"/>
                <path d="M19 13v-2a2 2 0 0 0-2-2h-10a2 2 0 0 0-2 2v2h14z"/>
                <path d="M19 14h-14v3a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-3z"/>
              </svg>
              <span>Children</span>
            </a>
          </nav>
        </div>

        <!-- Doctor Profile -->
        <div class="flex items-center gap-4">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white font-semibold">
              DR
            </div>
            <div class="text-right">
              <p class="font-semibold text-gray-800">Dr. {{ doctor.name }}</p>
              <p class="text-sm text-gray-500">{{ doctor.specialization }}</p>
            </div>
          </div>
          <button (click)="logout()" 
                  class="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M10 9h8V5h-8V1l-8 8 8 8v-4zm-6 7h3v-2H4V6h3V4H4c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2z"/>
            </svg>
          </button>
        </div>
      </header>

      <!-- Main Content -->
      <main class="p-8">
        <!-- Welcome Section -->
        <div class="flex justify-between items-start mb-8">
          <div>
            <h1 class="text-3xl font-bold text-gray-900 mb-2">
              Welcome back, <span class="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Dr. {{ doctor.name }}</span>
            </h1>
            <p class="text-gray-600">Monitor appointments, track vaccinations, and manage children's health records</p>
          </div>
          <div class="px-4 py-2 bg-white border border-gray-200 rounded-lg">
            <p class="text-gray-700 font-medium">{{ currentDate | date:'fullDate' }}</p>
          </div>
        </div>

        <!-- Stats Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <!-- Total Appointments -->
          <div class="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            <div class="flex items-start justify-between">
              <div>
                <p class="text-gray-500 text-sm font-medium mb-1">Total Appointments</p>
                <p class="text-3xl font-bold text-gray-900">{{ appointments?.length || 0 }}</p>
              </div>
              <div class="p-3 bg-blue-50 rounded-lg">
                <svg class="w-6 h-6 text-blue-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/>
                </svg>
              </div>
            </div>
          </div>

          <!-- Pending Actions -->
          <div class="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            <div class="flex items-start justify-between">
              <div>
                <p class="text-gray-500 text-sm font-medium mb-1">Pending Actions</p>
                <p class="text-3xl font-bold text-gray-900">{{ pendingCount || 0 }}</p>
              </div>
              <div class="p-3 bg-amber-50 rounded-lg">
                <svg class="w-6 h-6 text-amber-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 008 11a4 4 0 118 0c0 1.017-.07 2.019-.203 3m-2.118 6.844A21.88 21.88 0 0015.171 17m3.839 1.132c.645-2.266.99-4.659.99-7.132A8 8 0 008 4.07M3 15.364c.64-1.319 1-2.8 1-4.364 0-1.457.39-2.823 1.07-4"/>
                </svg>
              </div>
            </div>
          </div>

          <!-- Active Children -->
          <div class="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            <div class="flex items-start justify-between">
              <div>
                <p class="text-gray-500 text-sm font-medium mb-1">Active Children</p>
                <p class="text-3xl font-bold text-gray-900">{{ childrenCount || 0 }}</p>
              </div>
              <div class="p-3 bg-red-50 rounded-lg">
                <svg class="w-6 h-6 text-red-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
                </svg>
              </div>
            </div>
          </div>

          <!-- Completed Today -->
          <div class="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            <div class="flex items-start justify-between">
              <div>
                <p class="text-gray-500 text-sm font-medium mb-1">Completed Today</p>
                <p class="text-3xl font-bold text-gray-900">{{ completedToday || 0 }}</p>
              </div>
              <div class="p-3 bg-green-50 rounded-lg">
                <svg class="w-6 h-6 text-green-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
              </div>
            </div>
          </div>
        </div>

        <!-- Doctor Info Card -->
        <div class="bg-white rounded-xl border border-gray-200 p-6 mb-8 shadow-sm">
          <div class="flex items-center justify-between mb-6">
            <h2 class="text-xl font-bold text-gray-900">Professional Information</h2>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <p class="text-sm text-gray-500 mb-1">Hospital</p>
              <p class="font-medium text-gray-900">{{ doctor.hospital }}</p>
            </div>
            <div>
              <p class="text-sm text-gray-500 mb-1">Specialization</p>
              <p class="font-medium text-gray-900">{{ doctor.specialization }}</p>
            </div>
            <div>
              <p class="text-sm text-gray-500 mb-1">Email</p>
              <p class="font-medium text-gray-900">{{ doctor.email }}</p>
            </div>
            <div>
              <p class="text-sm text-gray-500 mb-1">Doctor ID</p>
              <p class="font-medium text-gray-900">#{{ doctor._id?.slice(-8) }}</p>
            </div>
          </div>
        </div>

        <!-- Appointments Section -->
        <div class="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <div class="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
            <h2 class="text-xl font-bold text-gray-900">📅 Recent Appointments</h2>
            <div class="flex gap-2">
              <button class="px-4 py-2 bg-blue-50 text-blue-600 font-medium rounded-lg text-sm">All</button>
              <button class="px-4 py-2 text-gray-600 hover:bg-gray-50 font-medium rounded-lg text-sm">Pending</button>
              <button class="px-4 py-2 text-gray-600 hover:bg-gray-50 font-medium rounded-lg text-sm">Approved</button>
            </div>
          </div>

          <!-- Loading State -->
          <div *ngIf="appointments === null" class="p-12 text-center">
            <div class="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mb-4"></div>
            <p class="text-gray-600">Loading appointments...</p>
          </div>

          <!-- Empty State -->
          <div *ngIf="appointments?.length === 0" class="p-12 text-center">
            <svg class="w-12 h-12 text-gray-400 mx-auto mb-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M19 11H5V8H3v8h2v-3h14v3h2V8h-2v3zm-8 8a2 2 0 01-2-2h4a2 2 0 01-2 2z"/>
            </svg>
            <p class="text-gray-900 font-medium mb-1">No appointments scheduled</p>
            <p class="text-gray-500 text-sm">New appointments will appear here</p>
          </div>

          <!-- Appointments Table -->
          <div *ngIf="appointments && appointments.length > 0" class="overflow-x-auto">
            <table class="w-full">
              <thead class="bg-gray-50">
                <tr>
                  <th class="text-left py-4 px-6 text-sm font-semibold text-gray-700">Patient</th>
                  <th class="text-left py-4 px-6 text-sm font-semibold text-gray-700">Parent</th>
                  <th class="text-left py-4 px-6 text-sm font-semibold text-gray-700">Date & Time</th>
                  <th class="text-left py-4 px-6 text-sm font-semibold text-gray-700">Status</th>
                  <th class="text-left py-4 px-6 text-sm font-semibold text-gray-700">Notes</th>
                  <th class="text-left py-4 px-6 text-sm font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-gray-200">
                <tr *ngFor="let a of appointments" class="hover:bg-gray-50">
                  <td class="py-4 px-6">
                    <div class="flex items-center gap-3">
                      <div class="w-10 h-10 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full flex items-center justify-center text-blue-800 font-semibold">
                        {{ a.child?.name?.charAt(0) || 'C' }}
                      </div>
                      <div>
                        <p class="font-medium text-gray-900">{{ a.child?.name || 'N/A' }}</p>
                        <p class="text-sm text-gray-500">Age: {{ a.child?.age || 'N/A' }}</p>
                      </div>
                    </div>
                  </td>
                  <td class="py-4 px-6">
                    <p class="font-medium text-gray-900">{{ a.parent?.name || 'N/A' }}</p>
                  </td>
                  <td class="py-4 px-6">
                    <p class="font-medium text-gray-900">{{ a.date }}</p>
                    <p class="text-sm text-gray-500">{{ a.time }}</p>
                  </td>
                  <td class="py-4 px-6">
                    <span [class]="getStatusClasses(a.status)" class="px-3 py-1 rounded-full text-xs font-medium">
                      {{ a.status }}
                    </span>
                  </td>
                  <td class="py-4 px-6 max-w-xs">
                    <p class="text-gray-600 truncate">{{ a.notes || 'No notes' }}</p>
                  </td>
                  <td class="py-4 px-6">
                    <div class="flex gap-2">
                      <button *ngIf="a.status === 'pending'"
                              (click)="updateStatus(a._id, 'approved')"
                              class="px-3 py-1.5 bg-green-500 hover:bg-green-600 text-white text-sm font-medium rounded-lg transition-colors">
                        Approve
                      </button>
                      <button *ngIf="a.status === 'pending'"
                              (click)="updateStatus(a._id, 'rejected')"
                              class="px-3 py-1.5 bg-red-500 hover:bg-red-600 text-white text-sm font-medium rounded-lg transition-colors">
                        Reject
                      </button>
    
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  `,
})
export class DoctorDashboardComponent implements OnInit {
  doctor: any = null;
  appointments: any[] | null = null;
  currentDate = new Date();
  pendingCount: number = 0;
  childrenCount: number = 0;
  completedToday: number = 0;

  constructor(
    private http: HttpClient,
    private cdr: ChangeDetectorRef,
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit() {
    if (!isPlatformBrowser(this.platformId)) return;

    const stored = localStorage.getItem("doctorData");
    if (stored) {
      this.doctor = JSON.parse(stored);
      this.doctor._id = this.doctor?._id || this.doctor?.id;
    }

    if (this.doctor?._id) {
      this.loadAppointments();
    }
  }

  loadAppointments() {
    this.appointments = null;

    this.http.get(`http://localhost:3007/api/appointment/doctor/${this.doctor._id}`)
      .subscribe((res: any) => {
        this.appointments = res.success ? res.appointments : [];
        this.calculateStats();
        this.cdr.detectChanges();
      });
  }

  calculateStats() {
    if (!this.appointments) return;
    
    this.pendingCount = this.appointments.filter(a => a.status === 'pending').length;
    this.childrenCount = new Set(this.appointments.map(a => a.child?._id)).size;
    
    const today = new Date().toISOString().split('T')[0];
    this.completedToday = this.appointments.filter(a => 
      a.date === today && (a.status === 'approved' || a.status === 'completed')
    ).length;
  }

  updateStatus(id: string, status: string) {
    this.http.put(`http://localhost:3007/api/appointment/status/${id}`, { status })
      .subscribe((res: any) => {
        if (res.success) {
          alert("Status updated");
          this.loadAppointments();
        }
      });
  }

  openMilestone(childId: string) {
    if (childId) {
      this.router.navigate(['/doctor/milestone', childId]);
    }
  }

  getStatusClasses(status: string): string {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'approved':
        return 'bg-green-100 text-green-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  }

  logout() {
    localStorage.removeItem("doctorData");
    this.router.navigate(['/auth/login']);
  }
}