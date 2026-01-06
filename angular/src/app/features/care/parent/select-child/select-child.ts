import { Component, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Router } from '@angular/router';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-select-child',
  standalone: true,
  imports: [CommonModule, HttpClientModule],

  template: `
    <!-- Parent Dashboard Container -->
    <div class="min-h-screen bg-gray-50">
      <!-- Navigation Bar -->
      <nav class="bg-white shadow-sm border-b border-gray-200">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex justify-between items-center h-16">
            <!-- Logo -->
            <div class="flex items-center space-x-2">
              <div class="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center">
                <span class="text-white font-bold text-lg">P</span>
              </div>
              <span class="text-xl font-bold text-gray-800">ParentCare</span>
            </div>

            <!-- User Menu -->
            <div class="flex items-center space-x-4">
              <button class="p-2 text-gray-600 hover:text-gray-900">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
              </button>
              <div class="flex items-center space-x-3">
                <div class="w-8 h-8 bg-gray-200 rounded-full"></div>
                <span class="text-sm font-medium text-gray-700">{{parent?.name || 'Parent'}}</span>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <!-- Main Content -->
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <!-- Page Header -->
        <div class="mb-8">
          <h1 class="text-2xl font-bold text-gray-900">Select Child for Appointment</h1>
          <p class="text-gray-600 mt-1">Choose which child you want to book appointment for</p>
          
          <!-- Breadcrumb -->
          <div class="flex items-center mt-4 text-sm text-gray-500">
            <a href="/parent/dashboard" class="hover:text-blue-600">Dashboard</a>
            <svg class="w-4 h-4 mx-2" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clip-rule="evenodd" />
            </svg>
            <span class="text-gray-900 font-medium">Select Child</span>
          </div>
        </div>

        <!-- Doctor Info Card -->
        <div *ngIf="selectedDoctor" class="bg-white rounded-lg border border-gray-200 p-6 mb-8 shadow-sm">
          <div class="flex items-center justify-between">
            <div class="flex items-center space-x-4">
              <div class="w-12 h-12 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-lg flex items-center justify-center">
                <svg class="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <div>
                <h3 class="font-semibold text-gray-900">Dr. {{selectedDoctor.name}}</h3>
                <div class="flex items-center space-x-3 mt-1">
                  <span class="text-sm text-gray-600">{{selectedDoctor.specialization}}</span>
                  <span class="text-gray-400">•</span>
                  <span class="text-sm text-gray-600">{{selectedDoctor.hospital}}</span>
                </div>
              </div>
            </div>
            <button (click)="changeDoctor()" class="text-sm text-blue-600 hover:text-blue-800 font-medium">
              Change Doctor
            </button>
          </div>
        </div>

        <!-- Children Grid -->
        <div *ngIf="children.length > 0" class="mb-12">
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div *ngFor="let child of children" 
                 class="bg-white rounded-xl border border-gray-200 hover:border-blue-300 transition-all duration-200 hover:shadow-lg overflow-hidden">
              
              <!-- Card Header -->
              <div class="p-6 pb-0">
                <div class="flex items-start justify-between">
                  <div class="flex items-center space-x-4">
                    <div class="w-14 h-14 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg flex items-center justify-center">
                      <span class="text-2xl">{{getChildEmoji(child)}}</span>
                    </div>
                    <div>
                      <h3 class="text-lg font-semibold text-gray-900">{{child.name}}</h3>
                      <div class="flex items-center space-x-2 mt-1">
                        <span class="text-sm text-gray-600">{{child.gender | titlecase}}</span>
                        <span class="text-gray-400">•</span>
                        <span class="text-sm text-gray-600">{{calculateAge(child.dob)}}</span>
                      </div>
                    </div>
                  </div>
                  <span class="px-3 py-1 bg-red-50 text-red-700 text-xs font-semibold rounded-full">
                    {{child.bloodGroup || 'N/A'}}
                  </span>
                </div>
              </div>

              <!-- Card Body -->
              <div class="p-6 pt-4">
                <!-- Stats -->
                <div class="grid grid-cols-3 gap-3 mb-4">
                  <div class="text-center p-3 bg-gray-50 rounded-lg">
                    <div class="text-xs text-gray-500">Last Height</div>
                    <div class="text-sm font-semibold text-gray-900">{{child.lastHeight || '--'}} cm</div>
                  </div>
                  <div class="text-center p-3 bg-gray-50 rounded-lg">
                    <div class="text-xs text-gray-500">Last Weight</div>
                    <div class="text-sm font-semibold text-gray-900">{{child.lastWeight || '--'}} kg</div>
                  </div>
                  <div class="text-center p-3 bg-gray-50 rounded-lg">
                    <div class="text-xs text-gray-500">Last Visit</div>
                    <div class="text-sm font-semibold text-gray-900">{{child.lastVisit ? (child.lastVisit | date:'MMM d') : 'Never'}}</div>
                  </div>
                </div>

                <!-- Details -->
                <div class="space-y-3">
                  <div class="flex items-center">
                    <svg class="w-4 h-4 text-gray-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <span class="text-sm text-gray-600">{{child.dob | date:'MMMM d, yyyy'}}</span>
                  </div>

                  <div *ngIf="child.allergies && child.allergies.length > 0" class="flex items-start">
                    <svg class="w-4 h-4 text-gray-400 mr-2 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.698-.833-2.464 0L4.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                    </svg>
                    <div class="flex-1">
                      <div class="text-sm text-gray-600 mb-1">Allergies:</div>
                      <div class="flex flex-wrap gap-1">
                        <span *ngFor="let allergy of child.allergies.slice(0,2)" class="px-2 py-1 bg-red-50 text-red-700 text-xs rounded-full">
                          {{allergy}}
                        </span>
                        <span *ngIf="child.allergies.length > 2" class="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
                          +{{child.allergies.length - 2}} more
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Card Footer -->
              <div class="border-t border-gray-100 p-6 pt-4">
                <div class="flex space-x-3">
                  <button (click)="selectChild(child)" 
                          class="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 px-4 rounded-lg transition duration-200 flex items-center justify-center space-x-2">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <span>Book Appointment</span>
                  </button>
                  <button (click)="viewChildProfile(child)" 
                          class="px-4 py-2.5 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition duration-200">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- No Children State -->
        <div *ngIf="children.length === 0" class="bg-white rounded-xl border border-gray-200 p-12 text-center">
          <div class="w-20 h-20 mx-auto bg-gradient-to-br from-blue-50 to-indigo-50 rounded-full flex items-center justify-center mb-6">
            <svg class="w-10 h-10 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5 0a5.5 5.5 0 11-11 0 5.5 5.5 0 0111 0z" />
            </svg>
          </div>
          <h3 class="text-xl font-semibold text-gray-900 mb-2">No Children Added</h3>
          <p class="text-gray-600 mb-8 max-w-md mx-auto">
            You haven't added any children yet. Add your first child to start booking appointments and tracking their health.
          </p>
          <button (click)="addChild()" 
                  class="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-lg transition duration-200 inline-flex items-center space-x-2">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
            </svg>
            <span>Add First Child</span>
          </button>
        </div>

        <!-- Quick Stats -->
        <div *ngIf="children.length > 0" class="mt-12">
          <h3 class="text-lg font-semibold text-gray-900 mb-6">Family Overview</h3>
          <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div class="bg-white p-6 rounded-xl border border-gray-200">
              <div class="flex items-center justify-between mb-4">
                <div class="text-sm font-medium text-gray-500">Total Children</div>
                <div class="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                  <svg class="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5 0a5.5 5.5 0 11-11 0 5.5 5.5 0 0111 0z" />
                  </svg>
                </div>
              </div>
              <div class="text-3xl font-bold text-gray-900">{{children.length}}</div>
            </div>

            <div class="bg-white p-6 rounded-xl border border-gray-200">
              <div class="flex items-center justify-between mb-4">
                <div class="text-sm font-medium text-gray-500">Average Age</div>
                <div class="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center">
                  <svg class="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
              <div class="text-3xl font-bold text-gray-900">{{avgChildAge | number:'1.1-1'}} yrs</div>
            </div>

            <div class="bg-white p-6 rounded-xl border border-gray-200">
              <div class="flex items-center justify-between mb-4">
                <div class="text-sm font-medium text-gray-500">Upcoming Appointments</div>
                <div class="w-10 h-10 bg-purple-50 rounded-lg flex items-center justify-center">
                  <svg class="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
              </div>
              <div class="text-3xl font-bold text-gray-900">{{upcomingAppointments}}</div>
            </div>

            <div class="bg-white p-6 rounded-xl border border-gray-200">
              <div class="flex items-center justify-between mb-4">
                <div class="text-sm font-medium text-gray-500">Recent Vaccinations</div>
                <div class="w-10 h-10 bg-red-50 rounded-lg flex items-center justify-center">
                  <svg class="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
              <div class="text-3xl font-bold text-gray-900">{{recentVaccinations}}</div>
            </div>
          </div>
        </div>

        <!-- Quick Actions -->
        <div *ngIf="children.length > 0" class="mt-12">
          <h3 class="text-lg font-semibold text-gray-900 mb-6">Quick Actions</h3>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <button (click)="addChild()" 
                    class="bg-white p-6 rounded-xl border border-gray-200 hover:border-blue-300 hover:shadow-sm transition duration-200 text-left">
              <div class="flex items-center space-x-4">
                <div class="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
                  <svg class="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
                  </svg>
                </div>
                <div>
                  <div class="font-medium text-gray-900">Add New Child</div>
                  <div class="text-sm text-gray-500 mt-1">Register another child</div>
                </div>
              </div>
            </button>

            <button (click)="viewAllAppointments()" 
                    class="bg-white p-6 rounded-xl border border-gray-200 hover:border-blue-300 hover:shadow-sm transition duration-200 text-left">
              <div class="flex items-center space-x-4">
                <div class="w-12 h-12 bg-green-50 rounded-lg flex items-center justify-center">
                  <svg class="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                </div>
                <div>
                  <div class="font-medium text-gray-900">View Appointments</div>
                  <div class="text-sm text-gray-500 mt-1">Check upcoming visits</div>
                </div>
              </div>
            </button>

            <button (click)="changeDoctor()" 
                    class="bg-white p-6 rounded-xl border border-gray-200 hover:border-blue-300 hover:shadow-sm transition duration-200 text-left">
              <div class="flex items-center space-x-4">
                <div class="w-12 h-12 bg-purple-50 rounded-lg flex items-center justify-center">
                  <svg class="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                  </svg>
                </div>
                <div>
                  <div class="font-medium text-gray-900">Change Doctor</div>
                  <div class="text-sm text-gray-500 mt-1">Select different doctor</div>
                </div>
              </div>
            </button>
          </div>
        </div>

      </div>
    </div>
  `
})
export class SelectChildComponent implements OnInit {

