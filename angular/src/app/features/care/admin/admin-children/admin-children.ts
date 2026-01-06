import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-admin-children',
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
              
              <li class="flex items-center gap-3 p-3 rounded-lg bg-blue-50 text-blue-600 cursor-pointer font-medium relative">
                <span class="material-icons text-xl">child_care</span>
                <span class="text-sm flex-1">Children</span>
                <div class="absolute left-0 top-1/2 transform -translate-y-1/2 w-1 h-5 bg-blue-600 rounded-r"></div>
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
                  <span class="material-icons text-gray-600 text-lg">child_care</span>
                  <h1 class="text-2xl font-bold text-gray-800">Children Management</h1>
                </div>
                <p class="text-gray-600 mt-1">View and manage all registered children</p>
              </div>
              <div class="flex items-center gap-4">
                <div class="relative w-64">
                  <span class="material-icons absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg">search</span>
                  <input type="text" 
                         [(ngModel)]="searchQuery"
                         (ngModelChange)="filterChildren()"
                         class="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-300 rounded-lg text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                         placeholder="Search children...">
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
              <!-- Total Children Card -->
              <div class="bg-white rounded-xl border border-gray-200 p-5 flex items-center gap-4 hover:border-blue-400 transition-colors shadow-sm">
                <div class="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600">
                  <span class="material-icons text-2xl">child_care</span>
                </div>
                <div class="flex-1">
                  <p class="text-sm text-gray-600 mb-1">Total Children</p>
                  <p class="text-2xl font-bold text-gray-800">{{ children.length }}</p>
                  <div class="flex items-center gap-1 text-xs text-green-600 font-medium mt-1">
                    <span class="material-icons text-sm">trending_up</span>
                    <span>+8% this month</span>
                  </div>
                </div>
              </div>
              
              <!-- Average Age Card -->
              <div class="bg-white rounded-xl border border-gray-200 p-5 flex items-center gap-4 hover:border-blue-400 transition-colors shadow-sm">
                <div class="w-14 h-14 bg-green-50 rounded-xl flex items-center justify-center text-green-600">
                  <span class="material-icons text-2xl">cake</span>
                </div>
                <div class="flex-1">
                  <p class="text-sm text-gray-600 mb-1">Average Age</p>
                  <p class="text-2xl font-bold text-gray-800">{{ getAverageAge() }} Years</p>
                  <div class="text-xs text-gray-600 font-medium mt-1">Across all children</div>
                </div>
              </div>
              
              <!-- Gender Distribution Card -->
              <div class="bg-white rounded-xl border border-gray-200 p-5 flex items-center gap-4 hover:border-blue-400 transition-colors shadow-sm">
                <div class="w-14 h-14 bg-purple-50 rounded-xl flex items-center justify-center text-purple-600">
                  <span class="material-icons text-2xl">female</span>
                </div>
                <div class="flex-1">
                  <p class="text-sm text-gray-600 mb-1">Gender Distribution</p>
                  <div class="flex items-center justify-between">
                    <div>
                      <p class="text-lg font-bold text-gray-800">{{ getGenderCount('Male') }}</p>
                      <span class="text-xs text-blue-600">Male</span>
                    </div>
                    <div>
                      <p class="text-lg font-bold text-gray-800">{{ getGenderCount('Female') }}</p>
                      <span class="text-xs text-pink-600">Female</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <!-- Recent Registrations Card -->
              <div class="bg-white rounded-xl border border-gray-200 p-5 flex items-center gap-4 hover:border-blue-400 transition-colors shadow-sm">
                <div class="w-14 h-14 bg-orange-50 rounded-xl flex items-center justify-center text-orange-600">
                  <span class="material-icons text-2xl">timeline</span>
                </div>
                <div class="flex-1">
                  <p class="text-sm text-gray-600 mb-1">This Month</p>
                  <p class="text-2xl font-bold text-gray-800">{{ getThisMonthRegistrations() }}</p>
                  <div class="text-xs text-gray-600 font-medium mt-1">New registrations</div>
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
                  <select [(ngModel)]="selectedGender" 
                          (ngModelChange)="filterChildren()"
                          class="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors bg-white">
                    <option value="">All Genders</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                  </select>
                  
                  <select [(ngModel)]="ageFilter" 
                          (ngModelChange)="filterChildren()"
                          class="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors bg-white">
                    <option value="">All Ages</option>
                    <option value="0-5">0-5 Years</option>
                    <option value="6-10">6-10 Years</option>
                    <option value="11-15">11-15 Years</option>
                    <option value="16+">16+ Years</option>
                  </select>
                </div>
                
                <div class="flex items-center gap-4">
                  <button (click)="loadChildren()" 
                          class="flex items-center gap-2 px-4 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                    <span class="material-icons">refresh</span>
                    Refresh
                  </button>
                  <button (click)="exportData()" 
                          class="flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                    <span class="material-icons">download</span>
                    Export Data
                  </button>
                </div>
              </div>
            </div>

            <!-- Children Table -->
            <div class="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
              <!-- Table Header -->
              <div class="px-6 py-5 border-b border-gray-100 flex justify-between items-center">
                <h3 class="text-lg font-semibold text-gray-800">
                  All Children
                  <span class="text-sm font-normal text-gray-600 ml-2">({{ filteredChildren.length }} records)</span>
                </h3>
                <div class="text-sm text-gray-600">
                  Showing {{ filteredChildren.length }} of {{ children.length }} children
                </div>
              </div>

              <!-- Loading State -->
              <div *ngIf="loading" class="flex justify-center items-center py-12">
                <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
              </div>

              <!-- Children Table -->
              <div *ngIf="!loading" class="overflow-x-auto">
                <table class="w-full">
                  <thead class="bg-gray-50">
                    <tr>
                      <th class="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Child Details</th>
                      <th class="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Age & DOB</th>
                      <th class="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Gender</th>
                      <th class="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Parent Info</th>
                      <th class="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Health Info</th>
                      <th class="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-gray-100">
                    <tr *ngFor="let c of filteredChildren" 
                        class="hover:bg-gray-50 transition-colors">
                      <!-- Child Details -->
                      <td class="px-6 py-4">
                        <div class="flex items-center gap-3">
                          <div class="w-12 h-12 bg-gradient-to-br from-pink-500 to-purple-500 rounded-xl flex items-center justify-center">
                            <span class="text-white font-semibold text-lg">{{ getChildInitials(c?.name) }}</span>
                          </div>
                          <div class="flex flex-col">
                            <span class="text-sm font-semibold text-gray-800">{{ c?.name || 'N/A' }}</span>
                            <span class="text-xs text-gray-500">ID: {{ c?._id?.substring(0, 8) || 'N/A' }}</span>
                          </div>
                        </div>
                      </td>

                      <!-- Age & DOB -->
                      <td class="px-6 py-4">
                        <div class="space-y-2">
                          <div class="flex items-center gap-2">
                            <span class="material-icons text-gray-400 text-sm">cake</span>
                            <span class="text-sm font-medium text-gray-800">{{ calculateAge(c?.dob) }} Years</span>
                          </div>
                          <div class="text-xs text-gray-500">
                            DOB: {{ (c?.dob | date:'MMM d, yyyy') || 'N/A' }}
                          </div>
                        </div>
                      </td>

                      <!-- Gender -->
                      <td class="px-6 py-4">
                        <span [class]="getGenderBadgeClasses(c?.gender)" 
                              class="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium">
                          <span class="material-icons text-sm">{{ getGenderIcon(c?.gender) }}</span>
                          {{ c?.gender || 'N/A' }}
                        </span>
                      </td>

                      <!-- Parent Info -->
                      <td class="px-6 py-4">
                        <div class="space-y-2">
                          <div class="flex items-center gap-2">
                            <div class="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                              <span class="text-blue-600 font-semibold text-xs">{{ getParentInitials(c?.parent?.name) }}</span>
                            </div>
                            <div>
                              <p class="text-sm font-medium text-gray-800">{{ c?.parent?.name || 'N/A' }}</p>
                              <p class="text-xs text-gray-500">{{ c?.parent?.email || 'N/A' }}</p>
                            </div>
                          </div>
                        </div>
                      </td>

                      <!-- Health Info -->
                      <td class="px-6 py-4">
                        <div class="space-y-2">
                          <div class="flex items-center gap-2">
                            <span class="material-icons text-red-400 text-sm">bloodtype</span>
                            <span class="text-sm font-medium text-gray-800">{{ c?.bloodGroup || 'Not specified' }}</span>
                          </div>
                          <div *ngIf="c?.allergies" class="text-xs text-gray-500">
                            Allergies: {{ c.allergies }}
                          </div>
                        </div>
                      </td>

                      <!-- Status -->
                      <td class="px-6 py-4">
                        <span class="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          <span class="w-2 h-2 bg-green-500 rounded-full"></span>
                          Active
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>

                <!-- Empty State -->
                <div *ngIf="filteredChildren.length === 0" class="text-center py-12">
                  <span class="material-icons text-gray-300 text-5xl mb-4">child_care</span>
                  <p class="text-gray-500">No children found</p>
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
              <div *ngIf="filteredChildren.length > 0" 
                   class="px-6 py-4 border-t border-gray-100 flex justify-between items-center">
                <div class="text-sm text-gray-600">
                  Total Records: {{ filteredChildren.length }}
                </div>
                <div class="flex items-center gap-2">
                  <button [disabled]="currentPage === 1"
                          (click)="prevPage()"
                          class="px-3 py-1.5 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors">
                    Previous
                  </button>
                  <span class="text-sm text-gray-600">Page {{ currentPage }}</span>
                  <button [disabled]="currentPage * itemsPerPage >= filteredChildren.length"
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
export class AdminChildrenComponent implements OnInit {
  children: any[] = [];
  filteredChildren: any[] = [];
  loading = false;
  
