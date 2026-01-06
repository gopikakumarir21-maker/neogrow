import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-admin-appointments',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="min-h-screen bg-gray-50">
      <div class="flex">
        <!-- SIDEBAR -->
        <aside class="w-64 bg-white border-r border-gray-200 flex flex-col shadow-sm">
          <!-- Sidebar Header -->
          <div class="p-6 border-b border-gray-100">
            <div class="flex items-center gap-3 mb-8">
              <div class="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-500 rounded-lg flex items-center justify-center">
                <span class="material-icons text-white text-xl">admin_panel_settings</span>
              </div>
              <h2 class="text-lg font-semibold text-gray-800">Admin Panel</h2>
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
              <li class="flex items-center gap-3 p-3 rounded-lg text-gray-600 hover:bg-gray-100 hover:text-blue-600 cursor-pointer transition-colors"
                  (click)="goto('/admin/dashboard')">
                <span class="material-icons text-xl">dashboard</span>
                <span class="text-sm flex-1">Dashboard</span>
              </li>
              
              <li class="flex items-center gap-3 p-3 rounded-lg text-gray-600 hover:bg-gray-100 hover:text-blue-600 cursor-pointer transition-colors"
                  (click)="goto('/admin/doctors')">
                <span class="material-icons text-xl">medical_services</span>
                <span class="text-sm flex-1">Doctors</span>
              </li>
              
              <li class="flex items-center gap-3 p-3 rounded-lg text-gray-600 hover:bg-gray-100 hover:text-blue-600 cursor-pointer transition-colors"
                  (click)="goto('/admin/parents')">
                <span class="material-icons text-xl">family_restroom</span>
                <span class="text-sm flex-1">Parents</span>
              </li>
              
              <li class="flex items-center gap-3 p-3 rounded-lg text-gray-600 hover:bg-gray-100 hover:text-blue-600 cursor-pointer transition-colors"
                  (click)="goto('/admin/children')">
                <span class="material-icons text-xl">child_care</span>
                <span class="text-sm flex-1">Children</span>
              </li>
              
              <li class="flex items-center gap-3 p-3 rounded-lg bg-blue-50 text-blue-600 cursor-pointer font-medium relative">
                <span class="material-icons text-xl">event</span>
                <span class="text-sm flex-1">Appointments</span>
                <div class="absolute left-0 top-1/2 transform -translate-y-1/2 w-1 h-5 bg-blue-600 rounded-r"></div>
              </li>
              
              <li class="flex items-center gap-3 p-3 rounded-lg text-gray-600 hover:bg-gray-100 hover:text-blue-600 cursor-pointer transition-colors"
                  (click)="goto('/admin/register-doctor')">
                <span class="material-icons text-xl">person_add</span>
                <span class="text-sm flex-1">Register Doctor</span>
              </li>
              
              <li class="flex items-center gap-3 p-3 rounded-lg text-gray-600 hover:bg-gray-100 hover:text-blue-600 cursor-pointer transition-colors"
                  (click)="goto('/admin/notifications')">
                <span class="material-icons text-xl">notifications</span>
                <span class="text-sm flex-1">Notifications</span>
                <span class="w-2 h-2 bg-red-500 rounded-full"></span>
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
              <div>
                <div class="flex items-center gap-2">
                  <span class="material-icons text-gray-600 text-lg">event</span>
                  <h1 class="text-2xl font-bold text-gray-800">Appointment Management</h1>
                </div>
                <p class="text-gray-600 mt-1">View and manage all appointments</p>
              </div>
              <div class="flex items-center gap-4">
                <div class="relative w-64">
                  <span class="material-icons absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg">search</span>
                  <input type="text" 
                         [(ngModel)]="searchQuery"
                         (ngModelChange)="filterAppointments()"
                         class="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-300 rounded-lg text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                         placeholder="Search appointments...">
                </div>
                <div class="flex items-center gap-2 text-sm text-gray-600">
                  <span class="material-icons text-gray-500 text-base">calendar_today</span>
                  <span>{{ currentDate | date:'MMM d, yyyy' }}</span>
                </div>
              </div>
            </div>
          </header>

          <!-- STATS CARDS -->
          <section class="px-8 pt-6">
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
              <!-- Total Appointments Card -->
              <div class="bg-white rounded-xl border border-gray-200 p-5 flex items-center gap-4 hover:border-blue-400 transition-colors shadow-sm">
                <div class="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600">
                  <span class="material-icons text-2xl">event</span>
                </div>
                <div class="flex-1">
                  <p class="text-sm text-gray-600 mb-1">Total Appointments</p>
                  <p class="text-2xl font-bold text-gray-800">{{ appointments.length }}</p>
                  <div class="flex items-center gap-1 text-xs text-green-600 font-medium mt-1">
                    <span class="material-icons text-sm">trending_up</span>
                    <span>+15% this week</span>
                  </div>
                </div>
              </div>
              
              <!-- Today's Appointments Card -->
              <div class="bg-white rounded-xl border border-gray-200 p-5 flex items-center gap-4 hover:border-blue-400 transition-colors shadow-sm">
                <div class="w-14 h-14 bg-green-50 rounded-xl flex items-center justify-center text-green-600">
                  <span class="material-icons text-2xl">today</span>
                </div>
                <div class="flex-1">
                  <p class="text-sm text-gray-600 mb-1">Today's Appointments</p>
                  <p class="text-2xl font-bold text-gray-800">{{ getTodayAppointmentsCount() }}</p>
                  <div class="text-xs text-gray-600 font-medium mt-1">
                    {{ getTodaysPendingCount() }} pending
                  </div>
                </div>
              </div>
              
              <!-- Completed Card -->
              <div class="bg-white rounded-xl border border-gray-200 p-5 flex items-center gap-4 hover:border-blue-400 transition-colors shadow-sm">
                <div class="w-14 h-14 bg-purple-50 rounded-xl flex items-center justify-center text-purple-600">
                  <span class="material-icons text-2xl">check_circle</span>
                </div>
                <div class="flex-1">
                  <p class="text-sm text-gray-600 mb-1">Completed</p>
                  <p class="text-2xl font-bold text-gray-800">{{ getStatusCount('completed') }}</p>
                  <div class="text-xs text-gray-600 font-medium mt-1">
                    {{ getCompletionRate() }}% completion rate
                  </div>
                </div>
              </div>
              
              <!-- Upcoming Card -->
              <div class="bg-white rounded-xl border border-gray-200 p-5 flex items-center gap-4 hover:border-blue-400 transition-colors shadow-sm">
                <div class="w-14 h-14 bg-orange-50 rounded-xl flex items-center justify-center text-orange-600">
                  <span class="material-icons text-2xl">schedule</span>
                </div>
                <div class="flex-1">
                  <p class="text-sm text-gray-600 mb-1">Upcoming</p>
                  <p class="text-2xl font-bold text-gray-800">{{ getUpcomingCount() }}</p>
                  <div class="text-xs text-gray-600 font-medium mt-1">
                    Next 7 days
                  </div>
                </div>
              </div>
            </div>
          </section>

          <!-- MAIN CONTENT AREA -->
          <div class="flex-1 px-8 pb-8 overflow-y-auto">
            <!-- Filters and Actions -->
            <div class="bg-white rounded-xl border border-gray-200 shadow-sm p-6 mb-6">
              <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div class="flex items-center gap-4">
                  <select [(ngModel)]="statusFilter" 
                          (ngModelChange)="filterAppointments()"
                          class="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors bg-white">
                    <option value="">All Status</option>
                    <option value="pending">Pending</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="completed">Completed</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                  
                  <select [(ngModel)]="dateFilter" 
                          (ngModelChange)="filterAppointments()"
                          class="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors bg-white">
                    <option value="">All Dates</option>
                    <option value="today">Today</option>
                    <option value="tomorrow">Tomorrow</option>
                    <option value="thisWeek">This Week</option>
                    <option value="thisMonth">This Month</option>
                  </select>
                </div>
                
                <div class="flex items-center gap-4">
                  <button (click)="loadAppointments()" 
                          class="flex items-center gap-2 px-4 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                    <span class="material-icons">refresh</span>
                    Refresh
                  </button>
                  <button (click)="exportSchedule()" 
                          class="flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                    <span class="material-icons">download</span>
                    Export Schedule
                  </button>
                </div>
              </div>
            </div>

            <!-- Appointments Table -->
            <div class="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
              <!-- Table Header -->
              <div class="px-6 py-5 border-b border-gray-100 flex justify-between items-center">
                <h3 class="text-lg font-semibold text-gray-800">
                  All Appointments
                  <span class="text-sm font-normal text-gray-600 ml-2">({{ filteredAppointments.length }} records)</span>
                </h3>
                <div class="text-sm text-gray-600">
                  Showing {{ filteredAppointments.length }} of {{ appointments.length }} appointments
                </div>
              </div>

              <!-- Loading State -->
              <div *ngIf="loading" class="flex justify-center items-center py-12">
                <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
              </div>

              <!-- Appointments Table -->
              <div *ngIf="!loading" class="overflow-x-auto">
                <table class="w-full">
                  <thead class="bg-gray-50">
                    <tr>
                      <th class="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Appointment Details</th>
                      <th class="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Child & Parent</th>
                      <th class="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Doctor Info</th>
                      <th class="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date & Time</th>
                      <th class="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                      <th class="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-gray-100">
                    <tr *ngFor="let a of filteredAppointments" 
                        class="hover:bg-gray-50 transition-colors">
                      <!-- Appointment Details -->
                      <td class="px-6 py-4">
                        <div class="flex items-center gap-3">
                          <div class="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center">
                            <span class="material-icons text-white text-lg">event</span>
                          </div>
                          <div class="flex flex-col">
                            <span class="text-sm font-semibold text-gray-800">Appointment #{{ a?._id?.substring(0, 8) || 'N/A' }}</span>
                            <span class="text-xs text-gray-500">{{ getAppointmentType(a) }}</span>
                          </div>
                        </div>
                      </td>

                      <!-- Child & Parent Info -->
                      <td class="px-6 py-4">
                        <div class="space-y-3">
                          <div class="flex items-center gap-2">
                            <div class="w-8 h-8 bg-pink-100 rounded-full flex items-center justify-center">
                              <span class="text-pink-600 font-semibold text-xs">{{ getChildInitials(a?.child?.name) }}</span>
                            </div>
                            <div>
                              <p class="text-sm font-medium text-gray-800">{{ a?.child?.name || 'N/A' }}</p>
                              <p class="text-xs text-gray-500">Child</p>
                            </div>
                          </div>
                          <div class="flex items-center gap-2">
                            <div class="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                              <span class="text-blue-600 font-semibold text-xs">{{ getParentInitials(a?.parent?.name) }}</span>
                            </div>
                            <div>
                              <p class="text-sm font-medium text-gray-800">{{ a?.parent?.name || 'N/A' }}</p>
                              <p class="text-xs text-gray-500">Parent</p>
                            </div>
                          </div>
                        </div>
                      </td>

                      <!-- Doctor Info -->
                      <td class="px-6 py-4">
                        <div class="flex items-center gap-3">
                          <div class="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                            <span class="text-green-600 font-semibold text-sm">{{ getDoctorInitials(a?.doctor?.name) }}</span>
                          </div>
                          <div class="flex flex-col">
                            <span class="text-sm font-medium text-gray-800">{{ a?.doctor?.name || 'N/A' }}</span>
                            <div class="flex items-center gap-1 mt-1">
                              <span class="inline-flex px-2 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                {{ a?.doctor?.specialization || 'General' }}
                              </span>
                            </div>
                          </div>
                        </div>
                      </td>

                      <!-- Date & Time -->
                      <td class="px-6 py-4">
                        <div class="space-y-2">
                          <div class="flex items-center gap-2">
                            <span class="material-icons text-gray-400 text-sm">calendar_today</span>
                            <span class="text-sm font-medium text-gray-800">
                              {{ (a?.date | date:'MMM d, yyyy') || 'N/A' }}
                            </span>
                          </div>
                          <div class="flex items-center gap-2">
                            <span class="material-icons text-gray-400 text-sm">schedule</span>
                            <span class="text-sm text-gray-600">
                              {{ (a?.date | date:'h:mm a') || 'N/A' }}
                            </span>
                          </div>
                          <div class="text-xs text-gray-500 mt-1">
                            {{ getTimeRemaining(a?.date) }}
                          </div>
                        </div>
                      </td>

                      <!-- Status -->
                      <td class="px-6 py-4">
                        <span [class]="getStatusBadgeClasses(a?.status)" 
                              class="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium">
                          <span class="material-icons text-sm">{{ getStatusIcon(a?.status) }}</span>
                          {{ getStatusText(a?.status) }}
                        </span>
                      </td>

                      <!-- Actions -->
                      <td class="px-6 py-4">
                        <div class="flex items-center gap-2">
                          <button (click)="viewAppointment(a._id)"
                                  class="flex items-center gap-1 px-3 py-1.5 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors text-sm">
                            <span class="material-icons text-sm">visibility</span>
                            View
                          </button>
                          <button *ngIf="a.status === 'pending'" 
                                  (click)="confirmAppointment(a._id)"
                                  class="flex items-center gap-1 px-3 py-1.5 border border-green-600 text-green-600 rounded-lg hover:bg-green-50 transition-colors text-sm">
                            <span class="material-icons text-sm">check</span>
                            Confirm
                          </button>
                          <button *ngIf="a.status === 'pending' || a.status === 'confirmed'" 
                                  (click)="cancelAppointment(a._id)"
                                  class="flex items-center gap-1 px-3 py-1.5 border border-red-600 text-red-600 rounded-lg hover:bg-red-50 transition-colors text-sm">
                            <span class="material-icons text-sm">close</span>
                            Cancel
                          </button>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>

                <!-- Empty State -->
                <div *ngIf="filteredAppointments.length === 0" class="text-center py-12">
                  <span class="material-icons text-gray-300 text-5xl mb-4">event</span>
                  <p class="text-gray-500">No appointments found</p>
                  <p *ngIf="searchQuery" class="text-sm text-gray-400 mt-1">
                    No results for "{{ searchQuery }}"
                  </p>
                  <button (click)="clearFilters()" 
                          class="mt-4 px-4 py-2 text-blue-600 hover:text-blue-800 transition-colors">
                    Clear filters
                  </button>
                </div>
              </div>

              <!-- Table Footer -->
              <div *ngIf="filteredAppointments.length > 0" 
                   class="px-6 py-4 border-t border-gray-100 flex justify-between items-center">
                <div class="text-sm text-gray-600">
                  Total Records: {{ filteredAppointments.length }}
                </div>
                <div class="flex items-center gap-2">
                  <button [disabled]="currentPage === 1"
                          (click)="prevPage()"
                          class="px-3 py-1.5 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors">
                    Previous
                  </button>
                  <span class="text-sm text-gray-600">Page {{ currentPage }}</span>
                  <button [disabled]="currentPage * itemsPerPage >= filteredAppointments.length"
                          (click)="nextPage()"
                          class="px-3 py-1.5 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors">
                    Next
                  </button>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  `,
  styles: [`
    @import url('https://fonts.googleapis.com/icon?family=Material+Icons');
    
    /* Spinner animation */
    @keyframes spin {
      to { transform: rotate(360deg); }
    }
    .animate-spin {
      animation: spin 1s linear infinite;
    }
    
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
export class AdminAppointmentsComponent implements OnInit {
  appointments: any[] = [];
  filteredAppointments: any[] = [];
  loading = false;
  
