import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Router, RouterModule } from '@angular/router';

import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-parent-doctor-list',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule, RouterModule],

  template: `
    <div class="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 p-4 md:p-8">
      <!-- Header -->
      <div class="max-w-7xl mx-auto">
        <div class="mb-8">
          <h1 class="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
            👨‍⚕️ Find Your Child's Doctor
          </h1>
          <p class="text-gray-600">
            Browse through our network of certified pediatricians and specialists
          </p>
        </div>

        <!-- Search and Filter -->
        <div class="mb-8 p-6 bg-white rounded-2xl shadow-lg">
          <div class="flex flex-col md:flex-row gap-4">
            <div class="flex-1">
              <div class="relative">
                <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg class="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <input 
                  type="text" 
                  [(ngModel)]="searchQuery"
                  (ngModelChange)="filterDoctors()"
                  placeholder="Search doctors by name, specialization or hospital..." 
                  class="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                >
              </div>
            </div>
            
            <div class="flex gap-4">
              <select 
                [(ngModel)]="selectedSpecialization"
                (ngModelChange)="filterDoctors()"
                class="px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              >
                <option value="">All Specializations</option>
                <option *ngFor="let spec of specializations" [value]="spec">{{spec}}</option>
              </select>
              
              <button (click)="filterDoctors()" class="px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition flex items-center gap-2">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                </svg>
                Filter
              </button>
            </div>
          </div>
        </div>

        <!-- Doctor Cards Grid -->
        <div *ngIf="filteredDoctors.length > 0; else noDoctors" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          <div 
            *ngFor="let doctor of filteredDoctors" 
            class="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 hover:border-blue-200"
          >
            <!-- Doctor Header -->
            <div class="p-6 border-b border-gray-100">
              <div class="flex items-start gap-4">
                <div class="flex-shrink-0">
                  <div class="w-16 h-16 rounded-full bg-gradient-to-br from-blue-100 to-indigo-100 flex items-center justify-center text-2xl">
                    {{ doctor.name?.charAt(0) || '👨‍⚕️' }}
                  </div>
                </div>
                
                <div class="flex-1">
                  <h3 class="text-xl font-bold text-gray-800">{{ doctor.name }}</h3>
                  <div class="flex items-center gap-2 mt-1">
                    <span class="px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full">
                      {{ doctor.specialization }}
                    </span>
                    <span class="text-sm text-gray-500 flex items-center gap-1">
                      <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fill-rule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clip-rule="evenodd" />
                      </svg>
                      {{ doctor.city || 'N/A' }}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Doctor Details -->
            <div class="p-6">
              <div class="space-y-4">
                <div class="flex items-center gap-3">
                  <div class="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center">
                    <svg class="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                  </div>
                  <div>
                    <p class="text-sm text-gray-500">Hospital</p>
                    <p class="font-medium text-gray-800">{{ doctor.hospital }}</p>
                  </div>
                </div>

                <div class="flex items-center gap-3">
                  <div class="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center">
                    <svg class="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <p class="text-sm text-gray-500">Email</p>
                    <p class="font-medium text-gray-800">{{ doctor.email }}</p>
                  </div>
                </div>

                <div class="flex items-center gap-3">
                  <div class="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center">
                    <svg class="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <p class="text-sm text-gray-500">Phone</p>
                    <p class="font-medium text-gray-800">{{ doctor.phone }}</p>
                  </div>
                </div>

                <div class="flex items-center gap-3">
                  <div class="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center">
                    <svg class="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div class="flex-1">
                    <p class="text-sm text-gray-500">Experience</p>
                    <div class="flex items-center gap-2">
                      <p class="font-medium text-gray-800">{{ doctor.experience }} years</p>
                      <div class="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div 
                          class="h-full bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full"
                          [style.width.%]="getExperienceWidth(doctor.experience)"
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- Rating -->
                <div *ngIf="doctor.rating" class="flex items-center gap-3">
                  <div class="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center">
                    <svg class="w-4 h-4 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  </div>
                  <div>
                    <p class="text-sm text-gray-500">Rating</p>
                    <div class="flex items-center gap-2">
                      <span class="font-medium text-gray-800">{{ doctor.rating }}</span>
                      <div class="flex">
                        <svg *ngFor="let star of getStars(doctor.rating)" class="w-4 h-4 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Action Buttons -->
            <div class="p-6 pt-4 border-t border-gray-100">
              <button 
                (click)="bookNow(doctor)"
                class="w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-medium rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
              >
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                Book Appointment
              </button>
              
              <div class="flex gap-3 mt-3">
                <button 
                  (click)="viewProfile(doctor)"
                  class="flex-1 py-2 border border-gray-300 text-gray-700 font-medium rounded-xl hover:bg-gray-50 transition"
                >
                  View Profile
                </button>
                <button 
                  (click)="callDoctor(doctor)"
                  class="flex-1 py-2 border border-blue-500 text-blue-600 font-medium rounded-xl hover:bg-blue-50 transition flex items-center justify-center gap-2"
                >
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  Call Now
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- No Doctors Found -->
        <ng-template #noDoctors>
          <div class="text-center py-16">
            <div class="w-24 h-24 mx-auto mb-6 rounded-full bg-gray-100 flex items-center justify-center">
              <svg class="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 class="text-2xl font-bold text-gray-700 mb-2">No Doctors Found</h3>
            <p class="text-gray-600 mb-8">Try adjusting your search or filters</p>
            <button (click)="resetFilters()" class="px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition">
              Reset Filters
            </button>
          </div>
        </ng-template>

        <!-- Stats -->
        <div class="mt-12 grid grid-cols-1 md:grid-cols-4 gap-6">
          <div class="bg-white p-6 rounded-2xl shadow-lg">
            <div class="text-3xl font-bold text-blue-600">{{ filteredDoctors.length }}</div>
            <div class="text-gray-600">Available Doctors</div>
          </div>
          <div class="bg-white p-6 rounded-2xl shadow-lg">
            <div class="text-3xl font-bold text-green-600">{{ specializations.length }}</div>
            <div class="text-gray-600">Specializations</div>
          </div>
          <div class="bg-white p-6 rounded-2xl shadow-lg">
            <div class="text-3xl font-bold text-purple-600">{{ avgExperience | number:'1.0-1' }}</div>
            <div class="text-gray-600">Avg Experience (Years)</div>
          </div>
          <div class="bg-white p-6 rounded-2xl shadow-lg">
            <div class="text-3xl font-bold text-orange-600">{{ topHospital }}</div>
            <div class="text-gray-600">Most Common Hospital</div>
          </div>
        </div>
      </div>
    </div>
  `,

  styles: [`
    :host {
      display: block;
    }
    
    /* Custom scrollbar for the page */
    ::-webkit-scrollbar {
      width: 8px;
    }
    
    ::-webkit-scrollbar-track {
      background: #f1f1f1;
      border-radius: 10px;
    }
    
    ::-webkit-scrollbar-thumb {
      background: linear-gradient(to bottom, #3b82f6, #8b5cf6);
      border-radius: 10px;
    }
    
    /* Animation for cards */
    @keyframes fadeIn {
      from {
        opacity: 0;
        transform: translateY(20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
    
    .animate-fadeIn {
      animation: fadeIn 0.5s ease-out;
    }
  `]
})
export class ParentDoctorListComponent implements OnInit {