  // Filters
  searchQuery = '';
  selectedGender = '';
  ageFilter = '';
  currentDate = new Date();
  
  // Pagination
  currentPage = 1;
  itemsPerPage = 10;

  constructor(private http: HttpClient,  private cdr: ChangeDetectorRef, private router: Router) {}

  ngOnInit() {
    this.loadChildren();
  }

  loadChildren() {
    this.loading = true;
    this.http.get("http://localhost:3007/api/child/all")
      .subscribe({
        next: (res: any) => {
          if (res.success) {
            this.children = res.children || [];
            this.filteredChildren = [...this.children];
            
    

          } else {
            console.error('Failed to load children:', res.message);
            this.children = [];
            this.filteredChildren = [];
            
      this.cdr.detectChanges();

          }
          this.loading = false;
        },
        error: (error) => {
          console.error('Error loading children:', error);
          this.children = [];
          this.filteredChildren = [];
          this.loading = false;
        }
      });
  }

  calculateAge(dob: string | undefined): number {
    if (!dob) return 0;
    const birth = new Date(dob);
    const today = new Date();
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
      age--;
    }
    
    return age;
  }

  filterChildren() {
    let filtered = [...this.children];
    
    // Search filter
    if (this.searchQuery) {
      const query = this.searchQuery.toLowerCase();
      filtered = filtered.filter(c => 
        c.name?.toLowerCase().includes(query) ||
        c.parent?.name?.toLowerCase().includes(query) ||
        c.parent?.email?.toLowerCase().includes(query)
      );
    }
    
    // Gender filter
    if (this.selectedGender) {
      filtered = filtered.filter(c => 
        c.gender === this.selectedGender
      );
    }
    
    // Age filter
    if (this.ageFilter) {
      filtered = filtered.filter(c => {
        const age = this.calculateAge(c.dob);
        switch(this.ageFilter) {
          case '0-5': return age >= 0 && age <= 5;
          case '6-10': return age >= 6 && age <= 10;
          case '11-15': return age >= 11 && age <= 15;
          case '16+': return age >= 16;
          default: return true;
        }
      });
    }
    
    this.filteredChildren = filtered;
    this.currentPage = 1;
  }

  clearFilters() {
    this.searchQuery = '';
    this.selectedGender = '';
    this.ageFilter = '';
    this.filteredChildren = [...this.children];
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

  getGenderIcon(gender: string | undefined): string {
    if (!gender) return 'person';
    switch(gender.toLowerCase()) {
      case 'male': return 'male';
      case 'female': return 'female';
      default: return 'person';
    }
  }

  getGenderBadgeClasses(gender: string | undefined): string {
    if (!gender) return 'bg-gray-100 text-gray-800';
    switch(gender.toLowerCase()) {
      case 'male': return 'bg-blue-100 text-blue-800';
      case 'female': return 'bg-pink-100 text-pink-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  }

  getAverageAge(): number {
    if (this.children.length === 0) return 0;
    const totalAge = this.children.reduce((sum, c) => sum + this.calculateAge(c.dob), 0);
    return Math.round(totalAge / this.children.length);
  }

  getGenderCount(gender: string): number {
    return this.children.filter(c => c.gender === gender).length;
  }

  getThisMonthRegistrations(): number {
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();
    
    return this.children.filter(child => {
      if (!child.createdAt) return false;
      const childDate = new Date(child.createdAt);
      return childDate.getMonth() === currentMonth && childDate.getFullYear() === currentYear;
    }).length;
  }

  exportData() {
    // Implement export functionality
    alert('Export functionality to be implemented');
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
    if (this.currentPage * this.itemsPerPage < this.filteredChildren.length) {
      this.currentPage++;
    }
  }
}