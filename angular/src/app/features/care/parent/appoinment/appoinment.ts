import { Component, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Router } from '@angular/router';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-appointment',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],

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
              <h1 class="text-2xl font-bold text-gray-900">Book Appointment</h1>
              <p class="text-gray-600 mt-1">Schedule a visit with your child's doctor</p>
            </div>
            
            <!-- Breadcrumb -->
            <div class="text-sm text-gray-500 flex items-center">
              <a href="/parent/doctors" class="hover:text-blue-600">Doctors</a>
              <svg class="w-4 h-4 mx-2" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clip-rule="evenodd" />
              </svg>
              <a href="/parent/select-child" class="hover:text-blue-600">Select Child</a>
              <svg class="w-4 h-4 mx-2" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clip-rule="evenodd" />
              </svg>
              <span class="text-gray-900 font-medium">Book Appointment</span>
            </div>
          </div>
        </div>

        <!-- Appointment Booking Grid -->
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <!-- Left Column - Booking Form -->
          <div class="lg:col-span-2 space-y-8">
            <!-- Doctor & Child Info -->
            <div *ngIf="doctor && child; else missingData" class="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
              <div class="p-6">
                <h2 class="text-lg font-semibold text-gray-900 mb-6">Appointment Details</h2>
                
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <!-- Doctor Card -->
                  <div class="bg-blue-50 rounded-lg p-5">
                    <div class="flex items-center space-x-3 mb-4">
                      <div class="w-10 h-10 bg-white rounded-lg border border-blue-200 flex items-center justify-center">
                        <svg class="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                      </div>
                      <div>
                        <h3 class="font-semibold text-gray-900">Dr. {{doctor.name}}</h3>
                        <p class="text-sm text-gray-600">{{doctor.specialization}}</p>
                      </div>
                    </div>
                    <div class="space-y-2">
                      <div class="flex items-center text-sm text-gray-600">
                        <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                        </svg>
                        {{doctor.hospital}}
                      </div>
                      <div class="flex items-center text-sm text-gray-600">
                        <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        </svg>
                        {{doctor.phone || 'N/A'}}
                      </div>
                    </div>
                  </div>

                  <!-- Child Card -->
                  <div class="bg-indigo-50 rounded-lg p-5">
                    <div class="flex items-center space-x-3 mb-4">
                      <div class="w-10 h-10 bg-white rounded-lg border border-indigo-200 flex items-center justify-center">
                        <span class="text-xl">{{getChildEmoji(child)}}</span>
                      </div>
                      <div>
                        <h3 class="font-semibold text-gray-900">{{child.name}}</h3>
                        <p class="text-sm text-gray-600">{{calculateAge(child.dob)}}</p>
                      </div>
                    </div>
                    <div class="space-y-2">
                      <div class="flex items-center text-sm text-gray-600">
                        <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        {{child.dob | date:'mediumDate'}}
                      </div>
                      <div class="flex items-center text-sm text-gray-600">
                        <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.698-.833-2.464 0L4.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                        </svg>
                        {{child.bloodGroup || 'Blood group not set'}}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <ng-template #missingData>
              <div class="bg-white rounded-xl border border-gray-200 p-6">
                <div class="text-center">
                  <svg class="w-12 h-12 text-gray-400 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.698-.833-2.464 0L4.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                  </svg>
                  <h3 class="mt-4 text-lg font-medium text-gray-900">Missing Information</h3>
                  <p class="mt-2 text-gray-600">Please select both doctor and child before booking.</p>
                  <div class="mt-6 flex justify-center space-x-3">
                    <a href="/parent/doctors" class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium">
                      Select Doctor
                    </a>
                    <a href="/parent/select-child" class="bg-gray-200 hover:bg-gray-300 text-gray-800 px-4 py-2 rounded-lg text-sm font-medium">
                      Select Child
                    </a>
                  </div>
                </div>
              </div>
            </ng-template>

            <!-- Booking Form -->
            <div class="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
              <div class="p-6">
                <h2 class="text-lg font-semibold text-gray-900 mb-6">Schedule Appointment</h2>
                
                <form (ngSubmit)="bookAppointment()" class="space-y-6">
                  <!-- Date & Time -->
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label class="block text-sm font-medium text-gray-700 mb-2">
                        Appointment Date
                      </label>
                      <input
                        type="date"
                        [(ngModel)]="form.date"
                        name="date"
                        required
                        class="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                        [min]="getTodayDate()"
                      />
                    </div>

                    <div>
                      <label class="block text-sm font-medium text-gray-700 mb-2">
                        Time Slot
                      </label>
                      <select
                        [(ngModel)]="form.time"
                        name="time"
                        required
                        class="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                      >
                        <option value="">Select time slot</option>
                        <option *ngFor="let s of slots" [value]="s">{{ s }}</option>
                      </select>
                    </div>
                  </div>

                  <!-- Notes -->
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">
                      Additional Notes
                    </label>
                    <textarea
                      [(ngModel)]="form.notes"
                      name="notes"
                      rows="4"
                      placeholder="Please describe any symptoms, concerns, or questions for the doctor..."
                      class="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition resize-none"
                    ></textarea>
                  </div>

                  <!-- Submit Button -->
                  <div class="pt-4">
                    <button
                      type="submit"
                      class="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg transition duration-200 flex items-center justify-center space-x-2"
                    >
                      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                      </svg>
                      <span>Confirm Appointment</span>
                    </button>
                    
                    <p class="text-xs text-gray-500 mt-3 text-center">
                      You'll receive a confirmation email and SMS after booking.
                    </p>
                  </div>
                </form>
              </div>
            </div>
          </div>

          <!-- Right Column - Previous Appointments -->
          <div class="space-y-8">
            <!-- Appointment History -->
            <div class="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
              <div class="p-6">
                <div class="flex items-center justify-between mb-6">
                  <h2 class="text-lg font-semibold text-gray-900">Appointment History</h2>
                  <span class="text-xs text-gray-500">{{appointments?.length || 0}} total</span>
                </div>

                <!-- Loading State -->
                <div *ngIf="appointments === null" class="text-center py-8">
                  <div class="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                  <p class="mt-2 text-sm text-gray-600">Loading appointments...</p>
                </div>

                <!-- Empty State -->
                <div *ngIf="appointments !== null && appointments.length === 0" class="text-center py-8">
                  <svg class="w-12 h-12 text-gray-400 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                  <p class="mt-4 text-gray-600">No previous appointments</p>
                </div>

                <!-- Appointments List -->
                <div *ngIf="appointments !== null && appointments.length > 0" class="space-y-4 max-h-[500px] overflow-y-auto pr-2">
                  <div *ngFor="let a of appointments" class="border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition">
                    <div class="flex justify-between items-start mb-2">
                      <div>
                        <h3 class="font-medium text-gray-900">{{formatDate(a.date)}}</h3>
                        <p class="text-sm text-gray-600">{{a.time}}</p>
                      </div>
                      <span class="px-2.5 py-1 text-xs font-medium rounded-full"
                        [class]="getStatusClass(a.status)">
                        {{a.status || 'pending'}}
                      </span>
                    </div>
                    
                    <div class="mt-3">
                      <p class="text-sm text-gray-900 font-medium">Dr. {{a.doctor?.name || 'Unknown'}}</p>
                      <p class="text-sm text-gray-600">{{a.doctor?.specialization || ''}}</p>
                    </div>
                    
                    <div class="mt-3 text-sm text-gray-600">
                      {{a.doctor?.hospital || 'Hospital not specified'}}
                    </div>
                    
                    <div *ngIf="a.notes" class="mt-3 pt-3 border-t border-gray-100">
                      <p class="text-sm text-gray-700">{{a.notes}}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Quick Info -->
            <div class="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl border border-blue-200 p-6">
              <h3 class="font-semibold text-gray-900 mb-4">Before Your Visit</h3>
              <ul class="space-y-3">
                <li class="flex items-start">
                  <svg class="w-5 h-5 text-blue-600 mt-0.5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                  </svg>
                  <span class="text-sm text-gray-700">Bring child's health records</span>
                </li>
                <li class="flex items-start">
                  <svg class="w-5 h-5 text-blue-600 mt-0.5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                  </svg>
                  <span class="text-sm text-gray-700">Arrive 15 minutes early</span>
                </li>
                <li class="flex items-start">
                  <svg class="w-5 h-5 text-blue-600 mt-0.5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                  </svg>
                  <span class="text-sm text-gray-700">Bring insurance card if applicable</span>
                </li>
                <li class="flex items-start">
                  <svg class="w-5 h-5 text-blue-600 mt-0.5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                  </svg>
                  <span class="text-sm text-gray-700">Note down questions beforehand</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class AppointmentComponent implements OnInit {
  doctor: any = null;
  child: any = null;
  parentId = "";

  form = { date: "", time: "", notes: "" };

  // LOADING STATE FIX
  appointments: any[] | null = null;

  slots = ["09:00 AM","10:00 AM","11:00 AM","02:00 PM","03:00 PM","04:00 PM"];

  constructor(
    private http: HttpClient,
    private router: Router,
    private cdr: ChangeDetectorRef,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit() {
    if (!isPlatformBrowser(this.platformId)) return;

    this.doctor = JSON.parse(localStorage.getItem("selectedDoctor") || "null");
    this.child = JSON.parse(localStorage.getItem("selectedChild") || "null");

    const parentStr = localStorage.getItem("parentData");
    if (parentStr) {
      const parent = JSON.parse(parentStr);
      this.parentId = parent?._id || "";
    }

    if (this.child?._id) {
      this.loadChildAppointments();
    }
  }

  loadChildAppointments() {
    this.appointments = null; // show loading
    this.http.get(`http://localhost:3007/api/appointment/child/${this.child._id}`)
      .subscribe((res: any) => {
        this.appointments = res.success ? res.appointments : [];
           this.cdr.detectChanges();
      });
  }

  bookAppointment() {
    if (!this.doctor || !this.child || !this.parentId) {
      alert("Missing doctor/child/parent. Please go back.");
      return;
    }

    if (!this.form.date || !this.form.time) {
      alert("Please select date & time.");
      return;
    }

    const payload = {
      doctor: this.doctor._id,
      child: this.child._id,
      parent: this.parentId,
      date: this.form.date,
      time: this.form.time,
      notes: this.form.notes
    };

    this.http.post("http://localhost:3007/api/appointment", payload)
      .subscribe((res: any) => {
        if (!res.success) {
          alert(res.message || "Failed to book appointment");
          return;
        }

        alert("Appointment booked!");
        this.form = { date: "", time: "", notes: "" };
        this.loadChildAppointments();
      });
  }

  // Helper Methods for UI
  getTodayDate(): string {
    return new Date().toISOString().split('T')[0];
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

  calculateAge(dob: string): string {
    const birthDate = new Date(dob);
    const now = new Date();
    const years = now.getFullYear() - birthDate.getFullYear();
    if (years > 0) return `${years} year${years > 1 ? 's' : ''}`;
    const months = now.getMonth() - birthDate.getMonth();
    return `${Math.max(months, 1)} month${months > 1 ? 's' : ''}`;
  }

  formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'short', 
      month: 'short', 
      day: 'numeric' 
    });
  }

  getStatusClass(status: string): string {
    switch (status?.toLowerCase()) {
      case 'approved':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  }
}