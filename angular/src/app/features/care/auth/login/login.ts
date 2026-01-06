import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4">
      <div class="w-full max-w-6xl flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12">
        
        <!-- LEFT SIDE - Brand & Info -->
        <div class="w-full lg:w-1/2 max-w-lg">
          <div class="mb-8">
            <div class="flex items-center gap-3 mb-6">
              <div class="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-500 rounded-xl flex items-center justify-center shadow-lg">
                <svg class="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                  <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path>
                </svg>
              </div>
              <div>
                <h1 class="text-2xl font-bold text-gray-900">NeoGrow</h1>
                <p class="text-sm text-gray-600">Healthcare Platform</p>
              </div>
            </div>
            
            <h2 class="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Intelligent Child Growth <span class="text-blue-600">Monitoring</span>
            </h2>
            
            <p class="text-gray-600 text-lg mb-8 leading-relaxed">
              AI-powered platform for tracking and analyzing child development milestones with precision healthcare insights.
            </p>
          </div>

          <!-- Features List -->
          <div class="space-y-6 mb-10">
            <div class="flex items-start gap-4">
              <div class="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg class="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
                </svg>
              </div>
              <div>
                <h3 class="font-semibold text-gray-900 mb-1">Growth Analytics</h3>
                <p class="text-gray-600 text-sm">Track and visualize development milestones with AI-powered insights</p>
              </div>
            </div>

            <div class="flex items-start gap-4">
              <div class="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg class="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                  <path d="M10 12a2 2 0 100-4 2 2 0 000 4z"></path>
                  <path fill-rule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clip-rule="evenodd"></path>
                </svg>
              </div>
              <div>
                <h3 class="font-semibold text-gray-900 mb-1">Secure Access</h3>
                <p class="text-gray-600 text-sm">HIPAA compliant platform with enterprise-grade security</p>
              </div>
            </div>

            <div class="flex items-start gap-4">
              <div class="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg class="w-5 h-5 text-purple-600" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                  <path fill-rule="evenodd" d="M12.395 2.553a1 1 0 00-1.45-.385c-.345.23-.614.558-.822.88-.214.33-.403.713-.57 1.116-.334.804-.614 1.768-.84 2.734a31.365 31.365 0 00-.613 3.58 2.64 2.64 0 01-.945-1.067c-.328-.68-.398-1.534-.398-2.654A1 1 0 005.05 6.05 6.981 6.981 0 003 11a7 7 0 1011.95-4.95c-.592-.591-.98-.985-1.348-1.467-.363-.476-.724-1.063-1.207-2.03zM12.12 15.12A3 3 0 017 13s.879.5 2.5.5c0-1 .5-4 1.25-4.5.5 1 .786 1.293 1.371 1.879A2.99 2.99 0 0113 13a2.99 2.99 0 01-.879 2.121z" clip-rule="evenodd"></path>
                </svg>
              </div>
              <div>
                <h3 class="font-semibold text-gray-900 mb-1">Real-time Updates</h3>
                <p class="text-gray-600 text-sm">Instant notifications and reports for healthcare professionals</p>
              </div>
            </div>
          </div>

          <!-- Trust Indicators -->
          <div class="border-t border-gray-200 pt-6">
            <p class="text-sm text-gray-500 mb-4">Trusted by healthcare institutions</p>
            <div class="flex items-center gap-6 opacity-60">
              <div class="text-gray-700 font-semibold">Children's Hospital</div>
              <div class="text-gray-700 font-semibold">Pediatric Clinic</div>
              <div class="text-gray-700 font-semibold">Health System</div>
            </div>
          </div>
        </div>

        <!-- RIGHT SIDE - Login Card -->
        <div class="w-full lg:w-1/2 max-w-md">
          <div class="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
            
            <!-- Card Header -->
            <div class="bg-gradient-to-r from-blue-600 to-blue-700 px-8 py-6">
              <h2 class="text-2xl font-bold text-white mb-2">Sign In</h2>
              <p class="text-blue-100 text-sm">Access your healthcare dashboard</p>
            </div>

            <!-- Card Body -->
            <div class="px-8 py-8">
              <!-- Role Selection -->
              <div class="mb-8">
                <p class="text-sm text-gray-600 mb-3">Select your role</p>
                <div class="grid grid-cols-3 gap-3">
                  <button type="button" 
                          [class]="getRoleButtonClasses('parent')"
                          (click)="user.role='parent'">
                    <svg class="w-5 h-5 mb-2" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                      <path fill-rule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clip-rule="evenodd"></path>
                    </svg>
                    <span class="text-sm font-medium">Parent</span>
                  </button>

                  <button type="button" 
                          [class]="getRoleButtonClasses('doctor')"
                          (click)="user.role='doctor'">
                    <svg class="w-5 h-5 mb-2" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                      <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z"></path>
                    </svg>
                    <span class="text-sm font-medium">Doctor</span>
                  </button>

                  <button type="button" 
                          [class]="getRoleButtonClasses('admin')"
                          (click)="user.role='admin'">
                    <svg class="w-5 h-5 mb-2" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                      <path fill-rule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clip-rule="evenodd"></path>
                    </svg>
                    <span class="text-sm font-medium">Admin</span>
                  </button>
                </div>
              </div>

              <!-- Login Form -->
              <form (ngSubmit)="onLogin()" #loginForm="ngForm" class="space-y-6">
                <!-- Email/Username -->
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">
                    {{ getUsernameLabel() }}
                  </label>
                  <div class="relative">
                    <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <svg class="h-5 w-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                        <path fill-rule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clip-rule="evenodd"></path>
                      </svg>
                    </div>
                    <input 
                      type="text"
                      name="emailOrId"
                      [(ngModel)]="user.emailOrId"
                      required
                      class="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                      [placeholder]="getUsernamePlaceholder()">
                  </div>
                </div>

                <!-- Password -->
                <div>
                  <div class="flex items-center justify-between mb-2">
                    <label class="block text-sm font-medium text-gray-700">Password</label>
                    <button type="button" class="text-sm text-blue-600 hover:text-blue-800">
                      Forgot password?
                    </button>
                  </div>
                  <div class="relative">
                    <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <svg class="h-5 w-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                        <path fill-rule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clip-rule="evenodd"></path>
                      </svg>
                    </div>
                    <input 
                      type="password"
                      name="password"
                      [(ngModel)]="user.password"
                      required
                      class="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                      placeholder="Enter your password">
                  </div>
                </div>

                <!-- Remember Me -->
                <div class="flex items-center">
                  <input id="remember-me" name="remember-me" type="checkbox" 
                         class="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded">
                  <label for="remember-me" class="ml-2 block text-sm text-gray-700">
                    Keep me signed in
                  </label>
                </div>

                <!-- Login Button -->
                <button type="submit" 
                        [disabled]="loading"
                        class="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
                  <svg *ngIf="loading" class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  {{ loading ? 'Signing in...' : 'Sign In' }}
                </button>

                <!-- Error Message -->
                <div *ngIf="errorMessage" class="bg-red-50 border border-red-200 rounded-lg p-4">
                  <div class="flex">
                    <div class="flex-shrink-0">
                      <svg class="h-5 w-5 text-red-400" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                        <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd"></path>
                      </svg>
                    </div>
                    <div class="ml-3">
                      <p class="text-sm text-red-700">{{ errorMessage }}</p>
                    </div>
                  </div>
                </div>
              </form>

              <!-- Divider -->
              <div class="mt-8 pt-6 border-t border-gray-200">
                <p class="text-center text-sm text-gray-600">
                  Need access to NeoGrow?
                </p>
                <button (click)="gotoRegister()" 
                        class="mt-4 w-full inline-flex justify-center items-center px-4 py-2.5 border border-gray-300 rounded-lg shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors">
                  Request Account Access
                </button>
              </div>

              <!-- Footer Links -->
              <div class="mt-6 text-center">
                <p class="text-xs text-gray-500">
                  By signing in, you agree to our 
                  <a href="#" class="text-blue-600 hover:text-blue-800">Terms of Service</a> and 
                  <a href="#" class="text-blue-600 hover:text-blue-800">Privacy Policy</a>
                </p>
              </div>
            </div>
          </div>

          <!-- Demo Credentials -->
          <div class="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h4 class="text-sm font-medium text-blue-900 mb-2">Demo Credentials</h4>
            <div class="space-y-2 text-xs text-blue-700">
              <div><span class="font-medium">Admin:</span> admin@neogrow.com / admin123</div>
              <div><span class="font-medium">Doctor:</span> doctor@neogrow.com / doctor123</div>
              <div><span class="font-medium">Parent:</span> parent@neogrow.com / parent123</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    /* Custom animations */
    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(10px); }
      to { opacity: 1; transform: translateY(0); }
    }

    .animate-fade-in {
      animation: fadeIn 0.5s ease-out;
    }
    
    /* Custom checkbox styling */
    input[type="checkbox"]:checked {
      background-color: #2563eb;
      border-color: #2563eb;
    }
  `]
})
export class LoginComponent {
  apiUrl = 'http://localhost:3007/api/auth/login';
  loading = false;
  errorMessage = '';

  user = {
    emailOrId: '',
    password: '',
    role: 'parent'
  };

  constructor(private router: Router, private http: HttpClient) {}

  getRoleButtonClasses(role: string): string {
    const baseClasses = 'flex flex-col items-center justify-center py-3 px-2 rounded-lg border transition-all duration-200';
    const isActive = this.user.role === role;
    
    if (isActive) {
      return `${baseClasses} bg-blue-50 border-blue-300 text-blue-700 shadow-sm transform -translate-y-0.5`;
    }
    
    return `${baseClasses} border-gray-200 text-gray-600 hover:border-gray-300 hover:bg-gray-50`;
  }

  getUsernameLabel(): string {
    switch(this.user.role) {
      case 'admin': return 'Admin ID';
      case 'doctor': return 'Medical License ID / Email';
      case 'parent': return 'Parent Email';
      default: return 'Username / Email';
    }
  }

  getUsernamePlaceholder(): string {
    switch(this.user.role) {
      case 'admin': return 'Enter your admin ID';
      case 'doctor': return 'Enter license ID or email';
      case 'parent': return 'Enter your registered email';
      default: return 'Enter username or email';
    }
  }

  async onLogin() {
    if (!this.user.emailOrId || !this.user.password) {
      this.errorMessage = 'Please enter both username and password';
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    try {
      const res: any = await this.http.post(this.apiUrl, this.user).toPromise();

      if (!res.success) {
        this.errorMessage = res.message || 'Login failed. Please check your credentials.';
        this.loading = false;
        return;
      }

      // Store user data based on role
      switch(res.userType) {
        case "parent":
          localStorage.setItem("parentData", JSON.stringify(res.parent));
          this.router.navigate(["/parent/dashboard"]);
          break;
        case "admin":
          localStorage.setItem("token", res.token);
          localStorage.setItem("userType", "admin");
          this.router.navigate(["/admin/dashboard"]);
          break;
        case "doctor":
          if (!res.doctor || !res.doctor._id) {
            this.errorMessage = "Doctor data missing from response";
            this.loading = false;
            return;
          }
          localStorage.setItem("doctorData", JSON.stringify(res.doctor));
          localStorage.setItem("userType", "doctor");
          this.router.navigate(["/doctor/dashboard"]);
          break;
        default:
          this.errorMessage = "Unknown user type";
          this.loading = false;
      }
    } catch (error: any) {
      console.error('Login error:', error);
      this.errorMessage = error.error?.message || 'Network error. Please try again.';
      this.loading = false;
    }
  }

  gotoRegister() {
    this.router.navigate(['/auth/register/parent']);
  }
}