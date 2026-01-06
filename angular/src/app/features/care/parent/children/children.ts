import { Component, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Router, RouterModule } from '@angular/router';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-children',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule, RouterModule, DatePipe],
  template: `
  <div class="min-h-screen bg-gray-50" *ngIf="parent">
    
    <!-- TOP NAVIGATION BAR -->
    <nav class="bg-white border-b border-gray-200 px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16">
        <!-- Left: Logo and Navigation -->
        <div class="flex items-center">
          <div class="flex items-center ml-0">
            <div class="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
              <span class="text-white font-bold text-sm">NG</span>
            </div>
            <span class="ml-2 text-xl font-bold text-gray-900">NeoGrow</span>
          </div>
          
          <!-- Desktop Navigation -->
          <div class="hidden md:ml-10 md:flex md:space-x-4">
            <a routerLink="/parent/dashboard" 
               class="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100">
              Dashboard
            </a>
            <a routerLink="/parent/children" 
               class="px-3 py-2 rounded-md text-sm font-medium bg-blue-50 text-blue-700">
              My Children
            </a>
            <a routerLink="/parent/doctors" 
               class="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100">
              Doctors
            </a>
            <a routerLink="/parent/appointments" 
               class="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100">
              Appointments
            </a>
          </div>
        </div>
        
        <!-- Right: User Menu -->
        <div class="flex items-center space-x-4">
          <!-- User Profile -->
          <div class="relative">
            <div class="flex items-center space-x-3">
              <div class="hidden md:block text-right">
                <p class="text-sm font-medium text-gray-900">{{ parent?.name }}</p>
                <p class="text-xs text-gray-500">Parent</p>
              </div>
              <div class="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-medium">
                {{ getInitials(parent?.name) }}
              </div>
              <button (click)="logout()" 
                      class="px-4 py-2 text-sm font-medium text-red-600 hover:text-red-800">
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>

    <!-- MAIN CONTENT -->
    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <!-- Page Header -->
      <div class="mb-8">
        <div class="flex items-center justify-between">
          <div>
            <h1 class="text-3xl font-bold text-gray-900">👶 Children Profiles</h1>
            <p class="text-gray-600 mt-2">Manage and monitor your child's development journey</p>
          </div>
          <div class="flex items-center space-x-4">
            <span class="px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full">
              {{ children.length }} Children
            </span>
          </div>
        </div>
      </div>

      <!-- Content Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <!-- Left Column - Add/Edit Form -->
        <div class="lg:col-span-1">
          <div class="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            <div class="bg-gradient-to-r from-blue-50 to-purple-50 px-6 py-4 border-b border-gray-200">
              <h2 class="text-lg font-semibold text-gray-900">
                <span class="mr-2">📄</span>
                {{ editMode ? 'Edit Child' : 'Add New Child' }}
              </h2>
            </div>
            
            <form (ngSubmit)="saveChild()" class="p-6">
              <div class="space-y-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                  <input type="text" 
                         [(ngModel)]="childForm.name" 
                         name="name"
                         class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                         required>
                </div>

                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Gender</label>
                  <select [(ngModel)]="childForm.gender" 
                          name="gender"
                          class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                    <option value="">Select Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Date of Birth</label>
                  <input type="date" 
                         [(ngModel)]="childForm.dob" 
                         name="dob"
                         class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                </div>

                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Blood Group</label>
                  <input type="text" 
                         [(ngModel)]="childForm.bloodGroup" 
                         name="bloodGroup"
                         class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                         placeholder="e.g., O+, A-">
                </div>

                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Medical History</label>
                  <textarea [(ngModel)]="childForm.medicalHistory" 
                            name="medicalHistory"
                            rows="3"
                            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"></textarea>
                </div>

                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Allergies</label>
                  <textarea [(ngModel)]="childForm.allergies" 
                            name="allergies"
                            rows="2"
                            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"></textarea>
                </div>

                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Chronic Conditions</label>
                  <textarea [(ngModel)]="childForm.chronicConditions" 
                            name="chronicConditions"
                            rows="2"
                            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"></textarea>
                </div>

                <div class="pt-4 border-t border-gray-200">
                  <button type="submit" 
                          class="w-full px-4 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium rounded-lg hover:from-blue-700 hover:to-purple-700 transition-colors shadow-sm">
                    {{ editMode ? 'Update Child' : 'Add Child' }}
                  </button>
                  
                  <button type="button" 
                          *ngIf="editMode"
                          (click)="cancelEdit()"
                          class="w-full mt-3 px-4 py-3 text-gray-700 bg-gray-100 hover:bg-gray-200 font-medium rounded-lg transition-colors">
                    Cancel
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>

        <!-- Right Column - Children List -->
        <div class="lg:col-span-2">
          <div class="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            <div class="bg-gradient-to-r from-purple-50 to-pink-50 px-6 py-4 border-b border-gray-200">
              <h2 class="text-lg font-semibold text-gray-900">
                <span class="mr-2">📋</span>
                Children List
              </h2>
            </div>

            <div class="p-6">
              <div *ngIf="children.length === 0" class="text-center py-8">
                <div class="text-5xl mb-4">👶</div>
                <h3 class="text-lg font-medium text-gray-900 mb-2">No children added yet</h3>
                <p class="text-gray-600">Add your first child to start tracking their development</p>
              </div>

              <div class="space-y-4">
                <div *ngFor="let c of children" 
                     class="bg-gray-50 border border-gray-200 rounded-xl p-4 hover:border-blue-300 transition-colors">
                  <div class="flex items-start justify-between">
                    <div class="flex items-start space-x-4">
                      <div class="w-14 h-14 bg-gradient-to-br from-blue-100 to-purple-100 rounded-xl flex items-center justify-center">
                        <span class="text-2xl">{{ c.gender === 'Male' ? '👦' : c.gender === 'Female' ? '👧' : '👶' }}</span>
                      </div>
                      
                      <div class="flex-1">
                        <div class="flex items-center space-x-3">
                          <h3 class="text-lg font-semibold text-gray-900">{{ c.name }}</h3>
                          <span class="px-2 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full">
                            {{ c.bloodGroup || 'N/A' }}
                          </span>
                        </div>
                        <div class="flex items-center space-x-4 mt-2">
                          <span class="text-sm text-gray-600">
                            <span class="font-medium">{{ c.gender }}</span> • 
                            Born {{ c.dob | date:'MMM d, yyyy' }}
                          </span>
                          <span class="text-xs text-gray-500">
                            {{ calculateAge(c.dob) }}
                          </span>
                        </div>
                        
                        <div class="mt-3 flex flex-wrap gap-2">
                          <span class="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
                            📊 Growth Tracking
                          </span>
                          <span class="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
                            🎯 Milestones
                          </span>
                          <span class="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
                            💉 Vaccinations
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <!-- Action Buttons -->
                  <div class="flex flex-wrap gap-2 mt-4 pt-4 border-t border-gray-200">
                    <button (click)="openDetails(c)"
                            class="px-3 py-2 text-sm font-medium text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors">
                      View Details
                    </button>
                    <button [routerLink]="['/parent/child', c._id, 'growth']"
                            class="px-3 py-2 text-sm font-medium text-green-600 bg-green-50 hover:bg-green-100 rounded-lg transition-colors">
                      Growth Chart
                    </button>
                    <button (click)="viewMilestones(c)"
                            class="px-3 py-2 text-sm font-medium text-purple-600 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors">
                      Milestones
                    </button>
                   <a [routerLink]="['/parent/child', c._id, 'vaccinations']"
   (click)="viewVaccinations(c)"
   class="inline-flex items-center px-3 py-2 text-sm font-medium text-yellow-600 bg-yellow-50 hover:bg-yellow-100 rounded-lg transition-colors">
  Vaccinations
</a>

                    <button (click)="deleteChild(c._id)"
                            class="px-3 py-2 text-sm font-medium text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-colors">
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>

    <!-- DETAILS MODAL -->
    <div *ngIf="showDetails" 
         class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div class="bg-white rounded-xl w-full max-w-2xl shadow-xl max-h-[90vh] overflow-y-auto">
        <div class="sticky top-0 bg-white px-6 py-4 border-b border-gray-200">
          <div class="flex items-center justify-between">
            <h2 class="text-xl font-bold text-gray-900">{{ selectedChild?.name }}</h2>
            <button (click)="closeDetails()" 
                    class="text-gray-400 hover:text-gray-600">
              <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <p class="text-gray-600 mt-1">
            {{ selectedChild?.gender }} • Born {{ selectedChild?.dob | date:'fullDate' }} ({{ calculateAge(selectedChild?.dob) }})
          </p>
        </div>
        
        <div class="p-6">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <!-- Basic Information -->
            <div class="space-y-4">
              <div class="bg-blue-50 rounded-xl p-4">
                <h3 class="text-sm font-semibold text-blue-900 mb-3">Basic Information</h3>
                <div class="space-y-3">
                  <div class="flex justify-between items-center">
                    <span class="text-sm text-gray-700">Full Name</span>
                    <span class="text-sm font-medium text-gray-900">{{ selectedChild?.name }}</span>
                  </div>
                  <div class="flex justify-between items-center">
                    <span class="text-sm text-gray-700">Gender</span>
                    <span class="text-sm font-medium text-gray-900">{{ selectedChild?.gender }}</span>
                  </div>
                  <div class="flex justify-between items-center">
                    <span class="text-sm text-gray-700">Date of Birth</span>
                    <span class="text-sm font-medium text-gray-900">{{ selectedChild?.dob | date:'longDate' }}</span>
                  </div>
                  <div class="flex justify-between items-center">
                    <span class="text-sm text-gray-700">Blood Group</span>
                    <span class="text-sm font-medium text-gray-900">{{ selectedChild?.bloodGroup || 'Not specified' }}</span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Health Information -->
            <div class="space-y-4">
              <div class="bg-green-50 rounded-xl p-4">
                <h3 class="text-sm font-semibold text-green-900 mb-3">Health Information</h3>
                <div class="space-y-3">
                  <div>
                    <span class="text-sm text-gray-700 block mb-1">Medical History</span>
                    <p class="text-sm text-gray-900 bg-white p-3 rounded-lg">{{ selectedChild?.medicalHistory || 'None recorded' }}</p>
                  </div>
                  <div>
                    <span class="text-sm text-gray-700 block mb-1">Allergies</span>
                    <p class="text-sm text-gray-900 bg-white p-3 rounded-lg">{{ selectedChild?.allergies || 'None recorded' }}</p>
                  </div>
                  <div>
                    <span class="text-sm text-gray-700 block mb-1">Chronic Conditions</span>
                    <p class="text-sm text-gray-900 bg-white p-3 rounded-lg">{{ selectedChild?.chronicConditions || 'None recorded' }}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="mt-6 pt-6 border-t border-gray-200">
            <div class="flex justify-end space-x-3">
              <button (click)="closeDetails()"
                      class="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors">
                Close
              </button>
              <button (click)="editChild(selectedChild); closeDetails()"
                      class="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors">
                Edit Child
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

  </div>
  `,
  styles: [] // Empty because we're using Tailwind CSS
})
export class ChildrenComponent implements OnInit {

