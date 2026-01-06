import { Component, OnInit } from '@angular/core';
import { CommonModule, } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-doctor-list',
  standalone: true,
  imports: [CommonModule,FormsModule],
  template: `
    <div class="min-h-screen bg-gray-50 p-6">
      <div class="max-w-7xl mx-auto">
        <!-- Header Section -->
        <div class="mb-8">
          <div class="flex justify-between items-center mb-6">
            <div>
              <h1 class="text-2xl font-bold text-gray-800">Doctor Management</h1>
              <p class="text-gray-600 mt-1">View and manage all registered doctors</p>
            </div>
            <div class="flex items-center gap-4">
              <button (click)="goBack()" 
                      class="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors">
                <span class="material-icons text-lg">arrow_back</span>
                Back to Dashboard
              </button>
              <button (click)="addNewDoctor()" 
                      class="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                <span class="material-icons">person_add</span>
                Add New Doctor
              </button>
            </div>
          </div>

          <!-- Stats Cards -->
          <div class="grid grid-cols-1 md:grid-cols-4 gap-5 mb-8">
            <div class="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
              <div class="flex items-center justify-between">
                <div>
                  <p class="text-sm text-gray-600">Total Doctors</p>
                  <p class="text-2xl font-bold text-gray-800 mt-1">{{ doctors.length }}</p>
                </div>
                <div class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <span class="material-icons text-blue-600 text-2xl">groups</span>
                </div>
              </div>
              <div class="flex items-center gap-1 text-xs text-green-600 font-medium mt-3">
                <span class="material-icons text-sm">trending_up</span>
                <span>+12% from last month</span>
              </div>
            </div>

            <div class="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
              <div class="flex items-center justify-between">
                <div>
                  <p class="text-sm text-gray-600">Active Today</p>
                  <p class="text-2xl font-bold text-gray-800 mt-1">{{ getActiveTodayCount() }}</p>
                </div>
                <div class="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <span class="material-icons text-green-600 text-2xl">check_circle</span>
                </div>
              </div>
              <div class="text-xs text-gray-500 mt-3">Currently available</div>
            </div>

            <div class="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
              <div class="flex items-center justify-between">
                <div>
                  <p class="text-sm text-gray-600">Avg. Experience</p>
                  <p class="text-2xl font-bold text-gray-800 mt-1">{{ getAverageExperience() }} yrs</p>
                </div>
                <div class="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <span class="material-icons text-purple-600 text-2xl">timeline</span>
                </div>
              </div>
              <div class="text-xs text-gray-500 mt-3">Across all doctors</div>
            </div>

            <div class="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
              <div class="flex items-center justify-between">
                <div>
                  <p class="text-sm text-gray-600">Specializations</p>
                  <p class="text-2xl font-bold text-gray-800 mt-1">{{ getSpecializationCount() }}</p>
                </div>
                <div class="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                  <span class="material-icons text-orange-600 text-2xl">category</span>
                </div>
              </div>
              <div class="text-xs text-gray-500 mt-3">Unique fields</div>
            </div>
          </div>
        </div>

        <!-- Search and Filter Section -->
        <div class="bg-white rounded-xl border border-gray-200 shadow-sm p-6 mb-6">
          <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div class="relative flex-1 max-w-md">
              <span class="material-icons absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">search</span>
              <input type="text" 
                     [(ngModel)]="searchQuery"
                     (ngModelChange)="filterDoctors()"
                     placeholder="Search doctors by name, email, or specialization..."
                     class="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors">
            </div>
            
            <div class="flex items-center gap-4">
              <select [(ngModel)]="selectedSpecialization" 
                      (ngModelChange)="filterDoctors()"
                      class="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors bg-white">
                <option value="">All Specializations</option>
                <option *ngFor="let spec of getUniqueSpecializations()" [value]="spec">{{ spec }}</option>
              </select>
              
              <select [(ngModel)]="sortBy" 
                      (ngModelChange)="sortDoctors()"
                      class="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors bg-white">
                <option value="name">Sort by Name</option>
                <option value="experience">Sort by Experience</option>
                <option value="createdAt">Sort by Newest</option>
              </select>
            </div>
          </div>
        </div>

        <!-- Doctors Table -->
        <div class="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <!-- Table Header -->
          <div class="px-6 py-5 border-b border-gray-100 flex justify-between items-center">
            <h3 class="text-lg font-semibold text-gray-800">All Doctors ({{ filteredDoctors.length }})</h3>
            <button (click)="loadDoctors()" 
                    class="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
              <span class="material-icons">refresh</span>
              Refresh
            </button>
          </div>

          <!-- Loading State -->
          <div *ngIf="loading" class="flex justify-center items-center py-12">
            <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>

          <!-- Doctors Table -->
          <div *ngIf="!loading" class="overflow-x-auto">
            <table class="w-full">
              <thead class="bg-gray-50">
                <tr>
                  <th class="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Doctor</th>
                  <th class="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Contact</th>
                  <th class="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Professional Info</th>
                  <th class="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Experience</th>
                  <th class="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th class="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-gray-100">
                <tr *ngFor="let d of filteredDoctors" 
                    class="hover:bg-gray-50 transition-colors">
                  <!-- Doctor Info -->
                  <td class="px-6 py-4">
                    <div class="flex items-center gap-3">
                      <div class="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                        <span class="text-white font-semibold text-lg">{{ getInitials(d.name) }}</span>
                      </div>
                      <div class="flex flex-col">
                        <span class="text-sm font-semibold text-gray-800">{{ d.name }}</span>
                        <div class="flex items-center gap-2 mt-1">
                          <span class="inline-flex px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                            {{ d.specialization || 'General' }}
                          </span>
                          <span class="text-xs text-gray-500">{{ d.hospital }}</span>
                        </div>
                      </div>
                    </div>
                  </td>

                  <!-- Contact Info -->
                  <td class="px-6 py-4">
                    <div class="space-y-2">
                      <div class="flex items-center gap-2">
                        <span class="material-icons text-gray-400 text-sm">email</span>
                        <span class="text-sm text-gray-600 truncate">{{ d.email }}</span>
                      </div>
                      <div class="flex items-center gap-2">
                        <span class="material-icons text-gray-400 text-sm">phone</span>
                        <span class="text-sm text-gray-600">{{ d.phone || 'N/A' }}</span>
                      </div>
                    </div>
                  </td>

                  <!-- Professional Info -->
                  <td class="px-6 py-4">
                    <div class="space-y-2">
                      <div class="text-sm text-gray-600">{{ d.hospital }}</div>
                      <div class="text-xs text-gray-500">
                        <span class="material-icons align-text-bottom text-sm mr-1">badge</span>
                        {{ d.license || 'License not provided' }}
                      </div>
                    </div>
                  </td>

                  <!-- Experience -->
                  <td class="px-6 py-4">
                    <div class="flex items-center gap-2">
                      <div class="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div [style.width.%]="getExperiencePercentage(d.experience)" 
                             class="h-full bg-green-500"></div>
                      </div>
                      <span class="text-sm font-medium text-gray-800">{{ d.experience || 0 }} yrs</span>
                    </div>
                  </td>

                  <!-- Status -->
                  <td class="px-6 py-4">
                    <span class="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      <span class="w-2 h-2 bg-green-500 rounded-full"></span>
                      Active
                    </span>
                  </td>

                  <!-- Actions -->
                  <td class="px-6 py-4">
                    <div class="flex items-center gap-2">
                      <button (click)="viewDoctor(d._id)"
                              class="flex items-center gap-1 px-3 py-1.5 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors text-sm">
                        <span class="material-icons text-sm">visibility</span>
                        View
                      </button>
                      <button (click)="deleteDoctor(d._id)"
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
            <div *ngIf="filteredDoctors.length === 0" class="text-center py-12">
              <span class="material-icons text-gray-300 text-5xl mb-4">medical_services</span>
              <p class="text-gray-500">No doctors found</p>
              <p *ngIf="searchQuery" class="text-sm text-gray-400 mt-1">
                No results for "{{ searchQuery }}"
              </p>
              <button (click)="clearFilters()" 
                      class="mt-4 px-4 py-2 text-blue-600 hover:text-blue-800 transition-colors">
                Clear filters
              </button>
            </div>
          </div>

          <!-- Pagination -->
          <div *ngIf="filteredDoctors.length > 0" 
               class="px-6 py-4 border-t border-gray-100 flex justify-between items-center">
            <div class="text-sm text-gray-600">
              Showing {{ filteredDoctors.length }} of {{ doctors.length }} doctors
            </div>
            <div class="flex items-center gap-2">
              <button [disabled]="currentPage === 1"
                      (click)="prevPage()"
                      class="px-3 py-1.5 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors">
                Previous
              </button>
              <span class="text-sm text-gray-600">Page {{ currentPage }}</span>
              <button [disabled]="currentPage * itemsPerPage >= filteredDoctors.length"
                      (click)="nextPage()"
                      class="px-3 py-1.5 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors">
                Next
              </button>
            </div>
          </div>
        </div>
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
    
    /* Custom scrollbar for table */
    .overflow-x-auto::-webkit-scrollbar {
      height: 6px;
    }
    
    .overflow-x-auto::-webkit-scrollbar-track {
      background: #f1f1f1;
      border-radius: 3px;
    }
    
    .overflow-x-auto::-webkit-scrollbar-thumb {
      background: #c1c1c1;
      border-radius: 3px;
    }
    
    .overflow-x-auto::-webkit-scrollbar-thumb:hover {
      background: #a8a8a8;
    }
  `]
})
export class DoctorListComponent implements OnInit {
  doctors: any[] = [];
  filteredDoctors: any[] = [];
  loading = false;
  
