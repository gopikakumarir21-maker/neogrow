import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-admin-notifications',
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
              
              <li class="flex items-center gap-3 p-3 rounded-lg text-gray-600 hover:bg-gray-100 hover:text-blue-600 cursor-pointer transition-colors"
                  (click)="goto('/admin/appointments')">
                <span class="material-icons text-xl">event</span>
                <span class="text-sm flex-1">Appointments</span>
              </li>
              
              <li class="flex items-center gap-3 p-3 rounded-lg text-gray-600 hover:bg-gray-100 hover:text-blue-600 cursor-pointer transition-colors"
                  (click)="goto('/admin/register-doctor')">
                <span class="material-icons text-xl">person_add</span>
                <span class="text-sm flex-1">Register Doctor</span>
              </li>
              
              <li class="flex items-center gap-3 p-3 rounded-lg bg-blue-50 text-blue-600 cursor-pointer font-medium relative">
                <span class="material-icons text-xl">notifications</span>
                <span class="text-sm flex-1">Notifications</span>
                <div class="absolute left-0 top-1/2 transform -translate-y-1/2 w-1 h-5 bg-blue-600 rounded-r"></div>
                <span *ngIf="unreadCount > 0" class="w-2 h-2 bg-red-500 rounded-full"></span>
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
                  <span class="material-icons text-gray-600 text-lg">notifications</span>
                  <h1 class="text-2xl font-bold text-gray-800">Notification Management</h1>
                </div>
                <p class="text-gray-600 mt-1">View and manage all system notifications</p>
              </div>
              <div class="flex items-center gap-4">
                <button (click)="sendNewNotification()" 
                        class="flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                  <span class="material-icons">add</span>
                  Send New Notification
                </button>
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
              <!-- Total Notifications Card -->
              <div class="bg-white rounded-xl border border-gray-200 p-5 flex items-center gap-4 hover:border-blue-400 transition-colors shadow-sm">
                <div class="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600">
                  <span class="material-icons text-2xl">notifications</span>
                </div>
                <div class="flex-1">
                  <p class="text-sm text-gray-600 mb-1">Total Notifications</p>
                  <p class="text-2xl font-bold text-gray-800">{{ notifications.length }}</p>
                  <div class="flex items-center gap-1 text-xs text-green-600 font-medium mt-1">
                    <span class="material-icons text-sm">trending_up</span>
                    <span>+28% this month</span>
                  </div>
                </div>
              </div>
              
              <!-- Unread Card -->
              <div class="bg-white rounded-xl border border-gray-200 p-5 flex items-center gap-4 hover:border-blue-400 transition-colors shadow-sm">
                <div class="w-14 h-14 bg-red-50 rounded-xl flex items-center justify-center text-red-600">
                  <span class="material-icons text-2xl">mark_email_unread</span>
                </div>
                <div class="flex-1">
                  <p class="text-sm text-gray-600 mb-1">Unread Notifications</p>
                  <p class="text-2xl font-bold text-gray-800">{{ unreadCount }}</p>
                  <div class="text-xs text-gray-600 font-medium mt-1">
                    {{ getUnreadPercentage() }}% of total
                  </div>
                </div>
              </div>
              
              <!-- Today's Notifications Card -->
              <div class="bg-white rounded-xl border border-gray-200 p-5 flex items-center gap-4 hover:border-blue-400 transition-colors shadow-sm">
                <div class="w-14 h-14 bg-green-50 rounded-xl flex items-center justify-center text-green-600">
                  <span class="material-icons text-2xl">today</span>
                </div>
                <div class="flex-1">
                  <p class="text-sm text-gray-600 mb-1">Today's Notifications</p>
                  <p class="text-2xl font-bold text-gray-800">{{ getTodayCount() }}</p>
                  <div class="text-xs text-gray-600 font-medium mt-1">
                    {{ getTypeCount('appointment') }} appointment related
                  </div>
                </div>
              </div>
              
              <!-- Types Distribution Card -->
              <div class="bg-white rounded-xl border border-gray-200 p-5 flex items-center gap-4 hover:border-blue-400 transition-colors shadow-sm">
                <div class="w-14 h-14 bg-purple-50 rounded-xl flex items-center justify-center text-purple-600">
                  <span class="material-icons text-2xl">category</span>
                </div>
                <div class="flex-1">
                  <p class="text-sm text-gray-600 mb-1">Types Distribution</p>
                  <div class="flex items-center justify-between">
                    <div>
                      <p class="text-lg font-bold text-gray-800">{{ getTypeCount('appointment') }}</p>
                      <span class="text-xs text-blue-600">Appointment</span>
                    </div>
                    <div>
                      <p class="text-lg font-bold text-gray-800">{{ getTypeCount('reminder') }}</p>
                      <span class="text-xs text-green-600">Reminder</span>
                    </div>
                    <div>
                      <p class="text-lg font-bold text-gray-800">{{ getTypeCount('alert') }}</p>
                      <span class="text-xs text-red-600">Alert</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <!-- MAIN CONTENT AREA -->
          <div class="flex-1 px-8 pb-8 overflow-y-auto">
            <!-- Search and Filters -->
            <div class="bg-white rounded-xl border border-gray-200 shadow-sm p-6 mb-6">
              <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div class="flex-1 max-w-lg">
                  <div class="relative">
                    <span class="material-icons absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg">search</span>
                    <input type="text" 
                           [(ngModel)]="searchQuery"
                           (ngModelChange)="filterNotifications()"
                           class="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                           placeholder="Search notifications by parent, child, message or type...">
                  </div>
                </div>
                
                <div class="flex items-center gap-4">
                  <select [(ngModel)]="typeFilter" 
                          (ngModelChange)="filterNotifications()"
                          class="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors bg-white">
                    <option value="">All Types</option>
                    <option value="appointment">Appointment</option>
                    <option value="reminder">Reminder</option>
                    <option value="alert">Alert</option>
                    <option value="system">System</option>
                    <option value="update">Update</option>
                  </select>
                  
                  <select [(ngModel)]="statusFilter" 
                          (ngModelChange)="filterNotifications()"
                          class="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors bg-white">
                    <option value="">All Status</option>
                    <option value="read">Read</option>
                    <option value="unread">Unread</option>
                  </select>
                  
                  <button (click)="loadNotifications()" 
                          class="flex items-center gap-2 px-4 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                    <span class="material-icons">refresh</span>
                    Refresh
                  </button>
                  <button (click)="markAllAsRead()" 
                          class="flex items-center gap-2 px-4 py-2.5 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                    <span class="material-icons">done_all</span>
                    Mark All Read
                  </button>
                </div>
              </div>
            </div>

            <!-- Notifications Table -->
            <div class="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
              <!-- Table Header -->
              <div class="px-6 py-5 border-b border-gray-100 flex justify-between items-center">
                <h3 class="text-lg font-semibold text-gray-800">
                  All Notifications
                  <span class="text-sm font-normal text-gray-600 ml-2">({{ filteredNotifications.length }} records)</span>
                </h3>
                <div class="text-sm text-gray-600">
                  {{ unreadCount }} unread, {{ readCount }} read
                </div>
              </div>

              <!-- Loading State -->
              <div *ngIf="loading" class="flex justify-center items-center py-12">
                <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
              </div>

              <!-- Notifications Table -->
              <div *ngIf="!loading" class="overflow-x-auto">
                <table class="w-full">
                  <thead class="bg-gray-50">
                    <tr>
                      <th class="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Notification Details</th>
                      <th class="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Recipient</th>
                      <th class="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Child</th>
                      <th class="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date & Time</th>
                      <th class="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                      <th class="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-gray-100">
                    <tr *ngFor="let n of filteredNotifications" 
                        [class.bg-blue-50]="!n.isRead"
                        class="hover:bg-gray-50 transition-colors">
                      <!-- Notification Details -->
                      <td class="px-6 py-4">
                        <div class="flex items-start gap-3">
                          <div [class]="getTypeIconClasses(n?.type)" class="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0">
                            <span class="material-icons">{{ getTypeIcon(n?.type) }}</span>
                          </div>
                          <div class="flex-1">
                            <div class="flex items-center gap-2 mb-1">
                              <span [class]="getTypeBadgeClasses(n?.type)" class="inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium">
                                {{ getTypeText(n?.type) }}
                              </span>
                              <span *ngIf="!n.isRead" class="w-2 h-2 bg-red-500 rounded-full"></span>
                            </div>
                            <p class="text-sm text-gray-800">{{ n?.message || 'N/A' }}</p>
                          </div>
                        </div>
                      </td>

                      <!-- Recipient Info -->
                      <td class="px-6 py-4">
                        <div *ngIf="n?.parent" class="flex items-center gap-2">
                          <div class="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                            <span class="text-blue-600 font-semibold text-xs">{{ getInitials(n?.parent?.name) }}</span>
                          </div>
                          <div class="flex flex-col">
                            <span class="text-sm font-medium text-gray-800">{{ n?.parent?.name || 'N/A' }}</span>
                            <span class="text-xs text-gray-500">{{ n?.parent?.email || 'N/A' }}</span>
                          </div>
                        </div>
                        <div *ngIf="!n?.parent" class="text-sm text-gray-500">
                          System Broadcast
                        </div>
                      </td>

                      <!-- Child Info -->
                      <td class="px-6 py-4">
                        <div *ngIf="n?.child" class="flex items-center gap-2">
                          <div class="w-8 h-8 bg-pink-100 rounded-full flex items-center justify-center">
                            <span class="text-pink-600 font-semibold text-xs">{{ getChildInitials(n?.child?.name) }}</span>
                          </div>
                          <div>
                            <p class="text-sm font-medium text-gray-800">{{ n?.child?.name || 'N/A' }}</p>
                            <p class="text-xs text-gray-500">Child</p>
                          </div>
                        </div>
                        <div *ngIf="!n?.child" class="text-sm text-gray-500">
                          —
                        </div>
                      </td>

                      <!-- Date & Time -->
                      <td class="px-6 py-4">
                        <div class="space-y-1">
                          <div class="flex items-center gap-2">
                            <span class="material-icons text-gray-400 text-sm">calendar_today</span>
                            <span class="text-sm text-gray-800">
                              {{ (n?.createdAt | date:'MMM d, yyyy') || 'N/A' }}
                            </span>
                          </div>
                          <div class="flex items-center gap-2">
                            <span class="material-icons text-gray-400 text-sm">schedule</span>
                            <span class="text-sm text-gray-600">
                              {{ (n?.createdAt | date:'h:mm a') || 'N/A' }}
                            </span>
                          </div>
                          <div class="text-xs text-gray-500">
                            {{ getTimeAgo(n?.createdAt) }}
                          </div>
                        </div>
                      </td>

                      <!-- Status -->
                      <td class="px-6 py-4">
                        <span [class]="getStatusBadgeClasses(n?.isRead)" 
                              class="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium">
                          <span class="material-icons text-sm">{{ getStatusIcon(n?.isRead) }}</span>
                          {{ getStatusText(n?.isRead) }}
                        </span>
                      </td>

                      <!-- Actions -->
                      <td class="px-6 py-4">
                        <div class="flex items-center gap-2">
                          <button (click)="toggleReadStatus(n)"
                                  class="flex items-center gap-1 px-3 py-1.5 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors text-sm">
                            <span class="material-icons text-sm">{{ n?.isRead ? 'mark_email_unread' : 'mark_email_read' }}</span>
                            {{ n?.isRead ? 'Mark Unread' : 'Mark Read' }}
                          </button>
                          <button (click)="deleteNotification(n._id)"
                                  class="flex items-center gap-1 px-3 py-1.5 border border-red-600 text-red-600 rounded-lg hover:bg-red-50 transition-colors text-sm">
                            <span class="material-icons text-sm">delete</span>
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>

                <!-- Empty State -->
                <div *ngIf="filteredNotifications.length === 0" class="text-center py-12">
                  <span class="material-icons text-gray-300 text-5xl mb-4">notifications</span>
                  <p class="text-gray-500">No notifications found</p>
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
              <div *ngIf="filteredNotifications.length > 0" 
                   class="px-6 py-4 border-t border-gray-100 flex justify-between items-center">
                <div class="text-sm text-gray-600">
                  Showing {{ filteredNotifications.length }} of {{ notifications.length }} notifications
                </div>
                <div class="flex items-center gap-2">
                  <button [disabled]="currentPage === 1"
                          (click)="prevPage()"
                          class="px-3 py-1.5 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors">
                    Previous
                  </button>
                  <span class="text-sm text-gray-600">Page {{ currentPage }}</span>
                  <button [disabled]="currentPage * itemsPerPage >= filteredNotifications.length"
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
export class AdminNotificationsComponent implements OnInit {
  notifications: any[] = [];
  filteredNotifications: any[] = [];
  loading = false;
  unreadCount = 0;
  readCount = 0;
  
