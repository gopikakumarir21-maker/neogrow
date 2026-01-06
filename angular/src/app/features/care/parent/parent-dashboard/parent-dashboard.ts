import { Component, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser, DatePipe } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { NotificationService } from '../../../../services/notification.service';

@Component({
  selector: 'app-parent-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule, RouterModule, DatePipe],
  template: `
  <div class="min-h-screen bg-gray-50" *ngIf="parent">
    
    <!-- TOP NAVIGATION BAR -->
    <nav class="bg-white border-b border-gray-200 px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16">
        <!-- Left: Logo and Navigation -->
        <div class="flex items-center">
          <!-- Mobile menu button (hidden on desktop) -->
          <button type="button" class="md:hidden p-2 rounded-md text-gray-500 hover:text-gray-600 hover:bg-gray-100">
            <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          
          <!-- Logo -->
          <div class="flex items-center ml-4 md:ml-0">
            <div class="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
              <span class="text-white font-bold text-sm">NG</span>
            </div>
            <span class="ml-2 text-xl font-bold text-gray-900">NeoGrow</span>
          </div>
          
          <!-- Desktop Navigation -->
          <div class="hidden md:ml-10 md:flex md:space-x-4">
            <a routerLink="/parent/dashboard" 
               class="px-3 py-2 rounded-md text-sm font-medium bg-blue-50 text-blue-700">
              Dashboard
            </a>
            <a routerLink="/parent/children" 
               class="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100">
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
            <a routerLink="/parent/reports" 
               class="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100">
              Reports
            </a>
          </div>
        </div>
        
        <!-- Right: User Menu -->
        <div class="flex items-center space-x-4">
          <!-- Search Bar -->
          <div class="hidden lg:block">
            <div class="relative">
              <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg class="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <input type="search" 
                     placeholder="Search..." 
                     class="pl-10 pr-4 py-2 w-64 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm">
            </div>
          </div>
          
          <!-- Notification Bell -->
          <div class="relative">
            <button (click)="toggleDropdown()" 
                    class="relative p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg">
              <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
              <span *ngIf="unreadCount > 0" 
                    class="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                {{ unreadCount }}
              </span>
            </button>
            
            <!-- Notification Dropdown -->
            <div *ngIf="dropdownOpen" 
                 class="absolute right-0 mt-2 w-96 bg-white rounded-xl shadow-lg border border-gray-200 z-50">
              <div class="p-4 border-b border-gray-100">
                <div class="flex items-center justify-between">
                  <h3 class="text-lg font-semibold text-gray-900">Notifications</h3>
                  <div class="flex items-center space-x-2">
                    <button (click)="markAllRead()" 
                            class="text-sm text-blue-600 hover:text-blue-800 px-2 py-1 rounded hover:bg-blue-50">
                      Mark all read
                    </button>
                    <button (click)="clearAllNotifications()" 
                            class="text-sm text-red-600 hover:text-red-800 px-2 py-1 rounded hover:bg-red-50">
                      Clear all
                    </button>
                  </div>
                </div>
              </div>
              
              <div class="max-h-96 overflow-y-auto">
                <div *ngIf="notifications.length === 0" 
                     class="p-8 text-center text-gray-500">
                  <div class="text-3xl mb-2">📭</div>
                  <p class="text-sm">No notifications</p>
                </div>
                
                <div *ngFor="let n of notifications"
                     [class.bg-blue-50]="!n.isRead"
                     class="p-4 border-b border-gray-100 hover:bg-gray-50 transition-colors">
                  <div class="flex items-start space-x-3">
                    <div [ngClass]="{
                      'bg-red-100 text-red-600': n.type === 'vaccination',
                      'bg-blue-100 text-blue-600': n.type === 'appointment',
                      'bg-green-100 text-green-600': n.type === 'milestone',
                      'bg-yellow-100 text-yellow-600': n.type === 'growth'
                    }" 
                    class="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <span *ngIf="n.type === 'vaccination'">💉</span>
                      <span *ngIf="n.type === 'appointment'">📅</span>
                      <span *ngIf="n.type === 'milestone'">🎯</span>
                      <span *ngIf="n.type === 'growth'">📈</span>
                    </div>
                    
                    <div class="flex-1 min-w-0" (click)="markOneAsRead(n)">
                      <p class="text-sm font-medium text-gray-900">{{ n.title }}</p>
                      <p class="text-xs text-gray-600 mt-1">{{ n.message }}</p>
                      <p class="text-xs text-gray-500 mt-2">{{ n.createdAt | date:'MMM d, h:mm a' }}</p>
                    </div>
                    
                    <button (click)="deleteOne(n._id, $event)"
                            class="text-gray-400 hover:text-red-600 transition-colors p-1 rounded hover:bg-gray-100">
                      <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <!-- User Profile -->
          <div class="relative">
            <div class="flex items-center space-x-3">
              <div class="hidden md:block text-right">
                <p class="text-sm font-medium text-gray-900">{{ parent?.name }}</p>
                <p class="text-xs text-gray-500">Parent</p>
              </div>
              <button (click)="profileDropdownOpen = !profileDropdownOpen"
                      class="flex items-center space-x-2 focus:outline-none">
                <div class="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-medium">
                  {{ getInitials(parent?.name) }}
                </div>
                <svg class="w-4 h-4 text-gray-500" fill="none" viewBox="0 0 20 20" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
                </svg>
              </button>
            </div>
            
            <!-- Profile Dropdown -->
            <div *ngIf="profileDropdownOpen" 
                 class="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-50">
              <button (click)="openEditModal()" 
                      class="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                Edit Profile
              </button>
              <button (click)="logout()" 
                      class="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50">
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>

    <!-- MAIN CONTENT -->
    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <!-- Welcome Header -->
      <div class="mb-8">
        <h1 class="text-3xl font-bold text-gray-900">Welcome back, {{ parent?.name }}</h1>
        <p class="text-gray-600 mt-2">Here's what's happening with your children today</p>
      </div>
      
      <!-- Stats Overview -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div class="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm text-gray-600">Active Children</p>
              <p class="text-2xl font-bold text-gray-900 mt-1">2</p>
            </div>
            <div class="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
              <span class="text-2xl text-blue-600">👶</span>
            </div>
          </div>
        </div>
        
        <div class="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm text-gray-600">Upcoming Appointments</p>
              <p class="text-2xl font-bold text-gray-900 mt-1">3</p>
            </div>
            <div class="w-12 h-12 bg-green-50 rounded-lg flex items-center justify-center">
              <span class="text-2xl text-green-600">📅</span>
            </div>
          </div>
        </div>
        
        <div class="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm text-gray-600">Milestones This Month</p>
              <p class="text-2xl font-bold text-gray-900 mt-1">8</p>
            </div>
            <div class="w-12 h-12 bg-purple-50 rounded-lg flex items-center justify-center">
              <span class="text-2xl text-purple-600">🎯</span>
            </div>
          </div>
        </div>
        
        <div class="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm text-gray-600">Vaccinations Due</p>
              <p class="text-2xl font-bold text-gray-900 mt-1">2</p>
            </div>
            <div class="w-12 h-12 bg-red-50 rounded-lg flex items-center justify-center">
              <span class="text-2xl text-red-600">💉</span>
            </div>
          </div>
        </div>
      </div>
      
      <!-- Main Content Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- Left Column -->
        <div class="lg:col-span-2 space-y-6">
          <!-- Profile Card -->
          <div class="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            <div class="bg-gradient-to-r from-blue-50 to-purple-50 px-6 py-4 border-b border-gray-200">
              <div class="flex items-center justify-between">
                <h2 class="text-lg font-semibold text-gray-900">Parent Profile</h2>
                <button (click)="openEditModal()" 
                        class="text-sm font-medium text-blue-600 hover:text-blue-800 px-3 py-1 rounded-lg bg-white border border-blue-200 hover:border-blue-300">
                  Edit Profile
                </button>
              </div>
            </div>
            
            <div class="p-6">
              <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div class="space-y-4">
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                    <div class="bg-gray-50 px-4 py-3 rounded-lg border border-gray-200">
                      {{ parent?.name }}
                    </div>
                  </div>
                  
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                    <div class="bg-gray-50 px-4 py-3 rounded-lg border border-gray-200">
                      {{ parent?.email }}
                    </div>
                  </div>
                </div>
                
                <div class="space-y-4">
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Contact Number</label>
                    <div class="bg-gray-50 px-4 py-3 rounded-lg border border-gray-200">
                      {{ parent?.contact || 'Not provided' }}
                    </div>
                  </div>
                  
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Address</label>
                    <div class="bg-gray-50 px-4 py-3 rounded-lg border border-gray-200">
                      {{ parent?.address || 'Not provided' }}
                    </div>
                  </div>
                </div>
              </div>
              
              <div class="mt-6 pt-6 border-t border-gray-200">
                <div class="flex justify-between items-center">
                  <div>
                    <p class="text-sm text-gray-600">User ID: <span class="font-medium">{{ parent?.parentUserId }}</span></p>
                  </div>
                  <button (click)="deleteParent()" 
                          class="px-4 py-2 text-sm font-medium text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-colors">
                    Delete Account
                  </button>
                </div>
              </div>
            </div>
          </div>
          
          <!-- Children Overview -->
          <div class="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
            <h2 class="text-lg font-semibold text-gray-900 mb-4">My Children</h2>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div class="p-4 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors">
                <div class="flex items-center space-x-4">
                  <div class="w-12 h-12 bg-gradient-to-br from-orange-100 to-pink-100 rounded-lg flex items-center justify-center">
                    <span class="text-2xl">👧</span>
                  </div>
                  <div class="flex-1">
                    <h3 class="font-medium text-gray-900">Emma Johnson</h3>
                    <p class="text-sm text-gray-600">3 years, 2 months</p>
                  </div>
                  <span class="px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded-full">
                    On Track
                  </span>
                </div>
              </div>
              
              <div class="p-4 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors">
                <div class="flex items-center space-x-4">
                  <div class="w-12 h-12 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-lg flex items-center justify-center">
                    <span class="text-2xl">👦</span>
                  </div>
                  <div class="flex-1">
                    <h3 class="font-medium text-gray-900">Noah Johnson</h3>
                    <p class="text-sm text-gray-600">8 months</p>
                  </div>
                  <span class="px-2 py-1 text-xs font-medium bg-yellow-100 text-yellow-800 rounded-full">
                    Monitoring
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <!-- Right Column -->
        <div class="space-y-6">
          <!-- Quick Actions -->
          <div class="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
            <h2 class="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
            <div class="space-y-3">
              <button class="w-full flex items-center justify-between p-3 text-left bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors">
                <span  routerLink="/parent/children"  class="font-medium text-blue-700">Add New Child</span>
                <svg class="w-5 h-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
              </button>
              
              <button class="w-full flex items-center justify-between p-3 text-left bg-green-50 hover:bg-green-100 rounded-lg transition-colors">
                <span routerLink="/parent/doctors"  class="font-medium text-green-700">Book Appointment</span>
                <svg class="w-5 h-5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </button>
              
              <button class="w-full flex items-center justify-between p-3 text-left bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors">
                <span class="font-medium text-purple-700">Log Milestone</span>
                <svg class="w-5 h-5 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </button>
            </div>
          </div>
          
          <!-- Recent Activities -->
          <div class="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
            <h2 class="text-lg font-semibold text-gray-900 mb-4">Recent Activities</h2>
            <div class="space-y-4">
              <div class="flex items-start space-x-3">
                <div class="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg class="w-4 h-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <p class="text-sm font-medium text-gray-900">Milestone recorded</p>
                  <p class="text-xs text-gray-600">Emma spoke her first sentence</p>
                  <p class="text-xs text-gray-500 mt-1">2 hours ago</p>
                </div>
              </div>
              
              <div class="flex items-start space-x-3">
                <div class="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg class="w-4 h-4 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <p class="text-sm font-medium text-gray-900">Appointment scheduled</p>
                  <p class="text-xs text-gray-600">Pediatric check-up with Dr. Smith</p>
                  <p class="text-xs text-gray-500 mt-1">Yesterday</p>
                </div>
              </div>
              
              <div class="flex items-start space-x-3">
                <div class="w-8 h-8 bg-yellow-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg class="w-4 h-4 text-yellow-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
                  </svg>
                </div>
                <div>
                  <p class="text-sm font-medium text-gray-900">Growth update</p>
                  <p class="text-xs text-gray-600">Height and weight measurements added</p>
                  <p class="text-xs text-gray-500 mt-1">2 days ago</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>

    <!-- EDIT PROFILE MODAL -->
    <div *ngIf="showModal" 
         class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div class="bg-white rounded-xl w-full max-w-md shadow-xl">
        <div class="p-6 border-b border-gray-200">
          <h3 class="text-lg font-semibold text-gray-900">Edit Profile</h3>
        </div>
        
        <form (ngSubmit)="updateParent()" class="p-6">
          <div class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Name</label>
              <input type="text" 
                     [(ngModel)]="parent.name" 
                     name="name"
                     class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
            </div>
            
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Email</label>
              <input type="email" 
                     [(ngModel)]="parent.email" 
                     name="email"
                     class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
            </div>
            
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Contact</label>
              <input type="text" 
                     [(ngModel)]="parent.contact" 
                     name="contact"
                     class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
            </div>
            
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Address</label>
              <input type="text" 
                     [(ngModel)]="parent.address" 
                     name="address"
                     class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
            </div>
            
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">User ID</label>
              <input type="text" 
                     [(ngModel)]="parent.parentUserId" 
                     name="userid"
                     class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
            </div>
            
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Password</label>
              <input type="password" 
                     [(ngModel)]="parent.password" 
                     name="password"
                     class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                     placeholder="Leave blank to keep current">
            </div>
          </div>
          
          <div class="flex justify-end space-x-3 mt-6 pt-6 border-t border-gray-200">
            <button type="button" 
                    (click)="closeEditModal()"
                    class="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors">
              Cancel
            </button>
            <button type="submit"
                    class="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors">
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>

  </div>
  `,
  styles: [] // No custom CSS, only Tailwind
})
export class ParentDashboardComponent implements OnInit {