  // Search and Filter
  searchQuery = '';
  selectedSpecialization = '';
  sortBy = 'name';
  
  // Pagination
  currentPage = 1;
  itemsPerPage = 10;

  apiUrl = "http://localhost:3007/api/doctor";

  constructor(private http: HttpClient,  private cdr: ChangeDetectorRef, private router: Router) {}

  ngOnInit() {
    this.loadDoctors();
  }

  loadDoctors() {
    this.loading = true;
    this.http.get(this.apiUrl)
      .subscribe({
        next: (res: any) => {
          this.doctors = res.doctors || [];
          this.filteredDoctors = [...this.doctors];
          this.sortDoctors();
          this.loading = false;
             this.cdr.detectChanges();
        },
        error: (error) => {
          console.error('Error loading doctors:', error);
          this.loading = false;
        }
      });
  }

  filterDoctors() {
    let filtered = [...this.doctors];
    
    // Search filter
    if (this.searchQuery) {
      const query = this.searchQuery.toLowerCase();
      filtered = filtered.filter(d => 
        d.name?.toLowerCase().includes(query) ||
        d.email?.toLowerCase().includes(query) ||
        d.specialization?.toLowerCase().includes(query) ||
        d.hospital?.toLowerCase().includes(query)
      );
    }
    
    // Specialization filter
    if (this.selectedSpecialization) {
      filtered = filtered.filter(d => 
        d.specialization === this.selectedSpecialization
      );
    }
    
    this.filteredDoctors = filtered;
    this.currentPage = 1;
    this.sortDoctors();
  }

