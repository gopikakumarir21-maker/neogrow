import { Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';

import { ChangeDetectorRef } from '@angular/core';


@Component({
  selector: 'app-child-vaccinations',
  standalone: true,
  imports: [CommonModule, HttpClientModule],
  host: { 'ngSkipHydration': '' },

  template: `
    <!-- Main Container -->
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
              <a href="/parent/dashboard" class="text-sm text-gray-600 hover:text-gray-900">Dashboard</a>
              <div class="w-8 h-8 bg-gray-200 rounded-full"></div>
            </div>
          </div>
        </div>
      </nav>

      <!-- Main Content -->
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <!-- Page Header -->
        <div class="mb-8">
          <div class="flex items-center justify-between">
            <div>
              <h1 class="text-2xl font-bold text-gray-900">Vaccination Records</h1>
              <p class="text-gray-600 mt-1">Track your child's immunization schedule and history</p>
            </div>
            
            <!-- Breadcrumb -->
            <div class="text-sm text-gray-500 flex items-center">
              <a href="/parent/dashboard" class="hover:text-blue-600">Dashboard</a>
              <svg class="w-4 h-4 mx-2" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clip-rule="evenodd" />
              </svg>
              <a href="/parent/child/{{childId}}" class="hover:text-blue-600">{{child?.name || 'Child'}}</a>
              <svg class="w-4 h-4 mx-2" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clip-rule="evenodd" />
              </svg>
              <span class="text-gray-900 font-medium">Vaccinations</span>
            </div>
          </div>
        </div>

        <!-- Child Info & Stats -->
        <div *ngIf="child" class="bg-white rounded-xl border border-gray-200 p-6 mb-8 shadow-sm">
          <div class="flex items-center justify-between">
            <div class="flex items-center space-x-4">
              <div class="w-16 h-16 bg-gradient-to-br from-green-100 to-emerald-100 rounded-xl flex items-center justify-center">
                <span class="text-3xl">💉</span>
              </div>
              <div>
                <h2 class="text-xl font-bold text-gray-900">{{child.name}}'s Vaccination Records</h2>
                <div class="flex items-center space-x-4 mt-2">
                  <div class="flex items-center">
                    <svg class="w-4 h-4 text-gray-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <span class="text-sm text-gray-600">{{child.dob | date:'mediumDate'}}</span>
                  </div>
                  <div class="flex items-center">
                    <svg class="w-4 h-4 text-gray-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5 0a5.5 5.5 0 11-11 0 5.5 5.5 0 0111 0z" />
                    </svg>
                    <span class="text-sm text-gray-600">{{child.gender | titlecase}}</span>
                  </div>
                  <div class="flex items-center">
                    <svg class="w-4 h-4 text-gray-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                    </svg>
                    <span class="text-sm text-gray-600">{{child.bloodGroup || 'Not set'}}</span>
                  </div>
                </div>
              </div>
            </div>
            
            <!-- Age Display -->
            <div class="text-center">
              <div class="text-3xl font-bold text-green-600">{{calculateAge(child.dob)}}</div>
              <div class="text-sm text-gray-600">Current Age</div>
            </div>
          </div>
        </div>

        <!-- Content Grid -->
        <div class="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <!-- Left Column - Stats & Info -->
          <div class="lg:col-span-1 space-y-6">
            <!-- Vaccination Stats -->
            <div class="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
              <h3 class="font-semibold text-gray-900 mb-4">Vaccination Overview</h3>
              <div class="space-y-4">
                <div>
                  <div class="flex justify-between items-center mb-1">
                    <span class="text-sm text-gray-600">Total Vaccinations</span>
                    <span class="font-semibold text-gray-900">{{vaccinations.length}}</span>
                  </div>
                  <div class="w-full bg-gray-200 rounded-full h-2">
                    <div class="bg-green-600 h-2 rounded-full" [style.width.%]="getCompletionPercentage()"></div>
                  </div>
                </div>
                
                <div class="grid grid-cols-2 gap-4">
                  <div class="text-center p-3 bg-blue-50 rounded-lg">
                    <div class="text-lg font-bold text-blue-600">{{getUpcomingVaccinations()}}</div>
                    <div class="text-xs text-gray-600">Upcoming</div>
                  </div>
                  <div class="text-center p-3 bg-green-50 rounded-lg">
                    <div class="text-lg font-bold text-green-600">{{getCompletedVaccinations()}}</div>
                    <div class="text-xs text-gray-600">Completed</div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Next Due -->
            <div class="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl border border-blue-200 p-6">
              <h3 class="font-semibold text-gray-900 mb-4">Next Vaccination Due</h3>
              <div *ngIf="getNextDueVaccination() as nextVaccination" class="text-center">
                <div class="text-2xl font-bold text-blue-700">{{nextVaccination.vaccineName}}</div>
                <div class="text-sm text-gray-600 mt-2">Due on</div>
                <div class="text-lg font-semibold text-gray-900">{{nextVaccination.dueDate | date:'MMM d, yyyy'}}</div>
                <div class="text-xs text-gray-500 mt-4">{{getDaysUntilDue(nextVaccination.dueDate)}} days remaining</div>
              </div>
              <div *ngIf="!getNextDueVaccination()" class="text-center py-4">
                <svg class="w-8 h-8 text-gray-400 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p class="mt-2 text-sm text-gray-600">All vaccinations completed!</p>
              </div>
            </div>

            <!-- Quick Actions -->
            <div class="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
              <h3 class="font-semibold text-gray-900 mb-4">Quick Actions</h3>
              <div class="space-y-3">
                <button class="w-full bg-white hover:bg-green-50 border border-green-200 text-green-700 font-medium py-2.5 px-4 rounded-lg transition duration-200 text-sm flex items-center justify-center space-x-2">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>Mark as Administered</span>
                </button>
              
                <button class="w-full bg-white hover:bg-blue-50 border border-blue-200 text-blue-700 font-medium py-2.5 px-4 rounded-lg transition duration-200 text-sm flex items-center justify-center space-x-2">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <span>Schedule Reminder</span>
                </button>
              </div>
            </div>
          </div>

          <!-- Right Column - Vaccinations List -->
          <div class="lg:col-span-3">
            <!-- Loading State -->
            <div *ngIf="loading" class="bg-white rounded-xl border border-gray-200 p-12 text-center">
              <div class="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
              <p class="mt-4 text-gray-600">Loading vaccination records...</p>
            </div>

            <!-- Empty State -->
            <div *ngIf="!loading && vaccinations.length === 0" class="bg-white rounded-xl border border-gray-200 p-12 text-center">
              <svg class="w-16 h-16 text-gray-400 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <h3 class="mt-6 text-lg font-medium text-gray-900">No Vaccination Records</h3>
              <p class="mt-2 text-gray-600 max-w-md mx-auto">
                No vaccination data has been recorded for {{child?.name}}. Records will appear here after your child receives vaccinations.
              </p>
            </div>

            <!-- Vaccinations List -->
            <div *ngIf="!loading && vaccinations.length > 0" class="space-y-6">
              <!-- Filter/Search -->
              <div class="bg-white rounded-xl border border-gray-200 p-4">
                <div class="flex items-center justify-between">
                  <div class="flex items-center space-x-4">
                    <button class="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition">
                      All Vaccines
                    </button>
                    <button class="px-4 py-2 bg-gray-100 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-200 transition">
                      Completed
                    </button>
                    <button class="px-4 py-2 bg-gray-100 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-200 transition">
                      Upcoming
                    </button>
                  </div>
                  <div class="text-sm text-gray-500">
                    Showing {{vaccinations.length}} records
                  </div>
                </div>
              </div>

              <!-- Vaccination Cards -->
              <div class="space-y-4">
                <div *ngFor="let v of vaccinations" 
                     class="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden hover:shadow-md transition">
                  
                  <!-- Vaccine Header -->
                  <div class="p-6 border-b border-gray-100">
                    <div class="flex items-center justify-between">
                      <div class="flex items-center space-x-4">
                        <div class="w-12 h-12 bg-gradient-to-br from-green-100 to-emerald-100 rounded-lg flex items-center justify-center">
                          <span class="text-2xl">💉</span>
                        </div>
                        <div>
                          <h3 class="text-lg font-semibold text-gray-900">{{v.vaccineName}}</h3>
                          <div class="flex items-center space-x-4 mt-1">
                            <span class="text-sm text-gray-600">
                              Given on {{v.dateGiven | date:'mediumDate'}}
                            </span>
                            <span class="text-gray-400">•</span>
                            <span class="text-sm text-gray-500">Age: {{getVaccineAge(v)}}</span>
                          </div>
                        </div>
                      </div>
                      <div class="px-4 py-2 bg-green-100 text-green-800 text-sm font-medium rounded-full flex items-center">
                        <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                        </svg>
                        Completed
                      </div>
                    </div>
                  </div>

                  <!-- Vaccine Details -->
                  <div class="p-6">
                    <!-- Details Grid -->
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                      <div class="space-y-2">
                        <h4 class="text-sm font-medium text-gray-500">Batch Number</h4>
                        <p class="text-gray-900">{{v.batchNumber || 'N/A'}}</p>
                      </div>
                      <div class="space-y-2">
                        <h4 class="text-sm font-medium text-gray-500">Administered By</h4>
                        <p class="text-gray-900">{{v.administeredBy || 'N/A'}}</p>
                      </div>
                      <div class="space-y-2">
                        <h4 class="text-sm font-medium text-gray-500">Next Dose Due</h4>
                        <p class="text-gray-900">{{v.nextDoseDate ? (v.nextDoseDate | date:'mediumDate') : 'N/A'}}</p>
                      </div>
                    </div>

                    <!-- Doctor Notes -->
                    <div *ngIf="v.doctorNotes" class="mt-6">
                      <h4 class="text-sm font-medium text-gray-700 mb-2">Doctor's Notes</h4>
                      <div class="bg-blue-50 rounded-lg p-4">
                        <p class="text-blue-800">{{v.doctorNotes}}</p>
                      </div>
                    </div>

                    <!-- Side Effects -->
                    <div *ngIf="v.sideEffects" class="mt-6">
                      <h4 class="text-sm font-medium text-gray-700 mb-2">Observed Side Effects</h4>
                      <div class="bg-yellow-50 rounded-lg p-4">
                        <p class="text-yellow-800">{{v.sideEffects}}</p>
                      </div>
                    </div>

                    <!-- Administered At -->
                    <div class="mt-6 pt-6 border-t border-gray-100">
                      <div class="flex items-center justify-between">
                        <div class="flex items-center">
                          <div class="w-8 h-8 bg-gray-200 rounded-full mr-3"></div>
                          <div>
                            <p class="text-sm font-medium text-gray-900">Administered by Dr. {{v.doctor?.name || 'Unknown'}}</p>
                            <p class="text-xs text-gray-500">{{v.location || 'Hospital/Clinic'}}</p>
                          </div>
                        </div>
                        <div class="text-right">
                          <p class="text-sm text-gray-500">Recorded on</p>
                          <p class="text-sm font-medium text-gray-900">{{v.createdAt | date:'mediumDate'}}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

          
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class ChildVaccinationsComponent implements OnInit {

  childId = "";
  child: any = null;
  parent: any = null;
  vaccinations: any[] = [];
  loading = true;

  constructor(
    private http: HttpClient,
    private route: ActivatedRoute,
    private router: Router,
    private cdr: ChangeDetectorRef,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit() {
    if (!isPlatformBrowser(this.platformId)) return;

    this.route.paramMap.subscribe(params => {
      this.childId = params.get("childId") || "";
      this.child = JSON.parse(localStorage.getItem("selectedChild") || "null");
      const parentData = localStorage.getItem("parentData");
      this.parent = parentData ? JSON.parse(parentData) : null;

      if (!this.childId || !this.child) {
        alert("Child info missing");
        this.router.navigate(["/parent/children"]);
        return;
      }

      this.loadVaccinations();
    });
  }

  loadVaccinations() {
    this.loading = true;
    this.http.get(`http://localhost:3007/api/vaccination/child/${this.childId}`)
      .subscribe((res: any) => {
        this.vaccinations = res.vaccinations || [];
        this.loading = false;
         this.cdr.detectChanges();
      });
  }

  // Helper Methods
  calculateAge(dob: string): string {
    if (!dob) return 'N/A';
    const birthDate = new Date(dob);
    const now = new Date();
    const years = now.getFullYear() - birthDate.getFullYear();
    if (years > 0) return `${years} year${years > 1 ? 's' : ''}`;
    const months = now.getMonth() - birthDate.getMonth();
    return `${Math.max(months, 1)} month${months > 1 ? 's' : ''}`;
  }

  getCompletionPercentage(): number {
    const totalExpected = 20; // Standard vaccination schedule
    return Math.min((this.vaccinations.length / totalExpected) * 100, 100);
  }

  getUpcomingVaccinations(): number {
    return this.vaccinations.filter(v => 
      new Date(v.dueDate) > new Date() && !v.dateGiven
    ).length;
  }

  getCompletedVaccinations(): number {
    return this.vaccinations.filter(v => v.dateGiven).length;
  }

  getNextDueVaccination(): any {
    const upcoming = this.vaccinations.filter(v => 
      new Date(v.dueDate) > new Date() && !v.dateGiven
    );
    if (upcoming.length === 0) return null;
    return upcoming.sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime())[0];
  }

  getDaysUntilDue(dueDate: string): number {
    const due = new Date(dueDate);
    const today = new Date();
    const diffTime = due.getTime() - today.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  }

  getVaccineAge(vaccination: any): string {
    if (!vaccination.dateGiven) return 'N/A';
    const vaccineDate = new Date(vaccination.dateGiven);
    const birthDate = new Date(this.child.dob);
    
    const months = (vaccineDate.getFullYear() - birthDate.getFullYear()) * 12 +
                   (vaccineDate.getMonth() - birthDate.getMonth());
    
    if (months >= 12) {
      const years = Math.floor(months / 12);
      return `${years} year${years > 1 ? 's' : ''}`;
    }
    return `${months} month${months > 1 ? 's' : ''}`;
  }
}