  parent: any = null;
  showModal = false;
  profileDropdownOpen = false;
  notifications: any[] = [];
  unreadCount = 0;
  dropdownOpen = false;

  apiUrl = "http://localhost:3007/api/parent";

  constructor(
    private router: Router,
    private http: HttpClient,
    private notifService: NotificationService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit() {
    if (!isPlatformBrowser(this.platformId)) return;

    const data = localStorage.getItem("parentData");
    if (!data) {
      this.router.navigate(['/auth/login']);
      return;
    }

    this.parent = JSON.parse(data);

    this.loadNotifications();
    this.notifService.connect(this.parent._id);

    this.notifService.newNotification$.subscribe((notif) => {
      this.notifications.unshift(notif);
      this.updateUnread();
    });
  }

  getInitials(name: string): string {
    return name ? name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2) : 'P';
  }

  loadNotifications() {
    this.http.get(`http://localhost:3007/api/notification/${this.parent._id}`)
      .subscribe((res: any) => {
        if (res.success) {
          this.notifications = res.notifications;
          this.updateUnread();
        }
      });
  }

  updateUnread() {
    this.unreadCount = this.notifications.filter(n => !n.isRead).length;
  }

  toggleDropdown() {
    this.dropdownOpen = !this.dropdownOpen;
  }