  parent: any = {};
  children: any[] = [];

  editMode = false;
  showDetails = false;
  selectedChild: any = null;

  childForm: any = {
    _id: "",
    name: "",
    gender: "",
    dob: "",
    bloodGroup: "",
    medicalHistory: "",
    allergies: "",
    chronicConditions: "",
    parentId: ""
  };

  apiUrl = "http://localhost:3007/api/child";

  constructor(
    private http: HttpClient,
    @Inject(PLATFORM_ID) private platformId: Object,
    private router: Router,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit() {
    if (!isPlatformBrowser(this.platformId)) return;

    const parentData = localStorage.getItem("parentData");
    if (parentData) {
      this.parent = JSON.parse(parentData);
      this.childForm.parentId = this.parent._id;
      this.loadChildren();
    }
  }

  getInitials(name: string): string {
    return name ? name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2) : 'P';
  }

  calculateAge(dob: string): string {
    if (!dob) return '';
    const birthDate = new Date(dob);
    const today = new Date();
    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    
    if (months < 0) {
      years--;
      months += 12;
    }
    
    return years > 0 ? `${years} years, ${months} months` : `${months} months`;
  }

  logout() {
    localStorage.removeItem("parentData");
    this.router.navigate(['/auth/login']);
  }

  loadChildren() {
    this.http.get(`${this.apiUrl}/by-parent/${this.parent._id}`)
      .subscribe((res: any) => {
        this.children = res.children || [];
        this.cdr.detectChanges();
      });
  }