  // Filters
  searchQuery = '';
  statusFilter = '';
  dateFilter = '';
  currentDate = new Date();
  
  // Pagination
  currentPage = 1;
  itemsPerPage = 10;

  constructor(private http: HttpClient, private router: Router) {}

  ngOnInit() {
    this.loadAppointments();
  }

  loadAppointments() {
    this.loading = true;
    this.http.get("http://localhost:3007/api/appointment/admin/all")
      .subscribe({
        next: (res: any) => {
          if (res.success) {
            this.appointments = res.appointments || [];
            this.filteredAppointments = [...this.appointments];
            this.sortByDate();
          } else {
            console.error('Failed to load appointments:', res.message);
            this.appointments = [];
            this.filteredAppointments = [];
          }
          this.loading = false;
        },
        error: (error) => {
          console.error('Error loading appointments:', error);
          this.appointments = [];
          this.filteredAppointments = [];
          this.loading = false;
        }
      });
  }

  filterAppointments() {
    let filtered = [...this.appointments];
    
    // Search filter
    if (this.searchQuery) {
      const query = this.searchQuery.toLowerCase();
      filtered = filtered.filter(a => 
        a.parent?.name?.toLowerCase().includes(query) ||
        a.child?.name?.toLowerCase().includes(query) ||
        a.doctor?.name?.toLowerCase().includes(query)
      );
    }
    
    // Status filter
    if (this.statusFilter) {
      filtered = filtered.filter(a => 
        a.status === this.statusFilter
      );
    }
    
    // Date filter
    if (this.dateFilter) {
      const today = new Date();
      filtered = filtered.filter(a => {
        const appointmentDate = new Date(a.date);
        switch(this.dateFilter) {
          case 'today':
            return appointmentDate.toDateString() === today.toDateString();
          case 'tomorrow':
            const tomorrow = new Date(today);
            tomorrow.setDate(tomorrow.getDate() + 1);
            return appointmentDate.toDateString() === tomorrow.toDateString();
          case 'thisWeek':
            const endOfWeek = new Date(today);
            endOfWeek.setDate(today.getDate() + 7);
            return appointmentDate >= today && appointmentDate <= endOfWeek;
          case 'thisMonth':
            return appointmentDate.getMonth() === today.getMonth() && 
                   appointmentDate.getFullYear() === today.getFullYear();
          default:
            return true;
        }
      });
    }
    
    this.filteredAppointments = filtered;
    this.currentPage = 1;
  }