  children: any[] = [];
  parent: any = {};
  selectedDoctor: any = null;
  
  // Stats
  upcomingAppointments: number = 0;
  recentVaccinations: number = 0;
  avgChildAge: number = 0;

  apiUrl = "http://localhost:3007/api/child";

  constructor(
    private http: HttpClient,
    private router: Router,
    private cdr: ChangeDetectorRef,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.loadParentData();
      this.loadSelectedDoctor();
    }
  }

  loadParentData() {
    const parentData = localStorage.getItem("parentData");
    if (parentData) {
      this.parent = JSON.parse(parentData);
      this.loadChildren();
      this.cdr.detectChanges();

    }
  }

  loadSelectedDoctor() {
    const doctorData = localStorage.getItem("selectedDoctor");
    if (doctorData) {
      this.selectedDoctor = JSON.parse(doctorData);
      this.cdr.detectChanges();

    }
  }

  loadChildren() {
    this.http.get(`${this.apiUrl}/by-parent/${this.parent._id}`)
      .subscribe((res: any) => {
        this.children = res.children || [];
        this.calculateStats();
        this.enhanceChildrenData();
        this.cdr.detectChanges();

      });
  }

  enhanceChildrenData() {
    // Add mock data for UI - replace with actual API calls
    this.children.forEach(child => {
      child.lastHeight = Math.floor(Math.random() * 30) + 70;
      child.lastWeight = (Math.random() * 10 + 8).toFixed(1);
      child.lastVisit = new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000);
      child.allergies = ['Peanuts', 'Dust'].slice(0, Math.floor(Math.random() * 3));
    });
  }

  calculateStats() {
    if (this.children.length === 0) return;
    
    const totalAge = this.children.reduce((sum, child) => {
      const dob = new Date(child.dob);
      const ageInYears = (Date.now() - dob.getTime()) / (1000 * 60 * 60 * 24 * 365.25);
      return sum + ageInYears;
    }, 0);
    
    this.avgChildAge = totalAge / this.children.length;
    this.upcomingAppointments = this.children.length * 2;
    this.recentVaccinations = this.children.length * 3;
  }

  calculateAge(dob: string): string {
    const birthDate = new Date(dob);
    const now = new Date();
    
    const years = now.getFullYear() - birthDate.getFullYear();
    const months = now.getMonth() - birthDate.getMonth();
    
    if (years > 0) {
      return `${years} year${years > 1 ? 's' : ''}`;
    } else {
      return `${Math.max(months, 1)} month${months > 1 ? 's' : ''}`;
    }
  }

  getChildEmoji(child: any): string {
    const age = this.calculateAge(child.dob);
    if (age.includes('year')) {
      const years = parseInt(age);
      if (years > 5) return '👦';
      if (years > 2) return '🧒';
    }
    return '👶';
  }

  selectChild(child: any) {
    localStorage.setItem("selectedChild", JSON.stringify(child));
    this.router.navigate(["/parent/appointment"]);
  }

  viewChildProfile(child: any) {
    this.router.navigate(["/parent/child", child._id]);
  }

  addChild() {
    this.router.navigate(["/parent/add-child"]);
  }

  viewAllAppointments() {
    this.router.navigate(["/parent/appointments"]);
  }

  changeDoctor() {
    localStorage.removeItem("selectedDoctor");
    this.router.navigate(["/parent/doctors"]);
  }
}