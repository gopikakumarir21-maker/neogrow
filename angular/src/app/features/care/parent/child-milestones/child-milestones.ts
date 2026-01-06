import { Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';

import { ChangeDetectorRef } from '@angular/core';



@Component({
  selector: 'app-child-milestones',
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
              <h1 class="text-2xl font-bold text-gray-900">Child Development Milestones</h1>
              <p class="text-gray-600 mt-1">Track your child's growth and development progress</p>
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
              <span class="text-gray-900 font-medium">Milestones</span>
            </div>
          </div>
        </div>

        <!-- Child Info Card -->
        <div *ngIf="child" class="bg-white rounded-xl border border-gray-200 p-6 mb-8 shadow-sm">
          <div class="flex items-center justify-between">
            <div class="flex items-center space-x-4">
              <div class="w-16 h-16 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-xl flex items-center justify-center">
                <span class="text-3xl">{{getChildEmoji(child)}}</span>
              </div>
              <div>
                <h2 class="text-xl font-bold text-gray-900">{{child.name}}</h2>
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
              <div class="text-3xl font-bold text-blue-600">{{calculateAge(child.dob)}}</div>
              <div class="text-sm text-gray-600">Current Age</div>
            </div>
          </div>
        </div>

        <!-- Milestones Content -->
        <div class="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <!-- Left Column - Stats -->
          <div class="lg:col-span-1 space-y-6">
            <!-- Milestone Stats -->
            <div class="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
              <h3 class="font-semibold text-gray-900 mb-4">Milestone Overview</h3>
              <div class="space-y-4">
                <div>
                  <div class="flex justify-between items-center mb-1">
                    <span class="text-sm text-gray-600">Total Milestones</span>
                    <span class="font-semibold text-gray-900">{{milestones.length}}</span>
                  </div>
                  <div class="w-full bg-gray-200 rounded-full h-2">
                    <div class="bg-blue-600 h-2 rounded-full" [style.width.%]="getCompletionPercentage()"></div>
                  </div>
                </div>
                
                <div class="grid grid-cols-2 gap-4">
                  <div class="text-center p-3 bg-blue-50 rounded-lg">
                    <div class="text-lg font-bold text-blue-600">{{getAgeGroups().length}}</div>
                    <div class="text-xs text-gray-600">Age Groups</div>
                  </div>
                  <div class="text-center p-3 bg-green-50 rounded-lg">
                    <div class="text-lg font-bold text-green-600">{{getRecentMilestones()}}</div>
                    <div class="text-xs text-gray-600">Recent</div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Age Groups -->
            <div class="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
              <h3 class="font-semibold text-gray-900 mb-4">Age Groups</h3>
              <div class="space-y-2">
                <div *ngFor="let ageGroup of getAgeGroups()" 
                     class="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg cursor-pointer"
                     (click)="scrollToMilestone(ageGroup)">
                  <span class="text-sm text-gray-700">{{ageGroup}}</span>
                  <span class="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                    {{getMilestoneCount(ageGroup)}}
                  </span>
                </div>
              </div>
            </div>

            <!-- Quick Actions -->
            <div class="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl border border-blue-200 p-6">
              <h3 class="font-semibold text-gray-900 mb-4">Quick Actions</h3>
              <div class="space-y-3">
                <button class="w-full bg-white hover:bg-blue-50 border border-blue-200 text-blue-700 font-medium py-2.5 px-4 rounded-lg transition duration-200 text-sm flex items-center justify-center space-x-2">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
                  </svg>
                  <span>Add Custom Note</span>
                </button>
                <button class="w-full bg-white hover:bg-blue-50 border border-blue-200 text-blue-700 font-medium py-2.5 px-4 rounded-lg transition duration-200 text-sm flex items-center justify-center space-x-2">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <span>Download Report</span>
                </button>
                <button class="w-full bg-white hover:bg-blue-50 border border-blue-200 text-blue-700 font-medium py-2.5 px-4 rounded-lg transition duration-200 text-sm flex items-center justify-center space-x-2">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <span>Book Follow-up</span>
                </button>
              </div>
            </div>
          </div>

          <!-- Right Column - Milestones List -->
          <div class="lg:col-span-3">
            <!-- Loading State -->
            <div *ngIf="loading" class="bg-white rounded-xl border border-gray-200 p-12 text-center">
              <div class="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
              <p class="mt-4 text-gray-600">Loading milestones...</p>
            </div>

            <!-- Empty State -->
            <div *ngIf="!loading && milestones.length === 0" class="bg-white rounded-xl border border-gray-200 p-12 text-center">
              <svg class="w-16 h-16 text-gray-400 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <h3 class="mt-6 text-lg font-medium text-gray-900">No Milestones Yet</h3>
              <p class="mt-2 text-gray-600 max-w-md mx-auto">
                No milestone data has been recorded for {{child?.name}}. Milestones will appear here after your doctor adds them.
              </p>
            </div>

            <!-- Milestones List -->
            <div *ngIf="!loading && milestones.length > 0" class="space-y-6">
              <div *ngFor="let milestone of milestones; let i = index" 
                   [id]="'milestone-' + i"
                   class="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                
                <!-- Milestone Header -->
                <div class="p-6 border-b border-gray-100">
                  <div class="flex items-center justify-between">
                    <div>
                      <h3 class="text-lg font-semibold text-gray-900">{{milestone.ageGroup}}</h3>
                      <div class="flex items-center space-x-4 mt-2">
                        <span class="text-sm text-gray-600">
                          Added by Dr. {{milestone.doctor?.name || 'Unknown'}}
                        </span>
                        <span class="text-gray-400">•</span>
                        <span class="text-sm text-gray-500">{{milestone.createdAt | date:'mediumDate'}}</span>
                      </div>
                    </div>
                    <div class="px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full">
                      {{getMilestoneCategory(milestone)}}
                    </div>
                  </div>
                </div>

                <!-- Milestone Body -->
                <div class="p-6">
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <!-- Physical Development -->
                    <div *ngIf="milestone.physical" class="space-y-3">
                      <div class="flex items-center">
                        <div class="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center mr-3">
                          <svg class="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                          </svg>
                        </div>
                        <div>
                          <h4 class="font-medium text-gray-900">Physical Development</h4>
                          <p class="text-sm text-gray-600 mt-1">{{milestone.physical}}</p>
                        </div>
                      </div>
                    </div>

                    <!-- Cognitive Development -->
                    <div *ngIf="milestone.cognitive" class="space-y-3">
                      <div class="flex items-center">
                        <div class="w-10 h-10 bg-purple-50 rounded-lg flex items-center justify-center mr-3">
                          <svg class="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                          </svg>
                        </div>
                        <div>
                          <h4 class="font-medium text-gray-900">Cognitive Development</h4>
                          <p class="text-sm text-gray-600 mt-1">{{milestone.cognitive}}</p>
                        </div>
                      </div>
                    </div>

                    <!-- Speech Development -->
                    <div *ngIf="milestone.speech" class="space-y-3">
                      <div class="flex items-center">
                        <div class="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center mr-3">
                          <svg class="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                          </svg>
                        </div>
                        <div>
                          <h4 class="font-medium text-gray-900">Speech & Language</h4>
                          <p class="text-sm text-gray-600 mt-1">{{milestone.speech}}</p>
                        </div>
                      </div>
                    </div>

                    <!-- Social Development -->
                    <div *ngIf="milestone.social" class="space-y-3">
                      <div class="flex items-center">
                        <div class="w-10 h-10 bg-yellow-50 rounded-lg flex items-center justify-center mr-3">
                          <svg class="w-5 h-5 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5 0a5.5 5.5 0 11-11 0 5.5 5.5 0 0111 0z" />
                          </svg>
                        </div>
                        <div>
                          <h4 class="font-medium text-gray-900">Social Skills</h4>
                          <p class="text-sm text-gray-600 mt-1">{{milestone.social}}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <!-- Emotional Development -->
                  <div *ngIf="milestone.emotional" class="mt-6">
                    <h4 class="font-medium text-gray-900 mb-2">Emotional Development</h4>
                    <p class="text-gray-600">{{milestone.emotional}}</p>
                  </div>

                  <!-- Notes for Parents -->
                  <div *ngIf="milestone.notesForParents" class="mt-6 p-4 bg-blue-50 rounded-lg">
                    <h4 class="font-medium text-blue-900 mb-2">Notes for Parents</h4>
                    <p class="text-blue-800">{{milestone.notesForParents}}</p>
                  </div>

                  <!-- Therapy Plan -->
                  <div *ngIf="milestone.therapyPlanText" class="mt-6 p-4 bg-green-50 rounded-lg">
                    <h4 class="font-medium text-green-900 mb-2">Therapy Plan</h4>
                    <p class="text-green-800">{{milestone.therapyPlanText}}</p>
                  </div>

                  <!-- Doctor Signature -->
                  <div class="mt-6 pt-6 border-t border-gray-100">
                    <div class="flex items-center justify-between">
                      <div class="flex items-center">
                        <div class="w-8 h-8 bg-gray-200 rounded-full mr-3"></div>
                        <div>
                          <p class="text-sm font-medium text-gray-900">Dr. {{milestone.doctor?.name || 'Unknown'}}</p>
                          <p class="text-xs text-gray-500">Pediatric Specialist</p>
                        </div>
                      </div>
                      <span class="text-sm text-gray-500">{{milestone.createdAt | date:'mediumDate'}}</span>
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
export class ChildMilestonesComponent implements OnInit {

  childId = "";
  child: any = null;
  milestones: any[] = [];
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

    this.childId = this.route.snapshot.paramMap.get("childId") || "";
    this.child = JSON.parse(localStorage.getItem("selectedChild") || "null");

    if (!this.childId || !this.child) {
      alert("Child information missing");
      this.router.navigate(["/parent/dashboard"]);
      return;
    }

    this.loadMilestones();
  }

  loadMilestones() {
    this.loading = true;
    this.http.get(`http://localhost:3007/api/milestone/child/${this.childId}`)
      .subscribe((res: any) => {
        if (res.success) {
          this.milestones = res.milestones || [];
        } else {
          this.milestones = [];
        }
        this.loading = false;
        
      this.cdr.detectChanges();

      });
  }

  // Helper Methods
  getChildEmoji(child: any): string {
    if (!child) return '👶';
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

  getAgeGroups(): string[] {
    return [...new Set(this.milestones.map(m => m.ageGroup))];
  }

  getMilestoneCount(ageGroup: string): number {
    return this.milestones.filter(m => m.ageGroup === ageGroup).length;
  }

  getCompletionPercentage(): number {
    const totalMilestones = 10; // Expected total milestones
    return Math.min((this.milestones.length / totalMilestones) * 100, 100);
  }

  getRecentMilestones(): number {
    const oneMonthAgo = new Date();
    oneMonthAgo.setMonth(oneMonthAgo.getMonth() - 1);
    return this.milestones.filter(m => new Date(m.createdAt) > oneMonthAgo).length;
  }

  getMilestoneCategory(milestone: any): string {
    const categories = [];
    if (milestone.physical) categories.push('Physical');
    if (milestone.cognitive) categories.push('Cognitive');
    if (milestone.speech) categories.push('Speech');
    if (milestone.social) categories.push('Social');
    return categories.slice(0, 2).join(' + ');
  }

  scrollToMilestone(ageGroup: string): void {
    const index = this.milestones.findIndex(m => m.ageGroup === ageGroup);
    if (index >= 0) {
      const element = document.getElementById(`milestone-${index}`);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }
}