  markOneAsRead(n: any) {
    if (n.isRead) return;

    this.http.put(`http://localhost:3007/api/notification/read/${n._id}`, {})
      .subscribe(() => {
        n.isRead = true;
        this.updateUnread();
      });
  }

  markAllRead() {
    this.http.put(`http://localhost:3007/api/notification/read-all/${this.parent._id}`, {})
      .subscribe(() => {
        this.notifications.forEach(n => n.isRead = true);
        this.updateUnread();
      });
  }

  deleteOne(id: string, event: Event) {
    event.stopPropagation();
    if (!confirm("Delete this notification?")) return;

    this.http.delete(`http://localhost:3007/api/notification/delete/${id}`)
      .subscribe({
        next: (res: any) => {
          this.notifications = this.notifications.filter(n => n._id !== id);
          this.updateUnread();
        },
        error: (err) => {
          console.error('Failed to delete notification', err);
          alert('Failed to delete notification');
        }
      });
  }

  clearAllNotifications() {
    if (!confirm("Clear all notifications?")) return;

    this.http.delete(`http://localhost:3007/api/notification/clear/${this.parent._id}`)
      .subscribe({
        next: (res: any) => {
          this.notifications = [];
          this.unreadCount = 0;
        },
        error: (err) => {
          console.error('Failed to clear all notifications', err);
          alert('Failed to clear notifications');
        }
      });
  }

  logout() {
    localStorage.removeItem("parentData");
    this.router.navigate(['/auth/login']);
  }

  openEditModal() { 
    this.showModal = true;
    this.profileDropdownOpen = false;
  }
  
  closeEditModal() { 
    this.showModal = false;
  }

  updateParent() {
    const payload = { ...this.parent };
    delete payload._id;

    this.http.put(`${this.apiUrl}/${this.parent._id}`, payload)
      .subscribe(() => {
        localStorage.setItem("parentData", JSON.stringify(this.parent));
        alert("Profile updated!");
        this.closeEditModal();
      });
  }

  deleteParent() {
    if (!confirm("Are you sure you want to delete your account? This action cannot be undone.")) return;

    this.http.delete(`${this.apiUrl}/${this.parent._id}`)
      .subscribe(() => {
        localStorage.removeItem("parentData");
        alert("Account deleted");
        this.router.navigate(['/auth/login']);
      });
  }
}