  sortByDate() {
    this.filteredAppointments.sort((a, b) => 
      new Date(a.date).getTime() - new Date(b.date).getTime()
    );
  }

  clearFilters() {
    this.searchQuery = '';
    this.statusFilter = '';
    this.dateFilter = '';
    this.filteredAppointments = [...this.appointments];
    this.sortByDate();
    this.currentPage = 1;
  }

  // Helper methods
  getChildInitials(name: string | undefined): string {
    if (!name || name.trim() === '') return 'C';
    const parts = name.split(' ');
    if (parts.length >= 2) {
      return (parts[0].charAt(0) + parts[1].charAt(0)).toUpperCase();
    }
    return name.charAt(0).toUpperCase();
  }

  getParentInitials(name: string | undefined): string {
    if (!name || name.trim() === '') return 'P';
    const parts = name.split(' ');
    if (parts.length >= 2) {
      return (parts[0].charAt(0) + parts[1].charAt(0)).toUpperCase();
    }
    return name.charAt(0).toUpperCase();
  }

  getDoctorInitials(name: string | undefined): string {
    if (!name || name.trim() === '') return 'D';
    const parts = name.split(' ');
    if (parts.length >= 2) {
      return (parts[0].charAt(0) + parts[1].charAt(0)).toUpperCase();
    }
    return name.charAt(0).toUpperCase();
  }