  // Filters
  searchQuery = '';
  typeFilter = '';
  statusFilter = '';
  currentDate = new Date();
  
  // Pagination
  currentPage = 1;
  itemsPerPage = 10;

  constructor(private http: HttpClient, private router: Router) {}

  ngOnInit() {
    this.loadNotifications();
  }

  loadNotifications() {
    this.loading = true;
    this.http.get("http://localhost:3007/api/notification/admin/all")
      .subscribe({
        next: (res: any) => {
          this.notifications = res.notifications || [];
          this.filteredNotifications = [...this.notifications];
          this.calculateCounts();
          this.filterNotifications();
          this.loading = false;
        },
        error: (error) => {
          console.error('Error loading notifications:', error);
          this.notifications = [];
          this.filteredNotifications = [];
          this.loading = false;
        }
      });
  }

  calculateCounts() {
    this.unreadCount = this.notifications.filter(n => !n.isRead).length;
    this.readCount = this.notifications.filter(n => n.isRead).length;
  }

  filterNotifications() {
    let filtered = [...this.notifications];
    
    // Search filter
    if (this.searchQuery) {
      const query = this.searchQuery.toLowerCase();
      filtered = filtered.filter(n => 
        n.message?.toLowerCase().includes(query) ||
        n.type?.toLowerCase().includes(query) ||
        n.parent?.name?.toLowerCase().includes(query) ||
        n.parent?.email?.toLowerCase().includes(query) ||
        n.child?.name?.toLowerCase().includes(query)
      );
    }
    
    // Type filter
    if (this.typeFilter) {
      filtered = filtered.filter(n => 
        n.type === this.typeFilter
      );
    }
    
    // Status filter
    if (this.statusFilter) {
      filtered = filtered.filter(n => 
        (this.statusFilter === 'read' && n.isRead) ||
        (this.statusFilter === 'unread' && !n.isRead)
      );
    }
    
    this.filteredNotifications = filtered;
    this.currentPage = 1;
  }