  sortDoctors() {
    switch(this.sortBy) {
      case 'name':
        this.filteredDoctors.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'experience':
        this.filteredDoctors.sort((a, b) => 
          (b.experience || 0) - (a.experience || 0)
        );
        break;
      case 'createdAt':
        this.filteredDoctors.sort((a, b) => 
          new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime()
        );
        break;
    }
  }

  deleteDoctor(id: string) {
    if (!confirm("Are you sure you want to delete this doctor? This action cannot be undone.")) {
      return;
    }

    this.http.delete(`${this.apiUrl}/${id}`)
      .subscribe({
        next: () => {
          alert("Doctor deleted successfully!");
          this.loadDoctors();
        },
        error: (error) => {
          alert("Failed to delete doctor. Please try again.");
          console.error('Delete error:', error);
        }
      });
  }

  viewDoctor(id: string) {
    this.router.navigate(['/admin/doctor', id]);
  }

  addNewDoctor() {
    this.router.navigate(['/admin/register-doctor']);
  }

  goBack() {
    this.router.navigate(['/admin/dashboard']);
  }

  clearFilters() {
    this.searchQuery = '';
    this.selectedSpecialization = '';
    this.filteredDoctors = [...this.doctors];
    this.sortDoctors();
  }

  // Helper methods
  getInitials(name: string): string {
    if (!name) return 'DR';
    const parts = name.split(' ');
    if (parts.length >= 2) {
      return (parts[0].charAt(0) + parts[1].charAt(0)).toUpperCase();
    }
    return name.charAt(0).toUpperCase();
  }

  getExperiencePercentage(experience: number): number {
    if (!experience) return 0;
    return Math.min((experience / 30) * 100, 100);
  }

  getUniqueSpecializations(): string[] {
    const specializations = this.doctors
      .map(d => d.specialization)
      .filter(spec => spec && spec.trim() !== '');
    return [...new Set(specializations)].sort();
  }

  getActiveTodayCount(): number {
    // This would ideally come from backend
    // For now, return a mock count
    return Math.floor(this.doctors.length * 0.7);
  }

  getAverageExperience(): number {
    if (this.doctors.length === 0) return 0;
    const totalExp = this.doctors.reduce((sum, d) => sum + (d.experience || 0), 0);
    return Math.round(totalExp / this.doctors.length);
  }

  getSpecializationCount(): number {
    return this.getUniqueSpecializations().length;
  }

  // Pagination methods
  prevPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
    }
  }

  nextPage() {
    if (this.currentPage * this.itemsPerPage < this.filteredDoctors.length) {
      this.currentPage++;
    }
  }
}