  getAppointmentType(appointment: any): string {
    if (!appointment) return 'Regular Checkup';
    // You can add logic here to determine appointment type
    return 'Regular Checkup';
  }

  getStatusIcon(status: string | undefined): string {
    if (!status) return 'schedule';
    switch(status.toLowerCase()) {
      case 'pending': return 'schedule';
      case 'confirmed': return 'check_circle';
      case 'completed': return 'done_all';
      case 'cancelled': return 'cancel';
      default: return 'schedule';
    }
  }

  getStatusText(status: string | undefined): string {
    if (!status) return 'Pending';
    return status.charAt(0).toUpperCase() + status.slice(1);
  }

  getStatusBadgeClasses(status: string | undefined): string {
    if (!status) return 'bg-yellow-100 text-yellow-800';
    switch(status.toLowerCase()) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'confirmed': return 'bg-blue-100 text-blue-800';
      case 'completed': return 'bg-green-100 text-green-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  }

  getTimeRemaining(dateString: string | undefined): string {
    if (!dateString) return 'Date not set';
    
    const appointmentDate = new Date(dateString);
    const now = new Date();
    const diffInHours = (appointmentDate.getTime() - now.getTime()) / (1000 * 60 * 60);
    
    if (diffInHours < 0) return 'Past appointment';
    if (diffInHours < 1) return 'Within 1 hour';
    if (diffInHours < 24) return 'Today';
    if (diffInHours < 48) return 'Tomorrow';
    return `In ${Math.floor(diffInHours / 24)} days`;
  }

  // Statistics methods
  getTodayAppointmentsCount(): number {
    const today = new Date().toDateString();
    return this.appointments.filter(a => 
      new Date(a.date).toDateString() === today
    ).length;
  }

  getTodaysPendingCount(): number {
    const today = new Date().toDateString();
    return this.appointments.filter(a => 
      new Date(a.date).toDateString() === today && a.status === 'pending'
    ).length;
  }

  getStatusCount(status: string): number {
    return this.appointments.filter(a => a.status === status).length;
  }

  getCompletionRate(): number {
    if (this.appointments.length === 0) return 0;
    const completed = this.getStatusCount('completed');
    return Math.round((completed / this.appointments.length) * 100);
  }

  getUpcomingCount(): number {
    const now = new Date();
    const nextWeek = new Date(now);
    nextWeek.setDate(now.getDate() + 7);
    
    return this.appointments.filter(a => {
      const appointmentDate = new Date(a.date);
      return appointmentDate > now && appointmentDate <= nextWeek;
    }).length;
  }

  // Action methods
  viewAppointment(id: string) {
    this.router.navigate(['/admin/appointment', id]);
  }

  confirmAppointment(id: string) {
    if (confirm('Are you sure you want to confirm this appointment?')) {
      this.http.put(`http://localhost:3007/api/appointment/${id}/confirm`, {})
        .subscribe({
          next: (res: any) => {
            if (res.success) {
              alert('Appointment confirmed successfully!');
              this.loadAppointments();
            }
          },
          error: (error) => {
            alert('Failed to confirm appointment');
            console.error('Error confirming appointment:', error);
          }
        });
    }
  }

  cancelAppointment(id: string) {
    if (confirm('Are you sure you want to cancel this appointment?')) {
      this.http.put(`http://localhost:3007/api/appointment/${id}/cancel`, {})
        .subscribe({
          next: (res: any) => {
            if (res.success) {
              alert('Appointment cancelled successfully!');
              this.loadAppointments();
            }
          },
          error: (error) => {
            alert('Failed to cancel appointment');
            console.error('Error cancelling appointment:', error);
          }
        });
    }
  }

  exportSchedule() {
    alert('Export schedule functionality to be implemented');
  }

  goto(path: string) {
    this.router.navigate([path]);
  }

  logout() {
    localStorage.removeItem("token");
    this.router.navigate(['/auth/login']);
  }

  // Pagination methods
  prevPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
    }
  }

  nextPage() {
    if (this.currentPage * this.itemsPerPage < this.filteredAppointments.length) {
      this.currentPage++;
    }
  }
}