  clearFilters() {
    this.searchQuery = '';
    this.typeFilter = '';
    this.statusFilter = '';
    this.filteredNotifications = [...this.notifications];
    this.currentPage = 1;
  }

  // Helper methods
  getInitials(name: string | undefined): string {
    if (!name || name.trim() === '') return 'U';
    const parts = name.split(' ');
    if (parts.length >= 2) {
      return (parts[0].charAt(0) + parts[1].charAt(0)).toUpperCase();
    }
    return name.charAt(0).toUpperCase();
  }

  getChildInitials(name: string | undefined): string {
    if (!name || name.trim() === '') return 'C';
    return this.getInitials(name);
  }

  getTypeIcon(type: string | undefined): string {
    if (!type) return 'notifications';
    switch(type.toLowerCase()) {
      case 'appointment': return 'event';
      case 'reminder': return 'alarm';
      case 'alert': return 'warning';
      case 'system': return 'settings';
      case 'update': return 'update';
      default: return 'notifications';
    }
  }

  getTypeIconClasses(type: string | undefined): string {
    if (!type) return 'bg-gray-100 text-gray-600';
    switch(type.toLowerCase()) {
      case 'appointment': return 'bg-blue-100 text-blue-600';
      case 'reminder': return 'bg-green-100 text-green-600';
      case 'alert': return 'bg-red-100 text-red-600';
      case 'system': return 'bg-purple-100 text-purple-600';
      case 'update': return 'bg-orange-100 text-orange-600';
      default: return 'bg-gray-100 text-gray-600';
    }
  }

