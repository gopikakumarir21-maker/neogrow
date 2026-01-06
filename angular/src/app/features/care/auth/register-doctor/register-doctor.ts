import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register-doctor',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="min-h-screen bg-gray-50 p-6">
      <!-- Header with Back Button -->
      <div class="max-w-6xl mx-auto">
        <div class="mb-6">
          <button (click)="goBack()" 
                  class="flex items-center gap-2 text-blue-600 hover:text-blue-800 transition-colors">
            <span class="material-icons text-xl">arrow_back</span>
            <span class="text-sm font-medium">Back to Dashboard</span>
          </button>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <!-- Left Panel - Form -->
          <div class="lg:col-span-2">
            <div class="bg-white rounded-xl border border-gray-200 shadow-sm p-8">
              <!-- Form Header -->
              <div class="mb-8">
                <h1 class="text-2xl font-bold text-gray-800 mb-2">Register New Doctor</h1>
                <p class="text-gray-600">Add a new doctor to the system. All fields are required.</p>
              </div>

              <!-- Form -->
              <form (ngSubmit)="registerDoctor()" class="space-y-6">
                <!-- Personal Information Section -->
                <div class="space-y-6">
                  <div>
                    <h3 class="text-lg font-semibold text-gray-800 mb-4 pb-3 border-b border-gray-100">
                      <span class="material-icons align-middle mr-2 text-blue-600">person</span>
                      Personal Information
                    </h3>
                    
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <!-- Full Name -->
                      <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">
                          Full Name *
                        </label>
                        <input type="text" 
                               [(ngModel)]="doctor.name" 
                               name="name" 
                               required
                               class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                               placeholder="Dr. John Smith">
                      </div>

                      <!-- Email -->
                      <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">
                          Email Address *
                        </label>
                        <input type="email" 
                               [(ngModel)]="doctor.email" 
                               name="email" 
                               required
                               class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                               placeholder="doctor@example.com">
                      </div>

                      <!-- Phone -->
                      <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">
                          Phone Number *
                        </label>
                        <input type="text" 
                               [(ngModel)]="doctor.phone" 
                               name="phone" 
                               required
                               class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                               placeholder="+1 (555) 123-4567">
                      </div>

                      <!-- Gender -->
                      <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">
                          Gender *
                        </label>
                        <select [(ngModel)]="doctor.gender" 
                                name="gender" 
                                required
                                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors bg-white">
                          <option value="" disabled selected>Select Gender</option>
                          <option value="Male">Male</option>
                          <option value="Female">Female</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>

                      <!-- Age -->
                      <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">
                          Age *
                        </label>
                        <input type="number" 
                               [(ngModel)]="doctor.age" 
                               name="age" 
                               required
                               min="25"
                               max="70"
                               class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                               placeholder="35">
                      </div>

                      <!-- Password -->
                      <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">
                          Password *
                        </label>
                        <input type="password" 
                               [(ngModel)]="doctor.password" 
                               name="password" 
                               required
                               class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                               placeholder="••••••••">
                        <p class="mt-1 text-xs text-gray-500">Minimum 8 characters required</p>
                      </div>
                    </div>
                  </div>

                  <!-- Professional Information Section -->
                  <div>
                    <h3 class="text-lg font-semibold text-gray-800 mb-4 pb-3 border-b border-gray-100">
                      <span class="material-icons align-middle mr-2 text-green-600">medical_services</span>
                      Professional Information
                    </h3>
                    
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <!-- Hospital -->
                      <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">
                          Hospital Name *
                        </label>
                        <input type="text" 
                               [(ngModel)]="doctor.hospital" 
                               name="hospital" 
                               required
                               class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                               placeholder="City General Hospital">
                      </div>

                      <!-- Specialization -->
                      <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">
                          Specialization *
                        </label>
                        <input type="text" 
                               [(ngModel)]="doctor.specialization" 
                               name="specialization" 
                               required
                               class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                               placeholder="Pediatrics, Cardiology, etc.">
                      </div>

                      <!-- Experience -->
                      <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">
                          Experience (Years) *
                        </label>
                        <input type="number" 
                               [(ngModel)]="doctor.experience" 
                               name="experience" 
                               required
                               min="0"
                               max="50"
                               class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                               placeholder="10">
                      </div>

                      <!-- License Number -->
                      <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">
                          License Number *
                        </label>
                        <input type="text" 
                               [(ngModel)]="doctor.license" 
                               name="license" 
                               required
                               class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                               placeholder="MED12345678">
                      </div>
                    </div>
                  </div>

                  <!-- Address Section -->
                  <div>
                    <h3 class="text-lg font-semibold text-gray-800 mb-4 pb-3 border-b border-gray-100">
                      <span class="material-icons align-middle mr-2 text-purple-600">location_on</span>
                      Address Information
                    </h3>
                    
                    <div>
                      <label class="block text-sm font-medium text-gray-700 mb-2">
                        Full Address *
                      </label>
                      <textarea [(ngModel)]="doctor.address" 
                                name="address" 
                                required
                                rows="4"
                                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors resize-none"
                                placeholder="Enter complete hospital/clinic address"></textarea>
                    </div>
                  </div>
                </div>

                <!-- Form Actions -->
                <div class="pt-6 border-t border-gray-200 flex justify-end gap-4">
                  <button type="button" 
                          (click)="clearForm()"
                          class="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium">
                    Clear Form
                  </button>
                  <button type="submit" 
                          class="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center gap-2">
                    <span class="material-icons">person_add</span>
                    Register Doctor
                  </button>
                </div>
              </form>
            </div>
          </div>

          <!-- Right Panel - Guidelines & Information -->
          <div class="lg:col-span-1">
            <!-- Guidelines Card -->
            <div class="bg-white rounded-xl border border-gray-200 shadow-sm p-6 mb-6">
              <h3 class="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <span class="material-icons text-blue-600">info</span>
                Registration Guidelines
              </h3>
              <ul class="space-y-3">
                <li class="flex items-start gap-2">
                  <span class="material-icons text-green-500 text-sm mt-0.5">check_circle</span>
                  <span class="text-sm text-gray-600">All fields marked with * are required</span>
                </li>
                <li class="flex items-start gap-2">
                  <span class="material-icons text-green-500 text-sm mt-0.5">check_circle</span>
                  <span class="text-sm text-gray-600">Email must be unique and valid</span>
                </li>
                <li class="flex items-start gap-2">
                  <span class="material-icons text-green-500 text-sm mt-0.5">check_circle</span>
                  <span class="text-sm text-gray-600">License number must be verified</span>
                </li>
                <li class="flex items-start gap-2">
                  <span class="material-icons text-green-500 text-sm mt-0.5">check_circle</span>
                  <span class="text-sm text-gray-600">Password must be at least 8 characters</span>
                </li>
              </ul>
            </div>

            <!-- Quick Stats Card -->
            <div class="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
              <h3 class="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <span class="material-icons text-green-600">insights</span>
                System Stats
              </h3>
              <div class="space-y-4">
                <div class="flex justify-between items-center">
                  <span class="text-sm text-gray-600">Total Doctors</span>
                  <span class="text-lg font-semibold text-blue-600">247</span>
                </div>
                <div class="flex justify-between items-center">
                  <span class="text-sm text-gray-600">Active This Month</span>
                  <span class="text-lg font-semibold text-green-600">+12</span>
                </div>
                <div class="flex justify-between items-center">
                  <span class="text-sm text-gray-600">Success Rate</span>
                  <span class="text-lg font-semibold text-purple-600">98%</span>
                </div>
              </div>
            </div>

            <!-- Recent Activity Card -->
            <div class="bg-white rounded-xl border border-gray-200 shadow-sm p-6 mt-6">
              <h3 class="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <span class="material-icons text-purple-600">history</span>
                Recent Registrations
              </h3>
              <div class="space-y-4">
                <div class="flex items-center gap-3">
                  <div class="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <span class="text-blue-600 font-semibold text-sm">DR</span>
                  </div>
                  <div class="flex-1">
                    <p class="text-sm font-medium text-gray-800">Dr. Sarah Wilson</p>
                    <p class="text-xs text-gray-500">Pediatrics • 2 hours ago</p>
                  </div>
                </div>
                <div class="flex items-center gap-3">
                  <div class="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                    <span class="text-green-600 font-semibold text-sm">MJ</span>
                  </div>
                  <div class="flex-1">
                    <p class="text-sm font-medium text-gray-800">Dr. Michael Jones</p>
                    <p class="text-xs text-gray-500">Cardiology • 1 day ago</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    @import url('https://fonts.googleapis.com/icon?family=Material+Icons');
    
    /* Form validation styles */
    input.ng-invalid.ng-touched, 
    select.ng-invalid.ng-touched, 
    textarea.ng-invalid.ng-touched {
      border-color: #ef4444;
      border-width: 2px;
    }
    
    input:focus.ng-invalid.ng-touched,
    select:focus.ng-invalid.ng-touched,
    textarea:focus.ng-invalid.ng-touched {
      border-color: #ef4444;
      ring-color: #fca5a5;
    }
    
    /* Custom scrollbar for textarea */
    textarea::-webkit-scrollbar {
      width: 6px;
    }
    
    textarea::-webkit-scrollbar-track {
      background: #f1f1f1;
      border-radius: 3px;
    }
    
    textarea::-webkit-scrollbar-thumb {
      background: #c1c1c1;
      border-radius: 3px;
    }
    
    textarea::-webkit-scrollbar-thumb:hover {
      background: #a8a8a8;
    }
  `]
})
export class RegisterDoctorComponent {
  doctor = {
    name: '',
    email: '',
    password: '',
    phone: '',
    gender: '',
    age: '',
    hospital: '',
    specialization: '',
    experience: '',
    license: '',
    address: ''
  };

  constructor(private http: HttpClient, private router: Router) {}

  registerDoctor() {
    // Form validation
    if (!this.validateForm()) {
      return;
    }

    this.http.post("http://localhost:3007/api/doctor/register", this.doctor)
      .subscribe({
        next: (res: any) => {
          if (res.success) {
            alert("Doctor Registered Successfully!");
            this.clearForm();
          } else {
            alert(res.message || "Failed to register doctor");
          }
        },
        error: (error) => {
          console.error('Registration error:', error);
          alert("Server Error: " + (error.error?.message || 'Please try again'));
        }
      });
  }

  validateForm(): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[+]?[\d\s\-()]+$/;

    if (!this.doctor.name.trim()) {
      alert("Please enter doctor's full name");
      return false;
    }
    
    if (!emailRegex.test(this.doctor.email)) {
      alert("Please enter a valid email address");
      return false;
    }
    
    if (this.doctor.password.length < 8) {
      alert("Password must be at least 8 characters long");
      return false;
    }
    
    if (!phoneRegex.test(this.doctor.phone)) {
      alert("Please enter a valid phone number");
      return false;
    }
    
    if (!this.doctor.gender) {
      alert("Please select gender");
      return false;
    }
    
    const age = parseInt(this.doctor.age);
    if (isNaN(age) || age < 25 || age > 70) {
      alert("Age must be between 25 and 70 years");
      return false;
    }
    
    return true;
  }

  clearForm() {
    this.doctor = {
      name: '',
      email: '',
      password: '',
      phone: '',
      gender: '',
      age: '',
      hospital: '',
      specialization: '',
      experience: '',
      license: '',
      address: ''
    };
  }

  goBack() {
    this.router.navigate(['/admin/dashboard']);
  }
}