  doctors: any[] = [];
  filteredDoctors: any[] = [];
  searchQuery: string = '';
  selectedSpecialization: string = '';
  specializations: string[] = [];
  
  // Stats
  avgExperience: number = 0;
  topHospital: string = '';

  apiUrl = "http://localhost:3007/api/doctor";

  constructor(
    private http: HttpClient,
    private router: Router,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit() {
    this.loadDoctors();
  }

  loadDoctors() {
    this.http.get(`${this.apiUrl}`).subscribe((res: any) => {
      this.doctors = res.doctors || [];
      this.filteredDoctors = [...this.doctors];
      this.extractSpecializations();
      this.calculateStats();
      this.cdr.detectChanges();

    });
  }

  extractSpecializations() {
    const specs = new Set<string>();
    this.doctors.forEach(doctor => {
      if (doctor.specialization) {
        specs.add(doctor.specialization);
      }
    });
    this.specializations = Array.from(specs);
  }

  filterDoctors() {
    this.filteredDoctors = this.doctors.filter(doctor => {
      const matchesSearch = 
        !this.searchQuery ||
        doctor.name?.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        doctor.specialization?.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        doctor.hospital?.toLowerCase().includes(this.searchQuery.toLowerCase());
      
      const matchesSpec = 
        !this.selectedSpecialization ||
        doctor.specialization === this.selectedSpecialization;
      
      return matchesSearch && matchesSpec;
    });
    
    this.calculateStats();
  }

  resetFilters() {
    this.searchQuery = '';
    this.selectedSpecialization = '';
    this.filteredDoctors = [...this.doctors];
    this.calculateStats();
  }

  calculateStats() {
    if (this.filteredDoctors.length === 0) {
      this.avgExperience = 0;
      this.topHospital = 'N/A';
      return;
    }
    
    // Calculate average experience
    const totalExp = this.filteredDoctors.reduce((sum, doc) => sum + (doc.experience || 0), 0);
    this.avgExperience = totalExp / this.filteredDoctors.length;
    
    // Find most common hospital
    const hospitalCount: { [key: string]: number } = {};
    this.filteredDoctors.forEach(doc => {
      if (doc.hospital) {
        hospitalCount[doc.hospital] = (hospitalCount[doc.hospital] || 0) + 1;
      }
    });
    
    const entries = Object.entries(hospitalCount);
    if (entries.length > 0) {
      entries.sort((a, b) => b[1] - a[1]);
      this.topHospital = entries[0][0];
    } else {
      this.topHospital = 'N/A';
    }
  }

  getExperienceWidth(experience: number): number {
    return Math.min((experience / 30) * 100, 100);
  }

  getStars(rating: number): number[] {
    const stars = Math.round(rating);
    return Array(stars).fill(0);
  }

  bookNow(doctor: any) {
    localStorage.setItem("selectedDoctor", JSON.stringify(doctor));
    this.router.navigate(["/parent/select-child"]);
  }

  viewProfile(doctor: any) {
    // Navigate to doctor profile page
    this.router.navigate(["/parent/doctor", doctor._id]);
  }

  callDoctor(doctor: any) {
    if (doctor.phone) {
      window.location.href = `tel:${doctor.phone}`;
    } else {
      alert('Phone number not available');
    }
  }
}