  openDetails(c: any) {
    this.selectedChild = c;
    this.showDetails = true;
  }

  closeDetails() {
    this.showDetails = false;
  }

  saveChild() {
    this.editMode ? this.updateChild() : this.addChild();
  }

  addChild() {
    this.http.post(this.apiUrl, this.childForm).subscribe(() => {
      alert("Child Added!");
      this.resetForm();
      this.loadChildren();
    });
  }

  editChild(c: any) {
    this.editMode = true;
    this.childForm = { ...c, parentId: this.parent._id };
    // Scroll to form
    setTimeout(() => {
      document.querySelector('form')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  }

  updateChild() {
    this.http.put(`${this.apiUrl}/${this.childForm._id}`, this.childForm)
      .subscribe(() => {
        alert("Child Updated!");
        this.resetForm();
        this.editMode = false;
        this.loadChildren();
      });
  }

  deleteChild(id: string) {
    if (!confirm("Are you sure you want to delete this child's profile?")) return;
    this.http.delete(`${this.apiUrl}/${id}`)
      .subscribe(() => this.loadChildren());
  }

  resetForm() {
    this.childForm = {
      _id: "",
      name: "",
      gender: "",
      dob: "",
      bloodGroup: "",
      medicalHistory: "",
      allergies: "",
      chronicConditions: "",
      parentId: this.parent._id
    };
  }

  cancelEdit() {
    this.editMode = false;
    this.resetForm();
  }

  viewMilestones(child: any) {
    localStorage.setItem("selectedChild", JSON.stringify(child));
    this.router.navigate([`/parent/child/${child._id}/milestones`]);
  }

  viewVaccinations(child: any) {
    localStorage.setItem("selectedChild", JSON.stringify(child));
    this.router.navigate([`/parent/child/${child._id}/vaccinations`]);
  }
}