  getTypeBadgeClasses(type: string | undefined): string {
    if (!type) return 'bg-gray-100 text-gray-800';
    switch(type.toLowerCase()) {
      case 'appointment': return 'bg-blue-100 text-blue-800';
      case 'reminder': return 'bg-green-100 text-green-800';
      case 'alert': return 'bg-red-100 text-red-800';
      case 'system': return 'bg-purple-100 text-purple-800';
      case 'update': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  }

  getTypeText(type: string | undefined): string {
    if (!type) return 'Notification';
    return type.charAt(0).toUpperCase() + type.slice(1);
  }

  getStatusIcon(isRead: boolean | undefined): string {
    return isRead ? 'mark_email_read' : 'mark_email_unread';
  }

  getStatusText(isRead: boolean | undefined): string {
    return isRead ? 'Read' : 'Unread';
  }

  getStatusBadgeClasses(isRead: boolean | undefined): string {
    return isRead ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800';
  }

  getTimeAgo(dateString: string | undefined): string {
    if (!dateString) return 'Recently';
    
    const date = new Date(dateString);
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);
    
    if (diffInSeconds < 60) return 'Just now';
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
    if (diffInSeconds < 2592000) return `${Math.floor(diffInSeconds / 86400)}d ago`;
    return `${Math.floor(diffInSeconds / 2592000)}mo ago`;
  }

