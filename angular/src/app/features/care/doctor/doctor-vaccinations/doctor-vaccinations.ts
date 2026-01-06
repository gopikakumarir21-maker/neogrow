import { Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-doctor-vaccinations',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule, RouterModule],
  host: { 'ngSkipHydration': '' },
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
               class="flex items-center gap-2 px-5 py-2 text-blue-600 bg-blue-50 rounded-lg font-medium">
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
        <!-- Page Header -->
        <div class="mb-8">
          <h1 class="text-3xl font-bold text-gray-900 mb-2">💉 Vaccination Management</h1>
          <p class="text-gray-600">Schedule and manage vaccinations for your patients</p>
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
                  <path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
                </svg>
              </div>
            </div>
          </div>

          <div class="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            <div class="flex items-start justify-between">
              <div>
                <p class="text-gray-500 text-sm font-medium mb-1">Pending Vaccinations</p>
                <p class="text-3xl font-bold text-gray-900">{{ getPendingCount() }}</p>
              </div>
              <div class="p-3 bg-amber-50 rounded-lg">
                <svg class="w-6 h-6 text-amber-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
              </div>
            </div>
          </div>

          <div class="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            <div class="flex items-start justify-between">
              <div>
                <p class="text-gray-500 text-sm font-medium mb-1">Completed</p>
                <p class="text-3xl font-bold text-gray-900">{{ getCompletedCount() }}</p>
              </div>
              <div class="p-3 bg-green-50 rounded-lg">
                <svg class="w-6 h-6 text-green-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
              </div>
            </div>
          </div>

          <div class="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            <div class="flex items-start justify-between">
              <div>
                <p class="text-gray-500 text-sm font-medium mb-1">Due This Week</p>
                <p class="text-3xl font-bold text-gray-900">{{ getDueThisWeek() }}</p>
              </div>
              <div class="p-3 bg-red-50 rounded-lg">
                <svg class="w-6 h-6 text-red-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
              </div>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <!-- Left Column -->
          <div class="space-y-6">
            <!-- Child Selection Card -->
            <div class="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
              <h2 class="text-xl font-bold text-gray-900 mb-4">Select Child</h2>
              <div class="space-y-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Choose Patient</label>
                  <select [(ngModel)]="selectedChildId" 
                          (change)="loadChildVaccinations()"
                          class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white">
                    <option value="">-- Select a child --</option>
                    <option *ngFor="let c of children" [value]="c._id">
                      {{ c.name }} ({{ c.gender }}, Age: {{ calculateAge(c.dob) }})
                    </option>
                  </select>
                </div>

                <!-- Child Info -->
                <div *ngIf="selectedChild" class="bg-gray-50 p-4 rounded-lg">
                  <div class="flex items-center gap-3 mb-3">
                    <div class="w-12 h-12 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full flex items-center justify-center text-blue-800 font-semibold text-lg">
                      {{ selectedChild.name?.charAt(0) }}
                    </div>
                    <div>
                      <h3 class="font-bold text-gray-900">{{ selectedChild.name }}</h3>
                      <p class="text-sm text-gray-600">
                        {{ selectedChild.gender }} • Age: {{ calculateAge(selectedChild.dob) }} • 
                        Parent: {{ selectedChild.parent?.name }}
                      </p>
                    </div>
                  </div>
                </div>

                <div *ngIf="!selectedChildId" class="text-center py-8 text-gray-500">
                  <svg class="w-12 h-12 mx-auto mb-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/>
                  </svg>
                  <p>Select a child to manage vaccinations</p>
                </div>
              </div>
            </div>

            <!-- Schedule Vaccination Card -->
            <div *ngIf="selectedChildId" class="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
              <h2 class="text-xl font-bold text-gray-900 mb-4">Schedule New Vaccination</h2>
              <form (ngSubmit)="saveVaccination()" class="space-y-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Vaccine Name</label>
                  <input type="text" 
                         [(ngModel)]="form.vaccineName" 
                         name="vaccineName"
                         class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                         placeholder="Enter vaccine name"
                         required>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Due Date</label>
                    <input type="date" 
                           [(ngModel)]="form.dueDate" 
                           name="dueDate"
                           class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                           required>
                  </div>

                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Status</label>
                    <select [(ngModel)]="form.status" 
                            name="status"
                            class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white">
                      <option value="pending">Pending</option>
                      <option value="completed">Completed</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                  <textarea [(ngModel)]="form.notes" 
                            name="notes"
                            rows="3"
                            class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            placeholder="Additional notes..."></textarea>
                </div>

                <button type="submit" 
                        class="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-medium py-3 px-4 rounded-lg hover:opacity-90 transition-opacity">
                  Schedule Vaccination
                </button>
              </form>
            </div>
          </div>

          <!-- Right Column - Vaccination List -->
          <div>
            <div class="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
              <div class="px-6 py-4 border-b border-gray-200">
                <div class="flex items-center justify-between">
                  <h2 class="text-xl font-bold text-gray-900">Vaccination Records</h2>
                  <div class="flex gap-2">
                    <button class="px-3 py-1.5 bg-blue-50 text-blue-600 font-medium rounded-lg text-sm">All</button>
                    <button class="px-3 py-1.5 text-gray-600 hover:bg-gray-50 font-medium rounded-lg text-sm">Pending</button>
                    <button class="px-3 py-1.5 text-gray-600 hover:bg-gray-50 font-medium rounded-lg text-sm">Completed</button>
                  </div>
                </div>
              </div>

              <!-- Loading State -->
              <div *ngIf="load" class="p-12 text-center">
                <div class="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mb-4"></div>
                <p class="text-gray-600">Loading vaccinations...</p>
              </div>

              <!-- Empty State -->
              <div *ngIf="!load && vaccinations.length === 0 && selectedChildId" class="p-12 text-center">
                <svg class="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
                <p class="text-gray-900 font-medium mb-2">No vaccinations scheduled</p>
                <p class="text-gray-500 text-sm">Schedule a new vaccination to get started</p>
              </div>

              <!-- Vaccinations List -->
              <div *ngIf="!load && vaccinations.length > 0" class="divide-y divide-gray-200">
                <div *ngFor="let v of vaccinations" 
                     class="p-6 hover:bg-gray-50 transition-colors">
                  <div class="flex items-start justify-between mb-3">
                    <div class="flex-1">
                      <div class="flex items-center gap-3 mb-2">
                        <h3 class="font-bold text-gray-900 text-lg">{{ v.vaccineName }}</h3>
                        <span [class]="getStatusClasses(v.status)" 
                              class="px-3 py-1 rounded-full text-xs font-medium">
                          {{ v.status }}
                        </span>
                      </div>
                      <div class="flex items-center gap-4 text-sm text-gray-600">
                        <div class="flex items-center gap-1">
                          <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                          </svg>
                          <span>Due: {{ v.dueDate | date:'mediumDate' }}</span>
                        </div>
                        <div class="flex items-center gap-1">
                          <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/>
                          </svg>
                          <span>Created: {{ v.createdAt | date:'shortDate' }}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <!-- Notes -->
                  <p *ngIf="v.notes" class="text-gray-600 text-sm mb-4 bg-gray-50 p-3 rounded-lg">
                    <span class="font-medium">Notes:</span> {{ v.notes }}
                  </p>

                  <!-- Actions -->
                  <div class="flex items-center justify-between">
                    <div class="text-sm text-gray-500">
                      Administered by: {{ v.administeredBy || 'Not administered' }}
                    </div>
                    <div class="flex gap-2">
                      <button *ngIf="v.status === 'pending'"
                              (click)="markCompleted(v)"
                              class="px-4 py-2 bg-green-500 hover:bg-green-600 text-white font-medium rounded-lg transition-colors text-sm">
                        Mark Completed
                      </button>
                      <button class="px-4 py-2 border border-gray-300 hover:bg-gray-50 text-gray-700 font-medium rounded-lg transition-colors text-sm">
                        Edit
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  `
})
export class DoctorVaccinationsComponent implements OnInit {
  doctor: any = null;
  children: any[] = [];
  vaccinations: any[] = [];
  selectedChildId = "";
  load = false;

  form = {
    vaccineName: "",
    dueDate: "",
    status: "pending",
    notes: ""
  };

  constructor(
    private http: HttpClient,
    private router: Router,
    private cdr: ChangeDetectorRef,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit() {
    if (!isPlatformBrowser(this.platformId)) return;

    const doc = localStorage.getItem("doctorData");
    if (!doc) {
      this.router.navigate(['/auth/login']);
      return;
    }

    this.doctor = JSON.parse(doc);
    this.loadDoctorChildren();
  }

  get selectedChild() {
    return this.children.find(c => c._id === this.selectedChildId);
  }

  loadDoctorChildren() {
    this.http
      .get(`http://localhost:3007/api/child/by-doctor/${this.doctor._id}`)
      .subscribe((res: any) => {
        if (res.success) {
          this.children = res.children;
          this.cdr.detectChanges();
        }
      });
  }

  loadChildVaccinations() {
    if (!this.selectedChildId) return;
    this.load = true;
    this.cdr.detectChanges();

    this.http
      .get(`http://localhost:3007/api/vaccination/child/${this.selectedChildId}`)
      .subscribe((res: any) => {
        this.load = false;
        if (res.success) this.vaccinations = res.vaccinations;
      });
  }

  saveVaccination() {
    const child = this.children.find(c => c._id === this.selectedChildId);

    if (!child?.parent?._id) {
      alert("Parent ID missing!");
      return;
    }

    const payload = {
      child: child._id,
      parent: child.parent._id,
      vaccineName: this.form.vaccineName,
      dueDate: new Date(this.form.dueDate),
      status: this.form.status,
      notes: this.form.notes,
      administeredBy: `Dr. ${this.doctor.name}`
    };

    this.http.post("http://localhost:3007/api/vaccination/create", payload)
      .subscribe((res: any) => {
        if (!res.success) return alert("Failed to save");

        alert("Vaccination scheduled successfully!");
        this.form = { vaccineName: "", dueDate: "", status: "pending", notes: "" };
        this.loadChildVaccinations();
      });
  }

  markCompleted(v: any) {
    this.http.put(`http://localhost:3007/api/vaccination/status/${v._id}`, {
      status: "completed",
      administeredDate: new Date(),
      administeredBy: `Dr. ${this.doctor.name}`
    })
    .subscribe((res: any) => {
      if (!res.success) return;
      alert("Vaccination marked as completed");
      this.loadChildVaccinations();
    });
  }

  getPendingCount(): number {
    return this.vaccinations.filter(v => v.status === 'pending').length;
  }

  getCompletedCount(): number {
    return this.vaccinations.filter(v => v.status === 'completed').length;
  }

  getDueThisWeek(): number {
    const today = new Date();
    const nextWeek = new Date(today);
    nextWeek.setDate(today.getDate() + 7);
    
    return this.vaccinations.filter(v => {
      const dueDate = new Date(v.dueDate);
      return dueDate >= today && dueDate <= nextWeek && v.status === 'pending';
    }).length;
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

  getStatusClasses(status: string): string {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'completed':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  }

  logout() {
    localStorage.removeItem("doctorData");
    this.router.navigate(['/auth/login']);
  }
}