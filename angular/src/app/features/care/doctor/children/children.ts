import { Component, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-doctor-children',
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
               class="flex items-center gap-2 px-5 py-2 text-gray-600 hover:text-blue-600 hover:bg-gray-50 rounded-lg font-medium transition-colors">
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
               class="flex items-center gap-2 px-5 py-2 text-blue-600 bg-blue-50 rounded-lg font-medium">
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
        <!-- Page Header -->
        <div class="mb-8">
          <div class="flex items-center justify-between">
            <div>
              <h1 class="text-3xl font-bold text-gray-900 mb-2">👶 Children Under Your Care</h1>
              <p class="text-gray-600">View and manage children's health records and milestones</p>
            </div>
            <div class="flex items-center gap-3">
              <span class="px-4 py-2 bg-blue-50 text-blue-600 rounded-lg font-medium">
                {{ children.length }} Children
              </span>
              <button (click)="loadChildren()" 
                      class="p-2 text-gray-500 hover:text-blue-600 hover:bg-gray-100 rounded-lg transition-colors">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
                </svg>
              </button>
            </div>
          </div>
        </div>

        <!-- Stats Overview -->
        <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div class="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            <div class="flex items-start justify-between">
              <div>
                <p class="text-gray-500 text-sm font-medium mb-1">Total Children</p>
                <p class="text-3xl font-bold text-gray-900">{{ children.length }}</p>
              </div>
              <div class="p-3 bg-blue-50 rounded-lg">
                <svg class="w-6 h-6 text-blue-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 4.5c1.5 0 3 1.5 3 3v1.5h-6v-1.5c0-1.5 1.5-3 3-3z"/>
                </svg>
              </div>
            </div>
          </div>

          <div class="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            <div class="flex items-start justify-between">
              <div>
                <p class="text-gray-500 text-sm font-medium mb-1">Male</p>
                <p class="text-3xl font-bold text-gray-900">{{ getGenderCount('male') }}</p>
              </div>
              <div class="p-3 bg-blue-50 rounded-lg">
                <svg class="w-6 h-6 text-blue-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z"/>
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0"/>
                </svg>
              </div>
            </div>
          </div>

          <div class="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            <div class="flex items-start justify-between">
              <div>
                <p class="text-gray-500 text-sm font-medium mb-1">Female</p>
                <p class="text-3xl font-bold text-gray-900">{{ getGenderCount('female') }}</p>
              </div>
              <div class="p-3 bg-pink-50 rounded-lg">
                <svg class="w-6 h-6 text-pink-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 4.5c1.5 0 3 1.5 3 3v1.5h-6v-1.5c0-1.5 1.5-3 3-3z"/>
                </svg>
              </div>
            </div>
          </div>

          <div class="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            <div class="flex items-start justify-between">
              <div>
                <p class="text-gray-500 text-sm font-medium mb-1">Avg. Age</p>
                <p class="text-3xl font-bold text-gray-900">{{ getAverageAge() }}</p>
              </div>
              <div class="p-3 bg-green-50 rounded-lg">
                <svg class="w-6 h-6 text-green-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                </svg>
              </div>
            </div>
          </div>
        </div>

        <!-- Children Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <!-- Empty State -->
          <div *ngIf="children.length === 0" class="col-span-full">
            <div class="bg-white rounded-xl border border-gray-200 p-12 text-center shadow-sm">
              <svg class="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5 0a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z"/>
              </svg>
              <p class="text-gray-900 font-medium mb-2">No children found</p>
              <p class="text-gray-500 text-sm mb-6">Children assigned to you will appear here</p>
            </div>
          </div>

          <!-- Child Cards -->
          <div *ngFor="let child of children" 
               class="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
            <!-- Card Header -->
            <div class="p-6 border-b border-gray-100">
              <div class="flex items-start justify-between">
                <div class="flex items-center gap-3">
                  <div class="w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold"
                       [ngClass]="child.gender === 'male' ? 'bg-blue-100 text-blue-800' : 'bg-pink-100 text-pink-800'">
                    {{ child.name?.charAt(0) }}
                  </div>
                  <div>
                    <h3 class="font-bold text-gray-900 text-lg">{{ child.name }}</h3>
                    <div class="flex items-center gap-2 mt-1">
                      <span class="px-2 py-1 bg-gray-100 text-gray-600 text-xs font-medium rounded-full">
                        {{ child.gender }}
                      </span>
                      <span class="text-gray-500 text-sm">
                        Age: {{ calculateAge(child.dob) }}
                      </span>
                    </div>
                  </div>
                </div>
                <span class="px-3 py-1 bg-blue-50 text-blue-600 text-xs font-medium rounded-full">
                  ID: {{ child._id?.slice(-6) }}
                </span>
              </div>
            </div>

            <!-- Child Details -->
            <div class="p-6">
              <div class="grid grid-cols-2 gap-4 mb-6">
                <div>
                  <p class="text-xs text-gray-500 mb-1">Date of Birth</p>
                  <p class="font-medium text-gray-900">{{ child.dob | date:'mediumDate' }}</p>
                </div>
                <div>
                  <p class="text-xs text-gray-500 mb-1">Blood Group</p>
                  <p class="font-medium text-gray-900">{{ child.bloodGroup || 'Not specified' }}</p>
                </div>
                <div>
                  <p class="text-xs text-gray-500 mb-1">Birth Weight</p>
                  <p class="font-medium text-gray-900">{{ child.birthWeight || 'N/A' }} kg</p>
                </div>
                <div>
                  <p class="text-xs text-gray-500 mb-1">Birth Height</p>
                  <p class="font-medium text-gray-900">{{ child.birthHeight || 'N/A' }} cm</p>
                </div>
              </div>

              <!-- Parent Info -->
              <div class="mb-6">
                <p class="text-xs text-gray-500 mb-2">Parent Information</p>
                <div class="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <div class="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                    <svg class="w-4 h-4 text-gray-600" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"/>
                    </svg>
                  </div>
                  <div>
                    <p class="font-medium text-gray-900">{{ child.parent?.name || 'No parent info' }}</p>
                    <p class="text-xs text-gray-500">{{ child.parent?.email || '' }}</p>
                  </div>
                </div>
              </div>

              <!-- Action Buttons -->
              <div class="grid grid-cols-2 gap-3">
                <button (click)="viewMilestones(child._id)"
                        class="py-2.5 px-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-medium rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
                  <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M13 10V3L4 14h7v7l9-11h-7z"/>
                  </svg>
                  Milestones
                </button>
                <button (click)="viewVaccinations(child)"
                        class="py-2.5 px-4 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-center gap-2">
                  <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17 3.34a10 10 0 1 1 -14.995 8.984L2 12l.005-.324A10 10 0 0 1 17 3.34z"/>
                  </svg>
                  Vaccines
                </button>
              </div>
            </div>

            <!-- Footer Stats -->
            <div class="px-6 py-4 bg-gray-50 border-t border-gray-100">
              <div class="flex items-center justify-between">
                <div class="text-center">
                  <p class="text-xs text-gray-500">Last Visit</p>
                  <p class="text-sm font-medium text-gray-900">{{ getLastVisit(child) }}</p>
                </div>
                <div class="text-center">
                  <p class="text-xs text-gray-500">Vaccinations</p>
                  <p class="text-sm font-medium text-gray-900">{{ child.vaccinationCount || 0 }}</p>
                </div>
                <div class="text-center">
                  <p class="text-xs text-gray-500">Milestones</p>
                  <p class="text-sm font-medium text-gray-900">{{ child.milestoneCount || 0 }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  `
})
export class DoctorChildrenComponent implements OnInit {
  children: any[] = [];
  doctor: any = null;

  constructor(
    private http: HttpClient,
    private router: Router,
    private cdr: ChangeDetectorRef,
    @Inject(PLATFORM_ID) private platformId: any
  ) {}

  ngOnInit() {
    if (!isPlatformBrowser(this.platformId)) return;

    const stored = localStorage.getItem("doctorData");
    if (stored) this.doctor = JSON.parse(stored);

    if (this.doctor?._id) {
      this.loadChildren();
    }
  }

  loadChildren() {
    this.http.get(`http://localhost:3007/api/child/by-doctor/${this.doctor._id}`)
      .subscribe((res: any) => {
        if (res.success) {
          this.children = res.children;
          this.cdr.detectChanges();
        }
      });
  }

  getGenderCount(gender: string): number {
    return this.children.filter(child => child.gender?.toLowerCase() === gender).length;
  }

  getAverageAge(): string {
    if (this.children.length === 0) return '0';
    const totalMonths = this.children.reduce((sum, child) => {
      if (!child.dob) return sum;
      const birthDate = new Date(child.dob);
      const today = new Date();
      let months = (today.getFullYear() - birthDate.getFullYear()) * 12;
      months += today.getMonth() - birthDate.getMonth();
      return sum + months;
    }, 0);
    const avgMonths = totalMonths / this.children.length;
    if (avgMonths < 12) return `${Math.round(avgMonths)}m`;
    return `${Math.round(avgMonths / 12)}y`;
  }

  calculateAge(dob: string): string {
    if (!dob) return 'N/A';
    const birthDate = new Date(dob);
    const today = new Date();
    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    
    if (months < 0) {
      years--;
      months += 12;
    }
    
    if (years === 0) return `${months} months`;
    return years < 2 ? `${years} year ${months} months` : `${years} years`;
  }

  getLastVisit(child: any): string {
    // This would ideally come from the API
    return '2 weeks ago';
  }

  viewMilestones(childId: string) {
    this.router.navigate(['/doctor/milestone', childId]);
  }

  viewVaccinations(child: any) {
    // Navigate to vaccinations page with child filter
    this.router.navigate(['/doctor/vaccinations'], { 
      queryParams: { childId: child._id } 
    });
  }

  logout() {
    localStorage.removeItem("doctorData");
    this.router.navigate(['/auth/login']);
  }
}