  // Statistics methods
  getTodayCount(): number {
    const today = new Date().toDateString();
    return this.notifications.filter(n => 
      new Date(n.createdAt).toDateString() === today
    ).length;
  }

  getTypeCount(type: string): number {
    return this.notifications.filter(n => n.type === type).length;
  }

  getUnreadPercentage(): number {
    if (this.notifications.length === 0) return 0;
    return Math.round((this.unreadCount / this.notifications.length) * 100);
  }

  // Action methods
  toggleReadStatus(notification: any) {
    const newStatus = !notification.isRead;
    this.http.put(`http://localhost:3007/api/notification/admin/${notification._id}/read`, { isRead: newStatus })
      .subscribe({
        next: (res: any) => {
          if (res.success) {
            notification.isRead = newStatus;
            this.calculateCounts();
            this.filterNotifications();
          }
        },
        error: (error) => {
          console.error('Error updating notification:', error);
        }
      });
  }

  markAllAsRead() {
    if (!confirm('Mark all notifications as read?')) return;
    
    this.http.put('http://localhost:3007/api/notification/admin/mark-all-read', {})
      .subscribe({
        next: (res: any) => {
          if (res.success) {
            this.notifications.forEach(n => n.isRead = true);
            this.calculateCounts();
            this.filterNotifications();
            alert('All notifications marked as read!');
          }
        },
        error: (error) => {
          alert('Failed to mark all as read');
          console.error('Error marking all as read:', error);
        }
      });
  }

  deleteNotification(id: string) {
    if (!confirm('Are you sure you want to delete this notification?')) return;

    this.http.delete(`http://localhost:3007/api/notification/admin/delete/${id}`)
      .subscribe({
        next: (res: any) => {
          if (res.success) {
            this.notifications = this.notifications.filter(n => n._id !== id);
            this.filteredNotifications = this.filteredNotifications.filter(n => n._id !== id);
            this.calculateCounts();
            alert('Notification deleted successfully!');
          }
        },
        error: (error) => {
          alert('Failed to delete notification');
          console.error('Error deleting notification:', error);
        }
      });
  }

  sendNewNotification() {
    this.router.navigate(['/admin/send-notification']);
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
    if (this.currentPage * this.itemsPerPage < this.filteredNotifications.length) {
      this.currentPage++;
    }
  }
}