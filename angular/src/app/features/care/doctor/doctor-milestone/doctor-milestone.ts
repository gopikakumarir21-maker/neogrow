import { Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-doctor-milestone',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule, RouterModule],
  host: { ngSkipHydration: '' },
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
      <main class="p-8" *ngIf="child && doctor">
        <!-- Page Header -->
        <div class="mb-8">
          <div class="flex items-start justify-between">
            <div>
              <div class="flex items-center gap-3 mb-4">
                <button (click)="goBack()" 
                        class="p-2 text-gray-500 hover:text-blue-600 hover:bg-gray-100 rounded-lg transition-colors">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"/>
                  </svg>
                </button>
                <h1 class="text-3xl font-bold text-gray-900">🎯 Milestone Tracking</h1>
              </div>
              <p class="text-gray-600">Track developmental progress and create therapy plans for {{ child.name }}</p>
            </div>
            <div class="flex items-center gap-3">
              <span class="px-4 py-2 bg-blue-50 text-blue-600 rounded-lg font-medium">
                {{ milestones.length }} Milestones
              </span>
            </div>
          </div>
        </div>

        <!-- Child Profile Card -->
        <div class="bg-white rounded-xl border border-gray-200 p-6 mb-8 shadow-sm">
          <div class="flex items-start justify-between mb-6">
            <div>
              <h2 class="text-xl font-bold text-gray-900 mb-2">👶 Child Profile</h2>
              <p class="text-gray-600">Patient information and medical background</p>
            </div>
            <div class="flex items-center gap-2">
              <div class="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold bg-gradient-to-br from-blue-100 to-blue-200 text-blue-800">
                {{ child.name?.charAt(0) }}
              </div>
            </div>
          </div>
          
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div class="space-y-1">
              <p class="text-sm text-gray-500">Full Name</p>
              <p class="font-medium text-gray-900">{{ child.name }}</p>
            </div>
            <div class="space-y-1">
              <p class="text-sm text-gray-500">Date of Birth</p>
              <p class="font-medium text-gray-900">{{ child.dob | date:'mediumDate' }}</p>
            </div>
            <div class="space-y-1">
              <p class="text-sm text-gray-500">Age</p>
              <p class="font-medium text-gray-900">{{ calculateAge(child.dob) }}</p>
            </div>
            <div class="space-y-1">
              <p class="text-sm text-gray-500">Gender</p>
              <p class="font-medium text-gray-900">{{ child.gender || 'Not specified' }}</p>
            </div>
            <div class="space-y-1">
              <p class="text-sm text-gray-500">Blood Group</p>
              <p class="font-medium text-gray-900">{{ child.bloodGroup || 'Not specified' }}</p>
            </div>
            <div class="space-y-1">
              <p class="text-sm text-gray-500">Parent</p>
              <p class="font-medium text-gray-900">{{ child.parent?.name || 'No parent info' }}</p>
            </div>
          </div>

          <!-- Medical Conditions -->
          <div class="mt-6 pt-6 border-t border-gray-100">
            <h3 class="text-lg font-semibold text-gray-900 mb-4">Medical Background</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p class="text-sm text-gray-500 mb-2">Allergies</p>
                <div class="flex flex-wrap gap-2">
                  <span *ngIf="child.allergies" class="px-3 py-1 bg-red-50 text-red-700 rounded-full text-sm">
                    {{ child.allergies }}
                  </span>
                  <span *ngIf="!child.allergies" class="text-gray-400">No known allergies</span>
                </div>
              </div>
              <div>
                <p class="text-sm text-gray-500 mb-2">Chronic Conditions</p>
                <div class="flex flex-wrap gap-2">
                  <span *ngIf="child.chronicConditions" class="px-3 py-1 bg-amber-50 text-amber-700 rounded-full text-sm">
                    {{ child.chronicConditions }}
                  </span>
                  <span *ngIf="!child.chronicConditions" class="text-gray-400">No chronic conditions</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <!-- Left Column - Milestone Form -->
          <div>
            <div class="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
              <div class="flex items-center justify-between mb-6">
                <h2 class="text-xl font-bold text-gray-900">📝 Record New Milestone</h2>
                <span class="px-3 py-1 bg-green-50 text-green-600 text-sm font-medium rounded-full">
                  Age: {{ calculateAge(child.dob) }}
                </span>
              </div>

              <form class="space-y-6">
                <!-- Age Group -->
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Age Group</label>
                  <select [(ngModel)]="form.ageGroup" 
                          name="ageGroup"
                          class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white">
                    <option value="">Select age group</option>
                    <option *ngFor="let a of ageGroups" [value]="a">{{ a }}</option>
                  </select>
                </div>

                <!-- Development Areas -->
                <div class="space-y-4">
                  <h3 class="text-lg font-semibold text-gray-900">Development Areas</h3>
                  
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Physical Development</label>
                    <textarea [(ngModel)]="form.physical" 
                              name="physical"
                              rows="2"
                              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                              placeholder="Gross motor skills, fine motor skills, etc."></textarea>
                  </div>

                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Cognitive Development</label>
                    <textarea [(ngModel)]="form.cognitive" 
                              name="cognitive"
                              rows="2"
                              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                              placeholder="Problem-solving, memory, attention, etc."></textarea>
                  </div>

                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Emotional Development</label>
                    <textarea [(ngModel)]="form.emotional" 
                              name="emotional"
                              rows="2"
                              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                              placeholder="Emotional regulation, self-awareness, etc."></textarea>
                  </div>

                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Speech & Language</label>
                    <textarea [(ngModel)]="form.speech" 
                              name="speech"
                              rows="2"
                              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                              placeholder="Vocabulary, articulation, comprehension, etc."></textarea>
                  </div>

                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Social Development</label>
                    <textarea [(ngModel)]="form.social" 
                              name="social"
                              rows="2"
                              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                              placeholder="Social interactions, sharing, cooperation, etc."></textarea>
                  </div>
                </div>

                <!-- Recommendations -->
                <div class="space-y-4">
                  <h3 class="text-lg font-semibold text-gray-900">Recommendations</h3>
                  
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Notes for Parents</label>
                    <textarea [(ngModel)]="form.notesForParents" 
                              name="notesForParents"
                              rows="3"
                              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                              placeholder="Guidance and activities for parents"></textarea>
                  </div>

                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Therapy Plan</label>
                    <textarea [(ngModel)]="form.therapyPlanText" 
                              name="therapyPlanText"
                              rows="3"
                              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                              placeholder="Recommended therapies and interventions"></textarea>
                  </div>
                </div>

                <button type="button" 
                        (click)="saveMilestone()"
                        class="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-medium py-3 px-4 rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
                  <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17 3H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V7l-4-4zm-5 16c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3zm3-10H5V5h10v4z"/>
                  </svg>
                  Save Milestone
                </button>
              </form>
            </div>
          </div>

          <!-- Right Column - Milestone History -->
          <div>
            <div class="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
              <div class="px-6 py-4 border-b border-gray-200">
                <h2 class="text-xl font-bold text-gray-900">📚 Milestone History</h2>
              </div>

              <!-- Empty State -->
              <div *ngIf="milestones.length === 0" class="p-12 text-center">
                <svg class="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
                <p class="text-gray-900 font-medium mb-2">No milestones recorded yet</p>
                <p class="text-gray-500 text-sm">Add the first milestone to track development progress</p>
              </div>

              <!-- Milestones List -->
              <div *ngIf="milestones.length > 0" class="divide-y divide-gray-200">
                <div *ngFor="let milestone of milestones" 
                     class="p-6 hover:bg-gray-50 transition-colors">
                  <div class="flex items-start justify-between mb-4">
                    <div class="flex items-center gap-3">
                      <span class="px-3 py-1 bg-blue-50 text-blue-600 text-sm font-medium rounded-full">
                        {{ milestone.ageGroup }}
                      </span>
                      <span class="text-sm text-gray-500">
                        {{ milestone.createdAt | date:'mediumDate' }}
                      </span>
                    </div>
                    <button (click)="editMilestone(milestone)"
                            class="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                      <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 000-1.41l-2.34-2.34a1 1 0 00-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/>
                      </svg>
                    </button>
                  </div>

                  <!-- Development Areas -->
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div *ngIf="milestone.physical" class="space-y-1">
                      <p class="text-xs font-medium text-gray-500">Physical</p>
                      <p class="text-sm text-gray-800">{{ milestone.physical }}</p>
                    </div>
                    <div *ngIf="milestone.cognitive" class="space-y-1">
                      <p class="text-xs font-medium text-gray-500">Cognitive</p>
                      <p class="text-sm text-gray-800">{{ milestone.cognitive }}</p>
                    </div>
                    <div *ngIf="milestone.emotional" class="space-y-1">
                      <p class="text-xs font-medium text-gray-500">Emotional</p>
                      <p class="text-sm text-gray-800">{{ milestone.emotional }}</p>
                    </div>
                    <div *ngIf="milestone.speech" class="space-y-1">
                      <p class="text-xs font-medium text-gray-500">Speech & Language</p>
                      <p class="text-sm text-gray-800">{{ milestone.speech }}</p>
                    </div>
                    <div *ngIf="milestone.social" class="space-y-1">
                      <p class="text-xs font-medium text-gray-500">Social</p>
                      <p class="text-sm text-gray-800">{{ milestone.social }}</p>
                    </div>
                  </div>

                  <!-- Recommendations -->
                  <div *ngIf="milestone.notesForParents || milestone.therapyPlanText" 
                       class="space-y-3 pt-4 border-t border-gray-100">
                    <div *ngIf="milestone.notesForParents">
                      <p class="text-xs font-medium text-gray-500 mb-1">Notes for Parents</p>
                      <p class="text-sm text-gray-800 bg-yellow-50 p-3 rounded-lg">{{ milestone.notesForParents }}</p>
                    </div>
                    <div *ngIf="milestone.therapyPlanText">
                      <p class="text-xs font-medium text-gray-500 mb-1">Therapy Plan</p>
                      <p class="text-sm text-gray-800 bg-green-50 p-3 rounded-lg">{{ milestone.therapyPlanText }}</p>
                    </div>
                  </div>

                  <!-- Doctor Info -->
                  <div class="mt-4 pt-4 border-t border-gray-100">
                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center">
                          <span class="text-xs font-medium text-blue-600">DR</span>
                        </div>
                        <span class="text-sm text-gray-600">Dr. {{ milestone.doctor?.name || doctor.name }}</span>
                      </div>
                      <span class="text-xs text-gray-500">
                        Updated: {{ milestone.updatedAt | date:'short' }}
                      </span>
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
export class DoctorMilestoneComponent implements OnInit {
  doctor: any = null;
  child: any = null;
  childId = '';
  milestones: any[] = [];

  ageGroups = [
    '0–6 months',
    '6–12 months',
    '1–2 years',
    '2–3 years',
    '3–4 years',
    '4–5 years',
    '5–6 years'
  ];

  form = {
    ageGroup: '',
    physical: '',
    cognitive: '',
    emotional: '',
    speech: '',
    social: '',
    notesForParents: '',
    therapyPlanText: ''
  };

  constructor(
    private http: HttpClient,
    private route: ActivatedRoute,
    private router: Router,
    private cdr: ChangeDetectorRef,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit() {
    if (!isPlatformBrowser(this.platformId)) return;

    this.childId = this.route.snapshot.paramMap.get('childId') || '';
    this.child = JSON.parse(localStorage.getItem('selectedChild') || 'null');
    this.doctor = JSON.parse(localStorage.getItem('doctorData') || 'null');

    if (!this.childId || !this.child || !this.doctor?._id) {
      this.router.navigate(['/doctor/children']);
      return;
    }

    this.loadMilestones();
  }

  goBack() {
    this.router.navigate(['/doctor/children']);
  }

  logout() {
    localStorage.removeItem("doctorData");
    this.router.navigate(['/auth/login']);
  }

  loadMilestones() {
    this.http
      .get(`http://localhost:3007/api/milestone/child/${this.childId}`)
      .subscribe((res: any) => {
        if (res.success) {
          this.milestones = res.milestones || [];
        } else {
          this.milestones = [];
           this.cdr.detectChanges();
        }
      });
  }

  saveMilestone() {
    if (!this.form.ageGroup) {
      alert('Please select age group');
      return;
    }

    const payload = {
      child: this.childId,
      doctor: this.doctor._id,
      ...this.form
    };

    this.http
      .post('http://localhost:3007/api/milestone', payload)
      .subscribe((res: any) => {
        if (!res.success) {
          alert(res.message || 'Failed to save milestone');
          return;
        }

        alert('Milestone saved successfully!');
        this.clearForm();
        this.loadMilestones();
      });
  }

  editMilestone(m: any) {
    this.form = {
      ageGroup: m.ageGroup || '',
      physical: m.physical || '',
      cognitive: m.cognitive || '',
      emotional: m.emotional || '',
      speech: m.speech || '',
      social: m.social || '',
      notesForParents: m.notesForParents || '',
      therapyPlanText: m.therapyPlanText || ''
    };

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  clearForm() {
    this.form = {
      ageGroup: '',
      physical: '',
      cognitive: '',
      emotional: '',
      speech: '',
      social: '',
      notesForParents: '',
      therapyPlanText: ''
    };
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
}